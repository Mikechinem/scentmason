"use client";

import { useEffect, useState } from "react";

type PurchaseNotificationOrder = {
  firstName: string;
  state: string;
  purchasedAt: string;
};

type PurchaseNotificationResponse = {
  orders?: unknown;
};

const POLL_INTERVAL_MS = 60_000;
const ROTATION_INTERVAL_MS = 9_000;
const CLOCK_INTERVAL_MS = 30_000;

function isPurchaseNotificationOrder(
  value: unknown
): value is PurchaseNotificationOrder {
  if (!value || typeof value !== "object") return false;

  const order = value as Record<string, unknown>;
  return (
    typeof order.firstName === "string" &&
    order.firstName.trim().length > 0 &&
    typeof order.state === "string" &&
    order.state.trim().length > 0 &&
    typeof order.purchasedAt === "string" &&
    Number.isFinite(Date.parse(order.purchasedAt))
  );
}

function formatTimeAgo(purchasedAt: string, now: number) {
  const elapsedMs = Math.max(0, now - Date.parse(purchasedAt));
  const minutes = Math.floor(elapsedMs / 60_000);

  if (minutes < 1) return "just now";
  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  }

  const days = Math.floor(hours / 24);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
}

export default function PurchaseNotification() {
  const [orders, setOrders] = useState<PurchaseNotificationOrder[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [now, setNow] = useState<number | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    let isMounted = true;

    const loadOrders = async () => {
      try {
        const response = await fetch("/api/purchase-notifications", {
          cache: "no-store",
        });
        if (!response.ok) return;

        const payload = (await response.json()) as PurchaseNotificationResponse;
        const nextOrders = Array.isArray(payload.orders)
          ? payload.orders.filter(isPurchaseNotificationOrder)
          : [];

        if (isMounted) setOrders(nextOrders);
      } catch {
        // Keep the notification hidden when the sheet is temporarily unavailable.
      }
    };

    setNow(Date.now());
    void loadOrders();

    const refreshTimer = window.setInterval(
      loadOrders,
      POLL_INTERVAL_MS
    );
    const clockTimer = window.setInterval(
      () => setNow(Date.now()),
      CLOCK_INTERVAL_MS
    );

    return () => {
      isMounted = false;
      window.clearInterval(refreshTimer);
      window.clearInterval(clockTimer);
    };
  }, [dismissed]);

  useEffect(() => {
    if (dismissed || orders.length < 2) return;

    const rotationTimer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % orders.length);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(rotationTimer);
  }, [dismissed, orders.length]);

  const order = orders.length > 0 ? orders[activeIndex % orders.length] : null;
  if (!order || now === null || dismissed) return null;

  return (
    <aside
      role="status"
      className="fixed bottom-24 left-4 z-[60] w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-[#C9A44C]/40 bg-[#FAF7F2] p-3 pr-11 text-[#3B1F0E] shadow-[0_12px_35px_rgba(59,31,14,0.2)] sm:bottom-6 sm:left-auto sm:right-4"
    >
      <p className="text-sm font-semibold leading-5">
        {order.firstName} in {order.state} purchased{" "}
        <span className="font-bold text-[#8A2630]">
          {formatTimeAgo(order.purchasedAt, now)}
        </span>
        .
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss purchase notification"
        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full text-[#3B1F0E]/65 transition hover:bg-black/5 hover:text-[#3B1F0E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A44C]"
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <path
            d="m5 5 10 10M15 5 5 15"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </aside>
  );
}
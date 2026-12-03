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
const TRANSITION_MS = 300;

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
  const [isVisible, setIsVisible] = useState(false);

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

    const refreshTimer = window.setInterval(loadOrders, POLL_INTERVAL_MS);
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
    if (dismissed || orders.length === 0) {
      setIsVisible(false);
      return;
    }

    const frame = window.requestAnimationFrame(() => setIsVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, [dismissed, orders.length]);

  useEffect(() => {
    if (dismissed || orders.length < 2) return;

    let transitionTimer: number | undefined;
    const rotationTimer = window.setInterval(() => {
      setIsVisible(false);
      transitionTimer = window.setTimeout(() => {
        setActiveIndex((current) => (current + 1) % orders.length);
        window.requestAnimationFrame(() => setIsVisible(true));
      }, TRANSITION_MS);
    }, ROTATION_INTERVAL_MS);

    return () => {
      window.clearInterval(rotationTimer);
      if (transitionTimer !== undefined) window.clearTimeout(transitionTimer);
    };
  }, [dismissed, orders.length]);

  const order = orders.length > 0 ? orders[activeIndex % orders.length] : null;
  if (!order || now === null || dismissed) return null;

  return (
    <aside
      role="status"
      aria-live="polite"
      className={`fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] left-4 z-[60] flex h-36 w-44 flex-col justify-start gap-3 rounded-2xl border border-[#C9A44C]/55 bg-[#FAF7F2] p-4 text-[#3B1F0E] shadow-[0_12px_35px_rgba(59,31,14,0.24)] transition-all duration-300 ease-out sm:bottom-6 sm:left-6 sm:h-40 sm:w-52 sm:gap-3 sm:p-5 ${
        isVisible
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-3 scale-95 opacity-0"
      }`}
    >
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3B1F0E]/65 sm:text-xs">
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
        </span>
        Live orders
      </div>

      <p className="text-[15px] font-semibold leading-6 sm:text-base sm:leading-7">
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
        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-[#3B1F0E]/65 transition hover:bg-black/5 hover:text-[#3B1F0E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A44C]"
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
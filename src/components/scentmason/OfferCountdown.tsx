"use client";

import { useEffect, useState } from "react";

// One fixed deadline keeps every placement of the countdown synchronized.
export const OFFER_ENDS_AT = "2026-12-08T13:14:34Z";

type OfferCountdownProps = {
  endsAt: string;
  variant?: "light" | "dark";
  className?: string;
};

function formatUnit(value: number) {
  return String(value).padStart(2, "0");
}

export default function OfferCountdown({
  endsAt,
  variant = "dark",
  className = "",
}: OfferCountdownProps) {
  const deadline = Date.parse(endsAt);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);

  useEffect(() => {
    const updateCountdown = () => {
      setSecondsRemaining(
        Number.isFinite(deadline)
          ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
          : 0
      );
    };

    const initialUpdate = window.setTimeout(updateCountdown, 0);
    const interval = window.setInterval(updateCountdown, 1000);

    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(interval);
    };
  }, [deadline]);

  const isExpired = secondsRemaining === 0;
  const hours = secondsRemaining === null ? "--" : formatUnit(Math.floor(secondsRemaining / 3600));
  const minutes = secondsRemaining === null ? "--" : formatUnit(Math.floor((secondsRemaining % 3600) / 60));
  const seconds = secondsRemaining === null ? "--" : formatUnit(secondsRemaining % 60);
  const colorClass =
    variant === "light"
      ? "border-white/70 bg-white text-black"
      : "border-black bg-black text-white";
  const unitClass =
    variant === "light"
      ? "bg-black text-white"
      : "bg-white text-black";

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={
        isExpired
          ? "The offer has ended"
          : `Offer ends in ${hours} hours, ${minutes} minutes, ${seconds} seconds`
      }
      className={`rounded-2xl border-2 px-4 py-4 text-center shadow-[0_12px_30px_rgba(0,0,0,0.2)] sm:px-6 sm:py-5 ${colorClass} ${className}`}
    >
      {isExpired ? (
        <p className="text-base font-black uppercase tracking-wide sm:text-lg">
          This offer has ended.
        </p>
      ) : (
        <>
          <p className="text-xs font-black uppercase tracking-[0.2em] sm:text-sm">
            Offer ends in
          </p>
          <div className="mx-auto mt-3 flex max-w-[360px] items-center justify-center gap-2 sm:gap-3">
            {[
              [hours, "Hours"],
              [minutes, "Minutes"],
              [seconds, "Seconds"],
            ].map(([value, label]) => (
              <div
                key={label}
                className={`min-w-0 flex-1 rounded-xl px-2 py-2.5 sm:px-4 sm:py-3 ${unitClass}`}
              >
                <span className="block text-2xl font-black tabular-nums leading-none sm:text-3xl">
                  {value}
                </span>
                <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.12em] sm:text-[10px]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

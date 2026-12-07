"use client";

import { useEffect, useState } from "react";

const SECONDS_PER_DAY = 24 * 60 * 60;
const NIGERIA_TIME = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

type OfferCountdownProps = {
  className?: string;
};

function formatUnit(value: number) {
  return String(value).padStart(2, "0");
}

function secondsUntilNigeriaMidnight(now: Date) {
  const timeParts = NIGERIA_TIME.formatToParts(now);
  const partValue = (type: "hour" | "minute" | "second") =>
    Number(timeParts.find((part) => part.type === type)?.value ?? 0);
  const elapsedSeconds =
    partValue("hour") * 3600 +
    partValue("minute") * 60 +
    partValue("second") +
    now.getUTCMilliseconds() / 1000;

  return Math.max(0, Math.ceil(SECONDS_PER_DAY - elapsedSeconds));
}

export default function OfferCountdown({ className = "" }: OfferCountdownProps) {
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);

  useEffect(() => {
    const updateCountdown = () => {
      setSecondsRemaining(secondsUntilNigeriaMidnight(new Date()));
    };

    const initialUpdate = window.setTimeout(updateCountdown, 0);
    const interval = window.setInterval(updateCountdown, 1000);

    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(interval);
    };
  }, []);

  const hours = secondsRemaining === null ? "--" : formatUnit(Math.floor(secondsRemaining / 3600));
  const minutes = secondsRemaining === null ? "--" : formatUnit(Math.floor((secondsRemaining % 3600) / 60));
  const seconds = secondsRemaining === null ? "--" : formatUnit(secondsRemaining % 60);

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={`Offer resets at midnight Nigeria time, in ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
      className={`rounded-2xl border-2 border-red-200 bg-gradient-to-br from-red-600 via-red-700 to-red-900 px-4 py-4 text-center text-white shadow-[0_12px_32px_rgba(220,38,38,0.45)] ring-1 ring-red-400/50 sm:px-6 sm:py-5 ${className}`}
    >
      <p className="text-xs font-black uppercase tracking-[0.2em] sm:text-sm">
        Offer resets in
      </p>
      <div className="mx-auto mt-3 flex max-w-[360px] items-center justify-center gap-2 sm:gap-3">
        {[
          [hours, "Hours"],
          [minutes, "Minutes"],
          [seconds, "Seconds"],
        ].map(([value, label]) => (
          <div
            key={label}
            className="min-w-0 flex-1 rounded-xl border border-white/20 bg-red-950/45 px-2 py-2.5 text-white shadow-inner sm:px-4 sm:py-3"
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
    </div>
  );
}

"use client";

import { useSyncExternalStore } from "react";

const DAY = 24 * 3600;
/** Bangladesh is UTC+6 all year. */
const DHAKA_OFFSET = 6 * 3600;

function subscribe(onTick: () => void) {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
}

/** Seconds until midnight in Dhaka, when the day's deals end. */
function getSecondsLeft() {
  return DAY - ((Math.floor(Date.now() / 1000) + DHAKA_OFFSET) % DAY);
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Hours, minutes and seconds left; dashes until the page has loaded. */
export function FlashCountdown({
  className,
  boxClassName,
  lastBoxClassName = boxClassName,
}: {
  className: string;
  boxClassName: string;
  lastBoxClassName?: string;
}) {
  const left = useSyncExternalStore(subscribe, getSecondsLeft, () => null);
  const parts =
    left === null
      ? ["--", "--", "--"]
      : [
          pad(Math.floor(left / 3600)),
          pad(Math.floor((left % 3600) / 60)),
          pad(left % 60),
        ];

  return (
    <div role="timer" className={`flex items-center gap-1 font-mono ${className}`}>
      <span className={boxClassName}>{parts[0]}</span>
      <span>:</span>
      <span className={boxClassName}>{parts[1]}</span>
      <span>:</span>
      <span className={lastBoxClassName}>{parts[2]}</span>
    </div>
  );
}

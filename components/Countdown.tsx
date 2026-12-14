"use client";
import { useEffect, useState } from "react";

export default function Countdown({ endsAt }: { endsAt: string }) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const updateTime = () => {
      const remaining = Math.max(0, new Date(endsAt).getTime() - Date.now());

      setTimeLeft(remaining);
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [endsAt]);

  const totalSeconds = Math.ceil(timeLeft / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    <div className="flex items-center gap-2 font-mono text-xl font-bold tabular-nums text-primary">
      <span>{String(days).padStart(2, "0")}</span>
      <span>:</span>
      <span>{String(hours).padStart(2, "0")}</span>
      <span>:</span>
      <span>{String(minutes).padStart(2, "0")}</span>
      <span>:</span>
      <span>{String(seconds).padStart(2, "0")}</span>
    </div>
  );
}

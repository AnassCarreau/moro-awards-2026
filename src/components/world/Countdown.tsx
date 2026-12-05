"use client";

import { useEffect, useState } from "react";
import { getTimeRemaining } from "@/lib/utils";

const UNITS = [
  ["days", "días"],
  ["hours", "horas"],
  ["minutes", "min"],
  ["seconds", "seg"],
] as const;

export function Countdown({ target }: { target: string }) {
  // null hasta montar: evita que servidor y cliente pinten segundos distintos
  const [t, setT] = useState<ReturnType<typeof getTimeRemaining> | null>(null);

  useEffect(() => {
    const date = new Date(target);
    const tick = () => setT(getTimeRemaining(date));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="flex justify-center gap-1.5 sm:gap-4" role="timer" aria-live="off">
      {UNITS.map(([key, label]) => (
        <div key={key} className="arch thread flex w-[3.9rem] flex-col items-center bg-velvet-950/60 px-1 pb-3 pt-6 sm:w-28 sm:pt-9">
          <span className="font-display text-[2rem] tabular-nums leading-none text-gold-400 sm:text-6xl">
            {t ? String(t[key]).padStart(2, "0") : "··"}
          </span>
          <span className="mt-2 text-[0.65rem] uppercase tracking-[0.12em] text-ivory-300 sm:text-xs">{label}</span>
        </div>
      ))}
    </div>
  );
}

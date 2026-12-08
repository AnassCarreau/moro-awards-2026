"use client";

import { useState, useTransition } from "react";
import { hideCategory, revealCategory, setPhase } from "@/lib/actions/votes";
import { cn } from "@/lib/utils";
import type { Category, EventPhase, Finalist } from "@/types/database";

const PHASES: { value: EventPhase | null; label: string }[] = [
  { value: null, label: "Automática (fechas)" },
  { value: "voting", label: "Votación" },
  { value: "waiting", label: "Esperando gala" },
  { value: "gala", label: "Gala en directo" },
  { value: "results", label: "Resultados" },
];

export function AdminControls({
  phase,
  categories,
}: {
  phase: EventPhase | null;
  categories: (Category & { finalists: Finalist[] })[];
}) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const run = (fn: () => Promise<{ error?: string }>) =>
    start(async () => {
      const r = await fn();
      setMsg(r.error ? `Error: ${r.error}` : "Hecho");
    });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-4xl font-bold text-ivory-50">Panel de gala</h1>
      <p className="mt-2 text-ivory-300">
        Fase actual: <strong className="text-gold-300">{phase}</strong>
      </p>

      <fieldset className="mt-6">
        <legend className="text-sm text-ivory-400">Forzar fase</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {PHASES.map((p) => (
            <button key={p.label} disabled={pending} onClick={() => run(() => setPhase(p.value))} className="btn-line min-h-10 px-4 text-sm">
              {p.label}
            </button>
          ))}
        </div>
      </fieldset>

      <p aria-live="polite" className="mt-4 h-6 text-sm text-gold-300">{pending ? "…" : msg}</p>

      <ul className="mt-4 space-y-3">
        {categories.map((c) => {
          const revealed = c.finalists.some((f) => f.is_revealed);
          const winners = c.finalists.filter((f) => f.final_position === 1).map((f) => f.display_name);
          return (
            <li key={c.id} className={cn("flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4", revealed ? "bg-teal-800" : "bg-velvet-800")}>
              <div>
                <p className="font-semibold text-ivory-50">{c.name}</p>
                <p className="text-sm text-ivory-400">
                  {revealed ? winners.length > 1
                    ? `Revelada · empate, premio compartido: ${winners.join(" y ")}`
                    : `Revelada · ganador: ${winners[0] ?? "—"}` : `${c.finalists.length} finalistas`}
                </p>
              </div>
              {revealed ? (
                <button disabled={pending} onClick={() => run(() => hideCategory(c.id))} className="btn-line min-h-10 px-4 text-sm">
                  Ocultar
                </button>
              ) : (
                <button
                  disabled={pending || !c.finalists.length}
                  onClick={() => confirm(`¿Revelar "${c.name}"?`) && run(() => revealCategory(c.id))}
                  className="btn-gold min-h-10 px-4 text-sm"
                >
                  Revelar
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

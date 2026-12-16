"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { createVote } from "@/lib/actions/votes";
import { Aakad } from "@/components/world/Aakad";
import { FinalistFace } from "@/components/world/FinalistFace";
import { cn, handlesLabel } from "@/lib/utils";
import type { Category, Finalist } from "@/types/database";

interface Props {
  category: Category;
  finalists: Finalist[];
  votedFor: string | null;
  canVote: boolean; // logueado y en fase de votación
}

export function CategoryBallot({ category, finalists, votedFor, canVote }: Props) {
  const [voted, setVoted] = useState(votedFor);
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const locked = !!voted || !canVote;
  const choice = finalists.find((f) => f.id === selected);

  return (
    <section id={category.slug} className="scroll-mt-24 pt-8">
      <div className="sfifa mb-8 opacity-50" aria-hidden />
      <div className="flex items-start gap-3">
        <Aakad filled={!!voted} className="mt-1.5" />
        <div>
          <h2 className="font-display text-2xl font-bold text-ivory-50 sm:text-3xl">{category.name}</h2>
          {category.description && <p className="mt-1 text-ivory-300">{category.description}</p>}
        </div>
      </div>

      <div role="radiogroup" aria-label={category.name} className="mt-6 grid gap-3 sm:grid-cols-2">
        {finalists.map((f) => {
          const isVoted = voted === f.id;
          const isSelected = selected === f.id;
          return (
            <div
              key={f.id}
              className={cn(
                "relative flex min-w-0 items-center gap-4 rounded-2xl p-3 pr-4 transition-colors",
                isVoted ? "bg-gold-500/15 ring-1 ring-gold-500" : isSelected ? "bg-teal-800 ring-1 ring-gold-400" : "bg-velvet-800",
                voted && !isVoted && "opacity-45"
              )}
            >
              <FinalistFace finalist={f} className="h-16 w-14" />
              <div className="min-w-0 flex-1">
                <button
                  role="radio"
                  aria-checked={isSelected || isVoted}
                  aria-label={f.display_handle ? `${f.display_name} (${handlesLabel(f)})` : f.display_name}
                  disabled={locked}
                  onClick={() => {
                    setSelected(f.id);
                    setError(null);
                  }}
                  className="block w-full min-w-0 text-left after:absolute after:inset-0 after:rounded-2xl disabled:cursor-default"
                >
                  <span className="block font-semibold text-ivory-50 [overflow-wrap:anywhere] line-clamp-2">{f.display_name}</span>
                  {f.display_handle && handlesLabel(f) !== f.display_name && <span className="block text-sm text-gold-300">{handlesLabel(f)}</span>}
                </button>
                {f.display_description && <p className="mt-1 line-clamp-3 text-sm text-ivory-300">{f.display_description}</p>}
              </div>
              {f.original_link && (
                <a
                  href={f.original_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 grid h-11 w-11 place-items-center rounded-full text-ivory-400 hover:text-gold-300"
                  aria-label={`Ver original de ${f.display_name}`}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {isVoted && <span className="absolute -top-2 right-3 rounded-full bg-gold-500 px-2 py-0.5 text-xs font-semibold text-velvet-950">Tu voto</span>}
            </div>
          );
        })}
      </div>

      {!voted && canVote && (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            className="btn-gold"
            disabled={!choice || pending}
            onClick={() =>
              start(async () => {
                if (!choice) return;
                const res = await createVote(choice.id, category.id);
                if (res.error) setError(res.error);
                else {
                  setVoted(choice.id);
                  router.refresh(); // actualiza el contador "Has votado en X de N"
                }
              })
            }
          >
            {pending ? "Guardando…" : choice ? `Votar a ${choice.display_name}` : "Elige un finalista"}
          </button>
          <span className="text-sm text-ivory-400">El voto no se puede cambiar.</span>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-rose-400">
          {error}
        </p>
      )}
    </section>
  );
}

"use client";

import { useCallback, useState } from "react";
import { ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { usePolling } from "@/hooks/usePolling";
import { FinalistFace } from "@/components/world/FinalistFace";
import { DISCORD_URL, EDITION, SITE_NAME, SPACE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Category, FinalistWithCategory } from "@/types/database";

type Group = { category: Category; finalists: FinalistWithCategory[]; at: number };

function group(rows: FinalistWithCategory[]): Group[] {
  const map = new Map<number, Group>();
  for (const f of rows) {
    const g = map.get(f.category_id) ?? { category: f.category, finalists: [], at: 0 };
    g.finalists.push(f);
    g.at = Math.max(g.at, new Date(f.revealed_at ?? 0).getTime());
    map.set(f.category_id, g);
  }
  for (const g of map.values()) g.finalists.sort((a, b) => (a.final_position ?? 9) - (b.final_position ?? 9));
  return [...map.values()].sort((a, b) => b.at - a.at); // la última revelada, arriba
}

/** El arco de la amaria: el hilo de oro se cose alrededor del ganador. */
function Amaria({ g }: { g: Group }) {
  const [winner, ...rest] = g.finalists;
  return (
    <article className="relative overflow-hidden rounded-[28px] bg-velvet-800 px-5 pb-10 pt-8 text-center sm:px-10">
      <div className="sfifa absolute inset-x-6 top-4" aria-hidden />
      <h2 className="mt-4 font-display text-3xl font-bold text-ivory-50 sm:text-5xl">{g.category.name}</h2>
      <div className="relative mx-auto mt-8 w-56 sm:w-72">
        {/* misma geometría que el arco de la cara, 12px por fuera; los raíles acaban en su base */}
        <svg viewBox="0 0 248 293" className="pointer-events-none absolute -left-3 -top-3 z-10 w-[calc(100%+1.5rem)] overflow-visible" aria-hidden>
          <path
            d="M1.5 281V124a122.5 122.5 0 0 1 245 0V281"
            pathLength={1}
            strokeDasharray="1"
            fill="none"
            stroke="#d9a441"
            strokeWidth="2.5"
            className="animate-stitch"
          />
        </svg>
        <div className="animate-rise [animation-delay:700ms]">
          <FinalistFace finalist={winner} className="aspect-[5/6] w-full" />
        </div>
        {/* la amaria: plataforma con faldón festoneado y varas para llevar al ganador en alto */}
        <svg viewBox="0 0 320 44" className="relative -mx-12 mt-2 block w-[calc(100%+6rem)] animate-rise [animation-delay:500ms]" aria-hidden>
          <g stroke="#d9a441" strokeWidth="2" strokeLinecap="round" fill="none">
            <path d="M2 10h316" strokeWidth="3" />
            <circle cx="4" cy="10" r="3.5" fill="#3b0d2a" />
            <circle cx="316" cy="10" r="3.5" fill="#3b0d2a" />
          </g>
          <path d="M44 4h232v12H44z" fill="#d9a441" />
          <path d="M44 16h232l-6 10q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0z" fill="#561a3e" stroke="#d9a441" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="animate-rise [animation-delay:1100ms]">
        <p className="mt-6 font-display text-3xl font-bold text-ivory-50 sm:text-4xl">{winner.display_name}</p>
        {winner.display_handle && <p className="text-gold-300">@{winner.display_handle}</p>}
        {winner.display_description && <p className="mx-auto mt-3 max-w-md text-ivory-300">{winner.display_description}</p>}
        {winner.original_link && (
          <a href={winner.original_link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-gold-300 underline">
            Ver original <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
      {rest.length > 0 && (
        <ol className="mx-auto mt-8 flex max-w-md justify-center gap-6 animate-rise [animation-delay:1400ms]">
          {rest.map((f) => (
            <li key={f.id} className="flex w-36 flex-col items-center">
              <FinalistFace finalist={f} className="h-20 w-16" />
              <span className="mt-2 text-xs text-gold-400">{f.final_position}º puesto</span>
              <span className="w-full text-sm text-ivory-100 line-clamp-2">{f.display_name}</span>
            </li>
          ))}
        </ol>
      )}
    </article>
  );
}

function Row({ g }: { g: Group }) {
  const [winner, ...rest] = g.finalists;
  return (
    <article className="flex items-center gap-4 rounded-2xl bg-velvet-800/70 p-4">
      <FinalistFace finalist={winner} className="h-20 w-16" />
      <div className="min-w-0">
        <h3 className="font-display text-lg font-bold text-ivory-50">{g.category.name}</h3>
        <p className="font-semibold text-gold-300 line-clamp-2">{winner.display_name}</p>
        {rest.length > 0 && (
          <p className="text-sm text-ivory-300 line-clamp-2">
            {rest.map((f) => `${f.final_position}º ${f.display_name}`).join(" · ")}
          </p>
        )}
      </div>
    </article>
  );
}

export function GalaLive({ initial, live }: { initial: FinalistWithCategory[]; live: boolean }) {
  const [rows, setRows] = useState(initial);
  const fetcher = useCallback(async () => {
    const { data } = await createClient()
      .from("finalists")
      .select("*, category:categories(*)")
      .eq("is_revealed", true);
    return (data ?? []) as FinalistWithCategory[];
  }, []);
  usePolling({ fetcher, interval: 5000, enabled: live, onNewData: setRows });

  const groups = group(rows);
  const [latest, ...older] = groups;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 font-display text-4xl font-bold text-ivory-50 sm:text-5xl">
            {live ? "La gala" : "Ganadores"}
            {live && (
              <span className="rounded-full bg-rose-400 px-3 py-1 font-sans text-xs [word-spacing:normal] font-semibold uppercase tracking-wider text-velvet-950">
                En directo
              </span>
            )}
          </h1>
          <p className="mt-2 text-ivory-300" aria-live="polite">
            {live ? `${groups.length} ${groups.length === 1 ? "categoría revelada" : "categorías reveladas"} · se actualiza solo` : `${SITE_NAME} ${EDITION}`}
          </p>
        </div>
        {live && (
          <div className="flex flex-wrap gap-2">
            <a href={SPACE_URL} target="_blank" rel="noopener noreferrer" className="btn-gold">
              Escuchar el Space
            </a>
            {DISCORD_URL && (
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn-line">
                Discord
              </a>
            )}
          </div>
        )}
      </div>

      <div className="mt-8">
        {latest ? (
          <Amaria key={latest.category.id} g={latest} />
        ) : (
          <div className="rounded-[28px] bg-velvet-800 px-6 py-16 text-center">
            <div className="arch thread mx-auto h-28 w-24 bg-velvet-950/60" aria-hidden />
            <p className="mt-6 font-display text-2xl text-ivory-50">Todavía no hay ganadores</p>
            <p className="mt-2 text-ivory-300">Deja esta página abierta: aparecerán aquí en cuanto se anuncien.</p>
          </div>
        )}
      </div>

      {older.length > 0 && (
        <div className={cn("mt-10 grid gap-3 sm:grid-cols-2")}>
          {older.map((g) => (
            <Row key={g.category.id} g={g} />
          ))}
        </div>
      )}
    </div>
  );
}

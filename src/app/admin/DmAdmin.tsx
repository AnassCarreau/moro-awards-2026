"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { anonymizeVotes, verifyDmCodes, type DmVerifyResult } from "@/lib/actions/votes";

export type VoteStats = {
  votantes_x: number;
  invitados_verificados: number;
  invitados_pendientes: number;
  votos_totales: number;
  votos_validos: number;
  anonimizado: string | null;
  por_categoria: Record<string, number>;
};

export function DmAdmin({ stats }: { stats: VoteStats | null }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [pending, start] = useTransition();
  const [result, setResult] = useState<DmVerifyResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16">
      <h2 className="font-display text-3xl font-bold text-ivory-50">Votos y verificación por MD</h2>

      {stats ? (
        <>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {(
              [
                ["Votantes con X", stats.votantes_x],
                ["Invitados verificados", stats.invitados_verificados],
                ["Invitados pendientes", stats.invitados_pendientes],
                ["Votos válidos", stats.votos_validos],
                ["Votos totales", stats.votos_totales],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-velvet-800 p-4">
                <dt className="text-sm text-ivory-400">{k}</dt>
                <dd className="font-display text-3xl text-gold-300">{v}</dd>
              </div>
            ))}
          </dl>
          <details className="mt-3 text-ivory-300">
            <summary className="cursor-pointer text-sm text-ivory-400">Votos válidos por categoría</summary>
            <ul className="mt-2 space-y-1 text-sm">
              {Object.entries(stats.por_categoria).map(([name, n]) => (
                <li key={name} className="flex justify-between gap-4">
                  <span>{name}</span>
                  <span className="text-gold-300">{n}</span>
                </li>
              ))}
            </ul>
          </details>
        </>
      ) : (
        <p className="mt-3 text-sm text-rose-400">
          No se pudieron cargar las cifras. ¿Has ejecutado supabase/verificacion-md.sql en el SQL Editor?
        </p>
      )}

      <label htmlFor="dm-codes" className="mt-8 block text-ivory-300">
        Pega los MD recibidos, uno por línea: <code className="text-gold-300">@remitente MORO-XXXXXXXX</code>
      </label>
      <textarea
        id="dm-codes"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={8}
        placeholder={"@pepe MORO-1A2B3C4D\n@ana MORO-9F8E7D6C"}
        className="mt-2 w-full rounded-2xl bg-velvet-950/70 p-4 font-mono text-sm text-ivory-50 placeholder:text-ivory-400/60"
      />
      <button
        className="btn-gold mt-3"
        disabled={pending || !text.trim()}
        onClick={() =>
          start(async () => {
            setError(null);
            setResult(null);
            const r = await verifyDmCodes(text);
            if (r.error) setError(r.error);
            else if (r.result) {
              setResult(r.result);
              setText("");
              router.refresh();
            }
          })
        }
      >
        {pending ? "Validando…" : "Validar códigos"}
      </button>

      <div aria-live="polite" className="mt-4">
        {error && <p className="text-sm text-rose-400">{error}</p>}
        {result && (
          <div className="rounded-2xl bg-velvet-800 p-4 text-sm text-ivory-300">
            <p>
              <strong className="text-gold-300">{result.validados}</strong> validados ·{" "}
              {result.ya_estaban} ya estaban · {result.desconocidos} desconocidos · {result.de_otro} de otro @
            </p>
            {result.problemas.length > 0 && (
              <ul className="mt-2 space-y-1">
                {result.problemas.map((p, i) => (
                  <li key={i}>
                    @{p.handle} {p.code}: {p.motivo}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <AnonymizeBox anonymizedAt={stats?.anonimizado ?? null} />
    </div>
  );
}

function AnonymizeBox({ anonymizedAt }: { anonymizedAt: string | null }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);

  return (
    <section className="mt-12 rounded-2xl bg-velvet-800 p-5">
      <h3 className="font-display text-2xl font-bold text-ivory-50">Anonimizar votos</h3>
      {anonymizedAt ? (
        <p className="mt-2 text-ivory-300">
          Hecho el {new Date(anonymizedAt).toLocaleString("es-ES")}. Ya no existe ningún registro de quién votó qué; la gala usa
          los recuentos guardados.
        </p>
      ) : (
        <>
          <p className="mt-2 text-ivory-300">
            Úsalo con la votación cerrada y <strong>después de validar los últimos MD</strong>. Guarda solo cuántos votos válidos
            tiene cada finalista y borra para siempre qué cuenta votó a quién y los códigos con su @.{" "}
            <strong className="text-rose-400">No se puede deshacer</strong>: después ya no se pueden validar más códigos.
          </p>
          <button
            className="btn-line mt-3"
            disabled={pending}
            onClick={() => {
              if (!confirm("¿Anonimizar? Se borra para siempre quién votó qué y no se podrán validar más códigos.")) return;
              if (prompt('Escribe ANONIMIZAR para confirmar') !== "ANONIMIZAR") return;
              start(async () => {
                const r = await anonymizeVotes();
                if (r.error) setMsg(`Error: ${r.error}`);
                else {
                  setMsg(`Hecho: ${r.result?.votos_validos_guardados} votos válidos guardados, ${r.result?.votos_borrados} votos y ${r.result?.codigos_borrados} códigos borrados.`);
                  router.refresh();
                }
              });
            }}
          >
            {pending ? "Anonimizando…" : "Anonimizar votos"}
          </button>
        </>
      )}
      <p aria-live="polite" className="mt-3 text-sm text-gold-300">{msg}</p>
    </section>
  );
}

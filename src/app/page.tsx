import Link from "next/link";
import { getPhaseInfo, getUser } from "@/lib/data";
import { Countdown } from "@/components/world/Countdown";
import { LoginAsGuest, LoginWithX } from "@/components/layout/AuthButton";
import { EDITION } from "@/lib/site";

export default async function HomePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const [phaseInfo, user, { error }] = await Promise.all([getPhaseInfo(), getUser(), searchParams]);

  return (
    <>
      <section className="relative flex min-h-[calc(100dvh-4.6rem)]">
        {/* panel de terciopelo enmarcado por la sfifa; un nudo cierra cada esquina */}
        <div className="relative flex w-full flex-col items-center justify-center bg-velvet-800 px-10 py-16 text-center">
          <div className="sfifa absolute inset-x-5 top-4" aria-hidden />
          <div className="sfifa absolute inset-x-5 bottom-4" aria-hidden />
          <div className="sfifa-v absolute inset-y-5 left-4" aria-hidden />
          <div className="sfifa-v absolute inset-y-5 right-4" aria-hidden />
          {["left-[11px] top-[11px]", "right-[11px] top-[11px]", "left-[11px] bottom-[11px]", "right-[11px] bottom-[11px]"].map((pos) => (
            <span key={pos} className={`absolute ${pos} h-5 w-5 rounded-full border-2 border-gold-500 bg-velvet-800`} aria-hidden />
          ))}

          {error === "auth" && (
            <p role="alert" className="mb-8 max-w-md rounded-2xl bg-velvet-950/70 px-5 py-4 text-sm text-ivory-100">
              No se pudo completar el inicio de sesión con X. Si estás dentro de la app de X, ábrelo en Safari o
              Chrome (menú ··· → Abrir en el navegador) y vuelve a intentarlo.
            </p>
          )}

          <h1 className="animate-rise font-display text-[clamp(3rem,13vw,7.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em] text-ivory-50">
            Moro TW
            <br />
            Awards
          </h1>
          {/* 2026 bordado: contorno de hilo de oro en puntadas */}
          <svg viewBox="0 0 300 80" className="mt-2 h-[clamp(3.5rem,11vw,6rem)] animate-rise [animation-delay:120ms]" role="img" aria-label={`Edición ${EDITION}`}>
            <text x="150" y="66" textAnchor="middle" className="font-display" fontSize="76" fontWeight="700" letterSpacing="14" fill="#d9a441" fillOpacity="0.18" stroke="#e3b55c" strokeWidth="1.6" strokeDasharray="4 2.5" strokeLinecap="round">
              {EDITION}
            </text>
          </svg>

          {phaseInfo ? (
            <div className="mt-10 w-full animate-rise [animation-delay:240ms]">
              <h2 className="text-base font-medium text-ivory-300 sm:text-lg">{phaseInfo.label}</h2>
              <div className="mt-5">
                {phaseInfo.targetDate ? (
                  <Countdown target={phaseInfo.targetDate} />
                ) : (
                  <p className="font-display text-3xl text-gold-300 sm:text-4xl">
                    {phaseInfo.phase === "gala" ? "Ahora mismo" : "Ya tenemos ganadores"}
                  </p>
                )}
              </div>
              <p className="mx-auto mt-6 max-w-md text-ivory-300">{phaseInfo.description}</p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {phaseInfo.phase === "voting" &&
                  (user ? (
                    <Link href="/votar" className="btn-gold px-8 text-lg">
                      Ir a votar
                    </Link>
                  ) : (
                    <>
                      <LoginAsGuest label="Votar con código por MD" className="btn-gold px-8 text-lg" />
                      <LoginWithX label="Votar con X" className="btn-line" />
                    </>
                  ))}
                {(phaseInfo.phase === "gala" || phaseInfo.phase === "results") && (
                  <Link href="/gala" className="btn-gold px-8 text-lg">
                    {phaseInfo.phase === "gala" ? "Ver la gala en directo" : "Ver los ganadores"}
                  </Link>
                )}
                {phaseInfo.phase === "voting" && (
                  <Link href="/votar" className="btn-line">
                    Ver categorías
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <p className="mt-10 max-w-md text-ivory-300">
              La web todavía no está conectada a su base de datos. Vuelve en un rato.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5">
        <h2 className="font-display text-3xl font-bold text-ivory-50 sm:text-4xl">Cómo va esto</h2>
        <ul className="mt-6 space-y-5 text-lg text-ivory-300">
          {[
            [
              "Demuestras que eres tú.",
              "Mandando un código por MD a la cuenta del evento, o entrando con X. Sin correo: una cuenta, un voto por categoría.",
            ],
            ["Votas en las categorías que quieras.", "No hace falta votar en todas. El voto es definitivo."],
            ["La noche de la gala salen los ganadores.", "Uno a uno y en directo, mientras lo comentamos en el Space."],
          ].map(([a, b]) => (
            <li key={a} className="flex gap-4">
              <span className="arch thread mt-1 h-6 w-5 shrink-0 bg-velvet-800" aria-hidden />
              <p>
                <strong className="font-semibold text-ivory-50">{a}</strong> {b}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

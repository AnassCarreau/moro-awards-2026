import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getPhaseInfo, getUser } from "@/lib/data";
import { CategoryBallot } from "@/components/voting/CategoryBallot";
import { LoginAsGuest, LoginWithX } from "@/components/layout/AuthButton";
import { DmVerify } from "@/components/voting/DmVerify";
import { Aakad } from "@/components/world/Aakad";
import { Notice } from "@/components/world/Notice";
import type { Category, Finalist } from "@/types/database";

export const metadata: Metadata = { title: "Votar" };

type Supabase = Awaited<ReturnType<typeof createClient>>;

async function getDmStatus(supabase: Supabase) {
  const { data: code, error } = await supabase.rpc("my_dm_code");
  if (error || !code) return null;
  const { data } = await supabase.from("dm_codes").select("verified_handle").maybeSingle();
  return { code: code as string, verifiedHandle: (data?.verified_handle as string | null) ?? null };
}

export default async function VotarPage() {
  const [phaseInfo, user] = await Promise.all([getPhaseInfo(), getUser()]);
  if (!phaseInfo) return <Notice title="Algo ha fallado" text="No se pudo cargar la configuración. Recarga en un momento." />;

  if (phaseInfo.phase === "soon")
    return <Notice title="Aún no se vota" text="La votación todavía no ha abierto. Vuelve cuando empiece la cuenta atrás." />;
  if (phaseInfo.phase !== "voting")
    return (
      <Notice
        title="Votación cerrada"
        text={phaseInfo.phase === "results" ? "Gracias por votar. Ya tenemos ganadores." : "Gracias por votar. Los ganadores se revelan en la gala."}
      >
        <Link href="/gala" className="btn-gold">{phaseInfo.phase === "results" ? "Ver los ganadores" : "Ir a la gala"}</Link>
      </Notice>
    );

  const supabase = await createClient();
  const guest = !!user?.is_anonymous;
  const [{ data: categories }, { data: votes }, dm] = await Promise.all([
    supabase
      .from("categories")
      .select("*, finalists(*)")
      .order("display_order", { ascending: false }) // se vota de la última a la primera; la gala revela en orden normal
      .order("display_name", { referencedTable: "finalists" }),
    user ? supabase.from("votes").select("category_id, finalist_id") : Promise.resolve({ data: [] }),
    guest ? getDmStatus(supabase) : Promise.resolve(null),
  ]);

  const list = ((categories ?? []) as (Category & { finalists: Finalist[] })[]).filter((c) => c.finalists.length);
  const votedBy = new Map((votes ?? []).map((v) => [v.category_id, v.finalist_id]));
  if (!list.length) return <Notice title="Sin finalistas todavía" text="Las categorías se están preparando. Vuelve en un rato." />;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-5">
      <h1 className="font-display text-4xl font-bold text-ivory-50 sm:text-5xl">Votación</h1>
      <p className="mt-3 max-w-2xl text-lg text-ivory-300">
        Elige a tu favorito en las categorías que quieras. Un voto por categoría, y es definitivo.
      </p>
      <p className="mt-2 max-w-2xl text-ivory-300">
        Tu voto es secreto: nadie ve a quién votas, solo se publican los resultados en la gala.
      </p>

      {user ? (
        <>
          {dm && <DmVerify code={dm.code} verifiedHandle={dm.verifiedHandle} />}
          <p className="mt-6 text-ivory-300">
            Has votado en <strong className="text-gold-300">{votedBy.size}</strong> de {list.length} categorías.
          </p>
        </>
      ) : (
        <div className="sticky top-[4.75rem] z-30 mt-6 rounded-2xl bg-teal-800 p-4">
          <p className="text-ivory-50">Para votar, elige cómo demostrar que eres tú:</p>
          <div className="mt-3 flex flex-wrap items-start gap-3">
            <LoginAsGuest label="Con un código por MD" className="btn-gold" />
            <LoginWithX label="Entrar con X (más rápido)" className="btn-line" />
          </div>
          <p className="mt-3 text-sm text-ivory-300">
            Con el código no autorizas ninguna app ni das tu correo. Si entras con X, puede salirte un aviso en rojo
            de «desarrollador no verificado» porque la app es nueva: la web solo usa tu @ y tu foto, y no publica
            nada. Si no te fías, vota con el código.
          </p>
        </div>
      )}

      <nav aria-label="Categorías" className="mt-6 flex flex-wrap gap-2">
        {list.map((c) => (
          <a key={c.id} href={`#${c.slug}`} className="flex min-h-10 items-center gap-2 rounded-full bg-velvet-800 px-3 text-sm text-ivory-300 hover:text-ivory-50">
            <Aakad filled={votedBy.has(c.id)} className="h-4 w-4" />
            {c.name}
          </a>
        ))}
      </nav>

      <div className="mt-4">
        {list.map((c) => (
          <CategoryBallot key={c.id} category={c} finalists={c.finalists} votedFor={votedBy.get(c.id) ?? null} canVote={!!user} />
        ))}
      </div>
    </div>
  );
}

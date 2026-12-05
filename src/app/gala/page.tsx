import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getPhaseInfo } from "@/lib/data";
import { GalaLive } from "@/components/gala/GalaLive";
import { Countdown } from "@/components/world/Countdown";
import { Notice } from "@/components/world/Notice";
import type { FinalistWithCategory } from "@/types/database";

export const metadata: Metadata = { title: "Gala" };

export default async function GalaPage() {
  const phaseInfo = await getPhaseInfo();
  if (!phaseInfo) return <Notice title="Algo ha fallado" text="No se pudo cargar la configuración. Recarga en un momento." />;

  if (phaseInfo.phase !== "gala" && phaseInfo.phase !== "results") {
    return (
      <Notice title="La gala aún no ha empezado" text="Los ganadores se revelarán aquí, en directo.">
        {phaseInfo.phase === "waiting" && phaseInfo.targetDate && <Countdown target={phaseInfo.targetDate} />}
      </Notice>
    );
  }

  const supabase = await createClient();
  const { data } = await supabase.from("finalists").select("*, category:categories(*)").eq("is_revealed", true);
  return <GalaLive initial={(data ?? []) as FinalistWithCategory[]} live={phaseInfo.phase === "gala"} />;
}

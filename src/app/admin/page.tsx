import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getPhaseInfo, getUser } from "@/lib/data";
import { Notice } from "@/components/world/Notice";
import { LoginWithX } from "@/components/layout/AuthButton";
import { AdminControls } from "./AdminControls";
import { DmAdmin, type VoteStats } from "./DmAdmin";
import type { Category, Finalist } from "@/types/database";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminPage() {
  const user = await getUser();
  if (!user)
    return (
      <Notice title="Admin" text="Entra con tu cuenta de X de organizador.">
        <LoginWithX />
      </Notice>
    );

  const supabase = await createClient();
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin)
    return (
      <Notice title="Sin acceso" text="Esta cuenta no es admin. Entra con tu X de organizador o añade tu usuario a la tabla admins (ver README).">
        <LoginWithX />
      </Notice>
    );

  const [phaseInfo, { data }, { data: stats }] = await Promise.all([
    getPhaseInfo(),
    supabase.from("categories").select("*, finalists(*)").order("display_order"),
    supabase.rpc("vote_stats"),
  ]);

  return (
    <>
      <AdminControls
        phase={phaseInfo?.phase ?? null}
        categories={(data ?? []) as (Category & { finalists: Finalist[] })[]}
      />
      <DmAdmin stats={(stats as VoteStats | null) ?? null} />
    </>
  );
}

"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { EventPhase } from "@/types/database";

// Las reglas (fase, un voto por categoría, finalista de esa categoría) las impone la BD.
export async function createVote(finalistId: string, categoryId: number) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Entra con X o con un código para votar." };

  const { error } = await supabase
    .from("votes")
    .insert({ finalist_id: finalistId, category_id: categoryId });

  if (error) {
    if (error.code === "23505") return { error: "Ya votaste en esta categoría." };
    if (error.code === "42501") return { error: "La votación está cerrada." };
    if (error.code === "23503") return { error: "Ese finalista no es de esta categoría." };
    console.error("vote insert", error);
    return { error: "No se pudo guardar el voto. Inténtalo otra vez." };
  }
  revalidatePath("/votar");
  return { success: true };
}

async function adminRpc(fn: string, args: Record<string, unknown>) {
  const supabase = await createClient();
  const { error } = await supabase.rpc(fn, args);
  if (error) {
    console.error(fn, error);
    return { error: error.message };
  }
  revalidatePath("/admin");
  revalidatePath("/gala");
  revalidatePath("/");
  return { success: true };
}

/** Extrae pares "@remitente código" de texto pegado (una línea por mensaje). */
export async function verifyDmCodes(text: string) {
  const rows: { handle: string; code: string }[] = [];
  for (const line of text.split(/\r?\n/)) {
    const code = line.match(/MORO-[0-9A-F]{8}/i)?.[0];
    if (!code) continue;
    const rest = line.replace(code, " ");
    const handle = rest.match(/@([A-Za-z0-9_]{1,15})\b/)?.[1] ?? rest.match(/\b([A-Za-z0-9_]{1,15})\b/)?.[1];
    if (handle) rows.push({ handle, code: code.toUpperCase() });
  }
  if (!rows.length) return { error: "No encontré ninguna línea con un @ y un código MORO-XXXXXXXX." };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("verify_dm_codes", { p_rows: rows });
  if (error) {
    console.error("verify_dm_codes", error);
    return { error: error.message };
  }
  revalidatePath("/admin");
  return { success: true, result: data as DmVerifyResult };
}

export type DmVerifyResult = {
  validados: number;
  ya_estaban: number;
  desconocidos: number;
  de_otro: number;
  problemas: { handle: string; code: string; motivo: string }[];
};

/** Guarda solo los recuentos y borra para siempre quién votó qué. Irreversible. */
export async function anonymizeVotes() {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("anonymize_votes");
  if (error) {
    console.error("anonymize_votes", error);
    return { error: error.message };
  }
  revalidatePath("/admin");
  return { success: true, result: data as { votos_validos_guardados: number; votos_borrados: number; codigos_borrados: number } };
}

export async function revealCategory(categoryId: number) {
  return adminRpc("reveal_category", { p_category_id: categoryId });
}
export async function hideCategory(categoryId: number) {
  return adminRpc("hide_category", { p_category_id: categoryId });
}
export async function setPhase(phase: EventPhase | null) {
  return adminRpc("set_phase", { p_phase: phase });
}

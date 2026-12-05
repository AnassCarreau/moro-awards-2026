"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { EventPhase } from "@/types/database";

// Las reglas (fase, un voto por categoría, finalista de esa categoría) las impone la BD.
export async function createVote(finalistId: string, categoryId: number) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Entra con tu cuenta de X para votar." };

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

export async function revealCategory(categoryId: number) {
  return adminRpc("reveal_category", { p_category_id: categoryId });
}
export async function hideCategory(categoryId: number) {
  return adminRpc("hide_category", { p_category_id: categoryId });
}
export async function setPhase(phase: EventPhase | null) {
  return adminRpc("set_phase", { p_phase: phase });
}

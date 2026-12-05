import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { calculatePhase } from "@/lib/phases";
import type { EventConfig } from "@/types/database";

// Una sola lectura de config por request, compartida entre layout y página.
export const getPhaseInfo = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.from("event_config").select("*").eq("id", 1).single<EventConfig>();
  return data ? calculatePhase(data) : null;
});

export const getUser = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user;
});

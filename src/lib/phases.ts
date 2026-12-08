import type { EventConfig, EventPhase } from "@/types/database";

export interface PhaseInfo {
  phase: EventPhase;
  label: string;
  description: string;
  targetDate: string | null; // ISO, serializable para pasar a cliente
}

// Misma lógica que current_phase() en supabase/schema.sql: si cambias una, cambia la otra.
export function getPhase(config: EventConfig, now = new Date()): EventPhase {
  if (config.force_phase) return config.force_phase;
  if (now < new Date(config.voting_start)) return "soon";
  if (now < new Date(config.voting_end)) return "voting";
  if (now < new Date(config.gala_start)) return "waiting";
  return "gala";
}

export function calculatePhase(config: EventConfig, now = new Date()): PhaseInfo {
  const phase = getPhase(config, now);
  const copy: Record<EventPhase, Omit<PhaseInfo, "phase">> = {
    soon: {
      label: "La votación abre en",
      description: "Prepara tus favoritos. Se vota con X o con un código por MD.",
      targetDate: config.voting_start,
    },
    voting: {
      label: "La votación cierra en",
      description: "Vota en las categorías que quieras. Un voto por categoría.",
      targetDate: config.voting_end,
    },
    waiting: {
      label: "La gala empieza en",
      description: "Votación cerrada. Los ganadores se revelan en directo.",
      targetDate: config.gala_start,
    },
    gala: {
      label: "Gala en directo",
      description: "Los ganadores se están revelando ahora mismo.",
      targetDate: null,
    },
    results: {
      label: "Ganadores",
      description: "La edición ha terminado. Gracias por votar.",
      targetDate: null,
    },
  };
  return { phase, ...copy[phase] };
}

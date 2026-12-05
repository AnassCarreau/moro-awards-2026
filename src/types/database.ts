export type EventPhase = "soon" | "voting" | "waiting" | "gala" | "results";

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  display_order: number;
}

export interface Finalist {
  id: string;
  category_id: number;
  display_name: string;
  display_handle: string | null;
  display_description: string | null;
  original_link: string | null;
  avatar_url: string | null;
  final_position: number | null;
  is_revealed: boolean;
  revealed_at: string | null;
}

export interface Vote {
  id: string;
  user_id: string;
  finalist_id: string;
  category_id: number;
}

export interface EventConfig {
  id: number;
  voting_start: string;
  voting_end: string;
  gala_start: string;
  force_phase: EventPhase | null;
}

export interface FinalistWithCategory extends Finalist {
  category: Category;
}

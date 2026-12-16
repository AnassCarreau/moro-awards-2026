import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getTimeRemaining(targetDate: Date) {
  const total = Math.max(0, targetDate.getTime() - Date.now());
  return {
    total,
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

/** display_handle puede traer varios @ separados por coma (parejas y grupos). */
export function handlesOf(f: { display_handle: string | null }): string[] {
  return (f.display_handle ?? "").split(/[,\s]+/).map((h) => h.replace(/^@/, "")).filter(Boolean);
}

/** "@a", "@a y @b" o "@a, @b y @c". */
export function handlesLabel(f: { display_handle: string | null }): string {
  const h = handlesOf(f).map((x) => `@${x}`);
  return h.length > 1 ? `${h.slice(0, -1).join(", ")} y ${h[h.length - 1]}` : h[0] ?? "";
}

export function avatarForHandle(handle: string) {
  return `/avatar/${encodeURIComponent(handle)}`; // ver src/app/avatar/[handle]/route.ts
}

export function avatarFor(f: { avatar_url: string | null; display_handle: string | null }) {
  if (f.avatar_url) return f.avatar_url;
  const [first] = handlesOf(f);
  return first ? avatarForHandle(first) : null;
}

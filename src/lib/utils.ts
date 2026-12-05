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

export function avatarFor(f: { avatar_url: string | null; display_handle: string | null }) {
  if (f.avatar_url) return f.avatar_url;
  if (f.display_handle) return `https://unavatar.io/x/${encodeURIComponent(f.display_handle)}?fallback=false`;
  return null;
}

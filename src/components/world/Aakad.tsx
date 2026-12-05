import { cn } from "@/lib/utils";

/** Botón de nudo (aakad) de los caftanes: marca de selección y de progreso. */
export function Aakad({ filled, className }: { filled?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("h-5 w-5 shrink-0", filled && "animate-knot", className)}>
      {filled ? (
        <circle cx="10" cy="10" r="8" fill="#d9a441" />
      ) : (
        // botón de nudo aún sin abrochar: la bola y su lazo de hilo suelto
        <g fill="none" stroke="#d9a441" strokeWidth="1.4" strokeLinecap="round">
          <circle cx="10" cy="8.5" r="6" />
          <path d="M10 14.5c-2.5 2.5-.5 4.5 1.5 3" strokeOpacity=".7" />
        </g>
      )}
      {filled && (
        <path d="M5 10c2-3 8-3 10 0M5 10c2 3 8 3 10 0M10 4c-2 2-2 10 0 12" fill="none" stroke="#2a0a1d" strokeWidth="1.2" strokeLinecap="round" />
      )}
    </svg>
  );
}

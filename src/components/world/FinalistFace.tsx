"use client";

import { useState } from "react";
import { avatarFor, cn } from "@/lib/utils";
import type { Finalist } from "@/types/database";

/** Avatar dentro de un arco de herradura; iniciales si no hay imagen o falla. */
export function FinalistFace({ finalist, className }: { finalist: Finalist; className?: string }) {
  const [broken, setBroken] = useState(false);
  const src = avatarFor(finalist);
  return (
    <div className={cn("arch relative flex shrink-0 items-center justify-center overflow-hidden bg-teal-800", className)}>
      {src && !broken ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          // un error antes de hidratar no dispara onError: se comprueba al montar
          ref={(img) => { if (img?.complete && img.naturalWidth === 0) setBroken(true); }}
          onError={() => setBroken(true)} className="arch absolute inset-0 h-full w-full object-cover" />
      ) : (
        <span className="font-display text-xl text-gold-300">
          {finalist.display_name.slice(0, 2).toUpperCase()}
        </span>
      )}
      {/* el hilo de oro va encima de la foto (si no, la imagen lo tapa y se ve cuadrada) */}
      <span className="arch thread pointer-events-none absolute inset-0" aria-hidden />
    </div>
  );
}

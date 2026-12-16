"use client";

import { useState } from "react";
import { avatarFor, avatarForHandle, cn, handlesOf } from "@/lib/utils";
import type { Finalist } from "@/types/database";

/** Avatar dentro de un arco de herradura; iniciales si no hay imagen o falla. */
export function FinalistFace({ finalist, className }: { finalist: Finalist; className?: string }) {
  const [broken, setBroken] = useState(false);
  const handles = handlesOf(finalist);
  const src = avatarFor(finalist);
  if (!finalist.avatar_url && handles.length > 1) {
    // parejas y grupos: una foto por persona, repartidas dentro del arco
    const cols = handles.length === 2 ? 2 : Math.ceil(Math.sqrt(handles.length));
    return (
      <div className={cn("arch relative shrink-0 overflow-hidden bg-teal-800", className)}>
        <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {handles.map((h) => <MiniFace key={h} handle={h} />)}
        </div>
        <span className="arch thread pointer-events-none absolute inset-0" aria-hidden />
      </div>
    );
  }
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

function MiniFace({ handle }: { handle: string }) {
  const [broken, setBroken] = useState(false);
  return (
    <div className="relative flex items-center justify-center overflow-hidden bg-teal-800">
      {broken ? (
        <span className="font-display text-xs text-gold-300">{handle.slice(0, 2).toUpperCase()}</span>
      ) : (
        <img
          src={avatarForHandle(handle)}
          alt=""
          loading="lazy"
          ref={(img) => { if (img?.complete && img.naturalWidth === 0) setBroken(true); }}
          onError={() => setBroken(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

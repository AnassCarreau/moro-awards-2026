"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { DM_ACCOUNT } from "@/lib/site";

/** Aviso para invitados: su código y a quién mandarlo. */
export function DmVerify({ code, verifiedHandle }: { code: string; verifiedHandle: string | null }) {
  const [copied, setCopied] = useState(false);

  if (verifiedHandle)
    return (
      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-teal-800 p-4 text-ivory-50">
        <Check className="h-5 w-5 shrink-0 text-gold-300" />
        <p>
          Verificado como <strong className="text-gold-300">@{verifiedHandle}</strong>. Tus votos cuentan.
        </p>
      </div>
    );

  const to = DM_ACCOUNT ? `@${DM_ACCOUNT}` : "la cuenta del evento";
  return (
    <div className="mt-6 rounded-2xl bg-teal-800 p-4 text-ivory-50">
      <p>
        Vota abajo y, para que tus votos cuenten, manda este código por mensaje directo a{" "}
        {DM_ACCOUNT ? (
          <a href={`https://x.com/${DM_ACCOUNT}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-300 underline">
            {to}
          </a>
        ) : (
          to
        )}{" "}
        desde tu cuenta de X:
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <code className="rounded-xl bg-velvet-950/70 px-4 py-2 font-mono text-xl tracking-wider text-gold-300">{code}</code>
        <button
          className="btn-line min-h-10 px-4 text-sm"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {
              /* el código sigue visible para copiarlo a mano */
            }
          }}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copiado" : "Copiar"}
        </button>
      </div>
      <p className="mt-3 text-sm text-ivory-300">
        No pedimos correo ni acceso a tu cuenta. Revisamos los mensajes cada cierto tiempo y, hasta entonces, tus
        votos quedan pendientes. No cierres sesión en este móvil o perderás el código.
      </p>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, MessageSquare } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { XLogo } from "@/components/world/XLogo";

type U = { handle: string | null; avatar: string | null; guest?: boolean } | null;

export function signInWithX(next = window.location.pathname) {
  return createClient().auth.signInWithOAuth({
    provider: "x",
    options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
  });
}

export function LoginWithX({ label = "Entrar con X", className = "btn-gold" }: { label?: string; className?: string }) {
  const [pending, setPending] = useState(false);
  return (
    <button
      className={className}
      disabled={pending}
      onClick={async () => {
        setPending(true);
        const { error } = await signInWithX();
        if (error) setPending(false);
      }}
    >
      <XLogo className="h-4 w-4" />
      {pending ? "Abriendo X…" : label}
    </button>
  );
}

/** Sesión de invitado (anónima): sin X ni correo. Los votos cuentan al verificar el código por MD. */
export function LoginAsGuest({ label = "Votar con código por MD", className = "btn-line", next = "/votar" }: { label?: string; className?: string; next?: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <button
        className={className}
        disabled={pending}
        onClick={async () => {
          setPending(true);
          setError(null);
          const { error } = await createClient().auth.signInAnonymously();
          if (error) {
            setPending(false);
            setError("No se pudo empezar. Inténtalo otra vez en un momento.");
            return;
          }
          router.push(next);
          router.refresh();
        }}
      >
        <MessageSquare className="h-4 w-4" />
        {pending ? "Preparando…" : label}
      </button>
      {error && <span role="alert" className="text-sm text-rose-400">{error}</span>}
    </span>
  );
}

export function AuthButton({ user }: { user: U }) {
  // lleva a /votar, donde se elige entre código por MD y X
  if (!user)
    return (
      <Link href="/votar" className="btn-gold min-h-10 shrink-0 px-4 text-sm">
        Entrar
      </Link>
    );

  return (
    <div className="flex items-center gap-1">
      {user.avatar ? (
        <img src={user.avatar} alt="" className="h-9 w-9 rounded-full ring-1 ring-gold-500/60" />
      ) : null}
      <span className="hidden max-w-[9rem] truncate text-sm text-ivory-300 sm:block">
        {user.guest ? "Invitado" : user.handle ? `@${user.handle}` : "Conectado"}
      </span>
      <button
        onClick={async () => {
          if (
            user.guest &&
            !confirm("Si sales, en este móvil ya no podrás seguir votando con este código. ¿Salir igualmente?")
          )
            return;
          await createClient().auth.signOut();
          // recarga completa: con solo refresh() la cabecera seguía mostrando la sesión
          window.location.reload();
        }}
        className="grid h-11 w-11 place-items-center rounded-full text-ivory-400 hover:text-rose-400"
        aria-label="Cerrar sesión"
        title="Cerrar sesión"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}

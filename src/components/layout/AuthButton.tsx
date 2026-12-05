"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { XLogo } from "@/components/world/XLogo";

type U = { handle: string | null; avatar: string | null } | null;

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

export function AuthButton({ user }: { user: U }) {
  const router = useRouter();
  if (!user) return <LoginWithX label="Entrar" className="btn-gold min-h-10 shrink-0 px-4 text-sm" />;

  return (
    <div className="flex items-center gap-1">
      {user.avatar ? (
        <img src={user.avatar} alt="" className="h-9 w-9 rounded-full ring-1 ring-gold-500/60" />
      ) : null}
      <span className="hidden max-w-[9rem] truncate text-sm text-ivory-300 sm:block">
        {user.handle ? `@${user.handle}` : "Conectado"}
      </span>
      <button
        onClick={async () => {
          await createClient().auth.signOut();
          router.refresh();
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

import Link from "next/link";
import { AuthButton } from "./AuthButton";
import { NavLinks } from "./NavLinks";
import { getPhaseInfo, getUser } from "@/lib/data";
import { EDITION } from "@/lib/site";

export async function Header() {
  const [phaseInfo, user] = await Promise.all([getPhaseInfo(), getUser()]);
  const meta = user?.user_metadata ?? {};

  return (
    <header className="sticky top-0 z-40 bg-velvet-900/95 backdrop-blur supports-[backdrop-filter]:bg-velvet-900/80">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-3 sm:px-5">
        <Link href="/" className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap font-display text-base font-bold tracking-wide text-ivory-50 sm:text-lg">
          MORO TW <span className="hidden text-gold-400 min-[420px]:inline">{EDITION}</span>
        </Link>
        <NavLinks live={phaseInfo?.phase === "gala"} />
        <AuthButton
          user={
            user
              ? {
                  handle: meta.user_name ?? meta.preferred_username ?? meta.name ?? null,
                  avatar: meta.avatar_url ?? meta.picture ?? null,
                  guest: !!user.is_anonymous,
                }
              : null
          }
        />
      </div>
      <div className="sfifa opacity-70" />
    </header>
  );
}

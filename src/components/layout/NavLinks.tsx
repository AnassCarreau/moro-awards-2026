"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/votar", label: "Votar" },
  { href: "/gala", label: "Gala" },
];

export function NavLinks({ live }: { live: boolean }) {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-1" aria-label="Principal">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={cn(
            "relative flex min-h-11 items-center gap-2 rounded-full px-3 text-sm sm:px-4 font-medium transition-colors",
            pathname === item.href ? "bg-gold-500/15 text-gold-300" : "text-ivory-300 hover:text-ivory-50"
          )}
        >
          {item.href === "/gala" && live && (
            <span className="h-2 w-2 rounded-full bg-rose-400 motion-safe:animate-pulse" aria-label="en directo" />
          )}
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

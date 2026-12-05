import type { Metadata, Viewport } from "next";
import { Reem_Kufi, Readex_Pro } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { EDITION, SITE_NAME } from "@/lib/site";

const display = Reem_Kufi({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-display" });
const body = Readex_Pro({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });

const title = `${SITE_NAME} ${EDITION}`;
const description = "Los premios de MoroTwitter. Vota con tu cuenta de X y vive la gala en directo.";

export const metadata: Metadata = {
  title: { default: title, template: `%s · ${title}` },
  description,
  openGraph: { title, description, type: "website", locale: "es_ES" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#2a0a1d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="mt-16">
          <div className="sfifa opacity-60" />
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm text-ivory-400">
            <span>{title} · hecho por y para la comunidad</span>
            <Link href="/privacy" className="underline decoration-gold-500/50 hover:text-gold-300">
              Privacidad
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}

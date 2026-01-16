"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogIn,
  LogOut,
  X,
  Mail,
  ExternalLink,
  ArrowRight,
  AlertTriangle,
  MoreHorizontal,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
// --- LISTA NEGRA SIMPLE ---
const disposableDomains = [
  "yopmail.com",
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
  "sharklasers.com",
  "mailinator.com",
  "getnada.com",
  "dispostable.com",
  "guerrillamail.info",
  "grr.la",
  "guerrillamail.biz",
  "temp-mail.org",
  "temp-mail.ru",
  "throwawaymail.com",
  "maildrop.cc",
];

const isDisposableEmail = (email: string) => {
  if (!email || !email.includes("@")) return false;
  const domain = email.split("@")[1].toLowerCase().trim();
  return disposableDomains.includes(domain);
};
// --------------------------

export function AuthButton() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Estado para detectar navegador integrado (Twitter/Instagram)
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);

  // Estados para Magic Link
  const [email, setEmail] = useState("");
  const [isMagicLinkLoading, setIsMagicLinkLoading] = useState(false);
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    setMounted(true);

    // 1. Detectar navegador integrado (Twitter, IG, etc.)
    if (typeof window !== "undefined") {
      const ua = window.navigator.userAgent.toLowerCase();
      // Detectamos palabras clave comunes de webviews
      const isInApp =
        ua.includes("twitter") ||
        ua.includes("instagram") ||
        ua.includes("fbav") || // Facebook App
        ua.includes("linkedin") ||
        (ua.includes("iphone") && !ua.includes("safari")) || // A veces webviews genéricos en iOS
        ua.includes("wv"); // WebView genérico Android

      // Ojo: Chrome en iOS incluye "safari" en el UA, así que la lógica anterior es simplificada
      // pero efectiva para Twitter/IG que es lo que nos importa.
      if (ua.includes("twitter") || ua.includes("instagram")) {
        setIsInAppBrowser(true);
      }
    }

    // 2. Cargar usuario
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      setIsLoading(false);
    };

    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        setShowModal(false);
        router.refresh();
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth, router]);

  // Opción 1: Google
  const handleGoogleSignIn = async () => {
    // Doble check por seguridad
    if (isInAppBrowser) {
      alert(
        "Por favor, abre esta página en el navegador de tu móvil (Safari o Chrome) para poder entrar con Google."
      );
      return;
    }

    localStorage.setItem("moro-privacy-accepted", "true");
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  // Opción 2: Magic Link
  const handleMagicLinkSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    if (isDisposableEmail(email)) {
      alert(
        "⚠️ Lo sentimos, no se permiten correos temporales. Por favor usa tu email personal."
      );
      return;
    }

    setIsMagicLinkLoading(true);
    localStorage.setItem("moro-privacy-accepted", "true");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setIsMagicLinkLoading(false);
    if (!error) {
      setMagicLinkSent(true);
    } else {
      alert("Error al enviar el correo. Inténtalo de nuevo.");
    }
  };

  const handleLoginClick = () => {
    setShowModal(true);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setMagicLinkSent(false);
    setEmail("");
  };

  if (isLoading) {
    return <div className="w-8 h-8 bg-dark-800 rounded-full animate-pulse" />;
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {user ? (
          <motion.div
            key="user"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2"
          >
            {user.user_metadata.picture ? (
              <img
                src={user.user_metadata.picture}
                alt=""
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-gold-500/50"
              />
            ) : (
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                <span className="text-gold-400 text-xs font-bold">
                  {user.email?.slice(0, 2).toUpperCase()}
                </span>
              </div>
            )}

            <button
              onClick={handleSignOut}
              className="p-1.5 text-dark-400 hover:text-red-400 transition-colors"
              aria-label="Cerrar sesión"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Button
              onClick={handleLoginClick}
              size="sm"
              className="hidden sm:flex"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Entrar
            </Button>
            <button
              onClick={handleLoginClick}
              className="sm:hidden flex items-center gap-1.5 px-3 py-1.5 bg-gold-500 text-dark-900 rounded-lg font-semibold text-sm hover:bg-gold-400 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Entrar</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {showModal && !user && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowModal(false)}
                  className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                <motion.div
                  initial={{ scale: 0.95, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.95, opacity: 0, y: 20 }}
                  className="relative w-full max-w-md bg-dark-900 border border-dark-700 rounded-2xl p-6 shadow-2xl shadow-gold-900/10 overflow-hidden"
                >
                  <button
                    onClick={() => setShowModal(false)}
                    className="absolute top-4 right-4 text-dark-400 hover:text-white transition-colors z-10"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-1">
                      Identifícate
                    </h3>
                    <p className="text-dark-400 text-sm">
                      Elige cómo quieres participar
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* --- AVISO NAVEGADOR INTEGRADO (TWITTER/IG) --- */}
                    {isInAppBrowser && (
                      <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl mb-4 text-left">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="w-6 h-6 text-orange-400 shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-orange-400 font-bold text-sm mb-1">
                              Navegador no compatible
                            </h4>
                            <p className="text-orange-200 text-xs leading-relaxed">
                              Google bloquea el inicio de sesión desde
                              Twitter/Instagram por seguridad.
                            </p>
                            <div className="mt-3 flex items-center gap-2 text-xs text-white bg-dark-800/50 p-2 rounded border border-orange-500/20">
                              <MoreHorizontal className="w-4 h-4" />
                              <span>
                                Pulsa los 3 puntos y elige{" "}
                                <strong>"Abrir en el navegador"</strong>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* OPCIÓN 1: GOOGLE (Desactivado si es Twitter/IG) */}
                    <Button
                      onClick={handleGoogleSignIn}
                      disabled={isInAppBrowser}
                      className={`w-full py-4 relative group overflow-hidden border-none text-dark-900
                      ${
                        isInAppBrowser
                          ? "bg-gray-400 opacity-50 cursor-not-allowed"
                          : "bg-white hover:bg-gray-100"
                      }
                    `}
                    >
                      <div className="flex items-center justify-center gap-3">
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                          <path
                            fill="currentColor"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="currentColor"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="currentColor"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z"
                          />
                          <path
                            fill="currentColor"
                            d="M12 4.63c1.69 0 3.26.58 4.54 1.81l3.42-3.42C17.46.97 14.97 0 12 0 7.7 0 3.99 2.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          />
                        </svg>
                        {isInAppBrowser
                          ? "No disponible aquí"
                          : "Entrar con Google"}
                      </div>
                    </Button>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-dark-700" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-dark-900 px-2 text-dark-400">
                          O usa tu email
                        </span>
                      </div>
                    </div>

                    {/* OPCIÓN 2: MAGIC LINK */}
                    {magicLinkSent ? (
                      <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-center">
                        <Mail className="w-8 h-8 text-green-400 mx-auto mb-2" />
                        <p className="text-white font-medium">
                          ¡Enlace enviado!
                        </p>
                        <p className="text-sm text-dark-300 mt-1">
                          Revisa tu correo para entrar
                        </p>
                        <button
                          onClick={() => setMagicLinkSent(false)}
                          className="text-xs text-gold-400 underline mt-2"
                        >
                          Intentar con otro correo
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={handleMagicLinkSignIn}
                        className="space-y-2"
                      >
                        <div className="flex gap-2">
                          <Input
                            type="email"
                            placeholder="tu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-dark-800 border-dark-600 focus:border-gold-500"
                            required
                          />
                          <Button
                            type="submit"
                            disabled={isMagicLinkLoading}
                            className="shrink-0"
                          >
                            {isMagicLinkLoading ? (
                              "..."
                            ) : (
                              <ArrowRight className="w-5 h-5" />
                            )}
                          </Button>
                        </div>
                        <p className="text-xs text-center text-dark-500">
                          Te enviaremos un enlace mágico (sin contraseña)
                        </p>
                      </form>
                    )}

                    <div className="relative pt-2">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-dark-700" />
                      </div>
                    </div>

                    {/* OPCIÓN 3: TALLY */}
                    <a
                      href="https://tally.so/r/447pWk"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowModal(false)}
                      className="flex items-center justify-center gap-2 w-full p-3 rounded-xl border border-dark-600 hover:border-gold-500/50 hover:bg-dark-800 transition-all text-dark-300 hover:text-gold-400 group"
                    >
                      <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="font-medium text-sm">
                        Votar sin correo
                      </span>
                    </a>

                    <p className="text-xs text-dark-500 text-center pt-2">
                      Al continuar con email o google, aceptas la{" "}
                      <Link
                        href="/privacy"
                        onClick={() => setShowModal(false)}
                        className="text-gold-400 hover:underline"
                      >
                        política de privacidad
                      </Link>
                      .
                    </p>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

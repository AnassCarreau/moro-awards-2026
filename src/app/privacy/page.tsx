import type { Metadata } from "next";
import { CONTACT_EMAIL, EDITION, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Privacidad" };

const sections: [string, React.ReactNode][] = [
  [
    "Qué datos usamos",
    <>
      Al entrar con X recibimos de X tu identificador de cuenta, tu @, tu nombre visible y tu foto de perfil. No
      pedimos contraseña (el login lo hace X) ni publicamos nada en tu nombre. Si votas con código, no recibimos
      nada de X: solo guardamos el código y, al validarlo, el @ desde el que nos lo mandaste por MD.
    </>,
  ],
  [
    "Para qué",
    <>
      Solo para garantizar que cada cuenta vota una vez por categoría. Tus votos guardan tu identificador interno y
      el finalista elegido.
    </>,
  ],
  [
    "Quién ve tus votos",
    <>
      Nadie más que tú desde la web: la base de datos impide que otros usuarios o visitantes lean votos ajenos. Lo
      único que se publica es el podio final de cada categoría. La organización no consulta votos individuales.
    </>,
  ],
  [
    "Dónde se guardan",
    <>
      En Supabase (base de datos y autenticación) y la web se sirve desde Vercel. Usamos solo las cookies
      necesarias para mantener tu sesión; nada de publicidad ni analítica de terceros.
    </>,
  ],
  [
    "Borrar tus datos",
    <>
      Escribe a <a className="text-gold-300 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> desde
      cualquier medio indicando tu @ y borramos tu cuenta y tus votos. También puedes revocar el acceso de la app en
      X → Configuración → Seguridad → Apps conectadas.
    </>,
  ],
];

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-12">
      <h1 className="font-display text-4xl font-bold text-ivory-50">Privacidad</h1>
      <p className="mt-2 text-ivory-400">
        {SITE_NAME} {EDITION} · actualizado en diciembre de 2026
      </p>
      <div className="mt-10 space-y-8 text-lg leading-relaxed text-ivory-300">
        {sections.map(([title, body]) => (
          <section key={title}>
            <h2 className="font-display text-2xl font-bold text-ivory-50">{title}</h2>
            <p className="mt-2">{body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}

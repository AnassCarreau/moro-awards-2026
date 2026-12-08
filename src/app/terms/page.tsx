import type { Metadata } from "next";
import { CONTACT_EMAIL, EDITION, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Términos de servicio" };

const sections: [string, React.ReactNode][] = [
  [
    "Qué es esto",
    <>
      {SITE_NAME} {EDITION} es una votación entre la comunidad de MoroTwitter. Entras con tu cuenta de X (o con
      un código que mandas por MD a la cuenta del evento), votas a tus finalistas favoritos y, el día de la gala, se revelan los ganadores en directo.
    </>,
  ],
  [
    "Cómo se vota",
    <>
      Cada cuenta de X puede votar una vez por categoría (si votas por las dos vías, cuenta el voto hecho con X), solo mientras la votación está abierta. Una vez emitido,
      el voto no se puede cambiar desde la web.
    </>,
  ],
  [
    "Uso justo",
    <>
      Está prohibido votar con cuentas falsas o automatizadas, o intentar manipular el recuento. Podemos anular votos
      o bloquear cuentas que lo hagan.
    </>,
  ],
  [
    "Resultados",
    <>
      El podio de cada categoría se calcula con los votos recibidos y se publica durante la gala. La decisión de la
      organización sobre los resultados es definitiva.
    </>,
  ],
  [
    "Sin garantías",
    <>
      Es un proyecto de la comunidad, sin ánimo de lucro. La web se ofrece tal cual, puede tener interrupciones y no
      está afiliada a X Corp.
    </>,
  ],
  [
    "Contacto",
    <>
      Para cualquier duda o para borrar tus datos, escribe a{" "}
      <a className="text-gold-300 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Más información
      sobre tus datos en la página de privacidad.
    </>,
  ],
];

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-12">
      <h1 className="font-display text-4xl font-bold text-ivory-50">Términos de servicio</h1>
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

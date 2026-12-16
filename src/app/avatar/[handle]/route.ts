// Foto de perfil de X servida desde nuestro dominio y cacheada en la CDN de Vercel.
// Sin esto cada visitante pide ~60 fotos a unavatar y su límite gratis (por IP) corta a mitad de página.
// Así las fuentes reciben una petición por @ y semana, no una por visitante.
// Ninguna fuente gratis cubre todas las cuentas: se prueba fxtwitter y, si no, unavatar.

const HANDLE = /^[A-Za-z0-9_]{1,15}$/;

async function image(url: string) {
  const res = await fetch(url, { cache: "no-store" });
  const type = res.headers.get("content-type") ?? "";
  return res.ok && type.startsWith("image/") ? res : null;
}

async function fromFxtwitter(handle: string) {
  const res = await fetch(`https://api.fxtwitter.com/${handle}`, { cache: "no-store" });
  if (!res.ok) return null;
  const url: unknown = (await res.json())?.user?.avatar_url;
  if (typeof url !== "string" || !url.startsWith("https://pbs.twimg.com/")) return null;
  return image(url.replace("_normal.", "_400x400."));
}

async function fromUnavatar(handle: string) {
  return image(`https://unavatar.io/x/${handle}?fallback=false`);
}

export async function GET(_req: Request, { params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  if (!HANDLE.test(handle)) return new Response(null, { status: 400 });

  for (const source of [fromFxtwitter, fromUnavatar]) {
    try {
      const res = await source(handle);
      if (res)
        return new Response(res.body, {
          headers: {
            "content-type": res.headers.get("content-type")!,
            // navegador 1 día; CDN 1 semana y, si caduca, sigue sirviendo la vieja mientras refresca
            "cache-control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800",
          },
        });
    } catch {
      // fuente caída: prueba la siguiente
    }
  }
  // sin foto: poco caché para reintentar pronto; la web pinta las iniciales
  return new Response(null, { status: 404, headers: { "cache-control": "public, max-age=60, s-maxage=300" } });
}

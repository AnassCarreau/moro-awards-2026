import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // Si hay un parámetro "next" (como /votar), lo usamos. Si no, a la home.
  const next = searchParams.get("next") ?? "/";

  if (code) {
    const cookieStore = cookies();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          // Aquí usamos el tipo correcto para que no falle el build
          setAll(
            cookiesToSet: {
              name: string;
              value: string;
              options: CookieOptions;
            }[]
          ) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options)
              );
            } catch {
              // A veces esto salta en modo dev, pero la cookie se guarda igual
            }
          },
        },
      }
    );

    // CANJEAMOS EL CÓDIGO POR LA SESIÓN
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // ÉXITO: Te manda a la web ya logueado
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // ERROR: Código inválido o expirado
  return NextResponse.redirect(`${origin}/?error=auth`);
}

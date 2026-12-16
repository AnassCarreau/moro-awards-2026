# Moro TW Awards 2026

Los premios de MoroTwitter: votación con cuenta de X y gala con revelación en directo.

**Stack:** Next.js 15 (App Router, Server Actions) · React 19 · Tailwind · Supabase (Postgres + Auth con X) · Vercel.

## Fases

`soon` (antes de abrir) → `voting` → `waiting` (votación cerrada, cuenta atrás a la gala) → `gala` (revelación en directo) → `results`.
Van solas por fechas (`event_config`) y puedes forzarlas desde `/admin`. `results` solo se activa a mano al terminar la gala.

## Puesta en marcha (una vez)

1. **Supabase:** crea un proyecto nuevo. SQL Editor → pega `supabase/schema.sql` → Run. Ajusta las fechas del `insert into event_config` antes.
2. **App de X:** en [developer.x.com](https://developer.x.com) crea una app con *User authentication* OAuth 2.0 (tipo *Web App*), permisos de lectura.
   - Callback URI: `https://TU-PROYECTO.supabase.co/auth/v1/callback`
   - Website: tu dominio de Vercel.
3. **Supabase → Authentication → Providers → X / Twitter (OAuth 2.0):** actívalo y pega el Client ID y Client Secret de X.
4. **Supabase → Authentication → URL Configuration:**
   - Site URL: `https://tu-dominio.vercel.app`
   - Redirect URLs: `https://tu-dominio.vercel.app/auth/callback` y `http://localhost:3000/auth/callback`
     (si falta, Supabase ignora el `redirectTo` en silencio).
5. **Vercel:** importa el repo y añade las variables de `.env.example`.
6. **Hazte admin:** entra una vez en la web con tu X y ejecuta en el SQL Editor:
   ```sql
   insert into admins (user_id)
   select id from auth.users where raw_user_meta_data->>'user_name' = 'TU_HANDLE';
   ```
7. **Categorías y finalistas:** cárgalos desde Table Editor (`categories`, luego `finalists`) o con SQL (hay un ejemplo al final de `schema.sql`). `display_handle` es el @ sin arroba; `avatar_url` es opcional y sustituye al avatar automático.

8. **Votar con código por MD (sin "Entrar con X"):** SQL Editor → pega `supabase/verificacion-md.sql` → Run. En Authentication → Sign In / Providers activa *Allow anonymous sign-ins*. En Vercel añade `NEXT_PUBLIC_DM_ACCOUNT` con el @ (sin arroba) de la cuenta que recibe los códigos. Los invitados votan con una sesión anónima y un código `MORO-XXXXXXXX`; pega en `/admin` las líneas `@remitente código` de los MD recibidos para validarlos. Solo cuentan votos de X o de invitados verificados, uno por @ y categoría (gana el de X).

9. **Anonimizar al cerrar:** SQL Editor → pega `supabase/anonimizar.sql` → Run. Con la votación cerrada y los últimos MD validados, `/admin` → "Anonimizar votos" guarda solo el recuento por finalista y borra para siempre quién votó qué (y los códigos). La gala revela con esos recuentos. Irreversible.

**Antes de anunciarlo:** prueba el login desde dentro de la app de X en iOS y en Android (el navegador interno a veces pierde la cookie del login; si pasa, la web muestra cómo abrirla en Safari/Chrome).

## Durante la gala

`/admin` → "Gala en directo" → "Revelar" en cada categoría. El podio (top 3) se calcula en la base de datos en ese momento; `/gala` se actualiza sola cada 5 s. "Ocultar" deshace una revelación. Al acabar: "Resultados".

## Seguridad

Todo lo impone la base de datos (RLS), no la web: un voto por cuenta y categoría, solo en fase de votación, el finalista debe ser de esa categoría, nadie puede leer votos ajenos y los recuentos solo existen dentro de `reveal_category()`, que solo pueden ejecutar los admins.

## Desarrollo

```bash
cp .env.example .env.local   # rellena con tu proyecto
npm install
npm run dev
npx tsx src/lib/phases.test.ts   # test de fases
npm test                          # E2E con Playwright
```

Test de la base de datos (necesita Docker):
```bash
docker run -d --name moropg -e POSTGRES_PASSWORD=x postgres:16-alpine
docker cp supabase/test/auth-stub.sql moropg:/s.sql; docker cp supabase/schema.sql moropg:/schema.sql; docker cp supabase/test/rls.sql moropg:/t.sql
docker exec moropg sh -c 'psql -U postgres -q -f /s.sql && psql -U postgres -q -f /schema.sql && psql -U postgres -f /t.sql'
# verificación por MD (después de lo anterior)
docker cp supabase/verificacion-md.sql moropg:/md.sql; docker cp supabase/test/dm.sql moropg:/dm.sql
docker exec moropg sh -c 'psql -U postgres -q -f /md.sql && psql -U postgres -f /dm.sql'
```

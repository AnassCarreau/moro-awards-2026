# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
La comunidad hispanohablante de "MoroTwitter" (diáspora marroquí/magrebí en España en X). Llegan casi siempre desde un tweet, en el móvil, a menudo dentro del navegador integrado de la app de X. Su tarea: entrar con su cuenta de X y votar en las categorías que quieran (no tienen que votar en todas).

Segunda audiencia: el organizador (una sola persona) que durante la gala en directo revela ganadores categoría a categoría mientras la comunidad sigue el Space de X y Discord.

## Product Purpose
Premios anuales de la comunidad, edición 2026. Dos fases: votación y revelación en directo (gala). Éxito: mucha gente vota sin fricción, un voto por cuenta de X y categoría, y la gala se vive en directo con los resultados apareciendo en tiempo real.

## Positioning
Los premios los decide la propia comunidad, con identidad real de X (no emails desechables, no formularios anónimos).

## Operating Context
- Difusión: tweets y Space de X; Discord de la comunidad durante la gala.
- Gala: el organizador revela desde /admin; los asistentes tienen /gala abierto en el móvil mientras escuchan el Space.

## Capabilities and Constraints
- Login exclusivamente con X (Supabase Auth, proveedor X OAuth 2.0).
- Fases: votación → espera de gala → gala en directo → resultados. No hay nominaciones ni curación este año: los finalistas los carga el organizador.
- Un voto por cuenta y categoría; los votos no se pueden cambiar.
- Recuentos de votos nunca visibles al público hasta la revelación.
- Stack: Next.js en Vercel + Supabase (Postgres + Auth).
- Idioma: español.

## Brand Commitments
Nombre: "Moro TW Awards". Tono cercano y de comunidad, con humor de Twitter; nada corporativo.

## Evidence on Hand
No hay logos, fotos ni assets propios en el repo. Avatares de finalistas vía unavatar.io a partir del @ de X. Categorías y finalistas 2026 aún no definidos: no inventarlos como reales.

## Product Principles
1. Votar debe llevar segundos en un móvil.
2. Identidad real de X o nada: la legitimidad del premio depende de ello.
3. La gala es el momento: la revelación tiene que sentirse como un evento en directo.
4. Nada de resultados filtrados antes de tiempo.

## Accessibility & Inclusion
Uso mayoritario en móvil y en webviews de X; contraste AA y objetivos táctiles amplios.

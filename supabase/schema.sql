-- Moro TW Awards — esquema completo.
-- Pégalo entero en Supabase → SQL Editor → Run (en un proyecto nuevo).
-- Seguridad: todo pasa por RLS. Los votos nunca son legibles por otros usuarios
-- y el recuento solo se calcula dentro de reveal_category().

-- ───────────── Tablas ─────────────

create table public.event_config (
  id int primary key default 1 check (id = 1),
  voting_start timestamptz not null,
  voting_end timestamptz not null,
  gala_start timestamptz not null,
  -- null = automático por fechas. Si no, fuerza la fase.
  force_phase text check (force_phase in ('soon', 'voting', 'waiting', 'gala', 'results')),
  check (voting_start < voting_end and voting_end <= gala_start)
);

create table public.categories (
  id serial primary key,
  name text not null,
  slug text not null unique,
  description text,
  display_order int not null default 0
);

create table public.finalists (
  id uuid primary key default gen_random_uuid(),
  category_id int not null references public.categories (id) on delete cascade,
  display_name text not null,
  display_handle text,          -- @ de X sin la arroba
  display_description text,
  original_link text,
  avatar_url text,              -- opcional: sobrescribe el avatar automático
  final_position int check (final_position between 1 and 3),
  is_revealed boolean not null default false,
  revealed_at timestamptz,
  unique (id, category_id)
);
create index on public.finalists (category_id);

create table public.votes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  finalist_id uuid not null,
  category_id int not null,
  created_at timestamptz not null default now(),
  unique (user_id, category_id),  -- un voto por cuenta y categoría
  -- el finalista tiene que pertenecer a la categoría votada
  foreign key (finalist_id, category_id) references public.finalists (id, category_id) on delete cascade
);
create index on public.votes (finalist_id);

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- ───────────── Funciones ─────────────

create or replace function public.current_phase()
returns text language sql stable set search_path = public as $$
  select coalesce(
    force_phase,
    case
      when now() < voting_start then 'soon'
      when now() < voting_end then 'voting'
      when now() < gala_start then 'waiting'
      else 'gala'
    end)
  from event_config where id = 1
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid())
$$;

-- Calcula el podio con los votos y lo hace público.
create or replace function public.reveal_category(p_category_id int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'solo admins'; end if;

  with ranked as (
    select f.id,
           row_number() over (order by count(v.id) desc, f.display_name, f.id) as rn
    from finalists f
    left join votes v on v.finalist_id = f.id
    where f.category_id = p_category_id
    group by f.id
  )
  update finalists f
     set final_position = case when r.rn <= 3 then r.rn end,
         is_revealed = r.rn <= 3,
         revealed_at = case when r.rn <= 3 then now() end
    from ranked r
   where f.id = r.id;
end $$;

-- Deshace una revelación (por si te equivocas de categoría en directo).
create or replace function public.hide_category(p_category_id int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'solo admins'; end if;
  update finalists set final_position = null, is_revealed = false, revealed_at = null
   where category_id = p_category_id;
end $$;

-- Cambia la fase a mano desde /admin (null = automático por fechas).
create or replace function public.set_phase(p_phase text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'solo admins'; end if;
  update event_config set force_phase = p_phase where id = 1;
end $$;

revoke execute on function public.reveal_category(int), public.hide_category(int), public.set_phase(text)
  from public, anon;
grant execute on function public.reveal_category(int), public.hide_category(int), public.set_phase(text)
  to authenticated;

-- ───────────── RLS ─────────────

alter table public.event_config enable row level security;
alter table public.categories enable row level security;
alter table public.finalists enable row level security;
alter table public.votes enable row level security;
alter table public.admins enable row level security; -- sin políticas: nadie la lee desde la API

create policy "config pública" on public.event_config for select using (true);
create policy "categorías públicas" on public.categories for select using (true);
create policy "finalistas públicos" on public.finalists for select using (true);

create policy "ver mis votos" on public.votes for select to authenticated
  using (user_id = auth.uid());
create policy "votar en fase de votación" on public.votes for insert to authenticated
  with check (user_id = auth.uid() and public.current_phase() = 'voting');
-- sin update/delete: el voto es definitivo

-- Permisos explícitos: funciona aunque desactives "Grant API access to new tables automatically".
grant select on public.event_config, public.categories, public.finalists to anon, authenticated;
grant select, insert on public.votes to authenticated;
grant execute on function public.current_phase(), public.is_admin() to anon, authenticated;

-- ───────────── Datos iniciales ─────────────
-- Cambia las fechas (hora peninsular = +01:00 en invierno).
insert into public.event_config (voting_start, voting_end, gala_start)
values ('2026-12-15 20:00+01', '2026-12-28 23:59+01', '2026-12-30 21:00+01');

-- Ejemplo de categorías y finalistas (borra o adapta):
-- insert into public.categories (name, slug, description, display_order) values
--   ('Tuitero del año', 'tuitero-del-ano', 'La cuenta que más ha dado de qué hablar', 1);
-- insert into public.finalists (category_id, display_name, display_handle) values
--   (1, 'Nombre', 'handle_sin_arroba');

-- Hazte admin DESPUÉS de entrar una vez en la web con tu X:
-- insert into public.admins (user_id)
--   select id from auth.users where raw_user_meta_data->>'user_name' = 'TU_HANDLE';

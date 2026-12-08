-- Moro TW Awards — votar sin "Entrar con X" (código por mensaje directo).
-- Pégalo en Supabase → SQL Editor → Run DESPUÉS de schema.sql. Se puede ejecutar más de una vez.
--
-- Cómo funciona:
--   1. El votante entra como invitado (inicio de sesión anónimo de Supabase: sin correo ni datos).
--   2. La web le da un código (MORO-XXXXXXXX) y vota como cualquiera.
--   3. Manda el código por MD a la cuenta del evento.
--   4. Un admin pega en /admin la lista "@remitente código" y verify_dm_codes() valida esas sesiones.
--   5. reveal_category() solo cuenta votos de cuentas de X o de invitados verificados,
--      y como mucho uno por @ y categoría (gana el de "Entrar con X"; si no, el más antiguo).

create table if not exists public.dm_codes (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  code text not null unique,
  verified_handle text,          -- @ del remitente, sin arroba y en minúsculas
  verified_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists dm_codes_handle_idx on public.dm_codes (verified_handle);

alter table public.dm_codes enable row level security;
drop policy if exists "ver mi código" on public.dm_codes;
create policy "ver mi código" on public.dm_codes for select to authenticated using (user_id = auth.uid());
grant select on public.dm_codes to authenticated;

-- Devuelve (y crea la primera vez) el código de la sesión actual.
create or replace function public.my_dm_code()
returns text language plpgsql security definer set search_path = public as $$
declare c text;
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  select code into c from dm_codes where user_id = auth.uid();
  if c is not null then return c; end if;
  loop
    c := 'MORO-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
    begin
      insert into dm_codes (user_id, code) values (auth.uid(), c);
      return c;
    exception when unique_violation then
      select code into c from dm_codes where user_id = auth.uid();
      if c is not null then return c; end if; -- otra pestaña lo creó a la vez
    end;
  end loop;
end $$;

-- ¿Esta cuenta entró con X? (no basta con "no anónima": el registro por correo también crea usuarios)
create or replace function public.is_x_user(u auth.users)
returns boolean language sql immutable set search_path = public as $$
  select not coalesce(u.is_anonymous, false) and coalesce(u.raw_app_meta_data->'providers' ? 'x', false)
$$;

-- Votos que cuentan: uno por persona (@) y categoría. Los de cuentas que no son de X
-- ni invitados verificados (p. ej. registradas con correo) no cuentan.
create or replace function public.valid_votes()
returns table (vote_id uuid, finalist_id uuid, category_id int, via_x boolean)
language sql stable security definer set search_path = public as $$
  with v as (
    select v.id, v.finalist_id, v.category_id, v.created_at, v.user_id,
           is_x_user(u) as via_x,
           case when is_x_user(u)
                then lower(u.raw_user_meta_data->>'user_name')
                when coalesce(u.is_anonymous, false) then d.verified_handle end as who
      from votes v
      join auth.users u on u.id = v.user_id
      left join dm_codes d on d.user_id = v.user_id
  )
  select distinct on (category_id, coalesce(who, user_id::text)) id, finalist_id, category_id, via_x
    from v
   where via_x or who is not null
   order by category_id, coalesce(who, user_id::text), via_x desc, created_at
$$;
revoke execute on function public.valid_votes() from public, anon, authenticated;

-- El podio solo cuenta votos válidos y un finalista sin votos no sube.
-- Empate = premio compartido: mismo puesto para los empatados (1, 1, 3...), con rank().
create or replace function public.reveal_category(p_category_id int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'solo admins'; end if;

  with ranked as (
    select f.id,
           count(vv.vote_id) > 0 as has_votes,
           rank() over (order by count(vv.vote_id) desc) as rn
    from finalists f
    left join valid_votes() vv on vv.finalist_id = f.id
    where f.category_id = p_category_id
    group by f.id
  )
  update finalists f
     set final_position = case when r.rn <= 3 and r.has_votes then r.rn end,
         is_revealed = r.rn <= 3 and r.has_votes,
         revealed_at = case when r.rn <= 3 and r.has_votes then now() end
    from ranked r
   where f.id = r.id;
end $$;

-- Valida códigos recibidos por MD. p_rows: [{"handle": "@pepe", "code": "MORO-1A2B3C4D"}, ...]
create or replace function public.verify_dm_codes(p_rows jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r jsonb;
  h text;
  c text;
  row_ dm_codes%rowtype;
  ok int := 0; same int := 0; unknown int := 0; taken int := 0;
  problems jsonb := '[]'::jsonb;
begin
  if not is_admin() then raise exception 'solo admins'; end if;

  for r in select * from jsonb_array_elements(coalesce(p_rows, '[]'::jsonb)) loop
    h := lower(regexp_replace(trim(coalesce(r->>'handle', '')), '^@', ''));
    c := upper(trim(coalesce(r->>'code', '')));
    if h !~ '^[a-z0-9_]{1,15}$' or c = '' then
      unknown := unknown + 1;
      problems := problems || jsonb_build_object('handle', h, 'code', c, 'motivo', 'formato no válido');
      continue;
    end if;

    select * into row_ from dm_codes where code = c;
    if not found then
      unknown := unknown + 1;
      problems := problems || jsonb_build_object('handle', h, 'code', c, 'motivo', 'código no existe');
    elsif row_.verified_handle is null then
      update dm_codes set verified_handle = h, verified_at = now() where code = c;
      ok := ok + 1;
    elsif row_.verified_handle = h then
      same := same + 1;
    else
      taken := taken + 1;
      problems := problems || jsonb_build_object('handle', h, 'code', c,
        'motivo', 'código ya validado por @' || row_.verified_handle);
    end if;
  end loop;

  return jsonb_build_object('validados', ok, 'ya_estaban', same, 'desconocidos', unknown,
                            'de_otro', taken, 'problemas', problems);
end $$;

-- Cifras para /admin (sin ver quién votó qué).
create or replace function public.vote_stats()
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'solo admins'; end if;
  return jsonb_build_object(
    'votantes_x', (select count(distinct v.user_id) from votes v join auth.users u on u.id = v.user_id
                    where is_x_user(u)),
    'invitados_verificados', (select count(*) from dm_codes d where d.verified_handle is not null
                               and exists (select 1 from votes v where v.user_id = d.user_id)),
    'invitados_pendientes', (select count(distinct v.user_id) from votes v
                               join auth.users u on u.id = v.user_id
                               left join dm_codes d on d.user_id = v.user_id
                              where coalesce(u.is_anonymous, false) and d.verified_handle is null),
    'votos_totales', (select count(*) from votes),
    'votos_validos', (select count(*) from valid_votes()),
    'por_categoria', (select coalesce(jsonb_object_agg(c.name, coalesce(n.cnt, 0)), '{}'::jsonb)
                        from categories c
                        left join (select category_id, count(*) cnt from valid_votes() group by category_id) n
                          on n.category_id = c.id)
  );
end $$;

revoke execute on function public.my_dm_code(), public.verify_dm_codes(jsonb), public.vote_stats() from public, anon;
grant execute on function public.my_dm_code(), public.verify_dm_codes(jsonb), public.vote_stats() to authenticated;

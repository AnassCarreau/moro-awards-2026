-- Moro TW Awards — anonimizar los votos al cerrar.
-- Pégalo en Supabase → SQL Editor → Run DESPUÉS de verificacion-md.sql. Se puede ejecutar más de una vez.
--
-- Cómo funciona:
--   Con la votación cerrada y los últimos MD validados, un admin pulsa "Anonimizar" en /admin.
--   anonymize_votes() guarda solo el recuento de votos válidos por finalista (vote_totals)
--   y borra para siempre qué cuenta votó a quién (votes) y los códigos con su @ (dm_codes).
--   Desde ahí la gala revela con esos recuentos. Es irreversible.

alter table public.event_config add column if not exists anonymized_at timestamptz;

create table if not exists public.vote_totals (
  finalist_id uuid primary key references public.finalists (id) on delete cascade,
  category_id int not null references public.categories (id) on delete cascade,
  votes int not null check (votes >= 0)
);
alter table public.vote_totals enable row level security; -- sin políticas: solo lo leen las funciones

-- Tras anonimizar no se puede volver a votar (aunque alguien fuerce la fase a "voting"):
-- los votos borrados dejarían votar otra vez a todo el mundo.
drop policy if exists "votar en fase de votación" on public.votes;
create policy "votar en fase de votación" on public.votes for insert to authenticated
  with check (user_id = auth.uid() and public.current_phase() = 'voting'
              and (select anonymized_at from public.event_config where id = 1) is null);

-- Recuento que cuenta: lo guardado al anonimizar + votos válidos que aún queden.
create or replace function public.valid_counts()
returns table (finalist_id uuid, category_id int, votes bigint)
language sql stable security definer set search_path = public as $$
  select finalist_id, category_id, sum(n)::bigint
    from (select finalist_id, category_id, votes::bigint n from vote_totals
          union all
          select finalist_id, category_id, 1 from valid_votes()) x
   group by finalist_id, category_id
$$;
revoke execute on function public.valid_counts() from public, anon, authenticated;

create or replace function public.anonymize_votes()
returns jsonb language plpgsql security definer set search_path = public as $$
declare n_votes int; n_codes int; n_valid int;
begin
  if not is_admin() then raise exception 'solo admins'; end if;
  if current_phase() in ('soon', 'voting') then raise exception 'cierra la votación antes de anonimizar'; end if;
  if (select anonymized_at from event_config where id = 1) is not null then raise exception 'ya está anonimizado'; end if;

  insert into vote_totals (finalist_id, category_id, votes)
  select finalist_id, category_id, count(*) from valid_votes() group by finalist_id, category_id;
  select coalesce(sum(votes), 0) into n_valid from vote_totals;

  delete from votes;    get diagnostics n_votes = row_count;
  delete from dm_codes; get diagnostics n_codes = row_count;
  update event_config set anonymized_at = now() where id = 1;

  return jsonb_build_object('votos_validos_guardados', n_valid, 'votos_borrados', n_votes, 'codigos_borrados', n_codes);
end $$;
revoke execute on function public.anonymize_votes() from public, anon;
grant execute on function public.anonymize_votes() to authenticated;

-- El podio usa el recuento guardado (y los votos válidos si aún no se ha anonimizado).
create or replace function public.reveal_category(p_category_id int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'solo admins'; end if;

  with ranked as (
    select f.id,
           coalesce(vc.votes, 0) > 0 as has_votes,
           rank() over (order by coalesce(vc.votes, 0) desc) as rn
    from finalists f
    left join valid_counts() vc on vc.finalist_id = f.id
    where f.category_id = p_category_id
  )
  update finalists f
     set final_position = case when r.rn <= 3 and r.has_votes then r.rn end,
         is_revealed = r.rn <= 3 and r.has_votes,
         revealed_at = case when r.rn <= 3 and r.has_votes then now() end
    from ranked r
   where f.id = r.id;
end $$;

-- Cifras para /admin; tras anonimizar, los votos válidos salen del recuento guardado.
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
    'votos_validos', (select coalesce(sum(votes), 0) from valid_counts()),
    'anonimizado', (select anonymized_at from event_config where id = 1),
    'por_categoria', (select coalesce(jsonb_object_agg(c.name, coalesce(n.cnt, 0)), '{}'::jsonb)
                        from categories c
                        left join (select category_id, sum(votes) cnt from valid_counts() group by category_id) n
                          on n.category_id = c.id)
  );
end $$;

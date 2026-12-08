-- Test de verificacion-md.sql. Se ejecuta después de rls.sql (reutiliza sus categorías y finalistas).
\set ON_ERROR_STOP 1
reset role;
delete from votes;
update finalists set final_position = null, is_revealed = false, revealed_at = null;
update event_config set force_phase = 'voting';

-- X: pepe (vía X). Invitados: g1 y g2 (la misma persona, @pepe, en dos móviles), g3 (@ana), g4 (sin verificar).
insert into auth.users values
 ('00000000-0000-0000-0000-0000000000d1','{"user_name":"Pepe"}', false),
 ('00000000-0000-0000-0000-0000000000e1','{}', true),
 ('00000000-0000-0000-0000-0000000000e2','{}', true),
 ('00000000-0000-0000-0000-0000000000e3','{}', true),
 ('00000000-0000-0000-0000-0000000000e4','{}', true);

set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000e1';
select my_dm_code() as c1 \gset
\echo EXPECT same code twice:
select my_dm_code() = :'c1' as same_code;
\echo EXPECT only my own code visible:
select count(*) from dm_codes;
-- g1 vota Uno (cat 1) y Otro (cat 2)
insert into votes (finalist_id, category_id) values ('10000000-0000-0000-0000-000000000001',1),('20000000-0000-0000-0000-000000000001',2);

set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000e2';
select my_dm_code() as c2 \gset
insert into votes (finalist_id, category_id) values ('10000000-0000-0000-0000-000000000002',1);

set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000e3';
select my_dm_code() as c3 \gset
insert into votes (finalist_id, category_id) values ('10000000-0000-0000-0000-000000000003',1);

set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000e4';
select my_dm_code() as c4 \gset
insert into votes (finalist_id, category_id) values ('10000000-0000-0000-0000-000000000004',1);

\set ON_ERROR_STOP 0
\echo EXPECT not admin (verify):
select verify_dm_codes('[]');
\echo EXPECT not admin (stats):
select vote_stats();
\echo EXPECT permission denied (valid_votes):
select * from valid_votes();
\set ON_ERROR_STOP 1

set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
\echo EXPECT validados=3, ya_estaban=1, desconocidos=2, de_otro=1:
select verify_dm_codes(jsonb_build_array(
  jsonb_build_object('handle','@Pepe','code', lower(:'c1')),
  jsonb_build_object('handle','pepe','code', :'c2'),
  jsonb_build_object('handle','ana','code', :'c3'),
  jsonb_build_object('handle','ana','code', :'c3'),
  jsonb_build_object('handle','intruso','code', :'c1'),
  jsonb_build_object('handle','x','code','MORO-00000000'),
  jsonb_build_object('handle','mal handle!','code', :'c4')
));

-- @pepe también vota en la cat 1 con "Entrar con X" (Cuatro): gana su voto de X.
set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000d1';
insert into votes (finalist_id, category_id) values ('10000000-0000-0000-0000-000000000004',1);

set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
\echo EXPECT votantes_x=1, verificados=3, pendientes=1, totales=6, validos=3 (cat1: pepe(X)+ana, cat2: pepe(invitado)):
select vote_stats();
select reveal_category(1);
\echo EXPECT Cuatro=1, Tres=2, then Dos=3 (0 votos, por nombre); Uno sin podio:
select display_name, final_position from finalists where category_id = 1 order by final_position nulls last, display_name;
select reveal_category(2);
\echo EXPECT Otro=1:
select display_name, final_position from finalists where category_id = 2;

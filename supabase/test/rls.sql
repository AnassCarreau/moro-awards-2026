\set ON_ERROR_STOP 1
insert into auth.users values ('00000000-0000-0000-0000-00000000000a','{"user_name":"admin"}'),('00000000-0000-0000-0000-00000000000b','{}'),('00000000-0000-0000-0000-00000000000c','{}');
insert into admins values ('00000000-0000-0000-0000-00000000000a');
update event_config set voting_start=now()-interval '1h', voting_end=now()+interval '1h', gala_start=now()+interval '2h';
insert into categories (name,slug) values ('A','a'),('B','b');
insert into finalists (id,category_id,display_name) values
 ('10000000-0000-0000-0000-000000000001',1,'Uno'),('10000000-0000-0000-0000-000000000002',1,'Dos'),
 ('10000000-0000-0000-0000-000000000003',1,'Tres'),('10000000-0000-0000-0000-000000000004',1,'Cuatro'),
 ('20000000-0000-0000-0000-000000000001',2,'Otro');
select current_phase();
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
insert into votes (finalist_id, category_id) values ('10000000-0000-0000-0000-000000000002',1);
\set ON_ERROR_STOP 0
\echo EXPECT duplicate:
insert into votes (finalist_id, category_id) values ('10000000-0000-0000-0000-000000000001',1);
\echo EXPECT fk (wrong category):
insert into votes (finalist_id, category_id) values ('10000000-0000-0000-0000-000000000002',2);
\echo EXPECT rls (spoof user):
insert into votes (user_id, finalist_id, category_id) values ('00000000-0000-0000-0000-00000000000c','20000000-0000-0000-0000-000000000001',2);
\echo EXPECT not admin:
select reveal_category(1);
\echo EXPECT 0 rows update:
update votes set finalist_id='10000000-0000-0000-0000-000000000001';
\echo EXPECT admins empty:
select count(*) from admins;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000c';
\echo EXPECT 0 other votes visible:
select count(*) from votes;
insert into votes (finalist_id, category_id) values ('10000000-0000-0000-0000-000000000002',1);
reset role;
set role anon;
\echo EXPECT anon permission denied:
select reveal_category(1);
reset role;
update event_config set force_phase='gala';
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
\echo EXPECT rls (voting closed):
insert into votes (finalist_id, category_id) values ('20000000-0000-0000-0000-000000000001',2);
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select reveal_category(1);
\echo EXPECT Dos=1, then Cuatro/Tres/Uno order by name for 2,3; one unrevealed:
select display_name, final_position, is_revealed from finalists where category_id=1 order by final_position nulls last;
select hide_category(1); select count(*) filter (where is_revealed) as revealed from finalists;
select set_phase(null); select current_phase();

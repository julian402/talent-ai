begin;
select plan(13);
insert into auth.users (id, email) values
 ('41000000-0000-0000-0000-000000000001', 'jobs-first@example.test'),
 ('41000000-0000-0000-0000-000000000002', 'jobs-second@example.test');
insert into public.organizations (id, name) values
 ('42000000-0000-0000-0000-000000000001', 'Jobs first'),
 ('42000000-0000-0000-0000-000000000002', 'Jobs second');
insert into public.memberships (organization_id, user_id, role) values
 ('42000000-0000-0000-0000-000000000001', '41000000-0000-0000-0000-000000000001', 'owner'),
 ('42000000-0000-0000-0000-000000000002', '41000000-0000-0000-0000-000000000002', 'recruiter');
set local role authenticated;
select set_config('request.jwt.claim.sub', '41000000-0000-0000-0000-000000000001', true);
select lives_ok($$insert into public.jobs (organization_id, title, description) values ('42000000-0000-0000-0000-000000000001', 'First job', 'Description')$$, 'owner can create a job in their organization');
select throws_ok($$insert into public.jobs (organization_id, title, description) values ('42000000-0000-0000-0000-000000000002', 'Unauthorized job', 'Description')$$, '42501', null, 'cannot create a job in another organization');
select throws_ok($$insert into public.jobs (organization_id, title, description) values ('42000000-0000-0000-0000-000000000001', ' ', 'Description')$$, '23514', null, 'blank titles are rejected');
select is((select status from public.jobs where title = 'First job'), 'draft', 'new jobs default to draft');
select set_config('request.jwt.claim.sub', '41000000-0000-0000-0000-000000000002', true);
select is((select count(*) from public.jobs where title = 'First job'), 0::bigint, 'other organization cannot read the job');
select lives_ok($$insert into public.jobs (organization_id, title, description) values ('42000000-0000-0000-0000-000000000002', 'Second job', 'Description')$$, 'recruiter can create a job in their organization');
select is((select count(*) from public.jobs where title in ('First job', 'Second job')), 1::bigint, 'recruiter only sees their organization jobs');
select lives_ok($$update public.jobs set title = 'Updated job', status = 'open' where title = 'Second job'$$, 'recruiter can update their organization job');
select is((select status from public.jobs where title = 'Updated job'), 'open', 'updated status is persisted');
select lives_ok($$update public.jobs set title = 'Intrusion' where title = 'First job'$$, 'cross-organization update is filtered');
select throws_ok($$update public.jobs set status = 'invalid' where title = 'Updated job'$$, '23514', null, 'invalid statuses are rejected');
select throws_ok($$update public.jobs set organization_id = '42000000-0000-0000-0000-000000000001' where title = 'Updated job'$$, '42501', null, 'organization cannot be changed');
select set_config('request.jwt.claim.sub', '41000000-0000-0000-0000-000000000001', true);
select is((select title from public.jobs where title = 'First job'), 'First job', 'another organization cannot modify the job');
select * from finish();
rollback;



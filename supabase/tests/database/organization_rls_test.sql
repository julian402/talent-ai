begin;
select plan(8);

-- Test identities and data exist only inside this rolled-back transaction.
insert into auth.users (id, email) values
  ('10000000-0000-0000-0000-000000000001', 'first@example.test'),
  ('10000000-0000-0000-0000-000000000002', 'second@example.test');
insert into public.organizations (id, name) values
  ('20000000-0000-0000-0000-000000000001', 'First organization'),
  ('20000000-0000-0000-0000-000000000002', 'Second organization');
insert into public.memberships (organization_id, user_id, role) values
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'owner'),
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'owner');

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000001', true);
select is((select count(*) from public.organizations), 1::bigint, 'first user sees one organization');
select is((select name from public.organizations), 'First organization', 'first user sees only their organization');
select is((select count(*) from public.memberships), 1::bigint, 'first user sees one membership');
select is((select user_id from public.memberships), '10000000-0000-0000-0000-000000000001'::uuid, 'first user sees only their membership');
select ok(not has_table_privilege('authenticated', 'public.organizations', 'INSERT'), 'authenticated users cannot insert organizations');
select ok(not has_table_privilege('authenticated', 'public.memberships', 'INSERT'), 'authenticated users cannot insert memberships');

select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000002', true);
select is((select name from public.organizations), 'Second organization', 'second user sees only their organization');
select is((select user_id from public.memberships), '10000000-0000-0000-0000-000000000002'::uuid, 'second user sees only their membership');

select * from finish();
rollback;

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 150),
  description text not null check (char_length(btrim(description)) between 1 and 10000),
  status text not null default 'draft' check (status in ('draft', 'open', 'closed')),
  created_at timestamptz not null default now()
);
create index jobs_organization_created_idx on public.jobs (organization_id, created_at desc);
alter table public.jobs enable row level security;
revoke all on public.jobs from anon, authenticated;
grant select, insert on public.jobs to authenticated;
create policy "Members can view jobs" on public.jobs for select to authenticated
using (exists (select 1 from public.memberships where memberships.organization_id = jobs.organization_id and memberships.user_id = (select auth.uid())));
create policy "Members can create jobs" on public.jobs for insert to authenticated
with check (exists (select 1 from public.memberships where memberships.organization_id = jobs.organization_id and memberships.user_id = (select auth.uid()) and memberships.role in ('owner', 'admin', 'recruiter')));

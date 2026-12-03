-- Organizations provide the boundary for recruitment data.
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 200),
  created_at timestamptz not null default now()
);

-- Memberships associate authenticated users with organizations.
create table public.memberships (
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'recruiter')),
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);

create index memberships_user_id_idx on public.memberships (user_id);

alter table public.organizations enable row level security;
alter table public.memberships enable row level security;

-- Authenticated users can see only their own membership rows.
create policy "Users can view their own memberships"
on public.memberships for select to authenticated
using (user_id = (select auth.uid()));

-- An organization is visible only to one of its members.
create policy "Members can view their organizations"
on public.organizations for select to authenticated
using (
  exists (
    select 1
    from public.memberships
    where memberships.organization_id = organizations.id
      and memberships.user_id = (select auth.uid())
  )
);

-- Grant only reads; writes require a future, explicitly authorized workflow.
revoke all on public.organizations, public.memberships from anon, authenticated;
grant select on public.organizations, public.memberships to authenticated;

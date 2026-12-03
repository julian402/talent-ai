-- Members can edit job details without transferring jobs between organizations.
grant update (title, description, status) on public.jobs to authenticated;
create policy "Recruiters can update jobs" on public.jobs for update to authenticated
using (exists (select 1 from public.memberships where memberships.organization_id = jobs.organization_id and memberships.user_id = (select auth.uid()) and memberships.role in ('owner', 'admin', 'recruiter')))
with check (exists (select 1 from public.memberships where memberships.organization_id = jobs.organization_id and memberships.user_id = (select auth.uid()) and memberships.role in ('owner', 'admin', 'recruiter')));

create function public.create_organization(organization_name text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  new_organization_id uuid;
  clean_name text := btrim(organization_name);
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;
  if clean_name is null or char_length(clean_name) not between 1 and 200 then
    raise exception 'Organization name must contain between 1 and 200 characters';
  end if;
  insert into public.organizations (name) values (clean_name) returning id into new_organization_id;
  insert into public.memberships (organization_id, user_id, role) values (new_organization_id, current_user_id, 'owner');
  return new_organization_id;
end;
$$;
revoke all on function public.create_organization(text) from public, anon;
grant execute on function public.create_organization(text) to authenticated;

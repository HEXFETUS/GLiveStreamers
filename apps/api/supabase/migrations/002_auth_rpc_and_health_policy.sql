-- GLiveStreamers auth/session fix
-- Run this in the Supabase SQL Editor if you already ran 001_initial_schema.sql.

create extension if not exists pgcrypto;

alter table public.health_checks enable row level security;

drop policy if exists "Public can read health checks" on public.health_checks;
create policy "Public can read health checks"
on public.health_checks
for select
to anon, authenticated
using (true);

grant select on public.health_checks to anon;
grant select on public.health_checks to authenticated;
grant select on public.health_checks to service_role;

alter table public.users
add column if not exists password_hash text;

update public.users
set password_hash = extensions.crypt('password123', extensions.gen_salt('bf'))
where email = 'streamer@example.com'
  and password_hash is null;

alter table public.users
alter column password_hash set not null;

create or replace function public.authenticate_streamer(
  input_email text,
  input_password text
)
returns table (
  id uuid,
  email text,
  name text,
  display_name text,
  role text
)
language sql
security definer
set search_path = public, extensions
as $$
  select
    users.id,
    users.email,
    users.name,
    users.display_name,
    users.role
  from public.users
  where users.email = input_email
    and users.password_hash = extensions.crypt(input_password, users.password_hash)
  limit 1;
$$;

revoke all on function public.authenticate_streamer(text, text) from public;
grant execute on function public.authenticate_streamer(text, text) to anon;
grant execute on function public.authenticate_streamer(text, text) to authenticated;
grant execute on function public.authenticate_streamer(text, text) to service_role;

create or replace function public.check_database_health()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.health_checks
    where id = 'database'
  );
$$;

revoke all on function public.check_database_health() from public;
grant execute on function public.check_database_health() to anon;
grant execute on function public.check_database_health() to authenticated;
grant execute on function public.check_database_health() to service_role;

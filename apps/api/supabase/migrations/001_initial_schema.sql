-- GLiveStreamers initial Supabase PostgreSQL schema
-- Paste this whole file into the Supabase SQL Editor and run it once.

create extension if not exists pgcrypto;

create table if not exists public.health_checks (
  id text primary key default 'database',
  checked_at timestamptz not null default now()
);

insert into public.health_checks (id)
values ('database')
on conflict (id) do update
set checked_at = now();

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  name text not null,
  display_name text not null,
  bio text,
  role text not null default 'streamer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint users_role_check check (role in ('streamer', 'admin'))
);

alter table public.users
add column if not exists password_hash text;

update public.users
set password_hash = extensions.crypt('password123', extensions.gen_salt('bf'))
where password_hash is null;

alter table public.users
alter column password_hash set not null;

create table if not exists public.livestreams (
  id uuid primary key default gen_random_uuid(),
  streamer_id uuid references public.users(id) on delete set null,
  title text not null,
  room_name text not null unique,
  status text not null default 'offline',
  viewer_count integer not null default 0,
  started_at timestamptz,
  ended_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint livestreams_status_check check (
    status in ('offline', 'starting', 'live', 'ended')
  ),
  constraint livestreams_viewer_count_check check (viewer_count >= 0)
);

create table if not exists public.livestream_events (
  id uuid primary key default gen_random_uuid(),
  livestream_id uuid not null references public.livestreams(id) on delete cascade,
  type text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists users_email_idx
  on public.users (email);

create index if not exists livestreams_status_idx
  on public.livestreams (status);

create index if not exists livestreams_room_name_idx
  on public.livestreams (room_name);

create index if not exists livestream_events_livestream_id_created_at_idx
  on public.livestream_events (livestream_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists users_set_updated_at on public.users;
create trigger users_set_updated_at
before update on public.users
for each row
execute function public.set_updated_at();

drop trigger if exists livestreams_set_updated_at on public.livestreams;
create trigger livestreams_set_updated_at
before update on public.livestreams
for each row
execute function public.set_updated_at();

alter table public.health_checks enable row level security;
alter table public.users enable row level security;
alter table public.livestreams enable row level security;
alter table public.livestream_events enable row level security;

drop policy if exists "Public can read health checks" on public.health_checks;
create policy "Public can read health checks"
on public.health_checks
for select
to anon, authenticated
using (true);

grant select on public.health_checks to anon;
grant select on public.health_checks to authenticated;
grant select on public.health_checks to service_role;

drop policy if exists "Public can read live livestreams" on public.livestreams;
create policy "Public can read live livestreams"
on public.livestreams
for select
to anon, authenticated
using (status in ('starting', 'live'));

drop policy if exists "Public can read livestream events" on public.livestream_events;
create policy "Public can read livestream events"
on public.livestream_events
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.livestreams
    where livestreams.id = livestream_events.livestream_id
      and livestreams.status in ('starting', 'live')
  )
);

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

insert into public.users (email, password_hash, name, display_name, role)
values (
  'streamer@example.com',
  extensions.crypt('password123', extensions.gen_salt('bf')),
  'Streamer',
  'Streamer',
  'streamer'
)
on conflict (email) do nothing;

insert into public.livestreams (title, room_name, status, viewer_count)
values ('GLiveStreamers main broadcast', 'main-live-room', 'offline', 0)
on conflict (room_name) do nothing;

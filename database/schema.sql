-- PAUSA: esquema inicial para Supabase (PostgreSQL)
-- Ejecuta este archivo en Supabase > SQL Editor.
-- Las solicitudes contienen datos personales: configura acceso mínimo y publica una política de privacidad.
create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 80),
  email text not null check (char_length(email) <= 120),
  topic text not null check (char_length(topic) between 2 and 60),
  message text not null check (char_length(message) between 8 and 1500),
  status text not null default 'pendiente' check (status in ('pendiente','gestionada')),
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
alter table public.requests enable row level security;

-- Cualquier visitante puede crear una solicitud, pero no leer las existentes.
drop policy if exists "public can submit requests" on public.requests;
create policy "public can submit requests" on public.requests
  for insert to anon, authenticated
  with check (
    char_length(full_name) between 2 and 80
    and char_length(email) between 5 and 120
    and char_length(message) between 8 and 1500
  );

-- Solo usuarios autenticados que estén en public.admins pueden consultar y gestionar.
drop policy if exists "admins can read requests" on public.requests;
create policy "admins can read requests" on public.requests
  for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

drop policy if exists "admins can update requests" on public.requests;
create policy "admins can update requests" on public.requests
  for update to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.admins a where a.user_id = auth.uid()));

drop policy if exists "admins can delete requests" on public.requests;
create policy "admins can delete requests" on public.requests
  for delete to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

-- Un usuario solo puede consultar su propio registro de administrador.
drop policy if exists "admins can read own membership" on public.admins;
create policy "admins can read own membership" on public.admins
  for select to authenticated
  using (user_id = auth.uid());

-- Después de crear el usuario en Authentication, un administrador ejecuta:
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'CORREO_ADMIN';

-- Explicit table privileges; RLS policies remain the authorization boundary.
grant insert on table public.requests to anon, authenticated;
grant select, update, delete on table public.requests to authenticated;
grant select on table public.admins to authenticated;

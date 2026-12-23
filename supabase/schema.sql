-- Sirkula — skema database Supabase (Postgres)
-- Jalankan file ini di SQL Editor Supabase sebelum seed.sql.

create table if not exists locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null check (type in ('TPS', 'BANK_SAMPAH')),
  address text not null,
  lat double precision not null,
  lng double precision not null,
  opening_hours text,
  accepted_waste text[] default '{}',
  contact text,
  is_sample boolean default true
);

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('ORGANIK', 'ANORGANIK', 'B3')),
  summary text not null,
  body text not null,
  key_stat text,
  source_note text,
  image_url text
);

create table if not exists tutorials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  waste_type text not null,
  difficulty text not null check (difficulty in ('MUDAH', 'SEDANG')),
  tools text[] default '{}',
  steps jsonb not null,
  tips text
);

-- Row Level Security: klien anon hanya boleh membaca (SELECT).
alter table locations enable row level security;
alter table articles enable row level security;
alter table tutorials enable row level security;

drop policy if exists "sirkula_anon_select_locations" on locations;
create policy "sirkula_anon_select_locations"
  on locations for select
  to anon
  using (true);

drop policy if exists "sirkula_anon_select_articles" on articles;
create policy "sirkula_anon_select_articles"
  on articles for select
  to anon
  using (true);

drop policy if exists "sirkula_anon_select_tutorials" on tutorials;
create policy "sirkula_anon_select_tutorials"
  on tutorials for select
  to anon
  using (true);

-- Pastikan anon hanya punya hak baca.
grant usage on schema public to anon;
grant select on table locations, articles, tutorials to anon;
revoke insert, update, delete on table locations, articles, tutorials from anon;

-- Fitur akun (Supabase Auth): progres tutorial & riwayat chat milik pengguna.
create table if not exists tutorial_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  tutorial_id text not null,
  completed_steps int[] not null default '{}',
  updated_at timestamptz not null default now(),
  primary key (user_id, tutorial_id)
);

create table if not exists chat_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_user_created_idx
  on chat_messages (user_id, created_at);

alter table tutorial_progress enable row level security;
alter table chat_messages enable row level security;

drop policy if exists "sirkula_owner_tutorial_progress" on tutorial_progress;
create policy "sirkula_owner_tutorial_progress"
  on tutorial_progress for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "sirkula_owner_chat_messages" on chat_messages;
create policy "sirkula_owner_chat_messages"
  on chat_messages for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update, delete on table tutorial_progress, chat_messages to authenticated;
revoke all on table tutorial_progress, chat_messages from anon;

-- Profil user: satu baris per akun, terhubung ke auth.users.
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table profiles enable row level security;

drop policy if exists "sirkula_owner_profiles" on profiles;
create policy "sirkula_owner_profiles"
  on profiles for all
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

grant usage on schema public to authenticated;
grant select, insert, update, delete on table profiles to authenticated;
revoke all on table profiles from anon;

-- Buat baris profil otomatis saat user baru mendaftar.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(
      nullif(new.raw_user_meta_data->>'display_name', ''),
      split_part(new.email, '@', 1)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Isi profil untuk user yang sudah terdaftar sebelumnya.
insert into public.profiles (id, email, display_name)
select
  id,
  email,
  coalesce(
    nullif(raw_user_meta_data->>'display_name', ''),
    split_part(email, '@', 1)
  )
from auth.users
on conflict (id) do nothing;

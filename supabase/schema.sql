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

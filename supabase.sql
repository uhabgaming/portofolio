-- Buat tabel jika belum ada
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 60),
  email text not null check (char_length(email) <= 120),
  message text not null check (char_length(message) between 1 and 1000),
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 60),
  body text not null check (char_length(body) between 1 and 500),
  avatar_url text,
  created_at timestamptz not null default now()
);

-- Perbaiki constraint avatar_url (ditambah % di belakangnya)
alter table public.comments drop constraint if exists comments_avatar_url_check;
alter table public.comments
  add constraint comments_avatar_url_check
  check (avatar_url is null or avatar_url like 'https://xrwtkbdkjjlwwqbdjbvu.supabase.co/%');

-- Aktifkan Row Level Security (RLS)
alter table public.messages enable row level security;
alter table public.comments enable row level security;

-- Beri izin ke role anon
grant insert on public.messages to anon;
grant select, insert on public.comments to anon;

-- Hapus policy lama jika ada, lalu buat ulang
drop policy if exists "kirim pesan" on public.messages;
create policy "kirim pesan" on public.messages for insert to anon with check (true);

drop policy if exists "baca komentar" on public.comments;
create policy "baca komentar" on public.comments for select to anon using (true);

drop policy if exists "tulis komentar" on public.comments;
create policy "tulis komentar" on public.comments for insert to anon with check (true);

-- Bucket storage untuk foto profil komentar
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 5242880, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "unggah avatar" on storage.objects;
create policy "unggah avatar" on storage.objects for insert to anon with check (bucket_id = 'avatars');
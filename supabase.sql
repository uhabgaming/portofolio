create table public.messages(
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 60),
  email text not null check (char_length(email) <= 120),
  message text not null check (char_length(message) between 1 and 1000),
  created_at timestamptz not null default now());
create table public.comments(
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 60),
  body text not null check (char_length(body) between 1 and 500),
  avatar_url text check (avatar_url like 'sb_publishable_0xtW-1hnVV4LmeuUEMGmOg_RU0BA3R0'),
  created_at timestamptz not null default now());
alter table public.messages enable row level security;
alter table public.comments enable row level security;
grant insert on public.messages to anon;
grant select, insert on public.comments to anon;
create policy "kirim pesan" on public.messages for insert to anon with check (true);
create policy "baca komentar" on public.comments for select to anon using (true);
create policy "tulis komentar" on public.comments for insert to anon with check (true);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('avatars','avatars',true,5242880,array['image/png','image/jpeg','image/webp']);
create policy "unggah avatar" on storage.objects for insert to anon with check (bucket_id='avatars');

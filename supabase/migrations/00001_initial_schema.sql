-- POPIFY Initial Schema
-- Run this in your Supabase SQL Editor

-- 0. Storage Buckets
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('songs', 'songs', true, 15728640, array['audio/mpeg', 'audio/wav', 'audio/flac']),
  ('covers', 'covers', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

-- 1. Profiles
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null default '',
  email text not null default '',
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;

create policy "Users can read own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on profiles for insert
  with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, email, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    coalesce(new.email, ''),
    null
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- 2. Songs
create table if not exists songs (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  artist text not null,
  genre text not null,
  cover_url text,
  audio_url text,
  source_type text not null default 'upload' check (source_type in ('upload', 'internal')),
  uploaded_by uuid references profiles(id) on delete set null,
  duration integer not null default 0,
  plays integer not null default 0,
  likes_count integer not null default 0,
  created_at timestamptz not null default now()
);

alter table songs enable row level security;

create policy "Anyone can read songs"
  on songs for select
  using (true);

create policy "Users can insert own songs"
  on songs for insert
  with check (auth.uid() = uploaded_by);

create policy "Uploaders can update own songs"
  on songs for update
  using (auth.uid() = uploaded_by);

create policy "Uploaders can delete own songs"
  on songs for delete
  using (auth.uid() = uploaded_by);

-- 3. Playlists
create table if not exists playlists (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text not null default '',
  cover_url text,
  user_id uuid references profiles(id) on delete cascade not null,
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

alter table playlists enable row level security;

create policy "Anyone can read public playlists"
  on playlists for select
  using (is_public = true or auth.uid() = user_id);

create policy "Users can insert own playlists"
  on playlists for insert
  with check (auth.uid() = user_id);

create policy "Owners can update own playlists"
  on playlists for update
  using (auth.uid() = user_id);

create policy "Owners can delete own playlists"
  on playlists for delete
  using (auth.uid() = user_id);

-- 4. Playlist Songs (junction)
create table if not exists playlist_songs (
  id uuid default gen_random_uuid() primary key,
  playlist_id uuid references playlists(id) on delete cascade not null,
  song_id uuid references songs(id) on delete cascade not null,
  position integer not null default 0,
  added_at timestamptz not null default now(),
  unique(playlist_id, song_id)
);

alter table playlist_songs enable row level security;

create policy "Anyone can read playlist_songs"
  on playlist_songs for select
  using (true);

create policy "Playlist owners can manage songs"
  on playlist_songs for insert
  with check (
    exists (select 1 from playlists where id = playlist_id and user_id = auth.uid())
  );

create policy "Playlist owners can delete songs"
  on playlist_songs for delete
  using (
    exists (select 1 from playlists where id = playlist_id and user_id = auth.uid())
  );

-- 5. Favorites
create table if not exists favorites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  song_id uuid references songs(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  unique(user_id, song_id)
);

alter table favorites enable row level security;

create policy "Users can read own favorites"
  on favorites for select
  using (auth.uid() = user_id);

create policy "Users can add own favorites"
  on favorites for insert
  with check (auth.uid() = user_id);

create policy "Users can remove own favorites"
  on favorites for delete
  using (auth.uid() = user_id);

-- 6. Indexes for performance
create index if not exists idx_songs_genre on songs(genre);
create index if not exists idx_songs_uploaded_by on songs(uploaded_by);
create index if not exists idx_songs_created_at on songs(created_at desc);
create index if not exists idx_playlists_user_id on playlists(user_id);
create index if not exists idx_playlist_songs_playlist_id on playlist_songs(playlist_id);
create index if not exists idx_playlist_songs_song_id on playlist_songs(song_id);
create index if not exists idx_favorites_user_id on favorites(user_id);
create index if not exists idx_favorites_song_id on favorites(song_id);
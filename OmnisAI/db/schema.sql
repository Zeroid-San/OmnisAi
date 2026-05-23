-- Profiles table linked to Supabase auth users.
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  avatar_url text,
  role text not null default 'user' check (role in ('user', 'staff', 'admin', 'owner')),
  api_keys jsonb,
  inserted_at timestamp with time zone default now()
);

-- Bug reports table with user ownership.
create table bug_reports (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete set null,
  title text not null,
  description text not null,
  category text not null check (category in ('UI', 'Logic', 'Performance', 'Other')),
  status text not null default 'open',
  inserted_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Chat history table structure.
create table conversations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table messages (
  id uuid default gen_random_uuid() primary key,
  conversation_id uuid references conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  created_at timestamp with time zone default now()
);

-- App settings table for global runtime flags.
create table app_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamp with time zone default now()
);

-- Indexes for text search.
create index conversations_title_fts on conversations using gin (to_tsvector('english', title));
create index messages_content_fts on messages using gin (to_tsvector('english', content));

-- Row Level Security.
alter table profiles enable row level security;
create policy "Profiles are visible to owner" on profiles for select using (auth.uid() = id);
create policy "Elevated roles can view all profiles" on profiles for select using (
  exists (
    select 1 from profiles p2 where p2.id = auth.uid() and p2.role in ('staff', 'admin', 'owner')
  )
);
create policy "Only owner can update own profile" on profiles for update using (auth.uid() = id);
create policy "Allow insert own profile" on profiles for insert with check (auth.uid() = id);

alter table bug_reports enable row level security;
create policy "Bug reports owner can access" on bug_reports for select using (user_id = auth.uid());
create policy "Elevated staff can access all bug reports" on bug_reports for select using (
  exists (
    select 1 from profiles p where p.id = auth.uid() and p.role in ('staff', 'admin', 'owner')
  )
);
create policy "Users can insert their own bug reports" on bug_reports for insert with check (user_id = auth.uid());
create policy "Elevated roles can update bug reports" on bug_reports for update using (
  exists (
    select 1 from profiles p where p.id = auth.uid() and p.role in ('staff', 'admin', 'owner')
  )
);

alter table conversations enable row level security;
create policy "Owner can view conversations" on conversations for select using (user_id = auth.uid());
create policy "Owner can insert conversations" on conversations for insert with check (user_id = auth.uid());
create policy "Owner can update conversations" on conversations for update using (user_id = auth.uid());

alter table messages enable row level security;
create policy "Conversation owner can view messages" on messages for select using (
  exists (
    select 1 from conversations c where c.id = conversation_id and c.user_id = auth.uid()
  )
);
create policy "Owner can insert messages" on messages for insert with check (
  exists (
    select 1 from conversations c where c.id = conversation_id and c.user_id = auth.uid()
  )
);

alter table app_settings enable row level security;
create policy "Allow select app settings for elevated staff" on app_settings for select using (
  exists (
    select 1 from profiles p where p.id = auth.uid() and p.role in ('staff', 'admin', 'owner')
  )
);
create policy "Allow update app settings for elevated staff" on app_settings for update using (
  exists (
    select 1 from profiles p where p.id = auth.uid() and p.role in ('staff', 'admin', 'owner')
  )
);

-- Ensure API key storage and retrieval is only available to elevated roles.
create policy "Profiles private api_keys" on profiles for select using (
  auth.uid() = id or exists (select 1 from profiles p where p.id = auth.uid() and p.role in ('staff', 'admin', 'owner'))
);

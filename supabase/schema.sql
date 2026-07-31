-- PaletteKit Database Schema Initialization Migration
-- Run this script inside your Supabase Project SQL Editor to bootstrap the tables, indexes, and RLS policies.

-- 1. PROFILES TABLE (Extensions mapped to auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on public.profiles for select
  using ( true );

create policy "Users can update their own profile."
  on public.profiles for update
  using ( auth.uid() = id );

-- 2. CATEGORIES TABLE
create table if not exists public.categories (
  id text primary key,
  name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.categories enable row level security;

create policy "Categories are viewable by everyone."
  on public.categories for select
  using ( true );

-- 3. COLLECTIONS TABLE
create table if not exists public.collections (
  id text primary key,
  name text not null,
  description text,
  cover_url text,
  tags text[] default '{}'::text[] not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.collections enable row level security;

create policy "Collections are viewable by everyone."
  on public.collections for select
  using ( true );

-- 4. ASSETS TABLE
create table if not exists public.assets (
  id text primary key,
  name text not null,
  category_id text references public.categories(id) on delete cascade not null,
  description text,
  type text check (type in ('Free', 'Premium')) default 'Free' not null,
  popularity integer default 0 not null,
  code_template text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.assets enable row level security;

create policy "Assets are viewable by everyone."
  on public.assets for select
  using ( true );

-- 5. FAVORITES TABLE (Starred items mapped to users)
create table if not exists public.favorites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  asset_id text references public.assets(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, asset_id)
);

alter table public.favorites enable row level security;

create policy "Users can view their own favorites."
  on public.favorites for select
  using ( auth.uid() = user_id );

create policy "Users can insert their own favorites."
  on public.favorites for insert
  with check ( auth.uid() = user_id );

create policy "Users can delete their own favorites."
  on public.favorites for delete
  using ( auth.uid() = user_id );

-- 6. INDEXES FOR QUERY OPTIMIZATION
create index if not exists assets_category_id_idx on public.assets(category_id);
create index if not exists assets_popularity_idx on public.assets(popularity desc);
create index if not exists favorites_user_id_idx on public.favorites(user_id);

-- 7. INITIAL CATEGORIES SEED DATA
insert into public.categories (id, name) values
  ('Hero', 'Hero'),
  ('Dashboard', 'Dashboard'),
  ('Cards', 'Cards'),
  ('Buttons', 'Buttons'),
  ('Pricing', 'Pricing'),
  ('Landing Pages', 'Landing Pages'),
  ('Mobile UI', 'Mobile UI'),
  ('Icons', 'Icons'),
  ('Illustrations', 'Illustrations')
on conflict (id) do nothing;

-- 8. INITIAL COLLECTIONS SEED DATA
insert into public.collections (id, name, description, cover_url, tags) values
  ('saas', 'SaaS Platforms', 'Foundational UI elements designed for SaaS admin tools, dashboard lists, status checks, and onboarding workflows.', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', array['Admin Portal', 'B2B Analytics', 'SaaS Theme']),
  ('fintech', 'Fintech & Crypto', 'Sleek, secure, and data-dense pricing blocks, chart tables, transaction metrics, and digital wallet templates.', 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80', array['Finance', 'Charts', 'Stripe style']),
  ('ai', 'Artificial Intelligence', 'Interactive generation prompt panels, chat boxes, and stylized glow grids for modern generative AI software.', 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80', array['AI Prompt', 'Generative API', 'Cyberpunk']),
  ('healthcare', 'Healthcare & Biotech', 'Clean medical statistics, scheduling logs, patient portal cards, and highly legible doctor portals.', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80', array['Biotech', 'Patient Log', 'Clean UI'])
on conflict (id) do nothing;

-- 9. BRANDS TABLE (Custom brand kits mapped to users)
create table if not exists public.brands (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  logo_url text,
  primary_color text not null,
  secondary_color text not null,
  accent_color text not null,
  typography text default 'Inter' not null,
  radius text default 'md' not null,
  shadow_style text default 'none' not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.brands enable row level security;

create policy "Users can view their own brands."
  on public.brands for select
  using ( auth.uid() = user_id );

create policy "Users can insert their own brands."
  on public.brands for insert
  with check ( auth.uid() = user_id );

create policy "Users can update their own brands."
  on public.brands for update
  using ( auth.uid() = user_id );

create policy "Users can delete their own brands."
  on public.brands for delete
  using ( auth.uid() = user_id );

create index if not exists brands_user_id_idx on public.brands(user_id);


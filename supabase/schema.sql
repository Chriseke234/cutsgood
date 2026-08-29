-- Supabase SQL Schema for Atelier CutsGood Barbershop

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Services Table
create table if not exists public.services (
  id text primary key,
  slug text unique not null,
  name text not null,
  category text not null,
  short_description text not null,
  full_description text not null,
  price numeric(10,2) not null,
  duration_minutes integer not null,
  icon_name text not null,
  image text not null,
  popular boolean default false,
  perks text[] default '{}',
  includes text[] default '{}',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Barbers Table
create table if not exists public.barbers (
  id text primary key,
  slug text unique not null,
  name text not null,
  title text not null,
  specialty text not null,
  experience_years integer not null,
  bio text not null,
  image text not null,
  rating numeric(3,2) default 5.0,
  review_count integer default 0,
  working_days text[] default '{}',
  working_hours text not null,
  specialties_list text[] default '{}',
  quote text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Products Table
create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  name text not null,
  category text not null,
  price numeric(10,2) not null,
  rating numeric(3,2) default 5.0,
  review_count integer default 0,
  short_description text not null,
  description text not null,
  volume text not null,
  ingredients text[] default '{}',
  image text not null,
  in_stock boolean default true,
  featured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Appointments Table
create table if not exists public.appointments (
  id uuid default uuid_generate_v4() primary key,
  service_id text references public.services(id) on delete set null,
  service_name text not null,
  barber_id text references public.barbers(id) on delete set null,
  barber_name text not null,
  appointment_date date not null,
  appointment_time text not null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null,
  notes text,
  status text default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Blog Posts Table
create table if not exists public.blog_posts (
  id text primary key,
  slug text unique not null,
  title text not null,
  excerpt text not null,
  content text[] not null,
  category text not null,
  read_time text not null,
  published_at text not null,
  author_name text not null,
  author_role text not null,
  author_avatar text not null,
  image text not null,
  tags text[] default '{}',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Style Quiz Leads / Recommendations
create table if not exists public.style_leads (
  id uuid default uuid_generate_v4() primary key,
  customer_name text,
  customer_email text,
  preferred_look text,
  styling_time text,
  hair_type text,
  recommended_style text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.services enable row level security;
alter table public.barbers enable row level security;
alter table public.products enable row level security;
alter table public.appointments enable row level security;
alter table public.blog_posts enable row level security;
alter table public.style_leads enable row level security;

-- Public read policies
create policy "Allow public read services" on public.services for select using (true);
create policy "Allow public read barbers" on public.barbers for select using (true);
create policy "Allow public read products" on public.products for select using (true);
create policy "Allow public read blog_posts" on public.blog_posts for select using (true);

-- Public insert policy for appointments and leads
create policy "Allow public insert appointments" on public.appointments for insert with check (true);
create policy "Allow public insert style_leads" on public.style_leads for insert with check (true);

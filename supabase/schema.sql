-- =============================================================================
-- KALASPARSH – Supabase Database & Storage Setup
-- Run this SQL in your Supabase project's SQL Editor before enabling live submits.
-- =============================================================================

-- 1. Artwork Submissions Table
create table if not exists public.artwork_submissions (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  college_email text not null,
  department text not null,
  artwork_title text not null,
  artwork_description text not null,
  category text not null,
  image_path text,
  image_url text,
  status text not null default 'pending_review',
  created_at timestamptz not null default now()
);

-- 2. Event Registrations Table
create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id text not null,
  event_title text not null,
  student_name text not null,
  college_email text not null,
  phone text,
  department text not null,
  year_of_study text,
  notes text,
  payment_required boolean not null default false,
  payment_status text not null default 'not_required', -- not_required | pending_gateway | paid
  razorpay_order_id text,
  razorpay_payment_id text,
  created_at timestamptz not null default now()
);

-- 3. Enable Row Level Security (RLS)
alter table public.artwork_submissions enable row level security;
alter table public.event_registrations enable row level security;

-- Allow public inserts for student submissions & registrations (adjust for your auth model)
create policy "Allow public artwork inserts"
  on public.artwork_submissions for insert
  to anon, authenticated
  with check (true);

create policy "Allow public registration inserts"
  on public.event_registrations for insert
  to anon, authenticated
  with check (true);

-- 4. Storage Bucket for Artwork Images
insert into storage.buckets (id, name, public)
values ('artworks', 'artworks', true)
on conflict (id) do nothing;

create policy "Allow public artwork uploads"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'artworks');

create policy "Allow public artwork reads"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'artworks');

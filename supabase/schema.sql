-- AVR Technologies — Supabase Database Schema
-- Run this in your Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

-- 1. Contact Us submissions
create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) > 0),
  email text not null check (char_length(trim(email)) > 2),
  company text default '',
  enquiry_type text not null default 'Business enquiry',
  message text not null check (char_length(trim(message)) > 0),
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;

drop policy if exists "Allow public contact inserts" on public.contact_submissions;
create policy "Allow public contact inserts"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Allow authenticated reads on contact_submissions" on public.contact_submissions;
create policy "Allow authenticated reads on contact_submissions"
  on public.contact_submissions
  for select
  to authenticated
  using (true);

-- 2. Data Maturity Assessment submissions
create table if not exists public.assessment_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) > 0),
  email text not null check (char_length(trim(email)) > 2),
  score integer not null check (score >= 0 and score <= 100),
  level text not null,
  focus_areas text[] not null default '{}',
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.assessment_submissions enable row level security;

drop policy if exists "Allow public assessment inserts" on public.assessment_submissions;
create policy "Allow public assessment inserts"
  on public.assessment_submissions
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Allow authenticated reads on assessment_submissions" on public.assessment_submissions;
create policy "Allow authenticated reads on assessment_submissions"
  on public.assessment_submissions
  for select
  to authenticated
  using (true);

-- 3. Dynamic Projects table (used by /projects page, falls back to src/data.js if empty)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  category text not null,
  status text not null default 'In planning',
  summary text not null,
  image_url text not null default '/images/cover-data.svg',
  stack text[] not null default '{}',
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Allow public read of published projects" on public.projects;
create policy "Allow public read of published projects"
  on public.projects
  for select
  to anon, authenticated
  using (published = true);

-- Seed initial projects (safe to re-run)
insert into public.projects (title, category, status, summary, image_url, stack, sort_order, published)
values
  (
    'Open Lakehouse Starter',
    'Data Engineering',
    'In planning',
    'A reusable template for Azure and Databricks pipelines with testing and documentation built in from day one.',
    '/images/cover-data.svg',
    array['Python', 'Databricks', 'Spark'],
    1,
    true
  ),
  (
    'Plain-English Data Assistant',
    'Artificial Intelligence',
    'Research',
    'Exploring how language models can turn business questions into safe, reviewable SQL.',
    '/images/cover-ai.svg',
    array['Python', 'LLM APIs', 'SQL'],
    2,
    true
  ),
  (
    'Cloud Cost Watch',
    'Cloud Engineering',
    'In planning',
    'A lightweight approach to tracking and reducing cloud spend for small teams.',
    '/images/cover-cloud.svg',
    array['Azure', 'Terraform', 'SQL'],
    3,
    true
  )
on conflict (title) do nothing;

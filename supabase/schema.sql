-- Run this once in the Supabase SQL editor (Project → SQL Editor → New query)
-- to create the table that stores Contact / Book Consultation / Newsletter
-- submissions from the website.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  type text not null check (type in ('contact', 'consultation', 'newsletter')),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  name text,
  email text not null,
  phone text,
  company text,
  subject text,
  message text,
  marketplace text,
  monthly_revenue text,
  source_path text,
  user_agent text
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_type_idx on public.leads (type);

-- Row Level Security is enabled with NO policies attached. This means the
-- table is completely inaccessible to the public anon key and to logged-in
-- app users — only the Supabase service role key (used server-side only, in
-- src/app/api/leads/route.ts, never exposed to the browser) can read/write.
-- You can still browse/search/export all leads yourself any time via the
-- Supabase dashboard's Table Editor, since you're logged in as the project
-- owner there.
alter table public.leads enable row level security;

begin;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null check (length(trim(first_name)) > 0),
  last_name text not null check (length(trim(last_name)) > 0),
  church text
);

create table public.sermon_notes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null default '',
  service_date date not null default current_date,
  blocks jsonb not null default '[]' check (jsonb_typeof(blocks) = 'array'),
  unique (owner_id, id)
);
create index sermon_notes_by_date on public.sermon_notes(owner_id, service_date desc);

create table public.study_notes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid(),
  sermon_id uuid not null,
  title text not null default '',
  blocks jsonb not null default '[]' check (jsonb_typeof(blocks) = 'array'),
  created_at timestamptz not null default now(),
  foreign key (owner_id, sermon_id) references public.sermon_notes(owner_id, id) on delete cascade
);
create index study_notes_by_sermon on public.study_notes(owner_id, sermon_id, created_at desc);

create table public.bible_lessons (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  book text not null,
  passage text not null,
  translation text not null,
  steps jsonb not null default '[]' check (jsonb_typeof(steps) = 'array'),
  answers jsonb not null default '{}' check (jsonb_typeof(answers) = 'object'),
  current_step integer not null default 0 check (current_step >= 0),
  created_at timestamptz not null default now(),
  completed_at timestamptz
);
create index bible_lessons_by_owner on public.bible_lessons(owner_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.sermon_notes enable row level security;
alter table public.study_notes enable row level security;
alter table public.bible_lessons enable row level security;
revoke all on public.profiles, public.sermon_notes, public.study_notes, public.bible_lessons from public, anon, authenticated;
grant select, insert, update, delete on public.profiles, public.sermon_notes, public.study_notes, public.bible_lessons to authenticated;
create policy own_profile on public.profiles for all to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy own_sermons on public.sermon_notes for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy own_studies on public.study_notes for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy own_lessons on public.bible_lessons for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
commit;

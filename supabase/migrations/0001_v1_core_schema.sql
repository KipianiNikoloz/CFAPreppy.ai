create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'learner' check (role in ('learner', 'admin')),
  exam_date date,
  target_score integer check (target_score between 1 and 100),
  weekly_study_hours integer check (weekly_study_hours between 0 and 80),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.curriculum_versions (
  id text primary key,
  level text not null check (level = 'I'),
  label text not null,
  is_current boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.curriculum_topics (
  id text primary key,
  curriculum_version_id text not null references public.curriculum_versions(id),
  name text not null,
  short_name text not null,
  weight_min numeric not null,
  weight_max numeric not null,
  display_order integer not null
);

create table if not exists public.learning_modules (
  id text primary key,
  topic_id text not null references public.curriculum_topics(id),
  title text not null,
  display_order integer not null
);

create table if not exists public.learning_outcomes (
  id text primary key,
  module_id text not null references public.learning_modules(id),
  code text not null,
  statement text not null
);

create table if not exists public.content_sources (
  id text primary key,
  name text not null,
  license text not null check (license in ('owned', 'approved')),
  allowed_hosts text[] not null default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.import_runs (
  id uuid primary key default gen_random_uuid(),
  source_id text not null references public.content_sources(id),
  status text not null check (status in ('queued', 'running', 'failed', 'completed')),
  parser_version text not null,
  artifact_path text,
  error_message text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists public.question_versions (
  id uuid primary key default gen_random_uuid(),
  stable_question_id text not null,
  version integer not null,
  curriculum_version_id text not null references public.curriculum_versions(id),
  topic_id text not null references public.curriculum_topics(id),
  module_id text not null references public.learning_modules(id),
  los_id text not null references public.learning_outcomes(id),
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  status text not null check (status in ('candidate', 'approved', 'rejected')),
  active boolean not null default false,
  stem text not null,
  choices jsonb not null,
  correct_choice_id text not null check (correct_choice_id in ('A', 'B', 'C')),
  explanation text not null,
  source_id text not null references public.content_sources(id),
  import_run_id uuid references public.import_runs(id),
  content_hash text not null,
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (stable_question_id, version)
);

create table if not exists public.practice_sets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  seed text not null,
  mode text not null check (mode in ('topic', 'stratified', 'review')),
  question_version_ids uuid[] not null,
  distribution jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.mock_exams (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  seed text not null,
  question_version_ids uuid[] not null,
  distribution jsonb not null,
  submitted_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.question_responses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_version_id uuid not null references public.question_versions(id),
  practice_set_id uuid references public.practice_sets(id),
  mock_exam_id uuid references public.mock_exams(id),
  selected_choice_id text check (selected_choice_id in ('A', 'B', 'C')),
  confidence integer check (confidence between 1 and 5),
  seconds_spent integer not null default 0,
  flagged boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.mastery_snapshots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  curriculum_version_id text not null references public.curriculum_versions(id),
  topic_id text references public.curriculum_topics(id),
  los_id text references public.learning_outcomes(id),
  mastery numeric not null check (mastery between 0 and 100),
  inputs jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.guide_releases (
  id uuid primary key default gen_random_uuid(),
  curriculum_version_id text not null references public.curriculum_versions(id),
  source_revision text not null,
  status text not null check (status in ('draft', 'validating', 'published', 'failed')),
  pdf_artifact_path text,
  validation_result jsonb,
  created_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.job_runs (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  status text not null check (status in ('queued', 'running', 'failed', 'completed')),
  payload jsonb not null,
  progress jsonb not null default '{}',
  idempotency_key text not null unique,
  attempts integer not null default 0,
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.practice_sets enable row level security;
alter table public.mock_exams enable row level security;
alter table public.question_responses enable row level security;
alter table public.mastery_snapshots enable row level security;

create policy "profiles are user owned" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles insert own row" on public.profiles
  for insert with check (auth.uid() = id);

create policy "profiles update own row" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "practice sets are user owned" on public.practice_sets
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "mock exams are user owned" on public.mock_exams
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "responses are user owned" on public.question_responses
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "mastery snapshots are user owned" on public.mastery_snapshots
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

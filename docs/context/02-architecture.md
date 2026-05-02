# Architecture

## System Shape

CFA Preppy is a modular monolith: one Next.js application deployed to Vercel, backed by Supabase. The codebase should keep feature boundaries clean so services can be split later if needed, but v1 should not start with distributed services.

## Runtime Responsibilities

Next.js on Vercel handles:

- Authenticated app UI.
- Server components and server actions where appropriate.
- Short-lived API routes.
- Practice and mock exam orchestration.
- Admin review screens.
- Signed URL creation for private Storage artifacts.
- Lightweight cron endpoints if needed.

Supabase handles:

- Auth.
- Postgres system of record.
- Row Level Security.
- Storage for PDFs, imported artifacts, and generated release outputs.
- Cron scheduling and Edge Function orchestration.
- Queued/chunked background workflows.

## Long-Running Work Boundary

Do not run full scraping, import normalization, duplicate analysis, tagging, or 300-page PDF rendering inside a single Vercel request. Those jobs must be split into resumable work units and run through Supabase-backed queues or scheduled orchestrators.

Vercel functions should enqueue, validate, authorize, and return quickly. Workers should persist progress, failures, retries, and idempotency keys.

## Modules

- `content`: MDX guide chapters, release metadata, PDF/web artifacts.
- `question-bank`: source ingestion, normalized questions, answers, explanations, review workflow.
- `exam-engine`: deterministic sampling, practice sets, mock exams, timers, scoring.
- `analytics`: attempts, responses, mastery, confidence, review queue.
- `admin`: source management, import runs, question review, guide releases.
- `ui-system`: shadcn components, tokens, app shell, design-deck-derived surfaces.
- `ops`: environment validation, job orchestration, deployment checks.

## Implemented Foundation

The initial app foundation lives in `src/` as a Next.js App Router application using TypeScript, Tailwind CSS v4 tokens, shadcn-compatible source components, Vitest, and ESLint. Runtime configuration is centralized in `src/lib/env.ts`, and Supabase browser/server utility clients live under `src/lib/supabase/`.

The foundation intentionally does not implement auth flows, profiles, RLS, content schemas, question workflows, practice generation, exam simulation, analytics, or deployment automation. Those remain owned by later OpenSpec implementation changes.

## Data Ownership

Supabase Postgres is the source of truth for all persisted product data. MDX source files are source-controlled. Generated PDFs and imported source artifacts live in Supabase Storage and are referenced from Postgres.

## API Style

Prefer typed server-side functions for internal feature logic. Expose route handlers only when an actual HTTP boundary is needed. Server-side code may use the Supabase service role only in trusted contexts; client-side code must use user-scoped access under RLS.

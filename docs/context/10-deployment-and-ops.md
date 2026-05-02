# Deployment And Operations

## Deployment Target

The Next.js app deploys to Vercel.

Use:

- Preview deployments for branches and pull requests.
- Production deployment from the main branch.
- Vercel environment variables scoped by environment.

## Supabase Backbone

Supabase provides:

- Auth.
- Postgres.
- Storage.
- RLS.
- Cron.
- Edge Functions.
- Job orchestration / queued background work.

## Environment Variables

Expected categories:

- Supabase project URL.
- Supabase publishable key.
- Supabase service-role key for trusted server contexts only.
- Cron secret for scheduled endpoints.
- Import source credentials.
- Storage bucket names where needed.
- Optional PDF rendering worker settings.

Client-exposed variables must never include service-role or source credentials.

Current foundation names:

- `NEXT_PUBLIC_APP_URL`: public app origin, defaulting to `http://localhost:3000` in validation.
- `NEXT_PUBLIC_SUPABASE_URL`: public Supabase project URL, required before Supabase utilities are used.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: public Supabase publishable key, required before Supabase utilities are used.
- `SUPABASE_SERVICE_ROLE_KEY`: optional trusted server secret for later admin/background contexts only.

Keep `.env.example` aligned when new runtime variables are introduced.

## Job Operations

Long-running jobs must be:

- Chunked.
- Idempotent.
- Retryable.
- Progress-tracked.
- Failure-recorded.
- Safe to resume.

Job categories:

- Source import.
- Question normalization.
- Duplicate detection.
- Review queue preparation.
- Study guide release rendering.
- PDF validation.
- Analytics snapshot refresh.

## Vercel Boundary

Vercel handlers may:

- Authenticate and authorize.
- Validate input.
- Enqueue jobs.
- Generate signed URLs.
- Run quick deterministic sampling if it fits normal request duration.

Vercel handlers must not:

- Scrape large sources synchronously.
- Render full 300-page PDFs synchronously.
- Process entire import batches synchronously.
- Hold long polling requests for job completion.

## Operational Checks

Before release:

- Vercel env vars exist for target environment.
- Supabase migrations are applied.
- RLS policies are enabled.
- Storage buckets and access policies exist.
- Cron/job endpoints reject invalid secrets.
- Import sources are allowlisted.
- PDF release artifacts are accessible only according to access policy.

## Implemented Baseline

Operational artifacts now include:

- `supabase/migrations/0001_v1_core_schema.sql`
- `supabase/seed.sql`
- `docs/ops/deployment-checklist.md`
- `docs/ops/security-notes.md`

The migration includes `job_runs` for queued, idempotent, progress-tracked background work. The local gate is `npm run test:full`.

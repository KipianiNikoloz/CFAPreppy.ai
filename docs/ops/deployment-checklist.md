# Deployment Checklist

## Local Gate

- Run `npm run test:full`.
- Confirm `openspec validate --all --strict` passes or document active-change blockers.
- Confirm `.env.example` contains every required runtime variable.

## Vercel

- Configure `NEXT_PUBLIC_APP_URL`.
- Configure `NEXT_PUBLIC_SUPABASE_URL`.
- Configure `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- Configure `SUPABASE_SERVICE_ROLE_KEY` only for trusted server contexts.
- Keep Vercel handlers short-lived: validate, authorize, enqueue, or return.

## Supabase

- Apply migrations under `supabase/migrations/`.
- Run `supabase/seed.sql` for current Level I curriculum and approved source bootstrap.
- Confirm RLS is enabled on learner-owned tables.
- Confirm service-role keys are not exposed to the browser.

## Background Jobs

- Use `job_runs` for import, dedupe, PDF rendering, and mastery refresh work.
- Set idempotency keys on queued jobs.
- Store progress, attempts, and failure messages for resumable operations.

## Compliance

- Publish only approved or owned question content with provenance.
- Keep the CFA non-affiliation disclaimer visible in account surfaces.
- Do not add runtime AI, paid gates, Level II/III workflows, or live question generation to v1.

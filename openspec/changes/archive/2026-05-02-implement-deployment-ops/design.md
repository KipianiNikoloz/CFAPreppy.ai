## Context

Next.js deploys to Vercel; Supabase owns auth, data, storage, RLS, and background job orchestration.

## Decisions

### Decision: Jobs are persisted work units

Long-running import, dedupe, PDF, and mastery refresh work is modeled through `job_runs` rather than Vercel request handlers.

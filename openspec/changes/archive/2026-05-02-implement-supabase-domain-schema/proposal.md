## Why

The domain model must persist curriculum, question provenance, attempts, mock exams, mastery, and jobs in Supabase with RLS boundaries.

## What Changes

- Add initial Supabase migration for v1 data tables.
- Add seed data for current Level I curriculum version and approved sources.
- Add RLS policies for user-owned learner data.

## Capabilities

### New Capabilities

- `supabase-domain-schema`: Supabase Postgres schema, seed bootstrap, and RLS baseline.

### Modified Capabilities

- None.

## Impact

- Adds SQL migrations and seed files under `supabase/`.

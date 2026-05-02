# deployment-ops Specification

## Purpose
TBD - created by archiving change implement-deployment-ops. Update Purpose after archive.
## Requirements
### Requirement: Deployment checklist
The repository SHALL document local, Vercel, Supabase, background job, and compliance release checks.

#### Scenario: Release is prepared
- **WHEN** deployment work begins
- **THEN** operators can follow documented checks for env vars, migrations, RLS, jobs, and compliance

### Requirement: Job orchestration contract
Long-running jobs SHALL be represented as queued, idempotent, progress-tracked work.

#### Scenario: Import job is queued
- **WHEN** a long-running workflow starts
- **THEN** it records status, payload, progress, attempts, and idempotency key


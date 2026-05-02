# deployment Specification

## Purpose
TBD - created by archiving change create-persistent-project-context. Update Purpose after archive.
## Requirements
### Requirement: Vercel deployment target
The Next.js application SHALL deploy to Vercel.

#### Scenario: Production release
- **WHEN** the app is released to production
- **THEN** the Next.js application is deployed through Vercel from the configured production branch

### Requirement: Vercel preview deployments
The project SHALL use Vercel Preview deployments for branch or pull request validation once the app exists.

#### Scenario: Pull request opened
- **WHEN** a branch or pull request is prepared for review
- **THEN** Vercel can produce a preview deployment for validation

### Requirement: Supabase runtime backbone
The system SHALL use Supabase for auth, Postgres, Storage, RLS, and background job orchestration.

#### Scenario: Persisted data required
- **WHEN** the app stores user, content, question, exam, analytics, or release data
- **THEN** the data is stored in Supabase-backed services according to its data type and access requirements

### Requirement: Short-lived Vercel handlers
Vercel handlers MUST remain short-lived and MUST NOT perform full scraping, import batch processing, or full PDF rendering synchronously.

#### Scenario: Long-running operation requested
- **WHEN** a user or admin starts scraping, import, normalization, or PDF rendering
- **THEN** the Vercel handler enqueues or orchestrates background work and returns without running the full job inline

### Requirement: Environment segregation
Secrets and environment variables SHALL be scoped by deployment environment.

#### Scenario: Preview environment runs
- **WHEN** a Vercel Preview deployment runs
- **THEN** it uses environment-appropriate Supabase credentials, source credentials, and cron secrets


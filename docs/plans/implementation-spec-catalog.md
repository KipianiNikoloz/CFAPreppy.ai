# Implementation Spec Catalog

This catalog is the input for `materialize-implementation-specs`. Each listed implementation change must be created as an OpenSpec change with proposal, design where needed, spec deltas, and tasks with intermediate test checkpoints.

## Spec Rules

Every generated implementation spec must include:

- Required context shards to read.
- Explicit dependencies.
- Requirements with scenarios.
- Implementation tasks.
- Intermediate tests after each meaningful subsystem.
- Context update task.
- OpenSpec validation task.

## Implementation Changes To Generate

### 1. `implement-app-foundation`

- Depends on: current context specs.
- Builds: Next.js App Router, TypeScript, Tailwind, shadcn/ui, base shell, env validation, test runner.
- Tests: build, lint, smoke route, token snapshot or visual baseline.

### 2. `implement-auth-and-roles`

- Depends on: `implement-app-foundation`.
- Builds: Supabase Auth, protected routes, profiles, admin roles, RLS baseline.
- Tests: unauthenticated redirect, user profile isolation, admin route authorization.

### 3. `implement-supabase-domain-schema`

- Depends on: `implement-auth-and-roles`.
- Builds: curriculum versions, topics, modules, LOS, blueprint, formulas, question type foundations.
- Tests: migration apply, seed data validation, blueprint query tests.

### 4. `implement-study-guide-system`

- Depends on: `implement-supabase-domain-schema`, `implement-app-foundation`.
- Builds: MDX schema, guide reader, release records, PDF job contract, Storage artifact metadata.
- Tests: MDX validation, sample chapter render, release validation failure, sample PDF artifact flow.

### 5. `implement-question-bank-importer`

- Depends on: `implement-supabase-domain-schema`, `implement-auth-and-roles`.
- Builds: sources, import runs, candidates, provenance, dedupe, review workflow, question versioning.
- Tests: allowlist rejection, candidate review gate, provenance enforcement, version history.

### 6. `implement-practice-generator`

- Depends on: `implement-question-bank-importer`, `implement-supabase-domain-schema`.
- Builds: deterministic sampler, practice set persistence, stratified preview, explanation/review state.
- Tests: seeded reproducibility, approved-only sampling, insufficient inventory failure, response persistence.

### 7. `implement-full-exam-simulation`

- Depends on: `implement-practice-generator`.
- Builds: strict Level I mock generation, two sessions, timers, resume, submit lock, scoring.
- Tests: 180/90/135 split, blueprint allocation, resume state, final scoring lock.

### 8. `implement-analytics-review-center`

- Depends on: `implement-practice-generator`, `implement-full-exam-simulation`.
- Builds: attempts/responses analytics, mastery snapshots, dashboard, review queue, results diagnosis.
- Tests: mastery update, queue prioritization, dashboard data, RLS analytics isolation.

### 9. `implement-ui-surfaces`

- Depends on: `implement-app-foundation`; coordinates with all feature specs.
- Builds: deck-defined UI surfaces using shadcn/ui and semantic tokens.
- Tests: visual QA against deck, mobile/responsive QA, accessibility and keyboard checks.

### 10. `implement-deployment-ops`

- Depends on: app foundation, auth, schema, job-producing features.
- Builds: Vercel config, env docs/validation, Supabase setup docs, job orchestration, deployment smoke checks.
- Tests: Vercel build, env validation, migration apply, job smoke, Storage signed URL.

### 11. `implement-test-infrastructure`

- Depends on: `implement-app-foundation`.
- Builds: shared unit/integration/E2E/visual test conventions and fixtures.
- Tests: sample unit, sample integration, sample E2E, visual screenshot harness.

## Master Dependency Summary

`implement-app-foundation` starts first. `implement-test-infrastructure` starts immediately after foundation and then supports every later change. Auth and domain schema must precede content, bank, practice, exam, and analytics. UI surfaces may proceed iteratively after app foundation but cannot be marked complete until feature-backed surfaces and visual QA pass. Deployment ops runs throughout but finalizes last.

# Decisions

Record accepted project decisions here. New decisions should be added with date, status, rationale, and supersession notes.

## Accepted Decisions

### 2026-05-02: V1 targets CFA Level I only

- Status: Accepted.
- Rationale: Level I gives a complete vertical slice before expanding to Level II item sets and Level III constructed response/pathways.

### 2026-05-02: Account-required free app

- Status: Accepted.
- Rationale: The product needs persistent progress analytics and exam history, but v1 should not include payment gates.

### 2026-05-02: Modular monolith

- Status: Accepted.
- Rationale: One Next.js app with clear module boundaries is faster to build and easier to operate than multiple services in v1.

### 2026-05-02: Deploy Next.js to Vercel

- Status: Accepted.
- Rationale: Vercel is the target platform for the app and short-lived API/orchestration layer.

### 2026-05-02: Supabase as system backbone

- Status: Accepted.
- Rationale: Supabase provides Postgres, Auth, Storage, RLS, Cron, Edge Functions, and job orchestration needed for v1.

### 2026-05-02: Long-running jobs are not Vercel request work

- Status: Accepted.
- Rationale: Scraping, import normalization, and PDF rendering must be resumable background workflows.

### 2026-05-02: Structured MDX study guide

- Status: Accepted.
- Rationale: MDX supports Git review, web rendering, formulas, and release rendering to PDF.

### 2026-05-02: Per-release PDF generation

- Status: Accepted.
- Rationale: Versioned guide PDFs should be stable artifacts, not expensive per-user render jobs.

### 2026-05-02: Bank-first deterministic generation

- Status: Accepted.
- Rationale: CFA prep quality requires reviewed questions with validated answers and explanations.

### 2026-05-02: No runtime AI in v1

- Status: Accepted.
- Rationale: AI assistance expands safety/evaluation scope and is explicitly deferred.

### 2026-05-02: Approved sources only

- Status: Accepted.
- Rationale: Scraping must not create copyright, ToS, or product continuity risk.

### 2026-05-02: UI follows the design deck

- Status: Accepted.
- Rationale: The PDF deck defines the product identity and surfaces; implementation should not invent a generic SaaS UI.

### 2026-05-02: Use a layered OpenSpec implementation pipeline

- Status: Accepted.
- Rationale: The app should be implemented through a roadmap spec, a spec-materialization spec, and a master execution spec so feature work is ordered, test-gated, and context-aware.

### 2026-05-02: Start implementation with explicit app foundation scaffold

- Status: Accepted.
- Rationale: The master execution plan requires a runnable foundation before dependent feature work. The scaffold uses Next.js App Router, TypeScript, Tailwind CSS v4 semantic tokens, shadcn-compatible source components, Supabase SSR utility boundaries, ESLint, and Vitest.

### 2026-05-02: Use local demo auth bridge until Supabase credentials exist

- Status: Accepted.
- Rationale: The app must be runnable and route-protected locally before live Supabase Auth configuration is available. Production auth remains Supabase Auth; the local bridge is a development convenience, not a replacement for RLS or server-side authorization.

### 2026-05-02: Seed owned reviewed questions for deterministic v1 workflows

- Status: Accepted.
- Rationale: Practice and mock workflows need enough reviewed inventory to exercise deterministic generation without importing unapproved third-party content. The seed bank is marked as owned provenance and can be replaced or expanded by approved editorial workflows.

### 2026-05-03: Use constrained MDX guide source before full MDX/PDF hardening

- Status: Accepted.
- Rationale: The guide needs source-controlled, reviewable Level I coverage now. A constrained MDX parser supports semantic web rendering and coverage validation without blocking on a full MDX compiler or PDF worker.

### 2026-05-03: Published guide releases exclude private study imports

- Status: Accepted.
- Rationale: Personal study notes can support private use, but current guide releases and PDF artifacts should be built from source-controlled chapters with explicit curriculum coverage and reviewability.

## Superseded Decisions

None yet.

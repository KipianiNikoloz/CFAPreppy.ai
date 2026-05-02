# CFA Preppy Full Implementation Plan

This plan converts the persisted context in `AGENTS.md` and `docs/context/` into an implementation roadmap. It is the input for the implementation-spec materialization change and the master execution spec.

## 1. Product Target

Build a free, account-required CFA Level I prep application with:

- Next.js App Router deployed to Vercel.
- Supabase Auth, Postgres, Storage, RLS, Cron/Edge Functions, and queued background jobs.
- shadcn/ui product interface based on `static/CFA_Preppy_Full_UI_Design_Deck_Contact_Sheets.pdf`.
- Structured MDX study guide with versioned web and PDF releases.
- Approved-source question bank with provenance, review gates, and versioning.
- Deterministic practice generation and strict Level I mock exam simulations.
- Persisted learner analytics, mastery, and review queue.

V1 excludes runtime AI assistance, paid monetization gates, Level II/III behavior, live LLM-generated questions, native mobile apps, and unreviewed imported content.

## 2. Implementation Phases

### Phase 0: Project Foundation

Create the Next.js/Vercel/Supabase project foundation.

- Initialize Next.js App Router with TypeScript.
- Add Tailwind and shadcn/ui using the project package manager.
- Define dark design tokens matching the UI deck.
- Add base app shell, route groups, environment validation, lint/test scripts, and CI-ready checks.
- Add Supabase client/server utilities and typed environment access.

Exit gate:

- Build passes.
- Unit test runner works.
- `AGENTS.md` and context read/update rules remain intact.

### Phase 1: Auth, Roles, And Base Data

Implement account-required access and role-aware foundations.

- Supabase Auth integration.
- Protected app routes.
- Profile table and RLS.
- Admin role model for content/question workflows.
- Seedable curriculum/version/topic/LOS blueprint structure.

Exit gate:

- Unauthenticated users cannot access learner app routes.
- Users can access only their own profile/learner data.
- Admin routes require admin role.

### Phase 2: Curriculum And Domain Schema

Implement the CFA Level I domain model.

- Versioned curriculum data.
- Level/topic/module/LOS tables.
- Level I exam blueprint data.
- Formula/reference entities.
- Future-compatible question type fields without enabling Level II/III workflows.

Exit gate:

- Level I blueprint can drive mock exam allocation without hard-coded constants.
- Domain seed test validates current v1 taxonomy completeness.

### Phase 3: Study Guide System

Implement structured MDX study guide ingestion and rendering.

- MDX content structure and metadata validation.
- Web reader route and components.
- Formula blocks, examples, key concepts, common traps, notes/highlights/bookmarks hooks.
- Guide release records.
- PDF release generation job contract and Storage artifact tracking.

Exit gate:

- Sample MDX chapter renders in web reader.
- PDF release job can render/store a sample artifact or validated placeholder artifact contract.
- Release cannot become current if validation fails.

### Phase 4: Question Bank And Importer

Implement approved-source question bank operations.

- Source allowlist and provenance model.
- Import run records and candidate lifecycle.
- Parser/importer contracts for approved sources.
- Dedupe candidate detection.
- Admin review and publication workflow.
- Question versioning.

Exit gate:

- Unapproved source import is rejected.
- Imported candidates are not sampleable until reviewed.
- Published question edit creates a new version.

### Phase 5: Practice Generator

Implement deterministic practice set generation.

- Topic/subtopic/difficulty/count filters.
- Stratified sampling by blueprint weights.
- Weak-area and review-mode targeting hooks.
- Insufficient inventory error model.
- Practice session persistence.
- Explanation/review state.

Exit gate:

- Same seed and inventory produce same practice set.
- Sampler never uses unapproved questions.
- Insufficient inventory fails clearly.

### Phase 6: Full Mock Exam

Implement strict Level I mock exam simulation.

- 180-question full mock generation.
- Two 90-question sessions.
- 135-minute session timers.
- Fixed exam snapshots.
- Resume support.
- Navigator grid, flagging, submit warning, final scoring lock.

Exit gate:

- Generated exam follows blueprint and session split.
- Resume restores snapshot/timer/flags/responses.
- Submitted exam cannot be modified.

### Phase 7: Analytics, Mastery, And Review Center

Implement learner analytics and study recommendations.

- Attempt/response/timing/confidence persistence.
- Mastery snapshots by topic and LOS.
- Review queue prioritization.
- Dashboard analytics.
- Exam result analytics and weak-topic diagnosis.

Exit gate:

- Completed practice/exam updates mastery or queues a snapshot refresh.
- Dashboard answers what to study next.
- RLS prevents cross-user analytics access.

### Phase 8: UI Surface Completion

Implement the deck-defined product surfaces.

- Dashboard.
- Study guide overview/reader.
- Formula system.
- Problem set generator.
- Stratified sampling UX.
- Practice session.
- Explanation/review.
- Full exam generator.
- Exam taking.
- Results analytics.
- Review center.
- Onboarding.
- Mobile/responsive and accessibility states.

Exit gate:

- Visual QA compares each significant surface against the design deck.
- Mobile and long-session comfort checks pass.

### Phase 9: Deployment, Ops, And Hardening

Prepare for Vercel/Supabase deployment.

- Vercel env var documentation and validation.
- Supabase migrations and seed process.
- Storage bucket setup.
- Cron/job orchestration.
- Preview deployment smoke test.
- Security and compliance review.

Exit gate:

- Vercel build passes.
- Supabase migrations apply.
- RLS tests pass.
- Job smoke test passes.
- Context is updated for any implementation decisions.

## 3. Implementation Spec Set

The materialization step should create implementation changes/specs for:

1. `implement-app-foundation`
2. `implement-auth-and-roles`
3. `implement-supabase-domain-schema`
4. `implement-study-guide-system`
5. `implement-question-bank-importer`
6. `implement-practice-generator`
7. `implement-full-exam-simulation`
8. `implement-analytics-review-center`
9. `implement-ui-surfaces`
10. `implement-deployment-ops`
11. `implement-test-infrastructure`

Each implementation spec must contain intermediate tests, not just final acceptance tests.

## 4. Cross-Cutting Requirements

- Keep context current in the same change as implementation.
- Preserve v1 scope.
- Use deterministic bank-first generation.
- Never publish unreviewed imported questions.
- Keep long-running jobs out of Vercel requests.
- Use semantic shadcn tokens and deck-derived UI patterns.
- Validate RLS and secret isolation before exposing app flows.

## 5. Final Release Definition

V1 is implementation-complete when:

- User can sign in, onboard, study, practice, take a full mock, review results, and see analytics.
- Admin can import approved candidates, review, publish, and version questions.
- Study guide sample release renders to web and PDF artifact.
- Vercel Preview smoke test passes.
- Supabase RLS and migration tests pass.
- Visual QA passes against the design deck.
- All context shards and OpenSpec specs reflect the implemented behavior.

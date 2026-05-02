# Context Index

This directory is the durable project memory for CFA Preppy. Read this file first, then load only the shards relevant to the task.

## Mandatory Baseline

- `01-product-vision.md`: Product thesis, target users, v1 scope, and success criteria.
- `02-architecture.md`: Next.js, Vercel, Supabase, modules, and background job boundaries.
- `13-decisions.md`: Accepted decisions and rationale.
- For implementation planning/execution work, also read `docs/plans/full-implementation-plan.md`, `docs/plans/implementation-spec-catalog.md`, and `docs/plans/master-execution-plan.md`.

## Task Routing

- Product planning or scope changes: read `01-product-vision.md`, `13-decisions.md`, and the relevant feature shard.
- Architecture, deployment, jobs, env vars, or service boundaries: read `02-architecture.md`, `10-deployment-and-ops.md`, `11-security-compliance.md`.
- CFA curriculum, taxonomy, topics, LOS, or exam blueprint work: read `03-domain-model.md`, `06-practice-and-exam-engine.md`.
- Study guide, MDX, PDF, editorial, or releases: read `04-study-guide.md`, `08-ui-design-system.md`.
- Scraper, importer, source ingestion, or question editing: read `05-question-bank.md`, `11-security-compliance.md`.
- Practice set, mock exam, timer, scoring, or review flow: read `06-practice-and-exam-engine.md`, `07-analytics-and-mastery.md`.
- Progress dashboard, mastery, review queue, analytics, or reporting: read `07-analytics-and-mastery.md`, `22-data-visualization` section inside `08-ui-design-system.md`.
- UI implementation: read `08-ui-design-system.md`, `09-shadcn-rules.md`, and inspect `static/CFA_Preppy_Full_UI_Design_Deck_Contact_Sheets.pdf`.
- Accessibility, mobile, long-session comfort, or responsive behavior: read `08-ui-design-system.md`, `09-shadcn-rules.md`, `12-testing-qa.md`.
- Tests, QA, validation, or release checks: read `12-testing-qa.md`, plus the feature shard.
- Implementation roadmap/spec orchestration: read all files in `docs/plans/`, plus `12-testing-qa.md` and `13-decisions.md`.
- Terminology questions: read `14-glossary.md`.

## Shards

- `01-product-vision.md`: Product, users, v1 launch definition.
- `02-architecture.md`: System architecture and module boundaries.
- `03-domain-model.md`: CFA domain and data concepts.
- `04-study-guide.md`: Study guide authoring, rendering, and release flow.
- `05-question-bank.md`: Question bank, source ingestion, scraper/importer.
- `06-practice-and-exam-engine.md`: Practice and mock exam behavior.
- `07-analytics-and-mastery.md`: Learner state and analytics.
- `08-ui-design-system.md`: PDF-deck-derived UI system and product surfaces.
- `09-shadcn-rules.md`: shadcn/ui implementation rules.
- `10-deployment-and-ops.md`: Vercel, Supabase, jobs, environments.
- `11-security-compliance.md`: RLS, secrets, licensing, CFA compliance.
- `12-testing-qa.md`: Required test and QA strategy.
- `13-decisions.md`: Decision log.
- `14-glossary.md`: Shared terminology.

## Plan Artifacts

- `../plans/full-implementation-plan.md`: Canonical v1 build roadmap.
- `../plans/implementation-spec-catalog.md`: Catalog of implementation OpenSpec changes to generate.
- `../plans/master-execution-plan.md`: Execution graph and gates for implementation changes.

## When To Update Context

Update context in the same change when work changes product behavior, accepted architecture, data models, UI system, source policy, deployment, security, testing, or terminology. If a new file or subsystem does not fit an existing shard, add a shard and link it here.

Context updates are part of done. A change that alters behavior but leaves stale context is incomplete.

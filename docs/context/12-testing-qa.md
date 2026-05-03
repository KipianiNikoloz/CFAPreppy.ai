# Testing And QA

## Foundation Tooling

The app foundation uses:

- `npm run lint` for ESLint over application and config files.
- `npm test` for Vitest unit tests.
- `npm run build` for Next.js production build validation.
- `npm run test:full` as the combined local foundation gate.

Initial foundation coverage includes environment validation and class composition utilities. Later implementation changes must extend this runner rather than replacing it.

Current implementation coverage also validates:

- Level I domain seed completeness.
- MDX-backed study guide loading and complete current-topic/LOS coverage.
- Reviewed/provenance-backed question inventory.
- Deterministic practice sampling.
- Strict mock exam 180/90/135 split.
- Import allowlist and review candidate behavior.

## Unit Tests

Required areas:

- Practice sampler filters and deterministic seeds.
- Topic-weight allocation.
- Mock exam session splitting.
- Duplicate prevention.
- Insufficient inventory failure modes.
- Scoring.
- Mastery snapshot calculations.

## Integration Tests

Required areas:

- Importer allowlist enforcement.
- Provenance capture.
- Dedupe workflow.
- Review gates.
- Question versioning.
- Supabase RLS for user-owned data.
- Admin-only content operations.
- Storage artifact access.

## E2E Tests

Core path:

1. Sign in.
2. Complete onboarding.
3. Open dashboard.
4. Read a study guide section.
5. Generate a practice set.
6. Answer questions.
7. Review explanations.
8. Generate/start a mock exam.
9. Persist results and analytics.

Run E2E against Vercel Preview once deployment exists.

## PDF QA

Validate:

- Headings.
- Formulas.
- Tables.
- TOC.
- Page numbers.
- Asset paths.
- Release metadata.
- Storage access.
- Curriculum topic and LOS coverage before a guide release becomes current.

## Visual QA

UI work must compare implementation to `static/CFA_Preppy_Full_UI_Design_Deck_Contact_Sheets.pdf`.

Check:

- App shell.
- Palette.
- Typography.
- Density.
- Component anatomy.
- Chart styling.
- Form controls.
- Timers.
- Mobile breakpoints.
- Empty/error/offline states.

## Deployment QA

Before production:

- Vercel build passes.
- Required env vars are present.
- Supabase migrations applied.
- RLS policies validated.
- Cron endpoints secured.
- Job queue smoke test passes.
- Storage signed URLs work.

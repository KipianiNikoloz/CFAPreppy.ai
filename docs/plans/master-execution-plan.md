# Master Implementation Execution Plan

This document is the execution graph for `master-implementation-execution`.

## Execution Order

1. `implement-app-foundation`
2. `implement-test-infrastructure`
3. `implement-auth-and-roles`
4. `implement-supabase-domain-schema`
5. `implement-study-guide-system`
6. `implement-question-bank-importer`
7. `implement-practice-generator`
8. `implement-full-exam-simulation`
9. `implement-analytics-review-center`
10. `implement-ui-surfaces`
11. `implement-deployment-ops`

## Parallelism Rules

- Test infrastructure may start after app foundation and should be expanded by each later feature.
- UI surfaces may begin after app foundation but must coordinate with feature data contracts.
- Deployment ops may add env validation early, but final Vercel/Supabase deployment checks run last.
- Do not start practice generation before question bank review/publishing rules exist.
- Do not start full exam simulation before practice sampling and blueprint data exist.
- Do not finalize analytics before attempt/response data exists.

## Gates

Each implementation change must pass:

- Its own OpenSpec validation.
- Relevant unit/integration tests.
- Context update check.
- Dependency-specific smoke test.

Cross-cutting gates:

- RLS gate before exposing learner data.
- Provenance gate before question publication.
- Visual QA gate before UI completion.
- Vercel build gate before deployment completion.
- Supabase migration gate before data-backed feature completion.

## Final Completion Criteria

The master execution is complete when all generated implementation changes are archived or otherwise marked complete, all tests pass, Vercel Preview smoke checks pass, Supabase migrations/RLS are validated, and context accurately reflects the implemented product.

## Context

The app foundation already has Vitest, ESLint, and build scripts. Later features need tests that validate deterministic behavior, inventory constraints, and import gates.

## Decisions

### Decision: Unit tests first

The first infrastructure layer uses fast unit tests over pure modules so feature logic can be validated without Supabase credentials.

### Decision: One local full gate

`npm run test:full` remains the local gate and runs lint, tests, and Next production build.

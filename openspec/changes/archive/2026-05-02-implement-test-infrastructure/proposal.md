## Why

The foundation needs a reusable validation gate before feature changes accumulate. This change extends the initial Vitest/ESLint/Next build setup into the shared test infrastructure used by the v1 implementation.

## What Changes

- Add focused unit coverage for domain seed data, deterministic sampling, mock exam generation, and import validation.
- Keep `npm run test:full` as the local gate for lint, tests, and production build.
- Document the test runner and expected extension points in context.

## Capabilities

### New Capabilities

- `test-infrastructure`: Shared test commands, unit fixtures, and implementation gates.

### Modified Capabilities

- None.

## Impact

- Adds feature-level unit tests under `src/lib`.
- No production data, auth, or deployment behavior changes beyond verification coverage.

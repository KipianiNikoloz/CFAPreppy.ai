## Why

The persisted context defines the product and architecture, but implementation still needs a single roadmap that converts that context into an ordered build plan. Without this roadmap, future specs may be fragmented or miss cross-cutting constraints.

## What Changes

- Add `docs/plans/full-implementation-plan.md` as the canonical full implementation roadmap.
- Add an `implementation-roadmap` capability requiring the roadmap to be context-derived, phase-based, dependency-aware, and test-gated.
- Establish the roadmap as the input to the follow-up spec-materialization change.

## Capabilities

### New Capabilities

- `implementation-roadmap`: Defines the required full implementation roadmap artifact and how it stays aligned with persisted context.

### Modified Capabilities

- None.

## Impact

- Adds planning documentation and OpenSpec requirements only.
- No runtime application code, migrations, dependencies, or deployment changes are introduced.

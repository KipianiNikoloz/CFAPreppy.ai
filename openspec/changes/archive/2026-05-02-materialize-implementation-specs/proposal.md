## Why

The full implementation roadmap identifies the work required for v1, but execution needs concrete OpenSpec implementation changes with requirements, tasks, and intermediate test gates. This change defines the spec-materialization layer that converts the roadmap into those implementation specs.

## What Changes

- Add `docs/plans/implementation-spec-catalog.md` as the source catalog for future implementation specs.
- Add an `implementation-spec-materialization` capability.
- Define required generated implementation changes, dependencies, and test expectations.
- Establish that every generated implementation spec must include context update tasks and validation tasks.

## Capabilities

### New Capabilities

- `implementation-spec-materialization`: Defines how the roadmap is converted into implementation-ready OpenSpec changes/specs with intermediate tests.

### Modified Capabilities

- None.

## Impact

- Adds planning/specification artifacts only.
- No runtime code, migrations, dependencies, or deployment configuration are introduced.

## Why

Once implementation specs are generated, the project needs a master orchestration spec that defines execution order, dependency gates, test gates, and final completion criteria. Without a master spec, subsystem changes could be applied out of order or marked complete without integrated validation.

## What Changes

- Add `docs/plans/master-execution-plan.md` as the implementation execution graph.
- Add a `master-implementation-execution` capability.
- Define execution order, parallelism rules, gates, and final completion criteria.
- Require all implementation changes to pass their own validation and tests before dependent changes complete.

## Capabilities

### New Capabilities

- `master-implementation-execution`: Defines the orchestration layer for executing all implementation and testing specs.

### Modified Capabilities

- None.

## Impact

- Adds orchestration planning/specification artifacts only.
- No runtime app code, migrations, dependencies, or deployment configuration are introduced.

## Context

The repository now has durable context in `AGENTS.md`, `docs/context/`, and current OpenSpec specs. The next step is to synthesize that context into one implementation roadmap that later changes can materialize into detailed implementation specs.

## Goals / Non-Goals

**Goals:**

- Produce a full implementation plan that covers every v1 subsystem.
- Preserve accepted decisions from `docs/context/13-decisions.md`.
- Define build phases, dependency order, test gates, and final release criteria.
- Provide a stable input for `materialize-implementation-specs`.

**Non-Goals:**

- Generate all implementation specs in this change.
- Build application code.
- Add database migrations.
- Start deployment setup.

## Decisions

### Decision: Store the roadmap in `docs/plans/`

Roadmaps are planning artifacts, not context shards and not OpenSpec specs. `docs/plans/` keeps them discoverable without mixing them with durable background context.

### Decision: Keep the roadmap feature-level, not file-level

The repo does not yet contain app code. The roadmap should define subsystems, contracts, dependencies, and tests without inventing final file paths that a later scaffold may change.

### Decision: Make testing gates part of every phase

The implementation roadmap must include intermediate test checkpoints to prevent a late-stage integration-only QA model.

## Risks / Trade-offs

- Roadmap could drift from context -> Mitigation: `implementation-roadmap` requires updates when context or implementation decisions change.
- Roadmap could become too abstract -> Mitigation: it includes named implementation specs and exit gates.
- Roadmap could over-prescribe code layout before scaffolding -> Mitigation: it stays subsystem-level until app foundation exists.

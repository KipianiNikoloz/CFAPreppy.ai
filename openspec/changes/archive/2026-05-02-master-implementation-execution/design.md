## Context

The implementation roadmap and spec catalog split v1 into multiple implementation changes. This master execution layer coordinates those changes so implementation proceeds in a safe order with testing, visual QA, deployment, and context maintenance gates.

## Goals / Non-Goals

**Goals:**

- Define the canonical execution order for implementation changes.
- Allow safe parallelism where dependencies permit.
- Require subsystem tests and validation before dependent work completes.
- Define final release criteria across app, data, UI, deployment, security, and context.

**Non-Goals:**

- Replace subsystem implementation specs.
- Execute runtime implementation directly.
- Skip context/spec updates when implementation reveals new decisions.

## Decisions

### Decision: Master spec coordinates, subsystem specs implement

The master execution spec should not duplicate every subsystem requirement. It owns order, gates, and final completion criteria; subsystem specs own detailed behavior.

### Decision: App foundation precedes everything

Next.js, shadcn, Supabase clients, environment validation, and test runner setup are prerequisites for meaningful feature implementation.

### Decision: RLS/provenance/visual/deployment gates are cross-cutting

These gates cannot be left to one feature. The master spec requires them before final completion.

## Risks / Trade-offs

- Master plan can become stale as generated specs evolve -> Mitigation: final completion requires context and master plan updates.
- Parallel UI work can drift from data contracts -> Mitigation: UI can start early but completes only after feature-backed surfaces pass.
- Test gates can slow implementation -> Mitigation: gates are staged to catch failures at subsystem boundaries.

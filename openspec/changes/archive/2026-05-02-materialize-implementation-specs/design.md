## Context

`docs/plans/full-implementation-plan.md` defines the build roadmap. The next layer needs a repeatable catalog that future agents can use to generate implementation OpenSpec changes without re-deciding subsystem boundaries, test gates, or dependency order.

## Goals / Non-Goals

**Goals:**

- Define the full set of implementation changes to create.
- Require every generated change to include requirements, tasks, intermediate tests, and context update checks.
- Preserve dependencies between app foundation, auth, schema, content, bank, practice, exam, analytics, UI, test infrastructure, and deployment.

**Non-Goals:**

- Create the runtime application.
- Implement the generated changes now.
- Archive generated future changes.

## Decisions

### Decision: Use a catalog document plus OpenSpec capability

The catalog is easier for humans and agents to scan than a very large spec alone. The capability makes the catalog normative enough to validate future work against it.

### Decision: Generate implementation changes by subsystem

Subsystem changes keep work reviewable and allow testing gates to run before dependent features begin. A single giant implementation change would hide dependencies and make failure isolation harder.

### Decision: Include test infrastructure as its own implementation change

Tests are not a final cleanup task. The test harness should appear early and then expand with each feature.

## Risks / Trade-offs

- Too many changes can add coordination overhead -> Mitigation: master execution spec defines ordering and gates.
- Generated specs could diverge from roadmap -> Mitigation: materialization requirements point back to `docs/plans/full-implementation-plan.md`.
- UI work may need data contracts from feature specs -> Mitigation: UI surfaces can start early but cannot complete until feature-backed surfaces pass.

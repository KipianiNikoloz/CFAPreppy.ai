# master-implementation-execution Specification

## Purpose
TBD - created by archiving change master-implementation-execution. Update Purpose after archive.
## Requirements
### Requirement: Master execution plan
The repository SHALL maintain `docs/plans/master-execution-plan.md` as the canonical execution graph for implementation changes.

#### Scenario: Agent starts implementation
- **WHEN** an agent needs to choose the next implementation change
- **THEN** it uses `docs/plans/master-execution-plan.md` to determine order and dependencies

### Requirement: Ordered execution gates
The master execution process MUST enforce dependency order between generated implementation changes.

#### Scenario: Dependent work is attempted
- **WHEN** a change depends on another implementation change
- **THEN** the dependent change is not marked complete until the prerequisite change satisfies its gates

### Requirement: Parallelism boundaries
The master execution plan SHALL identify which work may proceed in parallel and which work must wait.

#### Scenario: UI work starts early
- **WHEN** UI surface work begins before all feature specs are complete
- **THEN** UI completion remains blocked until feature-backed surfaces and visual QA pass

### Requirement: Cross-cutting gates
The master execution process MUST require RLS, provenance, visual QA, Vercel build, Supabase migration, and context update gates before final completion.

#### Scenario: Final release is evaluated
- **WHEN** master implementation is considered complete
- **THEN** all cross-cutting gates have passed or blockers are documented

### Requirement: Subsystem validation
Every implementation change coordinated by the master spec MUST pass its own OpenSpec validation and relevant tests.

#### Scenario: Implementation change completes
- **WHEN** a subsystem implementation change is marked complete
- **THEN** its validation, tests, and context update tasks are complete


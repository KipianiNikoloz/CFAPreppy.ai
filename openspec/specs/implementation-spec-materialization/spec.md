# implementation-spec-materialization Specification

## Purpose
TBD - created by archiving change materialize-implementation-specs. Update Purpose after archive.
## Requirements
### Requirement: Implementation spec catalog
The repository SHALL maintain `docs/plans/implementation-spec-catalog.md` as the source catalog for implementation OpenSpec changes.

#### Scenario: Agent prepares implementation specs
- **WHEN** an agent needs to create implementation changes
- **THEN** it uses `docs/plans/implementation-spec-catalog.md` as the required source list and dependency guide

### Requirement: Generated implementation changes
The materialization process SHALL create implementation OpenSpec changes for app foundation, auth and roles, Supabase domain schema, study guide, question bank/importer, practice generator, full exam simulation, analytics/review center, UI surfaces, deployment/ops, and test infrastructure.

#### Scenario: Catalog is materialized
- **WHEN** the implementation specs are generated
- **THEN** each catalog entry has a corresponding OpenSpec change with proposal, specs, and tasks

### Requirement: Intermediate testing steps
Every generated implementation change MUST include intermediate test or validation tasks appropriate to the subsystem.

#### Scenario: Generated change is reviewed
- **WHEN** a generated implementation change is inspected
- **THEN** its tasks include test checkpoints before final completion

### Requirement: Dependency declarations
Every generated implementation change SHALL state its dependencies on other implementation changes or current specs.

#### Scenario: Dependent feature generated
- **WHEN** a generated feature depends on schema, auth, bank, or sampler behavior
- **THEN** the generated change names those dependencies in proposal, design, or tasks

### Requirement: Context update task
Every generated implementation change MUST include a task to update affected context shards and decisions.

#### Scenario: Implementation changes behavior
- **WHEN** an implementation change alters behavior or decisions
- **THEN** its task list includes context update and OpenSpec validation steps


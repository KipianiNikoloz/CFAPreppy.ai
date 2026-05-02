# test-infrastructure Specification

## Purpose
TBD - created by archiving change implement-test-infrastructure. Update Purpose after archive.
## Requirements
### Requirement: Shared local verification gate
The repository SHALL provide a single command that validates linting, unit tests, and production build.

#### Scenario: Developer verifies implementation
- **WHEN** `npm run test:full` is run
- **THEN** lint, unit tests, and Next.js build complete successfully or report actionable failures

### Requirement: Feature unit coverage
Core deterministic feature modules SHALL include unit tests for seed data, sampling, exam generation, and importer validation.

#### Scenario: Sampler changes
- **WHEN** deterministic sampling behavior changes
- **THEN** unit tests detect reproducibility or strict mock split regressions


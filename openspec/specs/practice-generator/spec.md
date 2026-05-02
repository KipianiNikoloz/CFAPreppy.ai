# practice-generator Specification

## Purpose
TBD - created by archiving change implement-practice-generator. Update Purpose after archive.
## Requirements
### Requirement: Deterministic practice generation
Practice generation SHALL produce the same selected questions for the same seed, inventory, and filters.

#### Scenario: Same seed is reused
- **WHEN** the same practice request is generated twice
- **THEN** the selected question IDs match

### Requirement: Inventory constraint errors
Practice generation MUST fail clearly when reviewed eligible inventory is insufficient.

#### Scenario: Inventory is insufficient
- **WHEN** a request asks for more eligible questions than exist
- **THEN** the system returns an insufficient inventory error


# question-bank-importer Specification

## Purpose
TBD - created by archiving change implement-question-bank-importer. Update Purpose after archive.
## Requirements
### Requirement: Reviewed sampling inventory
The question bank SHALL expose only approved, active, provenance-backed Level I questions for runtime sampling.

#### Scenario: Sampler requests inventory
- **WHEN** practice or mock generation requests questions
- **THEN** only approved active questions with provenance are eligible

### Requirement: Import allowlist
The importer SHALL reject candidates from unapproved sources or hosts.

#### Scenario: Unapproved source import
- **WHEN** an import candidate references an unknown source
- **THEN** validation fails before review


# question-bank Specification

## Purpose
TBD - created by archiving change create-persistent-project-context. Update Purpose after archive.
## Requirements
### Requirement: Approved source ingestion
The question bank SHALL accept content only from licensed, owned, or explicitly approved reusable sources.

#### Scenario: Source is not approved
- **WHEN** an import is requested for a source without approval metadata
- **THEN** the system rejects the import

### Requirement: Provenance for every question
Every imported or authored question MUST have provenance metadata before publication.

#### Scenario: Question lacks provenance
- **WHEN** a question candidate has no source/provenance record
- **THEN** it cannot be published or sampled

### Requirement: Human review gate
Imported question candidates MUST be reviewed before becoming eligible for practice or exam generation.

#### Scenario: Import completes
- **WHEN** an importer normalizes question candidates
- **THEN** the candidates enter review state and are not auto-published

### Requirement: Duplicate detection
The question-bank workflow SHALL detect likely duplicates before publication.

#### Scenario: Candidate matches existing question
- **WHEN** a candidate appears similar to an existing question or version
- **THEN** the system flags the candidate for reviewer resolution

### Requirement: Question versioning
Published questions SHALL be versioned so historical attempts can reference the version shown to the learner.

#### Scenario: Published question edited
- **WHEN** a live question is materially changed
- **THEN** a new question version is created and prior attempts retain the prior version reference


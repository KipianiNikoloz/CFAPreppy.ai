## MODIFIED Requirements

### Requirement: Structured study guide source
The study guide SHALL be authored as structured MDX under source control, with semantic metadata and blocks that can be validated before release.

#### Scenario: Guide chapter added
- **WHEN** a new guide chapter is created
- **THEN** it is represented as MDX with curriculum, topic, learning module, LOS metadata, formulas, examples, traps, takeaways, and related practice references where applicable

### Requirement: Release validation
Guide releases MUST be validated before being presented as current.

#### Scenario: Release validation fails
- **WHEN** PDF rendering, web rendering, semantic block validation, or Level I curriculum coverage validation fails for a guide release
- **THEN** the release is not marked current

## ADDED Requirements

### Requirement: Level I guide coverage
The content system SHALL provide guide coverage for every current CFA Level I topic and app-modeled LOS in the active curriculum version.

#### Scenario: Coverage is checked
- **WHEN** guide content is validated for the active Level I curriculum
- **THEN** every topic and LOS in the app taxonomy is mapped to at least one guide chapter

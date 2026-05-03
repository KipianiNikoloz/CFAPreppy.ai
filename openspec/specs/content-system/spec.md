# content-system Specification

## Purpose
TBD - created by archiving change create-persistent-project-context. Update Purpose after archive.
## Requirements
### Requirement: Structured study guide source
The study guide SHALL be authored as structured MDX under source control, with semantic metadata and blocks that can be validated before release.

#### Scenario: Guide chapter added
- **WHEN** a new guide chapter is created
- **THEN** it is represented as MDX with curriculum, topic, learning module, LOS metadata, formulas, examples, traps, takeaways, and related practice references where applicable

### Requirement: Reviewed guide releases
Study guide content MUST be reviewed before publication into a release.

#### Scenario: Release is published
- **WHEN** a guide release is marked published
- **THEN** the release references reviewed source content and a curriculum version

### Requirement: Versioned PDF artifact
The system SHALL generate study guide PDFs per approved content release and store them as versioned artifacts.

#### Scenario: PDF release generated
- **WHEN** a guide release is approved for PDF output
- **THEN** the generated PDF is stored as a release artifact with metadata and storage location

### Requirement: Web and PDF rendering support
The content system SHALL support rendering guide content to both web reader screens and PDF release artifacts.

#### Scenario: Chapter contains formulas
- **WHEN** a chapter includes formulas, examples, tables, or callouts
- **THEN** those elements render correctly in both web and PDF outputs

### Requirement: Release validation
Guide releases MUST be validated before being presented as current.

#### Scenario: Release validation fails
- **WHEN** PDF rendering, web rendering, semantic block validation, or Level I curriculum coverage validation fails for a guide release
- **THEN** the release is not marked current

### Requirement: Level I guide coverage
The content system SHALL provide guide coverage for every current CFA Level I topic and app-modeled LOS in the active curriculum version.

#### Scenario: Coverage is checked
- **WHEN** guide content is validated for the active Level I curriculum
- **THEN** every topic and LOS in the app taxonomy is mapped to at least one guide chapter

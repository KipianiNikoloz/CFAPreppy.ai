# study-guide-system Specification

## Purpose
TBD - created by archiving change implement-study-guide-system. Update Purpose after archive.
## Requirements
### Requirement: Guide overview and reader
The app SHALL expose study guide overview and chapter reader routes for complete Level I content sourced from structured MDX.

#### Scenario: Learner opens guide chapter
- **WHEN** a learner selects a chapter
- **THEN** the reader shows progress, concepts, formulas, examples, common traps, key takeaways, LOS references, and related practice links

### Requirement: Full Level I guide navigation
The study guide overview SHALL list the full Level I guide corpus grouped by the current curriculum topic set.

#### Scenario: Learner opens study overview
- **WHEN** a learner views the study guide overview
- **THEN** every current Level I topic has at least one visible guide chapter entry

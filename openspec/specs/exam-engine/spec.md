# exam-engine Specification

## Purpose
TBD - created by archiving change create-persistent-project-context. Update Purpose after archive.
## Requirements
### Requirement: Deterministic practice sampling
Practice set generation SHALL select approved questions deterministically from requested filters and sampling options.

#### Scenario: Same seed and inventory
- **WHEN** the same user request, seed, and eligible inventory are used
- **THEN** the sampler returns the same question set

### Requirement: Inventory constraint handling
The sampler MUST report insufficient inventory instead of silently violating requested constraints.

#### Scenario: Not enough eligible questions
- **WHEN** a requested practice set or mock exam cannot be filled from eligible inventory
- **THEN** the system returns a clear constraint failure

### Requirement: Strict Level I mock exam
Full mock exams SHALL follow the selected Level I blueprint exactly.

#### Scenario: Mock exam generated
- **WHEN** a user generates a full Level I mock exam
- **THEN** the exam contains 180 questions split into two 90-question sessions with 135 minutes per session

### Requirement: Exam snapshot stability
Generated mock exams SHALL preserve a fixed question snapshot for the user.

#### Scenario: User resumes exam
- **WHEN** a user resumes an incomplete mock exam
- **THEN** the same questions, order, responses, flags, and timer/session state are restored

### Requirement: Final scoring lock
Submitted mock exams SHALL lock final scoring and review state.

#### Scenario: User submits exam
- **WHEN** the user confirms final submission
- **THEN** the system scores the fixed exam snapshot and prevents further answer changes for that attempt


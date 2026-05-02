# learning-analytics Specification

## Purpose
TBD - created by archiving change create-persistent-project-context. Update Purpose after archive.
## Requirements
### Requirement: Persist learner attempts
The system SHALL persist practice, exam, question, timing, confidence, and review state for authenticated users.

#### Scenario: User answers question
- **WHEN** an authenticated user submits or saves a question response
- **THEN** the system stores the response, selected answer, correctness when known, timing, confidence, and review flags

### Requirement: User-owned analytics
Learner analytics SHALL be scoped to the authenticated user.

#### Scenario: User views analytics
- **WHEN** a user opens their dashboard or analytics screens
- **THEN** the system shows only that user's attempts, mastery, review queue, and recommendations

### Requirement: Mastery snapshots
The system SHALL maintain topic and LOS mastery snapshots derived from learner activity.

#### Scenario: Attempt completed
- **WHEN** a practice set or mock exam attempt is completed
- **THEN** the system updates or queues an update to affected mastery snapshots

### Requirement: Review queue prioritization
The system SHALL maintain a review queue based on missed questions, low-confidence answers, flagged items, weak topics, and due spaced-repetition items.

#### Scenario: User misses question
- **WHEN** a user answers a question incorrectly
- **THEN** the system can add the question, topic, or linked formula to the user's review queue

### Requirement: Decision-oriented analytics
Analytics screens SHALL present metrics that help the learner decide what to study next.

#### Scenario: Dashboard loads
- **WHEN** the user opens the dashboard
- **THEN** the system presents readiness, weak topics, study progress, and a recommended next session


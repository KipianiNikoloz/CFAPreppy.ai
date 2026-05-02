# product-scope Specification

## Purpose
TBD - created by archiving change create-persistent-project-context. Update Purpose after archive.
## Requirements
### Requirement: V1 level scope
The product SHALL target CFA Level I only in v1.

#### Scenario: Level-specific feature planned
- **WHEN** a feature requires CFA Level II, CFA Level III, item sets, pathways, or constructed response
- **THEN** the feature is marked out of v1 scope unless a future spec modifies this requirement

### Requirement: Account-required access
The product SHALL require user authentication for learner-facing prep flows in v1.

#### Scenario: User opens prep workflow
- **WHEN** an unauthenticated user attempts to access study, practice, exam, review, or analytics workflows
- **THEN** the system requires sign-in before continuing

### Requirement: Free v1 access
The product SHALL be free in v1 and MUST NOT gate v1 runtime behavior behind paid plans.

#### Scenario: User accesses v1 feature
- **WHEN** an authenticated user accesses a v1 learner feature
- **THEN** the system does not require payment or subscription status

### Requirement: No runtime AI in v1
The product MUST NOT provide runtime AI assistance in v1.

#### Scenario: User studies a topic
- **WHEN** a user views study, practice, review, or exam screens
- **THEN** the system does not expose live AI chat, live AI-generated questions, or AI-generated personalized answers

### Requirement: Bank-first generation
The product SHALL generate practice sets and exams by deterministically selecting reviewed question-bank items.

#### Scenario: Practice set generated
- **WHEN** a user requests a practice set
- **THEN** every selected question comes from approved question-bank inventory


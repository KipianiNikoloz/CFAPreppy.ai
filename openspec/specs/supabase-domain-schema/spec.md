# supabase-domain-schema Specification

## Purpose
TBD - created by archiving change implement-supabase-domain-schema. Update Purpose after archive.
## Requirements
### Requirement: Versioned Level I schema
The database SHALL represent Level I curriculum versions, topics, modules, LOS, and blueprint weights.

#### Scenario: Current curriculum is seeded
- **WHEN** seed SQL runs
- **THEN** the current Level I curriculum version exists

### Requirement: Learner data isolation
Learner-owned tables SHALL enable RLS with user-owned policies.

#### Scenario: User-owned data is queried
- **WHEN** a learner queries attempts, practice sets, mock exams, or mastery
- **THEN** RLS restricts access to rows owned by that learner


# auth-and-roles Specification

## Purpose
TBD - created by archiving change implement-auth-and-roles. Update Purpose after archive.
## Requirements
### Requirement: Account-required learner access
Learner application routes SHALL require a signed-in session.

#### Scenario: Anonymous learner route request
- **WHEN** an unauthenticated user requests `/app`
- **THEN** the user is redirected to `/sign-in`

### Requirement: Admin route authorization
Admin routes SHALL require an explicit admin role.

#### Scenario: Learner requests admin route
- **WHEN** a learner session requests `/admin`
- **THEN** the user is redirected to the learner dashboard


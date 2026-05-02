# security-compliance Specification

## Purpose
TBD - created by archiving change create-persistent-project-context. Update Purpose after archive.
## Requirements
### Requirement: RLS on exposed data
Supabase tables exposed to client access SHALL have Row Level Security enabled with policies matching data ownership and roles.

#### Scenario: User data queried
- **WHEN** a user queries attempts, responses, mastery, notes, or review queue data
- **THEN** RLS restricts results to data the user is authorized to access

### Requirement: Service role isolation
Service-role credentials MUST be used only in trusted server or worker contexts and MUST NOT be exposed to browsers.

#### Scenario: Client bundle built
- **WHEN** the web client is built and delivered
- **THEN** service-role credentials and source credentials are absent from client-exposed code and environment variables

### Requirement: Content provenance enforcement
Questions and imported content MUST retain source and licensing provenance before publication.

#### Scenario: Reviewer publishes question
- **WHEN** a reviewer attempts to publish a question
- **THEN** the system verifies that provenance and source approval metadata exist

### Requirement: CFA non-affiliation posture
The product SHALL use non-affiliation language and MUST NOT imply endorsement by CFA Institute.

#### Scenario: Public or app branding displayed
- **WHEN** the product references CFA exam preparation
- **THEN** it uses distinct CFA Preppy branding and appropriate non-affiliation disclaimer language

### Requirement: Importer allowlist
The importer MUST fetch only configured approved sources.

#### Scenario: Import job starts
- **WHEN** an import job is started
- **THEN** the system verifies the source is allowlisted before fetching content


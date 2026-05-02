# app-foundation Specification

## Purpose
TBD - created by archiving change implement-app-foundation. Update Purpose after archive.
## Requirements
### Requirement: Next.js application foundation
The system SHALL provide a runnable Next.js App Router application using TypeScript with CI-ready scripts for development, build, linting, and tests.

#### Scenario: Developer installs dependencies
- **WHEN** a developer installs project dependencies
- **THEN** `npm run build`, `npm run lint`, and `npm test` are available from the repository root

#### Scenario: App route renders
- **WHEN** the application runs locally
- **THEN** the root route renders a CFA Preppy app entry surface instead of a marketing landing page

### Requirement: Deck-derived semantic token system
The frontend SHALL define shadcn-compatible semantic tokens that encode the CFA Preppy dark cockpit identity from the UI design deck.

#### Scenario: Component styling is authored
- **WHEN** application components need colors, borders, or typography
- **THEN** they use semantic tokens such as background, foreground, primary, muted, border, accent, destructive, and chart tokens

#### Scenario: Raw product colors are needed
- **WHEN** raw color values are introduced for product styling
- **THEN** they are defined in the global token system rather than scattered through component markup

### Requirement: Base app shell
The system SHALL include a base shell structure ready for account-required learner flows, with left navigation, contextual top bar, and compact content regions.

#### Scenario: Learner app foundation renders
- **WHEN** the root app surface is displayed
- **THEN** it presents dense study cockpit navigation for dashboard, study guide, practice, mock exams, review, and analytics

#### Scenario: Future protected routes are added
- **WHEN** auth and learner routes are implemented later
- **THEN** the shell structure can wrap those routes without replacing the foundation

### Requirement: Typed runtime environment
The system SHALL validate required and optional runtime environment values through a typed helper before service clients rely on them.

#### Scenario: Environment values are read
- **WHEN** application code needs Supabase URL, publishable key, service role key, or app URL values
- **THEN** it reads them through the shared environment helper

#### Scenario: Required public environment values are absent
- **WHEN** Supabase public configuration is required but missing
- **THEN** the helper reports a deterministic validation error

### Requirement: Supabase utility boundary
The system SHALL provide Supabase browser and server utility functions without implementing auth flows or role behavior in this change.

#### Scenario: Client-side Supabase access is needed
- **WHEN** later auth or data features need a browser Supabase client
- **THEN** they can create it through the shared browser utility

#### Scenario: Server-side Supabase access is needed
- **WHEN** later server code needs user-scoped Supabase access
- **THEN** it can create it through the shared server utility using Next.js cookies

### Requirement: Foundation tests
The foundation SHALL include focused tests for shared utilities and script health that later implementation changes can extend.

#### Scenario: Utility behavior changes
- **WHEN** environment parsing or class composition behavior changes
- **THEN** the foundation test suite detects regressions

#### Scenario: Later specs add features
- **WHEN** later implementation changes add auth, schema, guide, bank, practice, exam, analytics, UI, or ops behavior
- **THEN** they can add tests without replacing the foundation test runner


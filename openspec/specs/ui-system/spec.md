# ui-system Specification

## Purpose
TBD - created by archiving change create-persistent-project-context. Update Purpose after archive.
## Requirements
### Requirement: Design deck source of truth
The product UI SHALL use `static/CFA_Preppy_Full_UI_Design_Deck_Contact_Sheets.pdf` as the primary visual reference.

#### Scenario: UI surface implemented
- **WHEN** a product UI surface is implemented or materially changed
- **THEN** the implementation follows the relevant deck surface, visual system, and interaction patterns

### Requirement: Exam readiness cockpit identity
The UI SHALL preserve the deck's dark premium exam readiness cockpit identity.

#### Scenario: App shell rendered
- **WHEN** the app shell is displayed
- **THEN** it uses deep navy/graphite surfaces, muted gold primary accent, blue analytics accents, restrained borders, and dense readable layout

### Requirement: shadcn composition
Product UI SHALL use shadcn/ui composition and semantic tokens for reusable components.

#### Scenario: Form or panel built
- **WHEN** a form, panel, table, chart, dialog, sheet, badge, empty state, or navigation element is implemented
- **THEN** it uses the appropriate shadcn primitive or documented local extension with semantic tokens

### Requirement: V1 surface coverage
The UI system SHALL support dashboard, guide, formula, practice, exam, result, review, onboarding, mobile, accessibility, and edge-case surfaces.

#### Scenario: V1 feature implemented
- **WHEN** a v1 feature screen is built
- **THEN** it maps to an existing deck-defined product surface or records the approved extension in UI context

### Requirement: Visual QA against deck
Significant UI changes MUST be visually checked against the PDF-derived design system.

#### Scenario: UI change is reviewed
- **WHEN** a significant UI change is completed
- **THEN** the reviewer can verify palette, typography, density, component anatomy, and responsive behavior against the design deck


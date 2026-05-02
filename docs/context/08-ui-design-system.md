# UI Design System

## Source Of Truth

The product UI is based on `static/CFA_Preppy_Full_UI_Design_Deck_Contact_Sheets.pdf`. Future UI work must inspect the deck directly and preserve its design intent.

The deck defines a premium CFA exam preparation cockpit. It is restrained, high-trust, dense, and finance-native. It should not drift into generic SaaS dashboards, playful education apps, bright marketing pages, or card-heavy landing-page composition.

## Brief Distillation

- Subject: CFA Level I preparation app.
- Audience: serious candidates and finance professionals.
- Functional center: decide what to study, learn concepts, practice, simulate exams, diagnose weaknesses, and improve.
- Emotional target: calm control, exam readiness, precision, trust.
- Vibe cues: institutional finance terminal, disciplined study cockpit, dark premium surfaces, gold CFA-like accent, blue analytical charts.
- Rejection cues: gamified learning, generic AI tutor, neon dashboards, motivational fluff, stock education visuals.

## Chosen Direction

Direction: Exam Readiness Cockpit.

Preserve the tension between high-density professional tooling and long-session reading comfort. The interface may be compact, but it must remain legible, calm, and decision-oriented.

## Visual System

- Background: deep navy / near-black app background.
- Surfaces: graphite and slate panels with restrained borders.
- Primary accent: muted gold for primary actions, exam readiness, and brand emphasis.
- Analytics accent: blue for progress, bars, trends, and measurable performance.
- Success: restrained green.
- Warning: amber/gold.
- Danger: muted red.
- Typography: Inter-like sans-serif with disciplined hierarchy.
- Rhythm: compact, grid-based, dense but readable.
- Radius: restrained, generally small-to-medium.
- Shadows: minimal; use borders and contrast more than elevation.
- Icons: thin, finance-tooling style; shield, book, list, timer, chart, target, formula, review.

## Implemented Token Baseline

The initial frontend foundation defines the deck-derived token baseline in `src/app/globals.css` using Tailwind CSS v4 `@theme inline` mappings. Product UI should continue to consume semantic classes such as `bg-background`, `bg-card`, `text-muted-foreground`, `border-border`, `bg-primary`, and chart tokens instead of raw component-level colors.

The root app surface is a first-pass app cockpit shell, not final visual QA for every deck surface. Later UI implementation must still compare significant screens against `static/CFA_Preppy_Full_UI_Design_Deck_Contact_Sheets.pdf`.

## Product Surfaces From Deck

V1 implementation should cover these deck-defined surfaces:

- Dashboard.
- Study guide overview.
- Study guide reading experience.
- Formula and definition system.
- Problem set generator.
- Stratified sampling UX.
- Practice session interface.
- Explanation and review experience.
- Full exam generator.
- Full exam-taking interface.
- Exam results and analytics.
- Review center.
- Onboarding flow.
- Mobile and responsive strategy.
- Accessibility and long-session comfort.
- States and edge cases.

Deck surfaces for AI assistance and premium/monetization are future references only in v1.

## App Shell

Use a persistent dark shell with:

- Left navigation for primary product areas.
- Top contextual bar for breadcrumbs, level/curriculum selector, search, notifications/settings/profile.
- Utility drawer or right panel for formula bank, notes, bookmarks, flagged items, or AI/future assistance where applicable.
- Session timer/status when in practice or exam flows.

Navigation must support deep study workflows without making the app feel like a marketing site.

## Components

Core component families:

- Topic card.
- Progress bar.
- Formula block.
- Question card.
- Explanation panel.
- Difficulty badge.
- Topic-weight chart.
- Exam timer.
- Review queue item.
- Analytics card.
- CTA buttons.
- Sidebar navigation.

Components should be compact, consistent, and scannable. Cards are allowed for real repeated entities and dashboard panels, but avoid nested cards and decorative card grids.

## Interaction Patterns

The deck emphasizes:

- Keyboard shortcuts for exam/practice operations.
- Hover definitions and inline formula explanations.
- Progressive disclosure for dense explanations.
- Sticky study tools.
- Immediate feedback after actions.
- Subtle motion only where it clarifies state.
- Responsive reflow that preserves the highest-value task on smaller screens.

## Accessibility And Comfort

The UI must support long study sessions:

- High contrast.
- Readable text size.
- Adjustable or comfortable formula rendering.
- Reduced motion.
- Focus mode.
- Keyboard navigation.
- Timer controls that are visible but not anxiety-inducing.
- Light-mode comfort surface may exist where the deck defines it, but dark mode is the primary identity.

## Anti-Generic Guardrails

Do not add:

- Hero-style marketing sections inside the app.
- Decorative gradient blobs or generic SaaS bento grids.
- Oversized motivational copy.
- Bright gamified achievement UI.
- Unapproved AI chat chrome.
- Random icons or badges that do not support a decision.
- Cream/off-white substitutions for the deck's dark identity.

## Visual QA

Every significant UI implementation must compare against the PDF-derived deck references for:

- Shell layout.
- Density.
- Typography.
- Palette.
- Borders/radius.
- Component anatomy.
- Chart style.
- Mobile behavior.
- State and edge-case treatment.

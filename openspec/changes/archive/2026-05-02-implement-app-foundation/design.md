## Context

The repository currently contains durable context, OpenSpec specs, and UI design assets, but no runnable app. The master execution plan requires app foundation first so later changes can build on stable routing, styling, environment access, Supabase utilities, and tests.

Relevant context:

- `docs/context/01-product-vision.md`
- `docs/context/02-architecture.md`
- `docs/context/08-ui-design-system.md`
- `docs/context/09-shadcn-rules.md`
- `docs/context/12-testing-qa.md`
- `docs/context/13-decisions.md`
- `docs/plans/full-implementation-plan.md`
- `docs/plans/implementation-spec-catalog.md`
- `docs/plans/master-execution-plan.md`
- `openspec/specs/master-implementation-execution/spec.md`

## Goals / Non-Goals

**Goals:**

- Establish a minimal but real Next.js App Router project.
- Encode the UI deck's dark, dense, finance-cockpit identity as semantic CSS tokens.
- Provide shadcn-compatible component conventions and utilities without overbuilding product surfaces.
- Prepare Supabase Auth/data integration through typed env and client/server helpers.
- Add CI-ready scripts and a small test surface proving the foundation works.

**Non-Goals:**

- Implement Supabase Auth flows, profiles, RLS, migrations, or admin roles.
- Implement study guide, question bank, practice, mock exam, analytics, or deployment automation.
- Add runtime AI, monetization, CFA Levels II/III, or live question generation.

## Decisions

### Decision: Scaffold manually in-repo

The project foundation should be committed as explicit source files rather than generated as opaque CLI output. This keeps the initial structure small and makes later OpenSpec tasks easier to review.

### Decision: Use semantic tokens from the start

The design deck requires a premium dark cockpit interface. Tokens belong in global CSS and Tailwind theme variables so later shadcn/ui components can use `bg-background`, `text-muted-foreground`, `border-border`, and related semantic classes.

### Decision: Supabase helpers are utility-only in this change

This change may add Supabase client/server creation helpers and env validation, but auth behavior and RLS are owned by `implement-auth-and-roles`.

### Decision: Tests are smoke-level for foundation

This change should prove scripts, env parsing defaults, route rendering, and shared utility behavior. Deeper integration, RLS, and E2E coverage are introduced by later implementation changes.

## Implementation Outline

- Add package/config files: `package.json`, `next.config.mjs`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.mjs`, `components.json`, test config, and lint config.
- Add `src/app` routes and global styles.
- Add `src/components` primitives needed for the base shell and home/dashboard placeholder.
- Add `src/lib` helpers for `cn`, typed environment validation, and Supabase clients.
- Add baseline unit tests for env parsing and class merging.
- Add minimal smoke route content that preserves v1 constraints and deck direction.

## Risks / Trade-Offs

- Dependencies cannot be verified until installed; mitigation is to keep dependency choices conventional and run install/build/test once available.
- The first shell can become too feature-specific; mitigation is to keep it as a foundation placeholder and leave feature behavior to later specs.
- UI deck inspection is required for later significant surfaces; this change encodes only the baseline identity and avoids claiming full visual QA coverage.

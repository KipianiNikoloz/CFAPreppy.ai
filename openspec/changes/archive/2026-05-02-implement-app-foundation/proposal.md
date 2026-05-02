## Why

CFA Preppy needs a runnable application foundation before feature work can begin. The master execution plan names this as the first dependency for auth, schema, study guide, practice, UI, testing, and deployment work.

## What Changes

- Create a Next.js App Router foundation with TypeScript.
- Add Tailwind and shadcn/ui conventions with CFA Preppy deck-derived semantic tokens.
- Add a protected-app-ready shell structure with dense dark cockpit styling.
- Add typed environment validation for Supabase and app runtime configuration.
- Add Supabase browser/server client utilities for later auth and data work.
- Add baseline lint, test, and build scripts.

## Capabilities

### New Capabilities

- `app-foundation`: Covers the runnable Next.js project foundation, token system, base shell, environment validation, Supabase utilities, and baseline tests.

### Modified Capabilities

- None.

## Impact

- Adds project root frontend files, package scripts, Tailwind/shadcn configuration, source app structure, shared utilities, and initial tests.
- Introduces npm dependencies for Next.js, React, Tailwind, shadcn-compatible primitives, Supabase clients, validation, and test tooling.
- Does not introduce product data migrations, live auth flows, paid access, runtime AI, or question generation.

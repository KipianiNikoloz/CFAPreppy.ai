# CFA Preppy Agent Instructions

This repository uses persistent, sharded context. Treat the context files as living project memory, not as archival notes.

## Required Read Order

1. Read `docs/context/00-index.md` before doing any planning, implementation, review, or debugging.
2. Read every shard that `00-index.md` marks as relevant to the task.
3. Read the matching OpenSpec capability under `openspec/specs/` or the active change under `openspec/changes/` before changing behavior.
4. For UI work, inspect `static/CFA_Preppy_Full_UI_Design_Deck_Contact_Sheets.pdf` and read `docs/context/08-ui-design-system.md` plus `docs/context/09-shadcn-rules.md`.

## Context Maintenance Is Required

Context must be updated in the same change whenever work alters any of the following:

- Product scope, v1 boundaries, user access, pricing, or excluded capabilities.
- Architecture, deployment, background job boundaries, environment variables, or external services.
- CFA domain model, curriculum taxonomy, exam blueprint, question model, study guide structure, or analytics logic.
- UI visual system, shadcn component rules, design-deck interpretation, accessibility rules, or responsive behavior.
- Security, RLS, secret handling, content provenance, source licensing, or CFA disclaimer policy.
- Testing strategy, acceptance criteria, QA process, or operational checks.

When a decision changes, update `docs/context/13-decisions.md` with the superseding decision and rationale. When a new subsystem is added, create or extend a context shard and link it from `docs/context/00-index.md`. When requirements change, update the relevant OpenSpec spec in the same change. If context is intentionally not updated, record the reason in the change tasks or final notes.

## Non-Negotiable Project Constraints

- V1 targets CFA Level I only.
- The app is account-required and free in v1.
- Runtime AI assistance and monetization are out of v1 scope, even though the design deck contains future reference screens.
- Question generation is bank-first and deterministic. Do not generate live questions from an LLM in v1.
- Question-bank content must be licensed, owned, or explicitly approved for reuse. Importers must track provenance and review status.
- Next.js is deployed to Vercel. Supabase is the system of record for auth, Postgres data, Storage, RLS, and job orchestration.
- Vercel Functions must stay short-lived. Long-running scraping, import, tagging, and PDF rendering work belongs in queued/chunked background workflows.
- The UI source of truth is `static/CFA_Preppy_Full_UI_Design_Deck_Contact_Sheets.pdf`.
- Product UI uses shadcn/ui composition with semantic tokens. Avoid ad hoc component markup and raw one-off color styling.

## OpenSpec Workflow

- Use OpenSpec changes for meaningful product, architecture, data, UI, or behavior changes.
- Specs define what the system must do. Context shards explain why decisions exist and how future agents should reason.
- Do not let implementation drift from specs. If implementation reveals a better decision, update the spec and context deliberately.

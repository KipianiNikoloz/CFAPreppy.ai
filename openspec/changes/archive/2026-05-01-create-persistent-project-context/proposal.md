## Why

The repository currently has the product architecture, CFA domain decisions, UI direction, deployment assumptions, and agent operating rules only in conversation history. Future implementation work needs durable, sharded project memory so humans and agents can make consistent decisions without rediscovering the same context.

## What Changes

- Add a root `AGENTS.md` that serves as the mandatory entrypoint for future agents and explicitly requires context to be kept current.
- Add a sharded `docs/context/` knowledge base that is human-readable and agent-readable.
- Add OpenSpec capabilities that formalize persistent context, product scope, content workflows, question-bank rules, exam generation, learning analytics, UI system, deployment, and compliance requirements.
- Add a first OpenSpec change that documents how the persistent context system is created and validated.
- Establish the UI design deck at `static/CFA_Preppy_Full_UI_Design_Deck_Contact_Sheets.pdf` as the product UI source of truth.
- Establish Vercel as the Next.js deployment target and Supabase as the auth/data/storage/job backbone.

## Capabilities

### New Capabilities

- `project-context`: Persistent repo memory, root agent instructions, context shard routing, and context maintenance requirements.
- `product-scope`: V1 CFA Preppy product scope, access model, excluded runtime capabilities, and launch boundaries.
- `content-system`: Study guide authoring, review, release, rendering, and PDF artifact requirements.
- `question-bank`: Approved source ingestion, provenance, review gates, dedupe, and versioned question-bank requirements.
- `exam-engine`: Deterministic practice set generation and strict Level I full mock exam behavior.
- `learning-analytics`: Persisted learner attempts, response data, mastery, review queue, and analytics requirements.
- `ui-system`: PDF-design-deck-driven UI system, shadcn/ui component constraints, semantic tokens, and visual QA requirements.
- `deployment`: Vercel deployment, Supabase-backed runtime architecture, environment configuration, and long-running job boundaries.
- `security-compliance`: RLS, secret handling, content licensing, provenance, and CFA non-affiliation requirements.

### Modified Capabilities

- None.

## Impact

- Adds documentation and OpenSpec artifacts only.
- No runtime app code, database migrations, package dependencies, or deployed infrastructure are added by this change.
- Future implementation changes must read and update the new context shards and matching OpenSpec specs when behavior or decisions change.

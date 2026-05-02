## Context

The repository is currently an OpenSpec scaffold plus the UI design deck. The product and architecture decisions exist outside the repo, so future agents would otherwise have to infer critical constraints from conversation history. This change creates durable repo memory before runtime implementation begins.

The context system has three layers:

- `AGENTS.md`: the mandatory entrypoint and maintenance contract for future agents.
- `docs/context/*.md`: sharded human/agent-readable rationale and implementation context.
- OpenSpec capability specs: normative requirements that future changes must preserve or explicitly modify.

## Goals / Non-Goals

**Goals:**

- Make project context persistent, discoverable, and easy to maintain.
- Shard context by topic so agents can load only relevant files.
- Require context updates when decisions or behavior change.
- Formalize v1 product, architecture, content, question-bank, exam, analytics, UI, deployment, and compliance constraints.
- Reference the UI deck as the UI source of truth.

**Non-Goals:**

- Build the Next.js application.
- Add Supabase migrations.
- Add shadcn components.
- Implement scraper/importer code.
- Generate the study guide PDF.
- Archive the OpenSpec change.

## Decisions

### Decision: Use root `AGENTS.md` as the entrypoint

Future agents need a single file that tools commonly discover automatically. Root `AGENTS.md` is the right orchestration point because it can define required read order, non-negotiable constraints, and the context maintenance rule.

Alternative considered: only use `docs/context/00-index.md`. This is weaker because agents may not know to read it first.

### Decision: Shard context under `docs/context/`

The product spans architecture, CFA domain modeling, content workflows, question ingestion, exam generation, analytics, UI, deployment, and compliance. A single long document would be hard to maintain and easy for agents to skip. Shards keep context readable and task-addressable.

Alternative considered: create one `PROJECT_CONTEXT.md`. This would be simpler initially but less scalable.

### Decision: Use OpenSpec specs for normative requirements

Context shards carry rationale and implementation memory. Specs define testable requirements. Keeping both avoids turning narrative docs into the only source of truth.

Alternative considered: docs only. This would not integrate with OpenSpec validation and future change workflows.

### Decision: Context updates are part of done

The context system only works if it stays current. `AGENTS.md`, `00-index.md`, and `project-context` specs all require updates when product behavior, architecture, UI rules, deployment, security/compliance, tests, or accepted decisions change.

Alternative considered: update context only during occasional documentation passes. This would allow rapid drift.

### Decision: Current implementation creates docs plus active OpenSpec delta specs

The actual persistent context files live at repo root and `docs/context/`. The OpenSpec specs live under this active change until the change is archived through the standard workflow.

Alternative considered: write directly to `openspec/specs/`. That bypasses the change workflow and makes the initial context less reviewable.

## Risks / Trade-offs

- Context can become stale -> Mitigation: root `AGENTS.md` and specs require updates as part of every behavior-changing change.
- Too much context can slow agents -> Mitigation: `00-index.md` routes tasks to relevant shards instead of requiring every shard for every task.
- Specs and shards can diverge -> Mitigation: specs are normative; shards carry rationale. Changes that alter requirements must update both.
- UI deck interpretation may be incomplete -> Mitigation: UI shard requires direct inspection of the PDF for significant UI work.
- Active change specs are not current specs until archived -> Mitigation: keep this change focused, validate it, then archive after review if desired.

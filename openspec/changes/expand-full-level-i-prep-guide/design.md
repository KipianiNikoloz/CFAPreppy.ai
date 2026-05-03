## Context

The app already has `/app/study` and `/app/study/[slug]`, but they read a small in-memory TypeScript array. Durable context requires structured MDX source, versioned releases, approximately 300-page equivalent guide output, and PDF artifact support. This change implements the source and validation foundation needed for a complete Level I guide without adding a full PDF worker in the same step.

## Decisions

### Decision: Constrained MDX source parsed locally

Use source-controlled `.mdx` files with YAML-like frontmatter and a constrained set of semantic block headings. This keeps the corpus editable and reviewable now, while leaving room for a future full MDX compiler/PDF renderer.

### Decision: Coverage is measured against app taxonomy

The first complete guide release is validated against the current `curriculumTopics` taxonomy and `CURRICULUM_VERSION`. Every topic and LOS modeled by the app must appear in at least one guide chapter before the release is treated as complete.

### Decision: Private material does not publish

Personal imported notes may inform private study workflows later, but published guide releases and PDF artifacts must be built from source-controlled guide files only.

## Data Flow

1. MDX files live under `src/content/study-guide/level-i/`.
2. `src/lib/study-guide/chapters.ts` reads, parses, sorts, and validates those files.
3. Study routes consume the parsed chapter model.
4. Validation tests assert frontmatter integrity, semantic block integrity, and full LOS/topic coverage.

## Risks

- The initial content is intentionally concise and should be editorially expanded over time.
- The constrained parser is not a replacement for a full MDX compiler; it is a safe bridge from typed seed data to source-authored guide content.

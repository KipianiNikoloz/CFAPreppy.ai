# Study Guide

## Source Format

The study guide source is structured MDX under source control. MDX should be semantic and reusable across web rendering and PDF release rendering.

Chapters should encode:

- Level and curriculum version.
- Topic and learning module.
- LOS coverage.
- Concepts.
- Formulas.
- Examples.
- Tables.
- Key takeaways.
- Linked practice references.

The implemented guide source now lives under `src/content/study-guide/level-i/` as constrained MDX files. `src/lib/study-guide/chapters.ts` parses frontmatter and semantic block directives into the app reader model.

## Rendering Model

The web reader renders MDX as interactive app content. The PDF renderer builds a versioned release artifact from approved MDX. The target deliverable is a professional approximately 300-page study guide.

PDFs are generated per content release, not on demand per user. Store release artifacts in Supabase Storage and reference them from Postgres.

## Editorial Workflow

V1 uses Git-reviewed content. Content changes should go through pull request review before release. A release record should identify source revision, curriculum version, release status, PDF artifact path, and validation result.

## Reader UX

The reading experience follows the design deck:

- Dense but comfortable dark app shell.
- Breadcrumbs and section progress.
- Formula blocks.
- Key concept callouts.
- Worked examples.
- Common trap warnings.
- Notes/highlights/bookmarks panel.
- Related practice questions and linked formulas.

## Quality Requirements

Guide rendering must preserve formulas, tables, headings, references, and page structure. PDF generation must be validated before a release is published.

Guide validation must also prove that every current Level I topic and app-modeled LOS is covered by at least one source-controlled chapter. Private or personal study notes are not part of published guide release content unless they are explicitly approved for reuse.

## Implemented Baseline

The runnable app includes a first-pass MDX-backed Level I guide corpus covering all current app-modeled topics and LOS. Learner routes are:

- `/app/study`
- `/app/study/[slug]`

The reader renders paragraphs, headings, formula blocks, common traps, worked examples, key takeaways, LOS references, and related practice links. Full MDX compilation and PDF rendering remain future hardening work backed by the `guide_releases` table and job contract.

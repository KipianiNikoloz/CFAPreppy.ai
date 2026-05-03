## Why

The current study guide is only a small typed seed dataset, so it cannot serve as a reliable prep source for CFA Level I candidates. V1 already requires a structured guide with web/PDF releases; this change expands that baseline into complete Level I coverage backed by validation.

## What Changes

- Replace typed seed guide content with structured MDX source under version control.
- Add a first-pass Level I guide corpus covering every current app-modeled topic, module, and LOS.
- Add semantic guide blocks for formulas, worked examples, common traps, key takeaways, and practice links.
- Add validation that prevents a guide release from being considered complete when curriculum coverage or required block metadata is missing.
- Keep private/personal study material out of published guide releases unless it is explicitly approved for reuse.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `content-system`: Require Level I curriculum coverage validation and richer semantic MDX source for guide releases.
- `study-guide-system`: Render the MDX-backed full guide corpus through the existing study overview and chapter reader routes.

## Impact

- Affects study guide source content, guide parsing/validation, study guide UI rendering, guide tests, and study-guide context/specs.
- Does not add runtime AI, monetization, CFA Levels II/III, or live question generation.

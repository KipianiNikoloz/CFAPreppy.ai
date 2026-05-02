## Context

Generation means deterministic selection from reviewed inventory. The sampler must not degrade quality silently when inventory is insufficient.

## Decisions

### Decision: Seeded pure sampler

Sampling is implemented as a pure function with deterministic shuffling and explicit inventory errors.

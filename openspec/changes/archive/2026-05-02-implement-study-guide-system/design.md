## Context

The durable context calls for MDX source, web rendering, and PDF release artifacts. This implementation adds a typed chapter model and reader surface; full MDX/PDF rendering jobs can build on the same guide release contract.

## Decisions

### Decision: Typed seed chapters

Use typed chapter content for the first runnable slice so guide pages work without adding MDX compilation complexity.

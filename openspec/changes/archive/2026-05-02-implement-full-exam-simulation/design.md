## Context

Full mocks build on the reviewed question bank and deterministic sampler.

## Decisions

### Decision: Mock generation wraps stratified sampling

The mock generator requests 180 stratified questions and then persists a fixed two-session snapshot shape.

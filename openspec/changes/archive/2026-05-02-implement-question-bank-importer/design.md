## Context

V1 sampling eligibility depends on approved, active, provenance-backed question versions. Importers queue candidates for review and never auto-publish.

## Decisions

### Decision: Owned seed bank

Use generated owned seed questions for the runnable v1 slice, with explicit owned provenance.

### Decision: Import validation is allowlist-first

Candidate validation rejects unknown sources and hosts before review.

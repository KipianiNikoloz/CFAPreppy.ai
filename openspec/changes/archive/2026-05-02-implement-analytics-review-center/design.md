## Context

Analytics must be user-owned under RLS in production. The local app uses deterministic demo responses to exercise the analytics surfaces.

## Decisions

### Decision: Snapshot-shaped analytics

Mastery is calculated into topic snapshots that dashboards can render without recomputing every raw event.

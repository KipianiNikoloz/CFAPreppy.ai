## Context

Supabase is the system of record. The schema models Level I only while leaving extension points for future versions and question versions.

## Decisions

### Decision: Versioned curriculum

Curriculum topics, modules, LOS, and question versions are tied to `curriculum_versions`.

### Decision: User-owned RLS

Profiles, practice sets, mock exams, responses, and mastery snapshots are protected with user-owned RLS policies.

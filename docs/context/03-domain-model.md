# Domain Model

## CFA Scope

V1 targets CFA Level I. The system must model future expansion to Levels II and III without implementing them in v1.

## Curriculum Taxonomy

Represent curriculum as versioned data:

- Level.
- Curriculum version.
- Topic.
- Learning module.
- Learning outcome statement.
- Reading/guide chapter references.
- Exam blueprint weights.

Do not hard-code topic weights or exam structure into business logic. Use versioned blueprint data so future curriculum changes are data updates.

## Level I Exam Model

The Level I mock exam model is:

- 180 multiple-choice questions.
- Two sessions.
- 90 questions per session.
- 135 minutes per session.
- Three answer choices per question.
- No penalty for wrong answers.
- Topic/session allocation driven by the current Level I blueprint.

## Question Types

V1 supports standalone Level I multiple-choice questions. The model should leave room for item sets and constructed response later, but no v1 workflow should require those types.

## Difficulty

Difficulty starts with expert labels and is refined later through aggregate telemetry. Store editorial difficulty separately from observed difficulty so analytics can evolve without overwriting the reviewed source label.

## Provenance

Every imported or authored question must connect to a source/provenance record. Provenance is part of the domain model, not an optional audit add-on.

## Implemented Baseline

The app now includes a typed Level I domain baseline under `src/lib/domain/` with:

- `CURRICULUM_VERSION = 2026-level-i-v1`.
- Ten Level I topic records with blueprint weight ranges, modules, and LOS entries.
- Core formula references for Quant, FSA, Fixed Income, and Portfolio Management.
- Shared types for questions, provenance, practice sets, mock exams, responses, scoring, mastery, and review queue items.

Supabase persistence is defined in `supabase/migrations/0001_v1_core_schema.sql`, with seed bootstrap in `supabase/seed.sql`.

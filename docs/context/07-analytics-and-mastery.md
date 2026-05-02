# Analytics And Mastery

## Persisted Learner State

Persist:

- Generated practice sets.
- Mock exams and sessions.
- Attempts.
- Question responses.
- Time spent.
- Confidence ratings.
- Flagged questions.
- Review queue membership.
- Notes, highlights, and bookmarks where implemented.

## Mastery Model

Mastery is topic/LOS-oriented. It should combine accuracy, recency, difficulty, confidence calibration, and time efficiency. Store snapshots so dashboards can show trends without recomputing all raw events on every request.

## Review Queue

The review center should prioritize:

- Missed questions.
- Low-confidence correct answers.
- Flagged questions.
- Weak formulas.
- Due spaced-repetition items.
- Weak topics from recent attempts.

## Analytics UX

Analytics must answer what to study next. Avoid decorative charts that do not drive a study decision.

Required dashboard concepts:

- Overall readiness.
- Topic proficiency.
- Study streak and time.
- Recent score trend.
- Weakest topics.
- Recommended next session.
- Mock exam countdown or exam date.

## Privacy

User analytics are user-owned. RLS must prevent users from reading other users' attempts, responses, or mastery data.

## Implemented Baseline

Scoring, mastery snapshots, and review queue prioritization live in `src/lib/analytics/`. The runnable app uses deterministic demo responses to power `/app/dashboard`, `/app/analytics`, and `/app/review`.

Production persistence for practice sets, mock exams, responses, and mastery snapshots is defined in the Supabase migration with user-owned RLS policies.

# Practice And Exam Engine

## Deterministic Generation

Generation means selecting from reviewed bank inventory. V1 must not generate live questions through an LLM. Samplers should support deterministic seeds so generated practice sets and exams are reproducible.

## Practice Sets

Practice generation supports:

- Topic and subtopic filters.
- Difficulty target.
- Question count.
- Weak-area targeting.
- Review-mode targeting.
- Stratified sampling by CFA topic weights.
- Exclusions for recently answered or mastered questions where requested.

When inventory is insufficient, the system should return a clear constraint failure rather than silently degrading quality.

## Stratified Sampling

The stratified sampling UX must preview distribution by topic, difficulty, and weighting before generation. It should explain why the distribution was chosen and show any overrides or constraints.

## Full Mock Exam

Full mocks are strict Level I simulations:

- 180 total questions.
- Two 90-question sessions.
- 135 minutes per session.
- Topic/session weights from the selected blueprint.
- Fixed generated exam snapshot.
- Timer state persisted.
- Resume support for incomplete exams.
- Submission locks final scoring.

## Exam Taking UX

The exam interface follows the deck:

- Minimal chrome.
- Timer and session progress.
- Question navigator grid.
- Flagging.
- Answered/unanswered state.
- Submit warning.
- Formula/calculator utility access where allowed.

## Scoring And Review

Results should show score, pass-readiness estimate, topic breakdown, accuracy by difficulty, time per question, confidence calibration, weak-topic diagnosis, and recommended next study plan.

## Implemented Baseline

Deterministic practice sampling is implemented in `src/lib/practice/sampler.ts` with:

- Seeded reproducibility.
- Topic, difficulty, and stratified blueprint requests.
- Reviewed-only inventory filtering.
- Explicit insufficient inventory errors.

Strict mock generation is implemented in `src/lib/exam/mock-exam.ts` and creates 180-question Level I mocks split into two 90-question, 135-minute sessions. Learner routes exist at `/app/practice`, `/app/practice/session`, `/app/mock`, and `/app/mock/session`.

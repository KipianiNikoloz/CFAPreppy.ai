# Question Bank

## Source Policy

Only licensed, owned, or explicitly approved reusable content may enter the question bank. The scraper/importer is not a license bypass. It is an ingestion and refresh tool for approved sources.

## Importer Role

The importer may:

- Fetch from configured allowlisted sources.
- Store raw import artifacts when permitted.
- Normalize questions, choices, explanations, topics, LOS, and metadata.
- Detect likely duplicates.
- Record source, license, timestamp, URL/path, hash, and parser version.
- Queue items for human review.

The importer must not auto-publish unreviewed questions in v1.

## Review Gates

A question becomes usable only after review. Review should validate:

- Question stem.
- Answer choices.
- Correct answer.
- Explanation.
- Topic and LOS tags.
- Difficulty.
- Source/provenance.
- Formula references.
- Duplicate status.

## Versioning

Questions should be versioned. Editing a live question should preserve historical attempts against the version the user saw.

## Runtime Sampling Eligibility

Practice and mock generation can only sample questions that are approved, active, compatible with the selected curriculum version, and eligible for the requested question type.

## Admin UX

Admin screens should expose import run status, source health, review queues, duplicate candidates, validation failures, and publication controls.

## Implemented Baseline

The app includes an owned reviewed seed bank in `src/lib/question-bank/questions.ts`. Runtime eligibility is filtered to approved, active, current-curriculum questions with provenance.

Importer validation lives in `src/lib/importer/importer.ts` and rejects candidates from unknown sources or non-allowlisted hosts. Valid imported items remain candidates requiring review. Admin inventory/source visibility is available at `/admin/questions`.

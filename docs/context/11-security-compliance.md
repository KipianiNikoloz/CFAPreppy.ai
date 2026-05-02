# Security And Compliance

## Content Licensing

Approved source policy is mandatory. Do not ingest CFA Institute or commercial prep-provider content unless the project has explicit rights or the source is otherwise approved for reuse.

Every imported question must carry provenance. If provenance is missing, the question cannot be published.

## CFA Brand Posture

Use a light non-affiliation disclaimer. Do not make the app look official, endorsed, or affiliated with CFA Institute.

Acceptable posture:

- Nominative references to CFA where needed to describe the exam prep use case.
- Clear disclaimer in appropriate public/app surfaces.
- Distinct CFA Preppy branding from official CFA Institute branding.

## RLS

Enable Row Level Security on exposed Supabase tables. User-owned learner data must be isolated by user.

Admin workflows require explicit authorization. Do not rely on hidden UI as access control.

## Secrets

Service-role keys and source credentials must never be exposed client-side. Store secrets in Vercel/Supabase secret stores as appropriate.

## Import Safety

Scrapers/importers must:

- Use allowlisted sources.
- Respect configured rate limits.
- Record source metadata.
- Hash imported payloads.
- Avoid auto-publishing.
- Preserve audit history.

## Data Privacy

Attempts, responses, confidence, timing, notes, bookmarks, and mastery are private learner data. Aggregate analytics may be used for difficulty calibration only when individual user privacy is preserved.

## Implemented Baseline

The local app has a development-only session bridge for running protected routes without live Supabase credentials. Production auth remains Supabase Auth.

RLS policies for learner-owned profiles, practice sets, mock exams, responses, and mastery snapshots are defined in `supabase/migrations/0001_v1_core_schema.sql`. Source allowlist enforcement is implemented in `src/lib/importer/importer.ts`. The sign-in page includes a CFA non-affiliation disclaimer.

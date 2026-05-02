# Security Notes

- Learner data tables use user-owned RLS policies in `0001_v1_core_schema.sql`.
- Admin workflows must check explicit role data. Hidden UI is never authorization.
- Question publication requires approved source records, provenance, and review metadata.
- The local demo sign-in is a development bridge. Production auth remains Supabase Auth.
- Service-role access belongs only in trusted server/job contexts.

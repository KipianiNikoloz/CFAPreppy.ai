## Context

Production auth is Supabase Auth, but the local implementation needs to run without live Supabase credentials. A small demo session bridge allows protected flows to be tested while Supabase utilities remain available for production wiring.

## Decisions

### Decision: Demo auth bridge

Use an HTTP-only local session cookie for development while preserving Supabase Auth as the production backbone.

### Decision: Middleware owns route gates

Middleware protects `/app` for signed-in users and `/admin` for admin sessions.

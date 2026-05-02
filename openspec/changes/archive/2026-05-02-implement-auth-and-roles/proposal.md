## Why

CFA Preppy is account-required in v1, and admin workflows must be role-aware. The app needs protected route boundaries before learner and admin surfaces are exposed.

## What Changes

- Add local session cookie helpers for development.
- Add sign-in/sign-out routes.
- Protect learner routes and admin routes with middleware.
- Keep production auth integration bounded for Supabase Auth.

## Capabilities

### New Capabilities

- `auth-and-roles`: Account-required routing and role-aware learner/admin access.

### Modified Capabilities

- None.

## Impact

- Adds auth routes, middleware, and session helpers.
- Does not add paid access or external identity providers.

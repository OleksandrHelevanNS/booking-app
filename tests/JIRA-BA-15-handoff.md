# JIRA-BA-15 — Scaffold handoff

- Name: `UserDetailsPage`; role: `ADMIN`.
- Derived route: `/user-details-page`.
- Access: roles, restricted to `ADMIN`.
- Heading: `User Details Page`; expected test id: `user-details-page-page`.
- Integration test: `src/frontend/tests/integration/userDetailsPage.test.tsx`.
- Existing app shell: `src/frontend/src/App.tsx` — existing router and route guards to extend.
- Existing page style: `src/frontend/src/pages/PlanesPage.tsx` — representative page structure and classes.
- Existing auth setup: `src/frontend/src/auth.tsx` — `AuthProvider` and token-based session restoration.
- Existing auth API: `src/frontend/src/api.ts` — the `/api/auth/me` and `/api/health` request behavior.
- Existing route test setup: `src/frontend/src/test/setup.ts` — Testing Library cleanup and jest-dom matchers.
- The test imports existing `App` from `../../src/App.tsx` and `AuthProvider` from `../../src/auth.tsx`.
- Missing component import expected by route work: default export from `src/frontend/src/pages/UserDetailsPage.tsx`.
- Authenticated test session stores `test-token` at `booking.token`; `/api/auth/me` returns test user data with the selected role.
- Tests stub `GET /api/health` with an UP health payload; the USER redirect also expects empty `GET /api/tickets` and `GET /api/planes` responses.
- Expected redirects: anonymous session to `/login`; non-ADMIN USER session to `/tickets`.
- The existing frontend already has Vitest, jsdom, Testing Library, and a Vitest test section; no runner setup was needed.
- Naming decision: retained the literal `Page` suffix in the Name, so the derived heading and kebab-case route include “page”.

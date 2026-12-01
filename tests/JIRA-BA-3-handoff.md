Ticket: JIRA-BA-3
Derived route: `/dashboard`
Derived access: roles: ADMIN
Component: `src/frontend/src/pages/DashboardPage.tsx`
Heading: `Dashboard`
Test id: `dashboard-page`
Integration test: `src/frontend/tests/integration/dashboardPage.test.tsx`

App changes needed:
- `src/frontend/src/App.tsx` — import `DashboardPage.tsx`, add `RequireRole` for `Role[]` if absent, and route `/dashboard` before wildcard.
- Guard behavior — anonymous goes `/login`; USER goes `/tickets`; ADMIN renders the page.
- No navigation link should be added.

Test setup changed:
- `src/frontend/package.json` — added `test: vitest run` and Vitest/Testing Library dev dependencies.
- `src/frontend/vite.config.ts` — Vitest jsdom environment and `tests/**/*.test.{ts,tsx}` include.

The tests use `MemoryRouter`, `AuthProvider`, `booking.token`, and stubbed `/api/auth/me` and `/api/health` fetch responses.

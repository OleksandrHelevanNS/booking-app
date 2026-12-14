# JIRA-BA-6 — Handoff (scaffold mode, /add-page)

Derived values (ticket description `name: Locations`, no `role:` line):
- Name: Locations; Heading: `Locations`
- Component: `src/frontend/src/pages/LocationsPage.tsx` (default export)
- Route: `/locations`
- Access: public (no roles) — no guard, no `RequireAuth`/`RequireRole` wrapper
- Test id: `data-testid="locations-page"`

Checks: passed (no roles to validate; `/locations` not declared in `App.tsx`; `LocationsPage.tsx` absent).

Files for the Changes section:
- `src/frontend/src/pages/LocationsPage.tsx` — new; imitate `src/frontend/src/pages/PlanesPage.tsx` (root `<div className="page">` with the test id, `<h1>Locations</h1>`, one `<p className="muted">` line)
- `src/frontend/src/App.tsx` — import `./pages/LocationsPage.tsx` next to the other page imports; add the `/locations` `<Route>` with no wrapper before `<Route path="*" …>`. No `RequireRole` needed. No nav link.

Test runner setup already done (do not redo): vitest, jsdom, @testing-library/react, @testing-library/jest-dom as devDependencies in `src/frontend/package.json`, `"test": "vitest run"` script, `test` section in `src/frontend/vite.config.ts` (`defineConfig` from `vitest/config`, jsdom, `tests/**/*.test.{ts,tsx}`).

Test: `src/frontend/tests/integration/locationsPage.test.tsx` — renders `MemoryRouter` at `/locations` > `AuthProvider` > `App` with an anonymous session (no token; `fetch` stubbed, `GET /api/health` answers UP). It expects the test id `locations-page` and an `<h1>` named `Locations`. Right now it fails only because the route and page don't exist yet (the anonymous user gets redirected to `/login`).

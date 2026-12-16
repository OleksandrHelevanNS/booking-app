# JIRA-BA-9 — Coding handoff

- `src/frontend/src/pages/PlanesPage.tsx` — existing planes table and data lifecycle; implement browser-side ordering in this page.
- `src/frontend/src/api.ts` — `api.listPlanes` supplies the already-loaded planes; sorting should not require an API change.
- `src/frontend/src/types.ts` — existing `Plane` shape used by the fixture.
- `src/frontend/src/useAuth.ts` — existing auth hook; tests render as a non-admin user.
- `src/frontend/tests/integration/TicketsPage.search.test.tsx` — neighboring integration-test conventions for API mocks, user-event, and rendering.
- `src/frontend/src/test/setup.ts` — shared Testing Library cleanup and jest-dom setup.
- `src/frontend/tests/integration/PlanesPage.sort.test.tsx` — acceptance tests added for this ticket.
- The test imports existing default `PlanesPage`, `api`, and `Plane`; it assumes no new exports.
- Tests click the accessible header control when present or the column header itself, so either header-control structure can satisfy the ticket behavior.
- AC-1 expects capacity values in row order `100`, `150`, `180` after the first Capacity click.
- AC-2 expects capacity values in row order `180`, `150`, `100` after a second Capacity click.
- AC-3 expects model values in row order `Airbus A320`, `Boeing 737`, `Embraer 190` after clicking Model.
- AC-4 expects `▲` for ascending and `▼` for descending on the active header only; sorting a different column moves the arrow there.
- No request payload, endpoint, or status-code change is expected; the existing `GET /api/planes` response is used.
- The ticket contains four acceptance criteria and a user story; no linked PRD or `docs/analysis/BA-9-use-case.md` was found.
- Sorting is tested as a page integration behavior because it combines header interaction, rendered row order, and sort indicators; no separate unit test was added.

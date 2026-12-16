# JIRA-BA-7 — Coding handoff

- `src/frontend/src/pages/TicketsPage.tsx` — existing tickets table and fetch lifecycle; add the search control and filtered row rendering here.
- `src/frontend/src/api.ts` — current `api.listTickets` and `api.listPlanes`; filtering should not add API calls.
- `src/frontend/src/types.ts` — source `Ticket` and `Plane` shapes used by the integration fixtures.
- `src/frontend/src/useAuth.ts` — auth hook mocked as a regular non-admin user for page rendering.
- `src/frontend/tests/integration/TicketsPage.search.test.tsx` — new UI integration coverage and mock conventions for this ticket.
- No existing frontend unit or integration test files were present to imitate.
- The tests import `TicketsPage` as the existing default export from `src/frontend/src/pages/TicketsPage.tsx`.
- They also use existing `api`, `Ticket`, and `Plane` exports; no new module exports are assumed.
- Expected control: accessible textbox named `Search tickets`, placed above the tickets table.
- Expected filtering: case-insensitive substring matching against flight number, origin, or destination, using already-loaded tickets.
- AC-1 expects query `PS10` to leave PS101 visible and LH202 absent; ticket-list API is expected to be called once only.
- AC-2 expects lowercase `berlin` to match LH202 and exclude PS101.
- AC-3 expects `Paris` to show `No tickets match your search.` and no ticket rows.
- AC-4 expects clearing a prior filter to restore both PS101 and LH202.
- There are no analysis scenarios or linked PRD; tests use the ticket's four acceptance criteria directly.
- The frontend manifest currently lacks Vitest, jsdom, and Testing Library dependencies and has no Vitest test config; pipeline context specifies these tools.

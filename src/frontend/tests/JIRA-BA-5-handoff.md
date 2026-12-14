# JIRA-BA-5 — Change handoff

- Name from the ticket description: `AdminDashboard`.
- Heading: `Admin Dashboard`.
- Route: `/admin-dashboard`.
- Access: roles, restricted to `ADMIN`; anonymous sessions go to `/login`, and other roles go to `/tickets`.
- Test id: `admin-dashboard-page`.
- Integration test: `src/frontend/tests/integration/adminDashboardPage.test.tsx`.
- The test renders `App` inside `AuthProvider` and a `MemoryRouter` at the new route.
- Add the page at `src/frontend/src/pages/AdminDashboardPage.tsx` as a default-exported component.
- The test imports existing exports `App` from `src/frontend/src/App.tsx` and `AuthProvider` from `src/frontend/src/auth.tsx`.
- The expected new page component is not imported by the test; no currently missing exports are imported.
- The authenticated fixture stores `test-token` at `booking.token`.
- Authenticated requests expect `GET /api/auth/me` with `Authorization: Bearer test-token` and a 200 user response.
- The user fixture has role `USER`; the allowed fixture has role `ADMIN`.
- The app health request expects `GET /api/health` with a 200 `{ status: "UP", database: "UP", timestamp }` response.
- The unauthorized USER redirect lands on existing tickets; the test fixture returns empty arrays for its data requests.
- The ticket identifies no extra dashboard content or APIs, so the test asserts only access, the heading, and the page test id.
- No navigation link should be added.

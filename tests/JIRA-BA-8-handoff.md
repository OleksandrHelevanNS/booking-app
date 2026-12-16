# JIRA-BA-8 — Coding handoff

- `src/frontend/src/pages/AuthPage.tsx` — existing login/register form; implement password visibility and the non-submitting toggle here.
- `src/frontend/src/useAuth.ts` — `useAuth` hook used by the page; mocked for these UI tests.
- `src/frontend/tests/integration/TicketsPage.search.test.tsx` — neighboring integration-test conventions for `userEvent`, render, and assertions.
- `src/frontend/src/test/setup.ts` — shared Testing Library cleanup and jest-dom matchers.
- `src/frontend/tests/integration/AuthPage.password-visibility.test.tsx` — tests added for this ticket.
- The test imports existing default `AuthPage` from `src/frontend/src/pages/AuthPage.tsx`; no new exports are expected.
- `AuthPage` is rendered in `MemoryRouter` because its form includes React Router links.
- Login and register auth actions are mocked; password visibility must remain local to the form.
- AC-1 expects a typed login password to retain `type="password"` and expose an accessible `Show password` button.
- AC-2 expects clicking Show password to set `type="text"` and expose `Hide password`; that control must have `type="button"`.
- AC-3 expects Hide password to restore `type="password"` and the Show password label.
- AC-4 expects the register form's Show password control to reveal its typed password as text.
- No request endpoint, payload, or status-code change is expected; toggling visibility must not submit login or registration.
- The ticket contains four acceptance criteria and a user story; no linked PRD or `docs/analysis/JIRA-BA-8-use-case.md` was found.
- Password visibility is tested as page integration behavior because it combines form state, accessible controls, and user interaction.

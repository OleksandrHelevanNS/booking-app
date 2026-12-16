# JIRA-BA-8 — Traceability report

Generated at: 2026-12-16T09:18:45Z

| AC | Description | Test name | Test file:line | Status |
| -- | ----------- | --------- | -------------- | ------ |
| AC-1 | The login password remains masked while typed, with a Show password control. | `AuthPage password visibility > keeps the login password masked and offers a show control` | `src/frontend/tests/integration/AuthPage.password-visibility.test.tsx:26` | PASS |
| AC-2 | Showing the login password displays plain text and changes the control to Hide password. | `AuthPage password visibility > shows the login password and changes the control to hide` | `src/frontend/tests/integration/AuthPage.password-visibility.test.tsx:37` | PASS |
| AC-3 | Hiding a revealed login password masks it again and restores Show password. | `AuthPage password visibility > masks the login password again when hide is clicked` | `src/frontend/tests/integration/AuthPage.password-visibility.test.tsx:50` | PASS |
| AC-4 | The register form can reveal the password as plain text. | `AuthPage password visibility > shows the register password when show is clicked` | `src/frontend/tests/integration/AuthPage.password-visibility.test.tsx:63` | PASS |

## Summary

- 4/4 acceptance criteria covered by a passing test
- 0 failing or not run
- 0 flagged for human review

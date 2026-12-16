# JIRA-BA-7 — Traceability report

Generated at: 2026-12-16T09:01:43Z

| AC | Description | Test name | Test file:line | Status |
| -- | ----------- | --------- | -------------- | ------ |
| AC-1 | Flight-number substring search displays only the matching ticket and filters loaded data in the browser. | `TicketsPage search > filters ticket rows by flight-number substring` | `src/frontend/tests/integration/TicketsPage.search.test.tsx:77` | PASS |
| AC-2 | City search is case-insensitive and displays only the matching ticket. | `TicketsPage search > matches a city without regard to letter case` | `src/frontend/tests/integration/TicketsPage.search.test.tsx:87` | PASS |
| AC-3 | No match displays the specified empty-search message and no ticket rows. | `TicketsPage search > shows the no-matches message when no ticket matches` | `src/frontend/tests/integration/TicketsPage.search.test.tsx:96` | PASS |
| AC-4 | Clearing the search restores every loaded ticket. | `TicketsPage search > restores every ticket when the search is cleared` | `src/frontend/tests/integration/TicketsPage.search.test.tsx:106` | PASS |

## Summary

- 4/4 acceptance criteria covered by a passing test
- 0 failing or not run
- 0 flagged for human review

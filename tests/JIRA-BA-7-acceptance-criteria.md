# JIRA-BA-7 — Acceptance criteria

| AC   | Description | Test name | Test file:line |
| ---- | ----------- | --------- | -------------- |
| AC-1 | Flight-number substring search displays only the matching ticket and filters loaded data in the browser. | `TicketsPage search > filters ticket rows by flight-number substring` | `src/frontend/tests/integration/TicketsPage.search.test.tsx:77` |
| AC-2 | City search is case-insensitive and displays only the matching ticket. | `TicketsPage search > matches a city without regard to letter case` | `src/frontend/tests/integration/TicketsPage.search.test.tsx:87` |
| AC-3 | No match displays the specified empty-search message and no ticket rows. | `TicketsPage search > shows the no-matches message when no ticket matches` | `src/frontend/tests/integration/TicketsPage.search.test.tsx:96` |
| AC-4 | Clearing the search restores every loaded ticket. | `TicketsPage search > restores every ticket when the search is cleared` | `src/frontend/tests/integration/TicketsPage.search.test.tsx:106` |

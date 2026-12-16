# JIRA-BA-9 — Traceability report

Generated at: 2026-12-16T09:05:46Z

| AC | Description | Test name | Test file:line | Status |
| -- | ----------- | --------- | -------------- | ------ |
| AC-1 | Clicking Capacity orders the sample planes by capacity ascending. | `PlanesPage sorting > sorts planes by capacity ascending on the first click` | `src/frontend/tests/integration/PlanesPage.sort.test.tsx:69` | PASS |
| AC-2 | Clicking Capacity a second time orders the planes by capacity descending. | `PlanesPage sorting > sorts planes by capacity descending on the second click` | `src/frontend/tests/integration/PlanesPage.sort.test.tsx:77` | PASS |
| AC-3 | Clicking Model orders the sample planes alphabetically by model. | `PlanesPage sorting > sorts planes alphabetically by model` | `src/frontend/tests/integration/PlanesPage.sort.test.tsx:87` | PASS |
| AC-4 | The active sorted header shows the corresponding arrow, and no other header shows an arrow. | `PlanesPage sorting > shows the sort arrow only on the active column` | `src/frontend/tests/integration/PlanesPage.sort.test.tsx:95` | PASS |

## Summary

- 4/4 acceptance criteria covered by a passing test
- 0 failing or not run
- 0 flagged for human review

# JIRA-BA-9 — Acceptance criteria

| AC | Description | Test name | Test file:line |
| --- | --- | --- | --- |
| AC-1 | Capacity header first click sorts 100, 150, 180 ascending | `PlanesPage sorting > sorts capacity ascending on the first Capacity-header click` | `src/frontend/tests/integration/PlanesPage.sort.test.tsx:71` |
| AC-2 | Second Capacity-header click sorts 180, 150, 100 descending | `PlanesPage sorting > sorts capacity descending on the second Capacity-header click` | `src/frontend/tests/integration/PlanesPage.sort.test.tsx:80` |
| AC-3 | Model header sorts alphabetically: Airbus A320, Boeing 737, Embraer 190 | `PlanesPage sorting > sorts planes alphabetically by model` | `src/frontend/tests/integration/PlanesPage.sort.test.tsx:92` |
| AC-4 | Active header shows ▲ ascending and ▼ descending; no other header shows an arrow | `PlanesPage sorting > shows an ascending arrow on the active header and no arrows on other headers` | `src/frontend/tests/integration/PlanesPage.sort.test.tsx:101` |

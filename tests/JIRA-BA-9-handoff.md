Existing file to extend or imitate: src/frontend/tests/integration/TicketsPage.search.test.tsx — React Testing Library, Vitest mocks, and async page-render convention.
Existing implementation to change: src/frontend/src/pages/PlanesPage.tsx — add browser-side sorting state and clickable sortable table headers.
Ticket data source: docs/tickets/JIRA-BA-9-sort-the-planes-table-by-clicking-a-column-header.json.
Test framework: Vitest plus React Testing Library and jsdom via src/frontend/vite.config.ts.
Test file: src/frontend/tests/integration/PlanesPage.sort.test.tsx.
The tests mock src/frontend/src/api.ts api.listPlanes and src/frontend/src/useAuth.ts useAuth with isAdmin false.
Expected component import/export: default export of src/frontend/src/pages/PlanesPage.tsx.
Capacity first click: sort capacity ascending and retain row order for Embraer 190, Airbus A320, Boeing 737.
Capacity second click: sort capacity descending and retain row order for Boeing 737, Airbus A320, Embraer 190.
Model click: sort models alphabetically in order Airbus A320, Boeing 737, Embraer 190.
Active header output: append ▲ for ascending or ▼ for descending; other headers must contain neither arrow.
Sorting must be implemented locally in PlanesPage; do not add backend endpoints or change API payloads.
No ticket ambiguity was identified; model sorting is ascending and column header toggles its own sort direction.

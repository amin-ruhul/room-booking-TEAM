# Units Generation Questions

Inputs: `inception/domain-design/components.md` and `decisions.md` (ADR-003:
RoomCatalog and BookingLedger call each other, so they must share a unit),
`inception/requirements-analysis/requirements.md`,
`inception/user-stories/stories.md`, `inception/refined-mockups/`. The team
builds a thin end-to-end slice first (team.md, Walking Skeleton), so Unit 1 is
the health route plus the "API connected" badge. Everything deploys as one app
(one FastAPI process and one React build) per `docs/technical-environment.md`.

## Q1. [Architect] How should the work after the first slice be split?

A. Two more units: the booking API (rooms and bookings together, with the database schema) and the web pages (Rooms, Book, My bookings, name prompt)
B. One more unit: the booking API and the web pages together
X. Other (please specify)

[Answer]: A

## Q2. [Architect] Should the web pages wait for the booking API?

A. Yes: the pages unit depends on the API unit, so it is built after it and its tests can match the real API
B. No: build both at once; the pages unit tests against the agreed API contract with a mocked `fetch`
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Split by deployable slice; 3 units, one deploy (one FastAPI app, one React build)
- U1 `u1-walking-skeleton` (service, S): Makefile, backend and frontend scaffolds, Health (`GET /api/health`), app shell with nav and "API connected" badge; no dependencies; runs end to end on its own
- U2 `u2-booking-api` (service, M): RoomCatalog and BookingLedger together (they call each other, ADR-003), `db.py` schema with the no-overlap constraint, all room and booking endpoints; depends on U1
- U3 `u3-web-pages` (ui, M): Rooms, Book and My bookings pages, name prompt, `X-User` fetch helper, error display; depends on U1 and U2
- No parallel units: the DAG is a chain U1, U2, U3

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

# Bolt Plan: Room Booker

A Bolt is one build pass over a piece of the work, ending in something that
runs. Units come from `inception/units-generation/unit-of-work.md` and
`unit-of-work-dependency.md`; stories from `inception/user-stories/stories.md`;
screens from `inception/refined-mockups/mockups.md`; components from
`inception/domain-design/components.md`; contracts from
`inception/contract-design/contract-summary.md`; requirements from
`inception/requirements-analysis/requirements.md`. Practices from
`inception/practices-discovery/team-practices.md`: feature branches merged to
`main` by pull request with merge commits, a walking skeleton first, deploy
only on the mob laptop.

| Order | Bolt | Units | Walking skeleton |
|---|---|---|---|
| 1 | B1 | U1 u1-walking-skeleton | Yes |
| 2 | B2 | U2 u2-booking-api | No |
| 3 | B3 | U3 u3-web-pages | No |

## B1: walking skeleton (U1)

The walking skeleton is a minimal version that runs the whole way through,
built first to prove the pieces connect.

- **Proves**: Makefile, FastAPI app, Vite dev server and its `/api` proxy, React shell, Vitest and pytest all work together (C1 Health).
- **Definition of Done**: `GET /api/health` returns `{"status": "ok"}` with a test; the page shows "API connected" with a test; the nav shell renders; JSON `{"detail"}` error handler in place (including flattening 422 validation errors, contract review R-01); `make verify` passes.
- **Confidence hypothesis**: a fresh laptop can run `make setup && make verify` and see the badge go green with no Docker.
- **Expected demo**: `make backend` and `make frontend`, open http://localhost:5173, badge reads "API connected"; stop the backend, reload, badge reads "API not reachable".

## B2: booking API (U2)

- **Stories**: US1.1-US1.3, US2.1-US2.3, US3.1-US3.2 (API side). Contract C2.
- **Order inside the Bolt**: the no-overlap constraint and a concurrent-booking test first (top risk), then rooms, booking with validation, my bookings and cancel, then room removal with the room-row lock against a racing booking (domain review R-01).
- **Definition of Done**: every C2 endpoint and status in `contract-summary.md` has a passing test; 20 concurrent overlapping requests store exactly one booking on SQLite; `make verify` passes.
- **Confidence hypothesis**: the database alone guarantees no double-booking, even under simultaneous requests.
- **Expected demo**: with `httpx` or the FastAPI docs page, create a room, book it, get a 409 on an overlapping slot, cancel, book again.

## B3: web pages (U3)

- **Stories**: US1.1-US1.3, US2.1-US2.3, US3.1-US3.2 (page side).
- **Definition of Done**: Rooms, Book and My bookings pages and the name prompt match `mockups.md`; loading, empty, error and success states covered by Vitest + Testing Library tests; WCAG 2.1 AA checklist items tested where marked; `make verify` passes.
- **Confidence hypothesis**: Sam can create a room, book it, see a clear message on a clash, and cancel, using only the web page.
- **Expected demo**: the full flow in the browser at 1280px and 360px wide.

## Construction settings

- Iteration: unit-major (one unit through all its stages, then the next); execution: serial; checkpoints: enabled.
- Verification command for every unit checkpoint: `make verify` (approved separately).

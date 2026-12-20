# Requirements: Room Booker

Sources: `docs/vision.md` (what to build), `docs/technical-environment.md`
(stack and rules), the practices affirmed in
`inception/practices-discovery/team-practices.md`, and the answers in
`requirements-analysis-questions.md`.

## Intent Analysis

Staff in one office book meeting rooms for meetings of 2 to 20 people. They
need to create rooms, book a room for a time slot, see and cancel their own
bookings, and get a clear message when a room is already taken. The core
promise: a room is never double-booked, even when two people book the same
slot at the same moment. This is a new project (greenfield) at Minimal depth,
built in a workshop setting.

## Functional Requirements

### FR1. Rooms

- **FR1.1** The system shall create a room from a name and a capacity.
  - Pass: `POST /api/rooms` with a unique name and capacity 1-20 returns 201 and the room with its id.
  - Fail cases: empty name, capacity outside 1-20 or not a whole number returns 422 with `{"detail": ...}`; a duplicate name returns 409 with `{"detail": ...}`.
- **FR1.2** The system shall list all rooms with name and capacity.
  - Pass: `GET /api/rooms` returns every room that has not been removed.
- **FR1.3** The system shall remove a room and cancel its future bookings.
  - Pass: `DELETE /api/rooms/{id}` returns 204; the room no longer appears in FR1.2; its bookings that had not yet started are cancelled.
  - Fail case: an unknown room id returns 404 with `{"detail": ...}`.

### FR2. Booking

- **FR2.1** The system shall book a room for a time slot for the user named in the `X-User` header.
  - Pass: `POST /api/bookings` with room id, start and end returns 201 and the booking.
- **FR2.2** The system shall refuse a booking that overlaps an existing booking of the same room, with HTTP 409 and a `detail` that says clearly the room is already booked.
  - Two slots overlap when one starts before the other ends. Back-to-back slots (one ends 10:00, next starts 10:00) do not overlap.
  - The database enforces this rule, so two simultaneous requests for overlapping slots produce exactly one booking and one 409.
- **FR2.3** The system shall validate the time slot, returning 422 with `{"detail": ...}` when:
  - start or end is not on a half hour (:00 or :30, seconds zero);
  - end is not after start;
  - the booking is longer than 8 hours;
  - start is in the past;
  - the room does not exist (404 instead of 422).
- **FR2.4** Bookings are allowed at any time on any day; there are no business hours.
- **FR2.5** The system shall refuse any request that needs a user when the `X-User` header is missing or blank, with 400 and `{"detail": ...}`.

### FR3. My bookings

- **FR3.1** The system shall list the bookings of the user named in `X-User`, ordered by start time, excluding cancelled ones.
  - Pass: `GET /api/bookings/mine` returns only that user's active bookings.
- **FR3.2** The system shall let a user cancel one of their own bookings.
  - Pass: `DELETE /api/bookings/{id}` by the booking's owner returns 204 and the slot becomes free.
  - Fail cases: another user's booking returns 403; an unknown id returns 404; both with `{"detail": ...}`.

### FR4. Web pages

- **FR4.1** The web app shall have a Rooms page to list rooms and create one (name, capacity).
- **FR4.2** The web app shall have a Book page to choose a room, start and end and submit a booking.
- **FR4.3** The web app shall have a My bookings page to list the user's bookings and cancel one.
- **FR4.4** The web app shall ask for the user's name once, keep it in the browser, and send it as `X-User` on every API call.
- **FR4.5** The web app shall show the API's `detail` message on any error; on a 409 it says the room is already booked.

### FR5. Health (walking skeleton)

- **FR5.1** The system shall answer `GET /api/health` with `{"status": "ok"}`.
- **FR5.2** The web app shall show a badge reading "API connected" when FR5.1 answers, and "API not reachable" when it does not.

## Non-Functional Requirements

- **NFR1 Concurrency safety.** Under 20 concurrent requests for the same overlapping slot, exactly one booking is stored, on SQLite and on PostgreSQL. Verified by a test that fires concurrent inserts.
- **NFR2 Error shape.** 100% of error responses (4xx and 5xx) have the body `{"detail": "<message>"}`.
- **NFR3 Time format.** All times are local office time as ISO 8601 strings without a time zone (`YYYY-MM-DDTHH:MM:SS`); a value with a time zone offset is refused with 422.
- **NFR4 Verification.** `make verify` (ruff, backend tests, frontend tests, frontend build) passes before any merge, per the team's test-first practice.
- **NFR5 Responsiveness.** On the mob laptop with up to 1,000 bookings, each API call answers in under 300 ms at the 95th percentile.

## Constraints

- Stack, layout and commands exactly as `docs/technical-environment.md`: Python 3.12+, FastAPI, `sqlite3` in development, PostgreSQL in the Docker deploy chosen by `DATABASE_URL`; React 18 + Vite in plain JavaScript; pytest, Vitest, Testing Library; ruff.
- Every route under `/api`; only `backend/roombooker/db.py` talks to the database.
- The no-overlap rule lives in the database schema, not only in Python (project.md Mandated).
- No `requests`, no ORM for the booking rule, no CSS framework or UI kit, no TypeScript, no Docker for local development (project.md Forbidden).
- Deploy is Docker Compose on the mob laptop only; no CI this iteration (team-practices.md, Deployment).

## Assumptions

| Assumption | Reason | Status |
|---|---|---|
| Room capacity is a whole number from 1 to 20 | Vision targets meetings of 2 to 20 people | Confirmed in summary |
| Bookings that start in the past are refused | Booking the past has no use | Confirmed in summary |
| Only the booking's owner (by `X-User`) can cancel it | Vision says "see your own bookings and cancel one" | Confirmed in summary |
| Room names are unique | Staff pick rooms by name | Confirmed in summary |
| "Future bookings" of a removed room means bookings whose start is after the removal time | Answer to Q4 | Confirmed in summary |
| Booking capacity is not checked against group size | No stretch goals chosen; the vision books rooms, not head counts | Assumed |

## Out of Scope

- Sign-in (the name travels in `X-User`), recurring bookings, calendar sync, mobile apps (vision)
- Stretch goals: free-on-a-day view and find-a-room-for-a-group (Q5)
- Business hours (Q1)
- CI and cloud deployment (team-practices.md)

## Open Questions

None. The four open questions in `docs/vision.md` are answered: business hours (none), start marks (half hour), longest booking (8 hours), room removal (future bookings cancelled).

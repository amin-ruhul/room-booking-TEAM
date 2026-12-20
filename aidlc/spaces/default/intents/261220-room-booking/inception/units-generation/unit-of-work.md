# Units of Work: Room Booker

Inputs: `inception/domain-design/components.md` and `decisions.md`,
`inception/requirements-analysis/requirements.md`,
`inception/user-stories/stories.md`, `inception/refined-mockups/mockups.md` and
`interaction-spec.md`. Plan confirmed and approved in
`units-generation-questions.md`. Boundary strategy: by deployable slice, with a
walking skeleton first (team.md).

| Unit ID | Directory | Kind | Complexity | Components | Deployment |
|---|---|---|---|---|---|
| U1 | u1-walking-skeleton | service | S | Health, WebApp (shell and badge) | shared (one app) |
| U2 | u2-booking-api | service | M | RoomCatalog, BookingLedger | shared (one app) |
| U3 | u3-web-pages | ui | M | WebApp (pages) | shared (one React build) |

## U1. u1-walking-skeleton

- **Description**: the smallest working integrated slice: the backend and frontend scaffolds wired together, proved by `GET /api/health` and the "API connected" badge.
- **Boundaries**: owns the project layout from `docs/technical-environment.md` and Health; does not own any rooms or bookings code.
- **Responsibilities**:
  - `Makefile` with `setup`, `backend`, `frontend`, `test`, `verify` (python3.12 when installed, else python3)
  - `backend/pyproject.toml` (package `roombooker`, dev extras pytest, ruff, httpx), `roombooker/api.py` with `GET /api/health` returning `{"status": "ok"}` (FR5.1), JSON `{"detail"}` error handler (NFR2), empty `roombooker/db.py` with the `DATABASE_URL` connection helper
  - `frontend/` Vite + React 18 plain JS, `vite.config.js` forwarding `/api` to port 8000, `src/styles.css`, Vitest + Testing Library
  - App shell: header, nav links `/book`, `/rooms`, `/mine` with `aria-current`, path-based page switch with placeholder pages, HealthBadge (FR5.2)
- **Deployment model**: part of the single app.
- **Implementation notes**: test first; `make verify` must pass; no Docker locally.

## U2. u2-booking-api

- **Description**: the rooms and bookings API with the database-enforced no-overlap rule.
- **Boundaries**: owns RoomCatalog and BookingLedger together (they call each other, ADR-003), all SQL in `roombooker/db.py`, routes in `roombooker/api.py`. No UI.
- **Responsibilities**:
  - Schema for `rooms` and `bookings` on SQLite and PostgreSQL, including the no-overlap constraint (ADR-002) and soft-removed rooms (ADR-004)
  - `POST/GET /api/rooms`, `DELETE /api/rooms/{id}` cancelling future bookings in the same transaction (FR1.1-FR1.3)
  - `POST /api/bookings`, `GET /api/bookings/mine`, `DELETE /api/bookings/{id}` with `X-User` (FR2.1-FR2.5, FR3.1, FR3.2)
  - Slot validation: half-hour marks, end after start, at most 8 hours, not in the past, naive ISO times (FR2.3, NFR3)
  - Concurrency tests: simultaneous overlapping bookings give one success (NFR1); book versus remove race (domain review R-01)
- **Deployment model**: part of the single app.
- **Implementation notes**: plain SQL, no ORM; `httpx` for API tests; constraint violations map to 409.

## U3. u3-web-pages

- **Description**: the three pages staff use, built on U1's shell against U2's API.
- **Boundaries**: owns frontend pages and the fetch helper; no backend code.
- **Responsibilities** (screens and controls from `mockups.md` and `interaction-spec.md`):
  - NamePrompt and "Signed in as" with [change] (FR4.4)
  - `api` fetch helper sending `X-User`, mapping errors to `detail` text (FR4.5)
  - Rooms page: list, add form, Remove button with ConfirmDialog (FR4.1, FR1.3)
  - Book page: room select, date, half-hour start/end selects, Book button, clash message (FR4.2, FR2.2)
  - My bookings page: sorted list, Cancel with ConfirmDialog (FR4.3)
  - StatusMessage regions, loading/empty/error states, 360 px layout, WCAG 2.1 AA items in `accessibility-checklist.md`
- **Deployment model**: part of the single React build.
- **Implementation notes**: plain JS and plain CSS only; Testing Library tests by label and role.

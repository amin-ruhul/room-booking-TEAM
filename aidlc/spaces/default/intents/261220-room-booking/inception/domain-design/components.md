# Components: Room Booker

Inputs: `inception/requirements-analysis/requirements.md`,
`inception/user-stories/stories.md`, `inception/practices-discovery/team-practices.md`
and the answers in `domain-design-questions.md`. Decisions: `decisions.md`.

```yaml
components:
  - name: RoomCatalog
    summary: Creates, lists and removes meeting rooms.
    behaviour: >
      A room has a name and a whole-number capacity from 1 to 20. Names are unique among
      rooms that are not removed. Listing returns only rooms that are not removed. Removing
      a room marks it removed and, in the same database transaction, asks BookingLedger to
      cancel every booking of that room whose start is after the removal time. Unknown
      room ids are reported as not found. Errors are returned as {"detail": "<message>"}.
    responsibilities:
      - Room creation with name and capacity validation (FR1.1)
      - Room listing (FR1.2)
      - Room removal and triggering cancellation of its future bookings (FR1.3)
      - Answering whether a room exists and is bookable
    depends_on:
      - component: BookingLedger
        interaction: cancel the removed room's future bookings in the removal transaction
        style: sync
    dependents:
      - component: BookingLedger
        interaction: check a room exists and is not removed before booking
      - component: WebApp
        interaction: list, create and remove rooms on the Rooms page
    external_dependencies:
      - name: SQLite (development) / PostgreSQL (deploy)
        kind: database
        purpose: store rooms; chosen by DATABASE_URL
    entities:
      - name: Room
        identifier: id
        attributes: [id, name, capacity, removedAt]

  - name: BookingLedger
    summary: Books rooms for time slots without ever double-booking, lists and cancels a user's bookings.
    behaviour: >
      A booking belongs to the user named in X-User (missing or blank is refused). Start
      and end are local office times on the half hour, end after start, at most 8 hours
      long, start not in the past, any day and hour. The database schema enforces that two
      active bookings of the same room never overlap (half-open intervals, so back-to-back
      is allowed), on SQLite and PostgreSQL; a clash is reported as "room already booked".
      Only the owner may cancel; cancelled bookings drop out of listings and free the slot.
    responsibilities:
      - Booking a room for a slot, with slot validation (FR2.1, FR2.3, FR2.4, FR2.5)
      - Database-enforced no-overlap rule and the clash response (FR2.2, NFR1)
      - Listing the user's active bookings in start order (FR3.1)
      - Cancelling the user's own booking (FR3.2)
      - Cancelling a removed room's future bookings on request (FR1.3)
    depends_on:
      - component: RoomCatalog
        interaction: check the room exists and is not removed before booking
        style: sync
    dependents:
      - component: RoomCatalog
        interaction: cancel a removed room's future bookings
      - component: WebApp
        interaction: book, list my bookings and cancel on the Book and My bookings pages
    external_dependencies:
      - name: SQLite (development) / PostgreSQL (deploy)
        kind: database
        purpose: store bookings and enforce the no-overlap constraint
    entities:
      - name: Booking
        identifier: id
        attributes: [id, roomId, userName, start, end, cancelledAt]
        references:
          - entity: Room
            owned_by: RoomCatalog
            relationship: each Booking is for one Room

  - name: Health
    summary: Reports that the API is up.
    behaviour: >
      GET /api/health returns {"status": "ok"} with no dependencies, so the walking
      skeleton can prove the pieces connect.
    responsibilities:
      - Health check (FR5.1)
    depends_on: []
    dependents:
      - component: WebApp
        interaction: show the API connected badge
    entities: []

  - name: WebApp
    summary: The React pages staff use: Rooms, Book, My bookings, with the header badge and name prompt.
    behaviour: >
      Asks for the user's name once, keeps it in the browser and sends it as X-User on every
      API call. Shows the API detail message on every error and says clearly when a room is
      already booked. Meets WCAG 2.1 AA and works down to 360 px wide (refined mockups).
    responsibilities:
      - Rooms, Book and My bookings pages (FR4.1, FR4.2, FR4.3)
      - Name prompt and X-User header (FR4.4)
      - Showing API error messages (FR4.5)
      - API connected badge (FR5.2)
    depends_on:
      - component: RoomCatalog
        interaction: list, create and remove rooms on the Rooms page
        style: sync
      - component: BookingLedger
        interaction: book, list my bookings and cancel on the Book and My bookings pages
        style: sync
      - component: Health
        interaction: show the API connected badge
        style: sync
    dependents: []
    entities: []
```

## Component Diagram

```mermaid
graph LR
  WebApp -->|rooms page| RoomCatalog
  WebApp -->|book, my bookings| BookingLedger
  WebApp -->|badge| Health
  BookingLedger -->|room bookable?| RoomCatalog
  RoomCatalog -->|cancel future bookings| BookingLedger
```

Text fallback: WebApp calls RoomCatalog, BookingLedger and Health. BookingLedger
asks RoomCatalog whether a room is bookable. RoomCatalog asks BookingLedger to
cancel a removed room's future bookings (deliberate two-way link, ADR-003).

## Component Summary

| Component | Purpose | Depends On | Dependents | Entities Owned |
|---|---|---|---|---|
| RoomCatalog | Create, list, remove rooms | BookingLedger | BookingLedger, WebApp | Room |
| BookingLedger | Book without double-booking, list and cancel own bookings | RoomCatalog | RoomCatalog, WebApp | Booking |
| Health | API health check | none | WebApp | none |
| WebApp | Rooms, Book, My bookings pages | RoomCatalog, BookingLedger, Health | none | none |

## Entity Ownership

| Entity | Owning Component | Identifier | Attributes | References |
|---|---|---|---|---|
| Room | RoomCatalog | id | id, name, capacity, removedAt | none |
| Booking | BookingLedger | id | id, roomId, userName, start, end, cancelledAt | Room (RoomCatalog): each Booking is for one Room |

## External Dependencies

| Component | Dependency | Kind | Purpose |
|---|---|---|---|
| RoomCatalog | SQLite (dev) / PostgreSQL (deploy) | database | store rooms |
| BookingLedger | SQLite (dev) / PostgreSQL (deploy) | database | store bookings, enforce no-overlap |

## Rationale

| Component | Why it is a separate building block |
|---|---|
| RoomCatalog | Distinct data (Room) and a slower change rate: rooms are set up rarely |
| BookingLedger | Distinct data (Booking) and the critical no-overlap rule; changes most often |
| Health | Distinct concern with no data; must work even when the database does not |
| WebApp | Distinct runtime (browser) and lifecycle (React build) |

**Alternatives Rejected**: one Booking block owning both rooms and bookings (Q1
option B). Fewer pieces, but room rules and booking rules would mix and the
no-overlap rule would be harder to see in isolation. See ADR-001.

**Deliberate cycle**: RoomCatalog and BookingLedger call each other (ADR-003).
Both sit in one backend process and share one database transaction, so the cycle
costs nothing at runtime.

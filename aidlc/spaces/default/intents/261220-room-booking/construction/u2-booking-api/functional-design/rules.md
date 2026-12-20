# Business Rules: u2-booking-api

Sources: `inception/requirements-analysis/requirements.md` (FR1-FR3, NFR1-NFR3),
`inception/user-stories/stories.md`, contract C2 in
`inception/contract-design/contract-summary.md`, `inception/domain-design/components.md`
(ADR-002, ADR-003, ADR-004), answers in `functional-design-questions.md`.

```yaml
rules:
  - id: BR2.1
    statement: A room needs a non-blank name of at most 100 characters and a whole-number capacity from 1 to 20.
    category: validation
    applies_to: create room
    trigger: POST /api/rooms
    logic: IF the trimmed name is empty or longer than 100, or capacity is not an integer in 1-20 THEN refuse with 422
    violation: 422 {"detail"} naming the field
    source: FR1.1
  - id: BR2.2
    statement: Room names are unique among rooms that are not removed, compared after trimming, case-sensitive.
    category: constraint
    applies_to: create room
    trigger: POST /api/rooms
    logic: IF a room that is not removed already has the same trimmed name THEN refuse with 409
    violation: 409 {"detail": "A room named <name> already exists"}
    source: FR1.1
  - id: BR2.3
    statement: Listing returns rooms that are not removed, ordered by name.
    category: policy
    applies_to: list rooms
    trigger: GET /api/rooms
    logic: return every room whose removedAt is empty
    violation: none
    source: FR1.2
  - id: BR2.4
    statement: Removing a room marks it removed and cancels every active booking of it whose end is after now, in one transaction.
    category: policy
    applies_to: remove room
    trigger: DELETE /api/rooms/{id}
    logic: IF the room exists and is not removed THEN set removedAt to now AND set cancelledAt to now on its active bookings with end after now (in progress or future, Q3) ELSE 404
    violation: 404 {"detail"} for an unknown or already removed room
    source: FR1.3
  - id: BR2.5
    statement: Booking, room removal and the no-overlap check are serialised per database, so a booking cannot land on a room being removed.
    category: constraint
    applies_to: book, remove room
    trigger: POST /api/bookings, DELETE /api/rooms/{id}
    logic: each runs in one write transaction that holds the database write lock (SQLite) or locks the room row (PostgreSQL) before reading the room's state
    violation: the later transaction sees the room removed and the booking gets 404
    source: FR1.3, NFR1
  - id: BR2.6
    statement: Booking endpoints need a non-blank X-User; the value is trimmed and matched exactly.
    category: authorization
    applies_to: book, my bookings, cancel
    trigger: POST /api/bookings, GET /api/bookings/mine, DELETE /api/bookings/{id}
    logic: IF X-User is missing or blank after trimming THEN refuse with 400 before any other check
    violation: 400 {"detail": "X-User header is required"}
    source: FR2.5
  - id: BR2.7
    statement: A slot must be valid before it is checked against the room.
    category: validation
    applies_to: book
    trigger: POST /api/bookings
    logic: IF start or end is not YYYY-MM-DDTHH:MM:SS without a zone, or minute not 00/30, or seconds not 00, or end not after start, or end - start over 8 hours, or start before now THEN 422
    violation: 422 {"detail"} saying which rule failed
    source: FR2.3, NFR3
  - id: BR2.8
    statement: Bookings are allowed at any time on any day.
    category: policy
    applies_to: book
    trigger: POST /api/bookings
    logic: no business-hours check
    violation: none
    source: FR2.4
  - id: BR2.9
    statement: Only a room that exists and is not removed can be booked.
    category: validation
    applies_to: book
    trigger: POST /api/bookings
    logic: IF the room is unknown or removed THEN 404
    violation: 404 {"detail": "Room not found"}
    source: FR2.3, FR1.3
  - id: BR2.10
    statement: Two active bookings of the same room never overlap; back-to-back is allowed.
    category: constraint
    applies_to: book
    trigger: POST /api/bookings
    logic: IF an active booking of the room has start < new end AND end > new start THEN the database refuses the insert and the API answers 409
    violation: 409 {"detail": "This room is already booked for that time"}
    source: FR2.2, NFR1
  - id: BR2.11
    statement: My bookings lists the caller's active bookings, by start.
    category: policy
    applies_to: my bookings
    trigger: GET /api/bookings/mine
    logic: return bookings with userName = X-User and cancelledAt empty, ordered by start then id, each with its room name
    violation: none
    source: FR3.1
  - id: BR2.12
    statement: Only the owner can cancel an active booking.
    category: authorization
    applies_to: cancel
    trigger: DELETE /api/bookings/{id}
    logic: IF the booking is unknown or already cancelled THEN 404; ELSE IF userName differs from X-User THEN 403; ELSE set cancelledAt to now
    violation: 404 or 403 {"detail"}
    source: FR3.2
  - id: BR2.13
    statement: "Now" is the server's local clock, read through one replaceable function.
    category: policy
    applies_to: BR2.4, BR2.7
    trigger: any rule that compares with now
    logic: now = server local time, naive, to the second
    violation: none
    source: NFR3
```

| Rule | Summary | Source |
|---|---|---|
| BR2.1 | Room name 1-100 chars, capacity 1-20, else 422 | FR1.1 |
| BR2.2 | Unique active room name (trimmed, case-sensitive), else 409 | FR1.1 |
| BR2.3 | List rooms not removed, by name | FR1.2 |
| BR2.4 | Remove room cancels its bookings ending after now, one transaction | FR1.3 |
| BR2.5 | Booking and removal serialised per database | FR1.3, NFR1 |
| BR2.6 | X-User required on booking endpoints, else 400 | FR2.5 |
| BR2.7 | Slot format, half hour, end after start, max 8 h, not past, else 422 | FR2.3, NFR3 |
| BR2.8 | Any time, any day | FR2.4 |
| BR2.9 | Unknown or removed room, 404 | FR2.3 |
| BR2.10 | No overlap, DB-enforced, 409; back-to-back ok | FR2.2, NFR1 |
| BR2.11 | My active bookings by start | FR3.1 |
| BR2.12 | Owner-only cancel; 404 unknown/cancelled, 403 not owner | FR3.2 |
| BR2.13 | Now = server local clock, replaceable | NFR3 |

Assumption (not in requirements): room name maximum length 100 characters, to bound input at the system boundary.

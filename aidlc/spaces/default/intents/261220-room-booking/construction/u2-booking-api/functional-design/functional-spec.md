# Functional Spec: u2-booking-api

Implements the API side of US1.1, US1.2, US1.3, US2.1, US2.2, US2.3, US3.1,
US3.2 from `inception/user-stories/stories.md`. Unit:
`inception/units-generation/unit-of-work.md`; story map:
`inception/units-generation/unit-of-work-story-map.md`. Contract C2 and check
order: `inception/contract-design/contract-summary.md`. Components RoomCatalog
and BookingLedger: `inception/domain-design/components.md`. Requirements:
`inception/requirements-analysis/requirements.md`.

## Workflows

### W1. Create room (US1.1)
1. Validate body (BR2.1); 422 on failure.
2. Insert trimmed name and capacity; a duplicate active name gives 409 (BR2.2).
3. Answer 201 with the room.

### W2. List rooms (US1.2)
1. Return active rooms by name (BR2.3); `[]` when none.

### W3. Remove room (US1.3)
1. Open a write transaction and lock the room (BR2.5).
2. Unknown or already removed room gives 404.
3. Set `removedAt = now`; cancel its active bookings with `end > now` (BR2.4).
4. Commit; answer 204.

### W4. Book (US2.1, US2.2, US2.3)
1. Check `X-User` (BR2.6): 400.
2. Validate body and slot (BR2.7): 422.
3. Open a write transaction and lock the room (BR2.5); unknown or removed room gives 404 (BR2.9).
4. Insert the booking; the database refuses an overlap and the API answers 409 (BR2.10).
5. Commit; answer 201 with the booking including `room_name`.

### W5. My bookings (US3.1)
1. Check `X-User` (BR2.6).
2. Return the caller's active bookings by start (BR2.11).

### W6. Cancel (US3.2)
1. Check `X-User` (BR2.6).
2. Unknown or already cancelled booking gives 404; other owner gives 403 (BR2.12).
3. Set `cancelledAt = now`; answer 204. The slot is free again.

## Booking state machine

```mermaid
stateDiagram-v2
  [*] --> Active: booked (W4)
  Active --> Cancelled: owner cancels (W6)
  Active --> Cancelled: room removed and booking ends after now (W3)
```

Text fallback: a booking starts Active and moves once to Cancelled, either by
its owner or because its room was removed before it ended.

## Room state machine

```mermaid
stateDiagram-v2
  [*] --> Listed: created (W1)
  Listed --> Removed: removed (W3)
```

## Entity view (derived from entities.md)

```mermaid
erDiagram
  Room ||--o{ Booking : "is booked by"
  Room { int id string name int capacity datetime removedAt }
  Booking { int id int roomId string userName datetime start datetime end datetime cancelledAt }
```

## Rules summary (derived from rules.md)

BR2.1-BR2.3 rooms; BR2.4-BR2.5 removal and serialisation; BR2.6 X-User;
BR2.7-BR2.10 booking; BR2.11 my bookings; BR2.12 cancel; BR2.13 clock.

## Concurrency scenarios

- 20 simultaneous requests for the same free slot: exactly one 201, the rest 409 (BR2.10, NFR1).
- A booking and a removal of the same room at once: either the booking commits first and is then cancelled by the removal, or the removal commits first and the booking gets 404 (BR2.5).

# Entities: u2-booking-api

Owners from `inception/domain-design/components.md`: Room (RoomCatalog),
Booking (BookingLedger). Shapes on the wire: contract C2 in
`inception/contract-design/contract-summary.md`. Unit: `inception/units-generation/unit-of-work.md`.

```yaml
entities:
  - name: Room
    description: A bookable meeting room. Soft-removed, never deleted (ADR-004).
    attributes:
      - { name: id, type: integer, required: true, unique: true, constraints: [assigned by the database] }
      - { name: name, type: string, required: true, min: 1, max: 100, constraints: [stored trimmed, unique among rooms that are not removed, case-sensitive] }
      - { name: capacity, type: integer, required: true, min: 1, max: 20 }
      - { name: removedAt, type: datetime, required: false, default: null, constraints: [local office time; set once when removed] }
    constraints:
      - name is unique among rooms whose removedAt is empty
    relationships:
      - { to: Booking, cardinality: one-to-many, direction: a Room has many Bookings }
  - name: Booking
    description: One user's reservation of one room for one half-open time slot [start, end).
    attributes:
      - { name: id, type: integer, required: true, unique: true, constraints: [assigned by the database] }
      - { name: roomId, type: integer, required: true, references: Room.id }
      - { name: userName, type: string, required: true, min: 1, constraints: [from X-User, stored trimmed, case-sensitive] }
      - { name: start, type: datetime, required: true, constraints: [local office time, no zone, minute 00 or 30, seconds 00] }
      - { name: end, type: datetime, required: true, constraints: [same format as start, after start, at most 8 hours after start] }
      - { name: cancelledAt, type: datetime, required: false, default: null }
    constraints:
      - two bookings of the same room whose cancelledAt is empty never overlap; enforced by the database, not only by a check before inserting (project rule)
    relationships:
      - { to: Room, cardinality: many-to-one, direction: each Booking is for one Room }
```

Summary: two stored entities. A booking is active while `cancelledAt` is
empty; a room is listed and bookable while `removedAt` is empty.

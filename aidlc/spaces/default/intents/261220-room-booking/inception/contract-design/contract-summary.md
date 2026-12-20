# Contract Summary: Room Booker

Inputs: `inception/units-generation/unit-of-work.md`,
`inception/units-generation/unit-of-work-dependency.md`,
`inception/domain-design/components.md`,
`inception/requirements-analysis/requirements.md`, and the answers in
`contract-design-questions.md`.

## Contracts

| # | Provider Unit | Consumer | Mechanism | Owner |
|---|---|---|---|---|
| C1 | U1 u1-walking-skeleton | U3 u3-web-pages (HealthBadge, built in U1) | REST/JSON over HTTP | U1 |
| C2 | U2 u2-booking-api | U3 u3-web-pages | REST/JSON over HTTP | U2 |

The U2-on-U1 edge is a code dependency (shared `api.py` app, `db.py`
connection helper, `Makefile`), not a wire contract. No API is consumed outside
the system.

## Shared conventions (both contracts)

- Every route starts with `/api`. No version prefix (Q3).
- Request and response bodies are JSON. Times are local office time, ISO 8601 without a zone: `YYYY-MM-DDTHH:MM:SS` (NFR3).
- Every error body is `{"detail": "<message>"}` (NFR2), including 404 for unknown routes and 500 for unexpected errors.
- `X-User` is required only on the three booking endpoints (Q1). The value is trimmed; missing or blank gives 400; matching is exact and case-sensitive.
- Clients do not retry; the page shows `detail` (FR4.5).

## C1. Health

```yaml
openapi: 3.0.3
info: { title: Room Booker Health, version: "1" }
paths:
  /api/health:
    get:
      summary: Is the API up?
      responses:
        "200":
          description: API is up
          content:
            application/json:
              schema:
                type: object
                required: [status]
                properties:
                  status: { type: string, enum: [ok] }
```

## C2. Booking API

```yaml
openapi: 3.0.3
info: { title: Room Booker Booking API, version: "1" }
components:
  parameters:
    XUser:
      name: X-User
      in: header
      required: true
      description: Name of the staff member; trimmed, non-blank, case-sensitive
      schema: { type: string, minLength: 1 }
  schemas:
    Error:
      type: object
      required: [detail]
      properties: { detail: { type: string } }
    RoomCreate:
      type: object
      required: [name, capacity]
      properties:
        name: { type: string, minLength: 1 }
        capacity: { type: integer, minimum: 1, maximum: 20 }
    Room:
      type: object
      required: [id, name, capacity]
      properties:
        id: { type: integer }
        name: { type: string }
        capacity: { type: integer }
    BookingCreate:
      type: object
      required: [room_id, start, end]
      properties:
        room_id: { type: integer }
        start: { type: string, example: "2026-12-21T10:00:00", description: "local time, no zone, :00 or :30, seconds 00" }
        end: { type: string, example: "2026-12-21T11:00:00" }
    Booking:
      type: object
      required: [id, room_id, room_name, user, start, end]
      properties:
        id: { type: integer }
        room_id: { type: integer }
        room_name: { type: string }
        user: { type: string }
        start: { type: string }
        end: { type: string }
  responses:
    BadRequest: { description: X-User missing or blank, content: { application/json: { schema: { $ref: "#/components/schemas/Error" } } } }
    Forbidden: { description: Not the booking's owner, content: { application/json: { schema: { $ref: "#/components/schemas/Error" } } } }
    NotFound: { description: Unknown or removed room, or unknown or cancelled booking, content: { application/json: { schema: { $ref: "#/components/schemas/Error" } } } }
    Conflict: { description: Room already booked for that time, or room name taken, content: { application/json: { schema: { $ref: "#/components/schemas/Error" } } } }
    Invalid: { description: Invalid input, content: { application/json: { schema: { $ref: "#/components/schemas/Error" } } } }
paths:
  /api/rooms:
    get:
      summary: List rooms that are not removed, by name
      responses:
        "200": { description: Rooms, content: { application/json: { schema: { type: array, items: { $ref: "#/components/schemas/Room" } } } } }
    post:
      summary: Create a room (FR1.1)
      requestBody: { required: true, content: { application/json: { schema: { $ref: "#/components/schemas/RoomCreate" } } } }
      responses:
        "201": { description: Created, content: { application/json: { schema: { $ref: "#/components/schemas/Room" } } } }
        "409": { $ref: "#/components/responses/Conflict" }
        "422": { $ref: "#/components/responses/Invalid" }
  /api/rooms/{room_id}:
    delete:
      summary: Remove a room and cancel its bookings that start after now, in one transaction (FR1.3)
      parameters: [{ name: room_id, in: path, required: true, schema: { type: integer } }]
      responses:
        "204": { description: Removed }
        "404": { $ref: "#/components/responses/NotFound" }
  /api/bookings:
    post:
      summary: Book a room (FR2.1-FR2.5)
      parameters: [{ $ref: "#/components/parameters/XUser" }]
      requestBody: { required: true, content: { application/json: { schema: { $ref: "#/components/schemas/BookingCreate" } } } }
      responses:
        "201": { description: Booked, content: { application/json: { schema: { $ref: "#/components/schemas/Booking" } } } }
        "400": { $ref: "#/components/responses/BadRequest" }
        "404": { $ref: "#/components/responses/NotFound" }
        "409": { $ref: "#/components/responses/Conflict" }
        "422": { $ref: "#/components/responses/Invalid" }
  /api/bookings/mine:
    get:
      summary: The user's active bookings, by start time (FR3.1)
      parameters: [{ $ref: "#/components/parameters/XUser" }]
      responses:
        "200": { description: Bookings, content: { application/json: { schema: { type: array, items: { $ref: "#/components/schemas/Booking" } } } } }
        "400": { $ref: "#/components/responses/BadRequest" }
  /api/bookings/{booking_id}:
    delete:
      summary: Cancel the user's own booking (FR3.2)
      parameters:
        - { $ref: "#/components/parameters/XUser" }
        - { name: booking_id, in: path, required: true, schema: { type: integer } }
      responses:
        "204": { description: Cancelled }
        "400": { $ref: "#/components/responses/BadRequest" }
        "403": { $ref: "#/components/responses/Forbidden" }
        "404": { $ref: "#/components/responses/NotFound" }
```

### Check order for `POST /api/bookings`

400 (`X-User`) first, then 422 (body shape, time format, half-hour marks, end
after start, at most 8 hours, not in the past), then 404 (room unknown or
removed), then 409 (overlap, raised by the database constraint).

## Contract ownership rules

- U1 owns C1; U2 owns C2. The spec in this file is the source of truth until code exists; after that, FastAPI's generated OpenAPI must match it.
- Breaking changes (removing or renaming a field, changing a status) land in the same pull request as the U3 page change that uses them (Q3).
- Additive changes (a new optional field) are safe: the pages ignore fields they do not know.

## Open questions

| Contract | Question | Blocks |
|---|---|---|
| C2 | Which clock and zone decide "now" for "not in the past" and room removal (domain review R-04); proposal: the server's local clock, injectable in tests | U2 |
| C2 | How booking and room removal are serialised (domain review R-01); proposal: lock the room row in both transactions | U2 |

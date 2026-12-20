# User Stories: Room Booker

Persona: Sam, staff member (`personas.md`). Requirements:
`inception/requirements-analysis/requirements.md`. Grouped by feature area
(Q2). Every story is Must Have: the vision's stretch goals are out of scope.

## US1. Rooms

### US1.1 Create a room

As Sam, I want to add a room with a name and a capacity, so that staff can book it.

- **Priority**: Must Have
- **Traces**: FR1.1, FR4.1, NFR2
- **AC1.1.1** Given no room is named "Orion", when Sam creates "Orion" with capacity 8 on the Rooms page, then the room appears in the list with capacity 8.
- **AC1.1.2** Given a room named "Orion" exists, when Sam creates another room named "Orion", then nothing is created and the page shows the API's `detail` message (HTTP 409).
- **AC1.1.3** Given the Rooms page, when Sam submits an empty name or a capacity outside 1-20, then nothing is created and the page shows the `detail` message (HTTP 422).

### US1.2 See all rooms

As Sam, I want to see every room with its capacity, so that I can pick one that fits my meeting.

- **Priority**: Must Have
- **Traces**: FR1.2, FR4.1
- **AC1.2.1** Given rooms "Orion" (8) and "Vega" (4) exist, when Sam opens the Rooms page, then both are listed with their capacities.
- **AC1.2.2** Given no rooms exist, when Sam opens the Rooms page, then the page says there are no rooms yet.

### US1.3 Remove a room

As Sam, I want to remove a room that no longer exists, so that nobody books it.

- **Priority**: Must Have
- **Traces**: FR1.3, FR4.1
- **AC1.3.1** Given room "Vega" has a booking that starts tomorrow, when Sam removes "Vega", then "Vega" is no longer listed and that booking no longer appears in its owner's My bookings.
- **AC1.3.2** Given a room id that does not exist, when it is removed through the API, then the API answers 404 with `{"detail": ...}`.

## US2. Booking

### US2.1 Book a room

As Sam, I want to book a room for a time slot, so that my meeting has a place.

- **Priority**: Must Have
- **Traces**: FR2.1, FR2.4, FR4.2, FR4.4, NFR3
- **AC2.1.1** Given "Orion" is free tomorrow 10:00-11:00, when Sam books it for that slot on the Book page, then the page confirms the booking and it appears in Sam's My bookings.
- **AC2.1.2** Given it is any day of the week, when Sam books a free slot at 22:00-23:00, then the booking is accepted (no business hours).
- **AC2.1.3** Given Sam opens the app for the first time, when Sam enters their name, then the name is kept after a page reload and sent as `X-User` on each request.

### US2.2 Be told clearly when a room is taken

As Sam, I want a clear message when the room is already booked, so that I pick another slot or room.

- **Priority**: Must Have
- **Traces**: FR2.2, FR4.5, NFR1, NFR2
- **AC2.2.1** Given "Orion" is booked 10:00-11:00, when Sam tries to book it 10:30-11:30, then nothing is booked and the page says the room is already booked (HTTP 409).
- **AC2.2.2** Given "Orion" is booked 10:00-11:00, when Sam books it 11:00-12:00, then the booking is accepted (back-to-back is not an overlap).
- **AC2.2.3** Given "Orion" is free 14:00-15:00, when 20 requests for that slot arrive at the same moment, then exactly one booking is stored and the others get 409, on SQLite and on PostgreSQL.

### US2.3 Only valid time slots

As Sam, I want the app to refuse slots that make no sense, so that the room calendar stays clean.

- **Priority**: Must Have
- **Traces**: FR2.3, FR2.5, NFR2, NFR3
- **AC2.3.1** Given the Book page, when Sam books 10:15-11:00, then nothing is booked and the `detail` message says times must be on the half hour (HTTP 422).
- **AC2.3.2** When Sam books a slot whose end is not after its start, or that is longer than 8 hours, or that starts in the past, then nothing is booked and the page shows the `detail` message (HTTP 422).
- **AC2.3.3** When a booking names a room that does not exist, then the API answers 404 with `{"detail": ...}`.
- **AC2.3.4** When a booking request has no `X-User` header or a blank one, then the API answers 400 with `{"detail": ...}`.

## US3. My bookings

### US3.1 See my bookings

As Sam, I want to see my own bookings in time order, so that I know where my meetings are.

- **Priority**: Must Have
- **Traces**: FR3.1, FR4.3
- **AC3.1.1** Given Sam has bookings at 14:00 and 09:00 tomorrow and Alex has one at 10:00, when Sam opens My bookings, then Sam sees only their two bookings, 09:00 first.
- **AC3.1.2** Given Sam has no bookings, when Sam opens My bookings, then the page says there are no bookings.

### US3.2 Cancel my booking

As Sam, I want to cancel a booking I no longer need, so that the room is free for others.

- **Priority**: Must Have
- **Traces**: FR3.2, FR4.3, FR4.5
- **AC3.2.1** Given Sam booked "Orion" 10:00-11:00, when Sam cancels it on My bookings, then it disappears from the list and someone else can book that slot.
- **AC3.2.2** Given Alex owns a booking, when Sam tries to cancel it through the API, then the API answers 403 with `{"detail": ...}` and the booking stays.
- **AC3.2.3** Given a booking id that does not exist, when it is cancelled, then the API answers 404 with `{"detail": ...}`.

## US4. Health

### US4.1 Know the app is connected

As Sam, I want to see whether the page can reach the server, so that I trust what I book.

- **Priority**: Must Have
- **Traces**: FR5.1, FR5.2
- **AC4.1.1** Given the API is running, when Sam opens the app, then a badge reads "API connected" and `GET /api/health` returns `{"status": "ok"}`.
- **AC4.1.2** Given the API is not running, when Sam opens the app, then the badge reads "API not reachable".

## Dependencies

- US4.1 is the walking skeleton and comes first (team-practices.md).
- US2.x and US3.x need at least one room, so a test sets rooms up directly; each story is still testable on its own.
- US1.3 changes what US3.1 shows (cancelled bookings drop out).

## INVEST notes

- **Independent**: every story can be tested with its own setup data.
- **Small**: each story is one endpoint plus its page part.
- **Testable**: every acceptance criterion names an observable result or HTTP status.
- NFR4 (`make verify` before merge) and NFR5 (response time) are build and quality rules, not user stories; they are traced to later stages.

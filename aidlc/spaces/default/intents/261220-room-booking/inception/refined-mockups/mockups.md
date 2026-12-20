# Refined Mockups: Room Booker

Built from `inception/user-stories/stories.md` and
`inception/requirements-analysis/requirements.md` (no rough mockups exist for
this workshop). Style rules come from `inception/practices-discovery/team-practices.md`:
plain CSS, plain JavaScript, no UI kit. Answers: `refined-mockups-questions.md`.

## Shared layout (every page)

```
+--------------------------------------------------------------+
| Room Booker      [Book] [Rooms] [My bookings]  (API connected)|
| Signed in as: Sam  [change]                                   |
+--------------------------------------------------------------+
| <page heading>                                                |
| <status region: errors and confirmations, aria-live>          |
| <page content>                                                |
+--------------------------------------------------------------+
```

- Nav links are real links to `/book`, `/rooms`, `/mine`; the current page's link has `aria-current="page"`. `/` shows the Book page. (Q1)
- The badge (US4.1, FR5.2) reads "Checking API", then "API connected" or "API not reachable".
- **Name prompt** (US2.1 AC2.1.3, FR4.4): on first visit, before any page content, a small form asks "Your name" with a Save button. A blank name is refused with "Enter your name". The name is stored in `localStorage` and shown as "Signed in as: <name>" with a [change] link.
- At 360-600 px the nav wraps under the title and tables become stacked cards (Q4).

## /rooms: Rooms page (US1.1, US1.2, US1.3; FR1, FR4.1)

```
Rooms
+-- Add a room ------------------------------------+
| Name      [______________]                        |
| Capacity  [__] (1-20)                             |
| [Add room]                                        |
+--------------------------------------------------+
| Name     | Capacity |                            |
|----------|----------|----------------------------|
| Orion    | 8        | [Remove]                   |
| Vega     | 4        | [Remove]                   |
```

- **Loading**: "Loading rooms..." in the table area.
- **Empty** (AC1.2.2): "No rooms yet. Add the first one above."
- **Success add** (AC1.1.1): the new room appears in the list; status region says "Room Orion added."
- **Error add** (AC1.1.2, AC1.1.3): the API `detail` shows in the status region, the form keeps what was typed, focus moves to the first wrong field.
- **Remove** (Q2, AC1.3.1): pressing [Remove] opens a confirm dialog: "Remove Orion? Its future bookings will be cancelled." [Remove room] [Keep room]. On success the row disappears and the status says "Room Orion removed."

## /book: Book page (US2.1, US2.2, US2.3; FR2, FR4.2)

```
Book a room
Room   [ Orion (8)       v]
Date   [2026-12-21]
Start  [10:00 v]   End [11:00 v]     (half-hour steps)
[Book]
```

- Start and End are selects in 30-minute steps (00:00 ... 23:30), so off-half-hour times cannot be picked (FR2.3). The date is a native date field.
- **Loading**: the room select shows "Loading rooms..." and is disabled.
- **Empty**: "There are no rooms to book. Add one on the Rooms page." with a link.
- **Success** (AC2.1.1): "Booked Orion on 2026-12-21, 10:00-11:00." with a link to My bookings.
- **Taken** (AC2.2.1, FR4.5): status region shows "This room is already booked for that time." followed by the API `detail`.
- **Invalid** (AC2.3.x): the API `detail` is shown (past start, end not after start, over 8 hours).

## /mine: My bookings page (US3.1, US3.2; FR3, FR4.3)

```
My bookings
| Room  | Date       | Time        |            |
|-------|------------|-------------|------------|
| Vega  | 2026-12-21 | 09:00-10:00 | [Cancel]   |
| Orion | 2026-12-21 | 14:00-15:00 | [Cancel]   |
```

- Sorted by start time (AC3.1.1).
- **Loading**: "Loading your bookings..."
- **Empty** (AC3.1.2): "You have no bookings."
- **Cancel** (AC3.2.1): [Cancel] asks "Cancel Orion on 2026-12-21, 14:00-15:00?" [Cancel booking] [Keep booking]; on success the row disappears and status says "Booking cancelled."
- **Error**: the API `detail` in the status region.

## API unreachable (any page)

When a request fails without a response, the status region says "Could not reach the server. Try again." and the badge reads "API not reachable".

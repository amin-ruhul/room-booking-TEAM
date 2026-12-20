# Domain Design Questions

Inputs: `inception/requirements-analysis/requirements.md`,
`inception/user-stories/stories.md`, `inception/refined-mockups/`,
`docs/technical-environment.md` (one FastAPI app in `api.py`, all SQL in
`db.py`).

## Q1. [Architect] How should the building blocks be split?

A. Four blocks: RoomCatalog (rooms), BookingLedger (bookings and the no-overlap rule), Health, and WebApp (the React pages). Recommended: rooms and bookings change for different reasons and own different data.
B. Three blocks: one Booking block owning rooms and bookings together, plus Health and WebApp. Fewer pieces, but room rules and booking rules mix.
X. Other (please specify)

[Answer]: A

## Q2. [Architect] When a room is removed, who cancels its future bookings?

A. RoomCatalog asks BookingLedger to cancel the room's future bookings, in the same database transaction as the removal (no gap where a new booking can slip in)
B. The database does it: a foreign-key rule on bookings cancels them when the room row is marked removed
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Four building blocks: RoomCatalog (owns Room), BookingLedger (owns Booking and the database-enforced no-overlap rule), Health (the `/api/health` check), WebApp (the three React pages, badge and name prompt)
- Removing a room: RoomCatalog asks BookingLedger to cancel the room's future bookings inside the same database transaction as the removal
- BookingLedger checks with RoomCatalog that a room exists and is not removed before booking
- PostgreSQL (deploy) and SQLite (development) are dependencies of RoomCatalog and BookingLedger, not components

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

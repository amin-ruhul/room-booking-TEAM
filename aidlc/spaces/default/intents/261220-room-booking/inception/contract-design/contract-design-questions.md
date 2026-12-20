# Contract Design Questions

Boundaries from `inception/units-generation/unit-of-work-dependency.md`: U3
web pages call U2's booking API and U1's health route over HTTP (REST/JSON
under `/api`). U2 builds on U1's code. No API is consumed outside the system.
Entity shapes from `inception/domain-design/components.md`.

## Q1. [Architect] Which endpoints require the `X-User` header? (open requirements concern R-01)

A. Only the booking endpoints (book, my bookings, cancel); rooms and health do not need a name
B. Every endpoint except `/api/health`, so every room change is tied to a name too
X. Other (please specify)

[Answer]: A

## Q2. [Architect] What does cancelling an already-cancelled booking return? (open requirements concern R-03)

A. 404 Not found, the same as an unknown booking
B. 204 No content, so repeating a cancel is harmless
X. Other (please specify)

[Answer]: A

## Q3. [Architect] How do we change the API later?

A. No version prefix; one team owns both sides, so a breaking change lands in the same pull request as the page change
B. Version prefix `/api/v1` from the start
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Two contracts, both REST/JSON over HTTP under `/api`, consumed by U3: C1 Health (owner U1), C2 Booking API (owner U2); no external consumers
- `X-User` is required only on `POST /api/bookings`, `GET /api/bookings/mine`, `DELETE /api/bookings/{id}`; missing or blank gives 400; the name is trimmed and matched exactly (case-sensitive)
- Cancelling a booking that is already cancelled returns 404, like an unknown booking
- No version prefix; a breaking change lands in the same pull request as the page change; additive fields are safe (consumers ignore unknown fields)
- Every error body is `{"detail": "<message>"}`; statuses: 400 missing user, 403 not owner, 404 not found (including a removed room), 409 room already booked or duplicate room name, 422 invalid input; no retries, the browser shows the message

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

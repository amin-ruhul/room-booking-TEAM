# Functional Design Questions: u2-booking-api

U2 covers the API side of US1.1-US3.2 (`inception/user-stories/stories.md`)
and contract C2 (`inception/contract-design/contract-summary.md`). Three
points are still open from earlier reviews.

## Q1. [Developer] Which clock decides "now" (past bookings, room removal)?

A. The server's local clock, read through one function that tests can replace
B. A fixed office time zone setting (for example `OFFICE_TZ=Europe/London`)
X. Other (please specify)

[Answer]: A

## Q2. [Developer] Are room names compared ignoring case and surrounding spaces?

A. Yes: names are trimmed, and "Orion" and "orion" count as the same name (409)
B. Trimmed only; "Orion" and "orion" are different rooms
X. Other (please specify)

[Answer]: B

## Q3. [Developer] A booking that has started but not ended when its room is removed:

A. Stays (only bookings starting after the removal are cancelled); it still shows in My bookings
B. Is cancelled too
X. Other (please specify)

[Answer]: B

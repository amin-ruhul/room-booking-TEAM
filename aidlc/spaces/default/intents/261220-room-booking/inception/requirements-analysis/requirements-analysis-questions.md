# Requirements Analysis Questions

`docs/vision.md` lists four open questions for the facilitator. Your documents
do not answer them, so they are asked here, plus one on the stretch goals.

## Q1. [Product manager] What are business hours for bookings?

Your documents do not say. Bookings outside these hours are refused.

A. 08:00 to 18:00, Monday to Friday
B. 09:00 to 17:00, Monday to Friday
C. No limit: any time, any day
X. Other (please specify)

[Answer]: C

## Q2. [Product manager] On which minute marks can a booking start and end?

A. Quarter hour (:00, :15, :30, :45)
B. Half hour (:00, :30)
C. Whole hour only
X. Other (please specify)

[Answer]: B

## Q3. [Product manager] What is the longest allowed booking?

A. 2 hours
B. 4 hours
C. A full business day
X. Other (please specify)

[Answer]: C

## Q4. [Product manager] What happens to bookings when a room is removed?

A. Removal is refused while the room has future bookings
B. The room is removed and its future bookings are cancelled
C. The room is hidden from new bookings, existing bookings stay
X. Other (please specify)

[Answer]: B

## Q5. [Product manager] Which stretch goals should we plan for?

A. None: core scope only
B. "See when a room is free on a given day" only
C. Both, including "find a room that fits a group at a given time"
X. Other (please specify)

[Answer]: A

## Q6. [Product manager] With no business hours, how long is "a full business day"?

Q1 says bookings are allowed any time, so Q3's "full business day" has no fixed length.

A. Up to 8 hours
B. Up to 12 hours
C. Up to 24 hours
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Bookings allowed any time, any day (no business hours)
- Bookings start and end on the half hour (:00 or :30)
- Longest booking: 8 hours
- Removing a room cancels its future bookings
- No stretch goals: core scope only (rooms, booking, my bookings with cancel, web pages)
- Assumptions: room capacity is a whole number from 1 to 20; bookings in the past are refused; you can cancel only your own bookings (matched on `X-User`); room names are unique

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

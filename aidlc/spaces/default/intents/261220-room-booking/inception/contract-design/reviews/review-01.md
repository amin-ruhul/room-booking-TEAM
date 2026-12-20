## Review

**Verdict:** READY
**Reviewer:** aidlc-architecture-reviewer-agent
**Date:** 2026-12-20T10:03:08Z
**Iteration:** 1
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Major | aidlc/spaces/default/intents/261220-room-booking/inception/contract-design/contract-summary.md > Shared conventions and C2 `Error` schema | The contract says every error body, including 422, is `{"detail": "<message>"}` with `detail` a string. FastAPI's default 422 for body, path or header validation returns `detail` as an array of objects. U1's responsibilities only say "JSON `{detail}` error handler (NFR2)" and never say that it flattens validation errors into one string. A developer following the default behaviour breaks the contract and the U3 `detail` display (FR4.5). | State in the contract that request-validation errors (including non-integer path ids and a missing or invalid body) are rewritten to a single string. Name U1 as the owner of that handler, and list 422 for a non-integer `room_id` or `booking_id` on the two DELETE routes. | New |
| R-02 | Minor | aidlc/spaces/default/intents/261220-room-booking/inception/contract-design/contract-summary.md > Open questions (clock and zone; booking vs room-removal serialisation) | Two behaviours the contract depends on are left open and marked as blocking U2: which clock decides "now" (422 for a past start, and room removal), and how booking and room removal are serialised. The requirements list no open questions, and both answers change observable results (a booking made during a removal either succeeds or returns 404). | Settle both before approval, or record the proposals (server local clock, injectable in tests; lock the room row in both transactions) as decisions. Add the outcome of the race to the contract: a booking racing a removal returns 404, or is cancelled by the removal. | New |
| R-03 | Minor | aidlc/spaces/default/intents/261220-room-booking/inception/contract-design/contract-summary.md > Contracts table row C1 | C1 names U3 as consumer, but the only consumer is the HealthBadge, which the same row says is built in U1. The unit-of-work places the badge in U1, so U3 does not consume C1. | Change the C1 consumer to U1 (WebApp badge). Remove the claim that U3 consumes it, or explain what U3 does with it. | New |
| R-04 | Minor | aidlc/spaces/default/intents/261220-room-booking/inception/contract-design/contract-summary.md > C2 `BookingCreate` and `Booking` schemas; `RoomCreate` | The wire format rules are in prose only. `start` and `end` have no pattern, and nothing says that a value with a zone offset is refused with 422 (NFR3). `RoomCreate.name` has no rule for trimming whitespace or for case-sensitive duplicate matching, which affects the 409. Response `start` and `end` have no stated format. | Add a `pattern` (or `format` plus a note) for `start` and `end`, and state that zone offsets give 422. State whether room names are trimmed and whether uniqueness is case-sensitive. Say that response times use the same `YYYY-MM-DDTHH:MM:SS` format. | New |
| R-05 | Minor | aidlc/spaces/default/intents/261220-room-booking/inception/contract-design/contract-summary.md > C2 `/api/rooms` POST and `/api/rooms/{room_id}` DELETE | Per Q1, room create and remove need no `X-User`, so any caller can delete a room and cancel other people's future bookings. This follows the accepted answer, but the contract records no risk and no note that it is accepted for the workshop scope. | Add a one-line note to the contract that unauthenticated room removal is deliberate for this iteration, so that the person approving sees it. | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| None declared for this stage | Not run | Cross-references checked by hand: FR1.1 to FR3.2, FR5.1, NFR2, NFR3, units U1 to U3 and components RoomCatalog, BookingLedger, Health and WebApp all resolve. Statuses match the requirements (400, 403, 404, 409, 422). |

### Summary

The two contracts match the requirements and the unit-of-work boundaries. The main gap is the 422 error body, which FastAPI does not produce as a string by default, so the contract and its handler owner need to say so. The two open questions on clock and concurrency need an answer before U2 starts.

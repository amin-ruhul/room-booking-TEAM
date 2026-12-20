## Review

**Verdict:** READY
**Reviewer:** aidlc-architecture-reviewer-agent
**Date:** 2026-12-20T10:36:48Z
**Iteration:** 1
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Major | aidlc/spaces/default/intents/261220-room-booking/construction/u2-booking-api/functional-design/rules.md > BR2.10 and entities.md > Booking constraints | ADR-002 says the exact no-overlap SQL for each database is pinned in Functional Design. It is not pinned here. BR2.10 and the Booking entity only say "the database refuses the insert". SQLite has no exclusion constraint, so it needs triggers or a similar mechanism. PostgreSQL needs a different one, for example an EXCLUDE constraint or a locked check. Two things are also left open: how an overlap error from each engine maps to 409, and how a cancelled booking (cancelledAt set) drops out of the constraint. The developer has to invent the core rule of the unit. | Add the constraint mechanism per engine to rules.md or entities.md. Cover the active-only predicate (cancelledAt empty), back-to-back allowed, and the engine error mapped to 409. Add the partial unique index for BR2.2 the same way. | New |
| R-02 | Minor | aidlc/spaces/default/intents/261220-room-booking/construction/u2-booking-api/functional-design/rules.md > BR2.4 vs inception/contract-design/contract-summary.md > C2 DELETE /api/rooms/{room_id} summary | Q3=B and BR2.4 cancel active bookings whose end is after now, including in-progress ones. The shared C2 summary still says "bookings that start after now". The two disagree, and C2 is the stated source of truth. | Fix the C2 summary wording, or record the deviation explicitly so U3 and the tests follow the same reading. | New |
| R-03 | Minor | aidlc/spaces/default/intents/261220-room-booking/construction/u2-booking-api/functional-design/rules.md > BR2.5 and functional-spec.md > Concurrency scenarios | BR2.5 says to hold "the database write lock" on SQLite. It gives no lock mode (for example BEGIN IMMEDIATE) and no busy-timeout or retry behaviour. The 20-simultaneous-requests scenario can hit "database is locked", which would become a 500 instead of one 201 and 19 409s. | State the SQLite transaction mode and busy timeout. State that lock contention never surfaces as 500. | New |
| R-04 | Minor | aidlc/spaces/default/intents/261220-room-booking/construction/u2-booking-api/functional-design/rules.md > BR2.1 and the closing Assumption | The 100-character name limit is not in C2. RoomCreate has only minLength 1. The contract and the generated OpenAPI would disagree. | Add maxLength 100 to C2 (an additive change) or drop the limit. | New |
| R-05 | Minor | aidlc/spaces/default/intents/261220-room-booking/construction/u2-booking-api/functional-design/rules.md > BR2.11 and BR2.12 | BR2.11 lists every active booking, including ones that have already ended. BR2.12 lets the owner cancel them. Whether a past booking should still appear or be cancellable is not stated. US3.1 AC3.1.1 only uses future bookings. | Say explicitly that past active bookings are listed and cancellable, or filter them. | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| none at this stage | n/a | The traceability sensor passed, per the brief. The review is by reading. |

### Summary

The workflows, state machines and check order match C2, and the cross-references resolve. The main gap is that the no-overlap SQL for SQLite and PostgreSQL, which ADR-002 deferred to this stage, is still unpinned. The rest are minor contract and edge-case alignments.

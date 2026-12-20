# Reliability Requirements: u2-booking-api

Sources: `construction/u2-booking-api/functional-design/functional-spec.md`, `construction/u2-booking-api/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`.

| ID | Requirement |
|---|---|
| REL.4 | Room removal and cancelling its bookings succeed or fail together (one transaction) |
| REL.5 | A booking racing a room removal ends either cancelled or refused with 404, never active on a removed room |
| REL.6 | Under write contention SQLite waits (busy timeout at least 5 s) instead of failing with "database is locked" |
| REL.7 | The schema is created on startup if missing, so a fresh laptop needs no manual step |

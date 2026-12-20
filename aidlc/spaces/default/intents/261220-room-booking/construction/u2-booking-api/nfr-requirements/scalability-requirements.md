# Scalability Requirements: u2-booking-api

Sources: `construction/u2-booking-api/functional-design/functional-spec.md`, `construction/u2-booking-api/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`.

| ID | Requirement |
|---|---|
| NFR1.1 | 20 concurrent requests for the same overlapping slot store exactly one booking and answer the rest 409, never 500, on SQLite |
| NFR1.2 | The same holds on PostgreSQL (checked in the Operation-phase deploy, where PostgreSQL runs; no Docker locally) |
| SCL.3 | Load: one office, up to 1,000 bookings and tens of rooms; one API process |

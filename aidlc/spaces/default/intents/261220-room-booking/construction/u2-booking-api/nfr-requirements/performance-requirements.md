# Performance Requirements: u2-booking-api

Sources: `construction/u2-booking-api/functional-design/functional-spec.md`, `construction/u2-booking-api/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`. No open NFR questions for this unit; targets come from the inception NFRs.

| ID | Requirement | Target | Check |
|---|---|---|---|
| NFR5.3 | Every C2 endpoint with up to 1,000 bookings on the mob laptop | under 300 ms at p95 | backend test seeds 1,000 bookings and times 20 calls each of `GET /api/bookings/mine` and `POST /api/bookings` |
| NFR5.4 | Overlap and my-bookings lookups do not scan all bookings | index on room and time; index on user | schema review |

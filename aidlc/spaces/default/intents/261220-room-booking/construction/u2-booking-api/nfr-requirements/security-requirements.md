# Security Requirements: u2-booking-api

Sources: `construction/u2-booking-api/functional-design/functional-spec.md`, `construction/u2-booking-api/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`.

| ID | Requirement | Check |
|---|---|---|
| NFR2.3 | Every C2 error (400, 403, 404, 409, 422, 500) has body `{"detail": "<one string>"}` | backend tests per status |
| NFR3.1 | `start` and `end` must match `YYYY-MM-DDTHH:MM:SS` with no zone; a value with a zone offset or `Z` is refused with 422 | backend tests |
| SEC.4 | All SQL uses bound parameters; no string-built SQL with user input | code review, test with a name containing `'` |
| SEC.5 | Inputs are bounded at the boundary: room name 1-100 chars, capacity 1-20, X-User non-blank (trimmed) | backend tests |
| SEC.6 | Identity is the unauthenticated `X-User` header (vision: no sign-in). Anyone can claim any name and can create or remove rooms. Accepted for this iteration and recorded as a known risk | n/a |
| SEC.7 | Database errors never leak SQL or driver text to the client; an unexpected one is a 500 "Internal server error" | backend test |

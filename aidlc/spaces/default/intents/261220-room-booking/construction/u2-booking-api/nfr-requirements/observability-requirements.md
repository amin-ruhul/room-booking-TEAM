# Observability Requirements: u2-booking-api

Sources: `construction/u2-booking-api/functional-design/functional-spec.md`, `construction/u2-booking-api/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`.

| ID | Requirement |
|---|---|
| OBS.4 | Unexpected errors are logged to stdout with their stack trace through U1's error layer; expected 4xx outcomes are not logged (team chose errors-only logging) |
| OBS.5 | No metrics or tracing this iteration |

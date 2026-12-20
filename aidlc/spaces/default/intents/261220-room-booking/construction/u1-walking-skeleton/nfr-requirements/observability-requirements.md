# Observability Requirements: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `construction/u1-walking-skeleton/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`, answers in `nfr-requirements-questions.md`.

| ID | Requirement |
|---|---|
| OBS.1 | Unexpected errors are logged to stdout with their stack trace (Q1: errors only) |
| OBS.2 | No per-request log lines |
| OBS.3 | Health metric: `GET /api/health` is the liveness check used later by the Compose deploy |

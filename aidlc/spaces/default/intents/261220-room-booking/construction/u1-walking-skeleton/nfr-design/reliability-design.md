# Reliability Design: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/nfr-requirements/reliability-requirements.md`, `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `inception/contract-design/contract-summary.md`, answers in `nfr-design-questions.md`.

| Requirement | Design |
|---|---|
| REL.1 | The health route imports nothing from `db.py`, so a missing or broken database never fails it. |
| REL.2 | HealthBadge uses `AbortController` with a 5-second timeout (Q1). Timeout, network error or non-2xx all set "API not reachable"; the page itself renders regardless. No retry. |
| REL.3 | No SLO for the laptop run; the deploy health check reuses `/api/health` later. |

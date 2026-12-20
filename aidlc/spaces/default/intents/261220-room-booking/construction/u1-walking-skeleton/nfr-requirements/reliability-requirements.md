# Reliability Requirements: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `construction/u1-walking-skeleton/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`, answers in `nfr-requirements-questions.md`.

| ID | Requirement |
|---|---|
| REL.1 | The health route does not touch the database, so it answers even when the database is unavailable |
| REL.2 | When the API is down, the page still loads and the badge shows "API not reachable" instead of failing |
| REL.3 | No availability SLO in this workshop iteration (local laptop only) |

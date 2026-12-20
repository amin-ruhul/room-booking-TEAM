# Scalability Requirements: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `construction/u1-walking-skeleton/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`, answers in `nfr-requirements-questions.md`.

| ID | Requirement |
|---|---|
| SCL.1 | One API process and one browser tab per user on the mob laptop; no horizontal scaling in this iteration |
| SCL.2 | The health route holds no state, so any number of concurrent checks is safe |

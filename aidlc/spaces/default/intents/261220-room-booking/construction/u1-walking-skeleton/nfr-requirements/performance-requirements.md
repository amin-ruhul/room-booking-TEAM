# Performance Requirements: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `construction/u1-walking-skeleton/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`, answers in `nfr-requirements-questions.md`.

| ID | Requirement | Target | Check |
|---|---|---|---|
| NFR5.1 | `GET /api/health` response time on the mob laptop | under 300 ms at p95 | backend test times 20 calls with the test client |
| NFR5.2 | Badge leaves "Checking API" after the health answer | within 1 s of page load when the API runs | manual demo |

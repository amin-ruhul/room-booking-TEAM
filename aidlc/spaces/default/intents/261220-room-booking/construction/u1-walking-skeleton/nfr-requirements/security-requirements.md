# Security Requirements: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `construction/u1-walking-skeleton/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`, answers in `nfr-requirements-questions.md`.

| ID | Requirement | Check |
|---|---|---|
| NFR2.1 | Every error body is `{"detail": "<one string>"}`, including FastAPI request-validation errors (joined into one message), unknown routes (404) and unexpected errors (500) | backend tests for 404, 405, 422 and 500 bodies |
| NFR2.2 | A 500 body says "Internal server error" and never includes a stack trace or exception text | backend test with a route that raises |
| SEC.1 | No sign-in in this iteration (vision, out of scope); `/api/health` is public by design | n/a |
| SEC.2 | No secrets in code; `DATABASE_URL` is read only from the environment, defaulting to a local SQLite file | code review, ruff |
| SEC.3 | The Vite dev proxy forwards only `/api` to `http://localhost:8000` | config review |

Threats considered: leaking internals through error bodies (NFR2.2); none
other for a public health check with no data.

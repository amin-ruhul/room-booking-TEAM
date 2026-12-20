# Tech Stack Decisions: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `construction/u1-walking-skeleton/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`, answers in `nfr-requirements-questions.md`. Stack fixed by `docs/technical-environment.md` and project rules.

| Area | Choice | Why |
|---|---|---|
| Backend | Python 3.12+ (python3 fallback), FastAPI, uvicorn | mandated stack |
| Database access | standard library `sqlite3`; PostgreSQL chosen by `DATABASE_URL` in the deploy | mandated; no ORM for the booking rule |
| Backend tests | pytest, httpx (FastAPI TestClient) | mandated; `requests` forbidden |
| Lint | ruff | mandated |
| Frontend | React 18, Vite, plain JavaScript, plain CSS in `src/styles.css` | mandated; TypeScript and UI kits forbidden |
| Frontend tests | Vitest, Testing Library, jsdom | mandated |
| Runner | Makefile (`setup`, `backend`, `frontend`, `test`, `verify`) | mandated |

| ID | Requirement |
|---|---|
| NFR4.1 | `make verify` runs ruff, backend tests, frontend tests and the frontend build, and must pass before merge |

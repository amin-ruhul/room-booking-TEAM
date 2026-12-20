# Security Design: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/nfr-requirements/security-requirements.md`, `performance-requirements.md`, `scalability-requirements.md`, `reliability-requirements.md`, `observability-requirements.md`, `tech-stack-decisions.md` (same folder), `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `inception/contract-design/contract-summary.md`, answers in `nfr-design-questions.md`.

| Requirement | Design |
|---|---|
| NFR2.1 | One error layer in `api.py`: handlers for `HTTPException` (keeps its status, `detail` forced to a string), `RequestValidationError` (422; each error's location and message joined with "; " into one string) and unhandled `Exception` (500). Unknown routes and wrong methods arrive as `HTTPException` 404/405 and pass through the same handler. |
| NFR2.2 | The 500 handler logs the exception with its stack trace and returns `{"detail": "Internal server error"}` only. |
| SEC.1 | No authentication in this iteration; `/api/health` is public. |
| SEC.2 | `DATABASE_URL` is read from the environment in `db.py`; default `sqlite:///roombooker.db` in the backend folder; nothing secret in the repo. |
| SEC.3 | Same-origin only: the browser calls `/api` on its own origin, Vite forwards `/api` to `http://localhost:8000`; no CORS middleware, so other origins cannot call the API from a browser. |

Input validation: the health route takes no input.

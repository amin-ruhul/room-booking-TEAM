# NFR Requirements Questions: u1-walking-skeleton

Most targets are already set: NFR2 error shape, NFR4 `make verify`, NFR5
under 300 ms at p95 (`inception/requirements-analysis/requirements.md`), and
the stack in `docs/technical-environment.md`. One point is open for this unit.

## Q1. [Operations engineer] What should the API log?

A. One line per request (method, path, status, duration) to stdout, plus the stack trace of any unexpected error
B. Only unexpected errors, to stdout
X. Other (please specify)

[Answer]: B

## Consolidated Summary Confirmation

- Logging: only unexpected errors, with stack trace, to stdout; no per-request lines
- Performance: `GET /api/health` answers in under 300 ms at p95 on the mob laptop (NFR5)
- Security: no sign-in (vision); no secrets in this unit; `DATABASE_URL` read from the environment only; the error handler never returns stack traces to the client
- Errors: every error is `{"detail": "<one string>"}` (NFR2)
- Stack exactly as `docs/technical-environment.md`: Python 3.12+ FastAPI, React 18 + Vite plain JS, pytest + httpx, Vitest + Testing Library, ruff; `make verify` is the check (NFR4)

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

# Infrastructure Design Questions: u1-walking-skeleton

Already settled (`inception/practices-discovery/team-practices.md`,
`docs/technical-environment.md`): local development without Docker; the
Docker Compose deploy on the mob laptop comes in the Operation phase; no CI
this iteration. One point is open.

## Q1. [Platform engineer] Where does the development database live?

A. A SQLite file `backend/roombooker.db`, ignored by git, created on first start; tests use a fresh temporary file each
B. In memory only, lost when the API stops
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Development runs on the laptop with no Docker: `make backend` (uvicorn, port 8000, reload, no access log) and `make frontend` (Vite, port 5173, `/api` proxied to 8000)
- Development database: SQLite file `backend/roombooker.db`, git-ignored, created on first start; tests use a fresh temporary file each; `DATABASE_URL` overrides it
- No CI pipeline this iteration: `make verify` runs locally before each pull request is merged; the Docker Compose deploy (PostgreSQL, API, nginx on 8080) is designed in the Operation phase
- Monitoring for this unit: the health route is the liveness check; errors logged to stdout; no alerts or dashboards

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

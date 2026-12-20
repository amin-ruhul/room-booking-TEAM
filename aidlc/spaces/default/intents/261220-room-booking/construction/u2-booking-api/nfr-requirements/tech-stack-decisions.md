# Tech Stack Decisions: u2-booking-api

Sources: `construction/u2-booking-api/functional-design/functional-spec.md`, `construction/u2-booking-api/functional-design/rules.md`, `inception/requirements-analysis/requirements.md`, `inception/contract-design/contract-summary.md`, project rules in `aidlc/spaces/default/memory/project.md`, stack in `docs/technical-environment.md`.

| Area | Choice | Why |
|---|---|---|
| SQLite access | standard library `sqlite3` | mandated |
| PostgreSQL access | `psycopg` (v3) selected when `DATABASE_URL` starts with `postgresql://` | the deploy uses PostgreSQL; plain SQL driver, no ORM |
| SQL | plain SQL in `roombooker/db.py` only | project rule: no ORM for the booking rule; only db.py talks to the database |
| Request models | FastAPI/Pydantic models for request bodies | already part of FastAPI |
| Tests | pytest + httpx `TestClient`; threads for the concurrency test | mandated |

| ID | Requirement |
|---|---|
| NFR4.2 | `make verify` stays the one check and runs U2's tests |

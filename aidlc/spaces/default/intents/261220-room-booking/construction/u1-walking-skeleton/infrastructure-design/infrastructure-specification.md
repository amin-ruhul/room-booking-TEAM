# Infrastructure Specification: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/nfr-design/performance-design.md`, `security-design.md`, `scalability-design.md`, `reliability-design.md`, `observability-design.md`, `logical-components.md` (same NFR design folder), `inception/domain-design/components.md`, `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `inception/contract-design/contract-summary.md`, answers in `infrastructure-design-questions.md`.

## Deployment

| Facet | Choice | Rationale |
|---|---|---|
| Compute model | Two local processes: uvicorn (API) and Vite dev server (page) | project rule: no Docker for local development |
| Networking | Browser to Vite on `localhost:5173`; Vite forwards `/api` to `localhost:8000`; same origin, no CORS | security design SEC.3 |
| Storage | SQLite file `backend/roombooker.db` (git-ignored, created on first start); `DATABASE_URL` overrides | Q1 |
| Environments | Development on each laptop; the mob-laptop Docker Compose deploy is designed in the Operation phase | team practices, Deployment |
| IaC approach | `Makefile` targets `setup`, `backend`, `frontend`, `test`, `verify`; Compose files come later | `docs/technical-environment.md` |
| Sizing | One process each; no limits | scalability design SCL.1 |

## Infrastructure Services

| Service | Role | Configuration | Notes |
|---|---|---|---|
| SQLite | database | file `backend/roombooker.db`; tests use a fresh temporary file via `DATABASE_URL` | not used by the health route |
| Vite proxy | load-balancer (dev reverse proxy) | `server.proxy['/api'] = 'http://localhost:8000'` | dev only |

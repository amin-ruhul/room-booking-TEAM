# Logical Components: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/nfr-requirements/tech-stack-decisions.md` and the other NFR requirement files in that folder, `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `inception/contract-design/contract-summary.md`.

| Component | Runs in | Failure domain | Blast radius |
|---|---|---|---|
| FastAPI app (`roombooker/api.py`): health route + error layer | uvicorn process, port 8000 | backend process | all `/api` calls fail; page still loads, badge shows "API not reachable" |
| Database helper (`roombooker/db.py`) | same process | database file / server | not used by health; later units' routes only |
| Vite dev server with `/api` proxy | Node process, port 5173 | frontend process | page does not load |
| React shell (AppShell, nav, HealthBadge, placeholder pages) | browser | browser tab | that tab only |

Shared resources: none beyond the one backend process and the future database.

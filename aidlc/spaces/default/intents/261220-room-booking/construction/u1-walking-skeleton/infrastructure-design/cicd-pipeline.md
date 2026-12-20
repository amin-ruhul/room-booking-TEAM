# CI/CD Pipeline: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/nfr-design/` (all six design files), `inception/domain-design/components.md`, `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `inception/contract-design/contract-summary.md`, team practices (feature branches, pull requests with merge commits, no CI this iteration).

There is no hosted CI this iteration. The pipeline is a local gate the mob
runs before merging a pull request.

1. **Setup**: `make setup` creates `backend/.venv` (python3.12 when installed, else python3), installs the backend with dev extras (pytest, ruff, httpx), and runs `npm install` in `frontend/`.
2. **Lint**: `ruff check backend`.
3. **Backend tests**: `pytest` in `backend/` against a temporary SQLite file.
4. **Frontend tests**: `npm test -- --run` (Vitest) in `frontend/`.
5. **Build**: `npm run build` in `frontend/`.

Steps 2-5 together are `make verify`, the one check for everything and the
verification command for every unit checkpoint.

| Stage | Gate |
|---|---|
| Feature branch ready | `make verify` passes on the mob laptop |
| Merge to `main` | pull request reviewed by the mob, merge commit |
| Deploy | Operation phase: Docker Compose on the mob laptop, smoke check `GET /api/health` through nginx on 8080 |

Rollback: revert the merge commit; for the deploy, redeploy the previous image
tags (Operation phase). Secrets: none in this unit; `DATABASE_URL` comes from
the environment.

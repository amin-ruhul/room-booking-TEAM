# Scalability Design: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/nfr-requirements/scalability-requirements.md`, `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `inception/contract-design/contract-summary.md`.

| Requirement | Design |
|---|---|
| SCL.1 | One uvicorn process (`make backend`, reload on) and one Vite dev server on the mob laptop; vertical only. |
| SCL.2 | The health route is stateless; no shared state, so concurrent calls need no locking. |

# Observability Design: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/nfr-requirements/observability-requirements.md`, `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `inception/contract-design/contract-summary.md`.

| Requirement | Design |
|---|---|
| OBS.1 | The 500 handler calls `logging.getLogger("roombooker").exception(...)`, which writes the stack trace to stderr/stdout through uvicorn's logging. A backend test checks the log record with pytest's `caplog`. |
| OBS.2 | Run uvicorn with `--no-access-log` so no per-request lines are written. |
| OBS.3 | `/api/health` is the liveness signal; no metrics endpoint, tracing or dashboards in this iteration. |

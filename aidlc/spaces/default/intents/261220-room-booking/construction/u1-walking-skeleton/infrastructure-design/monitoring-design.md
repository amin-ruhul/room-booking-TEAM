# Monitoring Design: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/nfr-design/observability-design.md` and the other NFR design files in that folder, `inception/domain-design/components.md`, `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `inception/contract-design/contract-summary.md`.

## Metrics & KPIs

| Metric | Source | Threshold | Why it matters |
|---|---|---|---|
| Health check answers | `GET /api/health` | 200 `{"status": "ok"}` | proves the API is up; the badge shows it |
| Health p95 latency | backend timing test | under 300 ms | NFR5.1 |

## Alerts

| Alert | Condition | Severity | Routes to |
|---|---|---|---|
| none | local workshop run; the badge is the human-visible signal | n/a | n/a |

## SLIs / SLOs

| SLI | SLO target | Measurement window |
|---|---|---|
| none for the laptop run | n/a | n/a |

## Logs & Tracing

Unexpected errors go to stdout with their stack trace (`roombooker` logger);
uvicorn runs with `--no-access-log`. No tracing or dashboards.

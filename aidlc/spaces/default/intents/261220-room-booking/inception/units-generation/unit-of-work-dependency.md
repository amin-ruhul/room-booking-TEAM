# Unit Dependencies: Room Booker

Built from `unit-of-work.md` and `inception/domain-design/components.md`.

## Dependency DAG

- U2 `u2-booking-api` depends on U1 `u1-walking-skeleton`: it adds routes to U1's `api.py`, fills U1's `db.py`, and its tests run through U1's `Makefile`.
- U3 `u3-web-pages` depends on U1: it replaces U1's placeholder pages inside the app shell.
- U3 depends on U2: its pages call U2's endpoints and its tests match U2's real responses (Q2).

```mermaid
graph LR
  u2-booking-api --> u1-walking-skeleton
  u3-web-pages --> u1-walking-skeleton
  u3-web-pages --> u2-booking-api
```

Text fallback: U2 depends on U1; U3 depends on U1 and U2.

```yaml
units:
  - name: u1-walking-skeleton
    kind: service
    depends_on: []
  - name: u2-booking-api
    kind: service
    depends_on: [u1-walking-skeleton]
  - name: u3-web-pages
    kind: ui
    depends_on: [u1-walking-skeleton, u2-booking-api]
```

## Integration points

| From | To | Kind | Detail |
|---|---|---|---|
| U3 | U2 | HTTP API | `/api/rooms`, `/api/bookings`, `/api/bookings/mine`, JSON with `{"detail"}` errors, `X-User` header |
| U3 | U1 | code | app shell, nav, HealthBadge, `styles.css` |
| U2 | U1 | code | `api.py` app object and error handler, `db.py` connection helper, `Makefile` |
| U1 frontend | U1 backend | HTTP API | `GET /api/health` through the Vite `/api` proxy |

## Parallel development

None: every unit depends on the one before it, so there is one valid order.

## Walking skeleton

U1 is the first unit in the DAG and the integrated slice. It runs on its own:
`make setup`, `make backend` and `make frontend` start the API and the page, and
the badge reads "API connected" when `GET /api/health` answers. `make verify`
checks it.

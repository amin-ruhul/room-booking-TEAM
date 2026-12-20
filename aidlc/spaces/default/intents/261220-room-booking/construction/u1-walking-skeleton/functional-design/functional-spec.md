# Functional Spec: u1-walking-skeleton

Implements US4.1 from `inception/user-stories/stories.md` (AC4.1.1, AC4.1.2)
and the app shell from `inception/refined-mockups/interaction-spec.md`. Unit
definition: `inception/units-generation/unit-of-work.md`. Contract: C1 in
`inception/contract-design/contract-summary.md`. Requirements:
`inception/requirements-analysis/requirements.md`. Component: Health and the
WebApp shell in `inception/domain-design/components.md`.

## Workflows

### W1. Health check (API side)

1. Client sends `GET /api/health`.
2. API answers 200 with `{"status": "ok"}` (BR1.1).

### W2. Badge on page load

1. Page loads; badge shows "Checking API".
2. Page requests `/api/health` once (Vite forwards `/api` to the API in development).
3. On a 2xx answer, badge shows "API connected"; on a network failure or non-2xx answer, "API not reachable" (BR1.2).

### W3. Page switch

1. On load the shell reads the browser path.
2. It shows Book for `/` and `/book`, Rooms for `/rooms`, My bookings for `/mine`, each with its heading and "Coming soon"; any other path shows "Page not found" with a link to `/book` (BR1.4).
3. The nav link for the current page carries `aria-current="page"`; `document.title` is "<Page> - Room Booker".

### W4. Error responses

1. Any error the API returns (unknown route, request validation, unexpected exception) has the body `{"detail": "<one message>"}` (BR1.3).

## Badge state machine

```mermaid
stateDiagram-v2
  [*] --> Checking
  Checking --> Connected: health answered 2xx
  Checking --> NotReachable: error or non-2xx
```

Text fallback: Checking moves once to Connected or NotReachable; there is no
re-check.

## Entity view (derived from entities.md)

```mermaid
erDiagram
  HealthStatus { string status }
  ErrorBody { string detail }
```

## Rules summary (derived from rules.md)

| Rule | Summary |
|---|---|
| BR1.1 | Health answers 200 ok, no DB |
| BR1.2 | Badge states, checked once on load |
| BR1.3 | Single-string error detail |
| BR1.4 | Path-based page switch and not-found page |

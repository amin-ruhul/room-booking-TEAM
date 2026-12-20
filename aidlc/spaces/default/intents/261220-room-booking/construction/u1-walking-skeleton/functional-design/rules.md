# Business Rules: u1-walking-skeleton

Sources: `inception/requirements-analysis/requirements.md` (FR5.1, FR5.2,
NFR2), story US4.1 in `inception/user-stories/stories.md`, contract C1, and
the answers in `functional-design-questions.md`.

```yaml
rules:
  - id: BR1.1
    statement: The health check answers that the API is up without touching the database.
    category: policy
    applies_to: GET /api/health
    trigger: a request to the health route
    logic: IF the API process is running THEN answer 200 with status ok
    violation: none; any failure means the API is down
    source: FR5.1
  - id: BR1.2
    statement: The badge reflects whether the health check answered.
    category: policy
    applies_to: HealthBadge
    trigger: page load (once)
    logic: IF the check is pending THEN show "Checking API"; IF it answered 2xx THEN show "API connected"; IF it failed or answered non-2xx THEN show "API not reachable"
    violation: none
    source: FR5.2
  - id: BR1.3
    statement: Every API error has a single-string detail body.
    category: constraint
    applies_to: every API error response, including request-validation errors and unknown routes
    trigger: any 4xx or 5xx response
    logic: IF the response is an error THEN the body is {"detail": "<one message>"}; validation error lists are joined into one message
    violation: a test fails when an error body is not a single string
    source: NFR2
  - id: BR1.4
    statement: The shell picks the page from the browser path.
    category: policy
    applies_to: AppShell
    trigger: page load
    logic: IF path is / or /book THEN Book; IF /rooms THEN Rooms; IF /mine THEN My bookings; ELSE Page not found with a link to /book
    violation: none
    source: FR4.1
```

| Rule | Summary | Source |
|---|---|---|
| BR1.1 | Health answers 200 ok, no DB | FR5.1 |
| BR1.2 | Badge: Checking / connected / not reachable, once on load | FR5.2 |
| BR1.3 | Every error is `{"detail": "<string>"}` | NFR2 |
| BR1.4 | Path-based page switch, not-found page | FR4.1 |

# Risk and Sequencing Rationale: Room Booker

A Bolt is one build pass over a piece of the work, ending in something that
runs. The walking skeleton is a minimal version that runs the whole way
through, built first to prove the pieces connect.

## Why this order

- **The DAG leaves one order.** `inception/units-generation/unit-of-work-dependency.md` is a chain: U2 needs U1, U3 needs U1 and U2. B1, B2, B3 follow it exactly; there is no deviation to justify.
- **Walking skeleton first** (Cockburn): the team affirmed it (`inception/practices-discovery/team-practices.md`). B1 proves the toolchain and the frontend-to-backend path before any feature code.
- **Risk-first inside B2** (Cohn's risk-first ordering): the person named double-booking as the top worry (Q2). The no-overlap constraint is the product's core promise (FR2.2, NFR1 in `inception/requirements-analysis/requirements.md`) and the hardest to get right on two databases, so B2 starts with it and its concurrency test.
- **No WSJF scoring** (Weighted Shortest Job First, a value-and-urgency-over-size score): with one possible order, a score would change nothing.

## Risks carried into Construction

| Risk | Source | Where it is handled |
|---|---|---|
| Booking races a room removal | domain review R-01 | B2: lock the room row in both transactions, plus a test |
| Which clock decides "now" | domain review R-04, contract open question | B2: server local clock, injectable in tests |
| FastAPI 422 bodies are lists, not strings | contract review R-01 | B1: error handler flattens them |
| PostgreSQL constraint not testable locally (no Docker for local dev) | project.md Forbidden | Operation phase deploy on the mob laptop |

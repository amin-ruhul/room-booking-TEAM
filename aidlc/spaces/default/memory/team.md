# Team-Level Rules

> This team's affirmed practices and corrections. Loaded after `org.md` as
> strict-additive guidance.
> Populated by the practices-discovery affirmation gate. Edit at the gate,
> not directly.

## Way of Working

We work on feature branches and merge them into `main` by pull request with
regular merge commits, not squash, so each branch's own commits stay in
history. `main` is the one integration branch; AI-DLC's Construction worktrees
branch from `main` and merge back into it the same way. A commit someone asks
for goes on the branch they are on. There are no long-lived release branches.

- **Integration branch**: main
- **Changes reach main**: by pull request

## Walking Skeleton

We build a thin end-to-end slice first. The first Unit is the smallest working
integrated slice: the FastAPI route `GET /api/health` returning
`{"status": "ok"}`, and a badge on the React page that says "API connected"
when that route answers, through the Vite `/api` proxy. It goes through every
applicable per-unit stage, including Code Generation, before any later Unit. It
is verified with `make verify` and needs the human's skeleton checkpoint
approval before the remaining Units start.

## Testing Posture

Tests are a first-class deliverable of every Bolt. We write the test first for
every behaviour.

- **Methodology**: tdd
- **Methodology evidence**: `docs/technical-environment.md` § Rules says "Write the test first for every behaviour. Never change an existing assertion to make a test pass."; the human confirmed test-first in the practices interview (Q1, consolidated summary "Looks correct").
- **Ordering**: For each behaviour, write a failing test first, then write the minimum code that makes it pass, then refactor with the tests green; never change an existing assertion to make a test pass.
- Backend: pytest, with httpx for API tests.
- Frontend: Vitest and Testing Library.
- The no-double-booking rule is proven by a test against the database constraint itself, including two overlapping inserts, not only by a Python pre-check.
- Test volume follows the intent's Minimal test strategy; the workshop scope adds no coverage floor, and the existing suite must stay green.
- `make verify` (ruff, backend tests, frontend tests, frontend build) must pass before a branch merges.

## Guard Policy

<!-- Affirmed by the team. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless project.md or the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

We deploy only to Docker Compose on the team's mob laptop: PostgreSQL, the API,
and nginx serving the frontend build on port 8080 and forwarding `/api` to the
backend. There is no cloud account and no GitHub Actions CI this iteration;
`make verify` runs locally before each merge. A deploy is done only when a
smoke check passes: `GET /api/health` through nginx on port 8080 returns
`{"status": "ok"}`. Rollback is redeploying Compose with the previous image
tags.

## Code Style

We follow the project's tooling and the conventions in
`docs/technical-environment.md`:

- Backend: Python 3.12+, ruff for lint, snake_case naming.
- Frontend: React 18 with Vite in plain JavaScript (no TypeScript), camelCase naming, all styles in plain CSS in `frontend/src/styles.css`.
- Every API route lives under `/api`.
- `backend/roombooker/db.py` is the only module that talks to the database.
- Every endpoint returns errors as JSON `{"detail": "<message>"}`, and the frontend shows that message; a 409 says clearly that the room is already booked.
- A ruff failure in `make verify` blocks the merge.
## Forbidden

<!-- Team-specific forbidden patterns -->

## Mandated

<!-- Team-specific mandates -->

## Corrections

<!-- Self-learning loop appends here. -->

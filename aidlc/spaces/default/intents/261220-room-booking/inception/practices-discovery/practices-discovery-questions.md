# Practices Discovery Questions

This is a new project. `docs/technical-environment.md` already settles most of
how the team works, so those answers are listed in Q1 for you to confirm. The
remaining question is one your documents do not answer.

## Q1. What your documents already answer

- **Build a thin end-to-end slice first?** (a walking skeleton is a minimal version that runs the whole way through, built first to prove the pieces connect) Yes: `GET /api/health` returning `{"status": "ok"}` plus an "API connected" badge on the page, checked with `make verify`. technical-environment.md: "The first slice (the walking skeleton) includes a health route, `GET /api/health` ..."
- **When are tests written?** Test first (TDD) for every behaviour; never change an existing assertion to make a test pass. technical-environment.md: "Write the test first for every behaviour. Never change an existing assertion to make a test pass."
- **How is it deployed?** Docker Compose on the mob laptop (PostgreSQL, API, nginx on port 8080), no cloud account; CI on GitHub Actions runs `make verify` and builds both images on every push. technical-environment.md: "Docker Compose on the team's mob laptop ... CI: GitHub Actions running `make verify` ..."
- **Code style?** ruff for the backend, plain JavaScript (no TypeScript), plain CSS in `src/styles.css`, every route under `/api`, only `db.py` talks to the database, errors as `{"detail": "<message>"}`. technical-environment.md "Stack", "Project layout", "Rules".
- **Hard rules (always/never)?** The Prohibited table becomes Forbidden rules (no `requests`, no ORM for the booking rule, no CSS framework or UI kit, no TypeScript, no Docker for local development); the database-enforced no-overlap rule, the JSON error shape and the test-first rule become Mandated rules. technical-environment.md "Prohibited" and "Rules".

A. All correct
B. Some need changing (say which and how)
X. Other (please specify)

[Answer]: B. Unflag all four. Only keep docker locally

## Q2. [Release engineer] How should changes reach `main`?

Your documents do not say. The repository has no remote yet, though CI on GitHub Actions implies one later.

A. Short-lived branches, squash-merged into `main` by pull request (framework default)
B. Commit and push straight to `main`, no pull requests (simplest for a mob on one laptop)
C. Feature branches merged into `main` by pull request with regular merge commits
X. Other (please specify)

[Answer]: C

## Consolidated Summary Confirmation

- Thin end-to-end slice first: yes, `GET /api/health` + "API connected" badge, checked with `make verify`
- Tests: test first (TDD) for every behaviour; never change an existing assertion
- Deploy: Docker Compose on the mob laptop only (PostgreSQL, API, nginx on port 8080); no GitHub Actions CI and no cloud this iteration
- Code style: ruff, plain JavaScript, plain CSS in `src/styles.css`, routes under `/api`, only `db.py` talks to the database, errors as `{"detail": "<message>"}`
- Hard rules: the Prohibited table becomes NEVER rules; database-enforced no-overlap, JSON error shape and test-first become ALWAYS rules
- Way of working: feature branches merged into `main` by pull request with regular merge commits

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

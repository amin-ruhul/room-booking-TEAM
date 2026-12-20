# Code Generation Plan: u1-walking-skeleton

## Summary

- Builds: the walking skeleton: Makefile, FastAPI app with `GET /api/health` and a single-string JSON error layer, React shell with nav and the "API connected" badge
- Touches: `Makefile`, `.gitignore`, `backend/` (pyproject, `roombooker/api.py`, `roombooker/db.py`, tests), `frontend/` (package.json, vite config, `src/`)
- Tests: 10 tests, test first: 7 backend pytest (health, p95 time, error bodies, database URL), 3 frontend Vitest (badge states, page switch)

Inputs: `construction/u1-walking-skeleton/functional-design/` (functional-spec.md, rules.md, entities.md), `nfr-design/` (performance-design.md, security-design.md), `infrastructure-design/infrastructure-specification.md`, `inception/contract-design/contract-summary.md` (C1), `inception/units-generation/unit-of-work.md`, `inception/requirements-analysis/requirements.md`, and the layout and commands in `docs/technical-environment.md`. Methodology: TDD (Testing Contract), Minimal test strategy, workshop scope (no coverage floor).

Files already in the project (`README.md`, `docs/`, `.claude/`, `aidlc/`, `.gitattributes`) are left as they are; `.gitignore` gets lines appended for `backend/.venv/`, `backend/roombooker.db`, `frontend/node_modules/`, `frontend/dist/` because the build cannot be committed cleanly without them.

## Story traceability

| Step | Story / requirement |
|---|---|
| 3-5 | US4.1 AC4.1.1, FR5.1, NFR5.1 (BR1.1) |
| 6-8 | NFR2.1, NFR2.2 (BR1.3) |
| 9-11 | REL.1, SEC.2 (database URL) |
| 12-14 | US4.1 AC4.1.1, AC4.1.2, FR5.2 (BR1.2); app shell (BR1.4) |

## Steps

- [x] **Step 1: Project structure and production configuration skeleton.** Create `Makefile` (`setup`, `backend`, `frontend`, `test`, `verify`; picks `python3.12` if installed else `python3` and fails `setup` with a clear message when the version is below 3.12; `backend` runs `uvicorn roombooker.api:app --reload --port 8000 --no-access-log` from `backend/`), `backend/pyproject.toml` (package `roombooker`, deps fastapi, uvicorn; dev extras pytest, ruff, httpx; pytest and ruff config), empty `backend/roombooker/__init__.py`, `frontend/package.json` (scripts `dev`, `build`, `test`; react 18, react-dom; dev: vite, @vitejs/plugin-react, vitest, jsdom, @testing-library/react), `frontend/vite.config.js` (react plugin, `server.proxy['/api'] = 'http://localhost:8000'`, vitest `environment: 'jsdom'`), `frontend/index.html`, `.gitignore` lines above.
- [x] **Step 2: Bootstrap the test runner and record the exact command.** Run `make setup`; confirm the unit-scoped command in `unit-test-instructions.md` runs (no tests yet).
- [x] **Step 3: API / health - Red.** `backend/tests/test_health.py`: 200 and body `{"status": "ok"}`; 20 calls have p95 under 300 ms. Run, record the failure.
- [x] **Step 4: API / health - Green.** `backend/roombooker/api.py`: FastAPI `app`, `GET /api/health` returning `{"status": "ok"}`.
- [x] **Step 5: API / health - Refactor** with tests green.
- [x] **Step 6: API / errors - Red.** `backend/tests/test_errors.py`: unknown route gives 404 `{"detail": "Not Found"}` as a string; wrong method on `/api/health` gives 405 with string detail; a validation error (test-only route with an int query parameter) gives 422 with one string detail; a route that raises gives 500 `{"detail": "Internal server error"}` and logs the trace (`TestClient(app, raise_server_exceptions=False)`, `caplog`). Run, record the failure.
- [x] **Step 7: API / errors - Green.** In `api.py`: handlers for `StarletteHTTPException` (string detail), `RequestValidationError` (422; each error as `<loc>: <msg>` joined with "; "), and `Exception` (500, logs with `logging.getLogger("roombooker").exception`).
- [x] **Step 8: API / errors - Refactor** with tests green.
- [x] **Step 9: Data access - Red.** `backend/tests/test_db.py`: `database_url()` returns `DATABASE_URL` when set; otherwise a `sqlite:///` URL whose path is `backend/roombooker.db` resolved from the package location, not the working directory. Run, record the failure.
- [x] **Step 10: Data access - Green.** `backend/roombooker/db.py`: `database_url()` only (connections arrive in U2).
- [x] **Step 11: Data access - Refactor** with tests green.
- [x] **Step 12: Frontend - Red.** `frontend/src/HealthBadge.test.jsx`: shows "Checking API" then "API connected" when fetch resolves ok; "API not reachable" when fetch rejects or returns non-2xx; aborts after 5 s (fake timers). `frontend/src/App.test.jsx`: path `/rooms` shows the Rooms heading and "Coming soon" with nav `aria-current="page"` on Rooms; unknown path shows "Page not found" with a link to `/book`. Run, record the failure.
- [x] **Step 13: Frontend - Green.** `frontend/src/main.jsx`, `App.jsx` (path switch, nav, placeholder pages, `document.title`), `HealthBadge.jsx` (single fetch, `AbortController` 5 s), `styles.css` (tokens from `inception/refined-mockups/design-system-mapping.md`, focus ring, nav, badge). `data-testid` on nav links and the badge.
- [x] **Step 14: Frontend - Refactor** with tests green.
- [x] **Step 15: Environment/build configuration.** `make verify` runs `ruff check backend`, backend pytest, `npm --prefix frontend test -- --run`, `npm --prefix frontend run build`; run it green.
- [x] **Step 16: Documentation and traceability.** `code-summary.md`, `source-manifest.json`, `traceability.json` in this record folder.

## Testing Contract

```json
{
  "version": 1,
  "methodology": "tdd",
  "source": "team",
  "ordering": "For each behaviour, write a failing test first, then write the minimum code that makes it pass, then refactor with the tests green; never change an existing assertion to make a test pass.",
  "scope": "workshop",
  "test_strategy": "minimal",
  "project_type": "greenfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "Tests are a first-class deliverable of every Bolt. We write the test first for\nevery behaviour.\n\n- **Methodology**: tdd\n- **Methodology evidence**: `docs/technical-environment.md` § Rules says \"Write the test first for every behaviour. Never change an existing assertion to make a test pass.\"; the human confirmed test-first in the practices interview (Q1, consolidated summary \"Looks correct\").\n- **Ordering**: For each behaviour, write a failing test first, then write the minimum code that makes it pass, then refactor with the tests green; never change an existing assertion to make a test pass.\n- Backend: pytest, with httpx for API tests.\n- Frontend: Vitest and Testing Library.\n- The no-double-booking rule is proven by a test against the database constraint itself, including two overlapping inserts, not only by a Python pre-check.\n- Test volume follows the intent's Minimal test strategy; the workshop scope adds no coverage floor, and the existing suite must stay green.\n- `make verify` (ruff, backend tests, frontend tests, frontend build) must pass before a branch merges."
    }
  ],
  "obligations": {
    "strategy": "minimal",
    "strategy_volume": [
      "One verifiable test per requirement at the narrowest effective level.",
      "At least one happy-path unit test per component.",
      "Unit tests are the default; a bugfix/security scope floor may require an integration or E2E regression when that is the narrowest level that reproduces the defect."
    ],
    "scope_floor": [
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "tdd",
    "runner_step": "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - Red: write the failing tests and record the failing command output.",
      "Data model / database behavior - Green: implement only enough behavior to pass.",
      "Data model / database behavior - Refactor: improve the implementation while tests stay green.",
      "Repository / data access - Red: write the failing tests and record the failing command output.",
      "Repository / data access - Green: implement only enough behavior to pass.",
      "Repository / data access - Refactor: improve the implementation while tests stay green.",
      "Business logic - Red: write the failing tests and record the failing command output.",
      "Business logic - Green: implement only enough behavior to pass.",
      "Business logic - Refactor: improve the implementation while tests stay green.",
      "API / endpoint - Red: write the failing tests and record the failing command output.",
      "API / endpoint - Green: implement only enough behavior to pass.",
      "API / endpoint - Refactor: improve the implementation while tests stay green.",
      "Frontend behavior - Red: write the failing tests and record the failing command output.",
      "Frontend behavior - Green: implement only enough behavior to pass.",
      "Frontend behavior - Refactor: improve the implementation while tests stay green.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:f78f6ed9d8222933ebad54d188aee5afbe3dc2d51829076f0ba7b21fde38f904",
  "contract_sha256": "sha256:57e013d371d47376f5b6d0e023abd917f0273fa7113732b152194e54cef315c2"
}
```

# Unit Test Instructions: u1-walking-skeleton

## Framework setup

- Backend: pytest with FastAPI's `TestClient` (httpx), configured in `backend/pyproject.toml`; installed by `make setup` into `backend/.venv`.
- Frontend: Vitest with jsdom and Testing Library, configured in `frontend/vite.config.js`; installed by `make setup` (`npm install` in `frontend/`).

## Run this unit's tests

Run from the project root:

```bash
(cd backend && .venv/bin/python -m pytest tests/test_health.py tests/test_errors.py tests/test_db.py) && (cd frontend && npx vitest run src/HealthBadge.test.jsx src/App.test.jsx)
```

## Expected coverage

No coverage floor for the workshop scope (Testing Contract). Minimal strategy:
one test per requirement and a happy path per component: health route,
error layer, database URL helper, HealthBadge, App shell (10 tests).

## Mocking and stubbing

- Backend: no mocks; tests that need extra routes (validation, raise) add them to a test-only router on the app inside the test module.
- Frontend: stub `globalThis.fetch` with `vi.fn()` per test; use `vi.useFakeTimers()` for the 5-second abort; set `window.history.pushState({}, '', '/rooms')` before rendering `App`.

## Test data

None persisted. `test_db.py` sets and clears `DATABASE_URL` with `monkeypatch`.

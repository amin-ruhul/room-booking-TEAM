# NFR Design Questions: u1-walking-skeleton

Built on `construction/u1-walking-skeleton/nfr-requirements/`. The reviewer
noted that a hung API (connection open, no answer) would leave the badge on
"Checking API" forever.

## Q1. [Operations engineer] How long should the badge wait for the health check?

A. 5 seconds, then show "API not reachable"
B. No time limit (browser default)
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Badge: one `fetch("/api/health")` with a 5-second abort; a timeout, network error or non-2xx shows "API not reachable"
- Errors: one exception handler layer in `api.py` turns 404, 405, 422 (validation list joined into one message) and 500 into `{"detail": "<one string>"}`; a 500 logs the stack trace to stdout and returns "Internal server error"
- Same-origin only: the browser calls `/api` through the Vite proxy (and nginx in the deploy), so no CORS headers are added
- No caching, pooling or scaling patterns: one stateless process; `DATABASE_URL` from the environment, default a local SQLite file

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

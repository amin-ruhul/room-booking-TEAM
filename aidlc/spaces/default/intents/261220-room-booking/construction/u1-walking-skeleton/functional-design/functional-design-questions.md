# Functional Design Questions: u1-walking-skeleton

U1 covers US4.1 (AC4.1.1, AC4.1.2) from `inception/user-stories/stories.md`,
contract C1 in `inception/contract-design/contract-summary.md`, and the app
shell from `inception/refined-mockups/interaction-spec.md`.

## Q1. [Designer] When does the badge check the API?

A. Once when the page loads (as in the example code in `docs/technical-environment.md`)
B. On load and then every 30 seconds, so the badge changes if the API stops
X. Other (please specify)

[Answer]: A

## Q2. [Developer] What do the Rooms, Book and My bookings links show before U3 builds them?

A. A heading with the page name and "Coming soon", so nav and the page switch can be tested now
B. Nothing but the nav and badge until U3
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- `GET /api/health` returns 200 `{"status": "ok"}` with no database access (C1, FR5.1)
- The badge checks the API once on page load: "Checking API", then "API connected" on a 2xx answer, "API not reachable" on an error or network failure (FR5.2)
- The shell shows nav links to `/book`, `/rooms`, `/mine`; `/` shows Book; each page shows its heading and "Coming soon" until U3; any other path shows "Page not found" with a link to `/book`
- Every error, including FastAPI's request-validation errors and unknown routes, is returned as `{"detail": "<one string>"}` (NFR2, contract review R-01)

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

# Discovered Rules — Room Booker

## Mandated

- ALWAYS enforce that bookings never overlap in the database schema, on SQLite and on PostgreSQL, not only with a Python check before inserting.
- ALWAYS return errors from every endpoint as JSON `{"detail": "<message>"}`.
- ALWAYS write the test first for every behaviour.

## Forbidden

- NEVER change an existing test assertion to make a test pass.
- NEVER use `requests`; use `httpx`.
- NEVER use an ORM for the booking rule; use plain SQL with a constraint.
- NEVER use a CSS framework or UI kit; use plain CSS in `src/styles.css`.
- NEVER use TypeScript; use plain JavaScript.
- NEVER use Docker for local development; Docker is only for the deploy on the mob laptop.

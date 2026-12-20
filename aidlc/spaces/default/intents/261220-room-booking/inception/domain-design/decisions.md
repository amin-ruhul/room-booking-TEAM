# Architecture Decisions: Room Booker (Domain Design)

Sources: `domain-design-questions.md`, `inception/requirements-analysis/requirements.md`,
`inception/user-stories/stories.md`, project rules in `aidlc/spaces/default/memory/project.md`.

## ADR-001: Separate RoomCatalog and BookingLedger

- **Context**: Rooms (FR1) and bookings (FR2, FR3) have different data, rules and change rates. The no-overlap rule (FR2.2, NFR1) is the product's core promise and must be easy to see and test.
- **Decision**: Two building blocks: RoomCatalog owns Room; BookingLedger owns Booking and the no-overlap rule. Health and WebApp are separate blocks too (Q1, option A).
- **Consequences**: + clear ownership, each block testable alone; + the booking rule lives in one place. - two blocks must coordinate on room removal (ADR-003).
- **Alternatives Rejected**: one Booking block owning rooms and bookings: fewer pieces, but mixes two concerns. Security implication: none either way; there is no sign-in (vision).

## ADR-002: No-overlap is a database constraint, not a Python check

- **Context**: Two requests can arrive at once (`docs/technical-environment.md`); project.md mandates database enforcement on SQLite and PostgreSQL.
- **Decision**: BookingLedger relies on a schema-level constraint over active bookings of the same room; the application maps the constraint violation to a 409 "room already booked". Exact SQL per database is pinned in Functional Design.
- **Consequences**: + correct under concurrency; + the rule is visible in the schema. - SQLite and PostgreSQL need different SQL for the same rule; both must be tested.
- **Alternatives Rejected**: a Python "is it free?" check before insert: races under concurrency (forbidden by project.md). An application lock: works on one process only and hides the rule.

## ADR-003: Room removal cancels future bookings in one transaction (deliberate cycle)

- **Context**: FR1.3 says removing a room cancels its future bookings. A booking made between the removal and the cancellation would leave an active booking on a removed room (product-lead concern R-02 on requirements).
- **Decision**: RoomCatalog marks the room removed and calls BookingLedger to cancel the room's bookings whose start is after the removal time, in the same database transaction (Q2, option A). BookingLedger in turn asks RoomCatalog whether a room is bookable. This two-way link is deliberate.
- **Consequences**: + no gap for a stray booking; + each block keeps its own data. - a dependency cycle between the two blocks; acceptable because they live in one process (`roombooker`) and share `db.py`.
- **Alternatives Rejected**: a database rule that cancels bookings when the room is marked removed: hides business behaviour in the schema and differs between SQLite and PostgreSQL.

## ADR-004: Rooms are soft-removed

- **Context**: Removed rooms must disappear from lists (FR1.2), but past bookings still point at them.
- **Decision**: Room has `removedAt`; listing and booking ignore removed rooms; the name becomes free for a new room.
- **Consequences**: + history stays consistent. - uniqueness of names applies only to rooms that are not removed.
- **Alternatives Rejected**: deleting the room row: breaks references from past bookings.

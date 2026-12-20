# Delivery Planning Questions

A Bolt is one build pass over a piece of the work, ending in something that
runs. The units from `inception/units-generation/unit-of-work-dependency.md`
form a chain (U1, then U2, then U3), so only one order is possible and nothing
can be built at the same time. The team builds a thin end-to-end slice first
(team.md, Walking Skeleton): U1 goes first. No team outside this one is
involved, and the deploy is Docker Compose on the mob laptop only.

## Q1. [Delivery lead] How big should one Bolt be?

A. One Bolt per unit: U1, then U2, then U3, each with its own demo
B. Two Bolts: U1 first, then U2 and U3 together as one Bolt ending in the full app
X. Other (please specify)

[Answer]: A

## Q2. [Delivery lead] What worries you most, so we prove it early?

A. Double-booking under simultaneous requests (the no-overlap rule in the database)
B. Getting the backend and frontend to talk to each other at all
C. Nothing in particular; just build in order
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Three Bolts, one per unit, in the only order the chain allows: B1 U1 walking skeleton, B2 U2 booking API, B3 U3 web pages
- B1 is the thin end-to-end slice: demo is `make backend` + `make frontend` with the badge reading "API connected"
- Biggest worry is double-booking: B2 writes the database no-overlap constraint and its concurrent-booking test first, before any other booking code
- No formal scoring model: the chain fixes the order, so risk-first inside B2 is the only choice
- No external dependencies; all Bolts built by the AI developer with the mob reviewing each checkpoint
- Each unit is checked with `make verify` (ruff, backend tests, frontend tests, frontend build), asked separately below

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

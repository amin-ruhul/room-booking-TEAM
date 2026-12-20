# External Dependency Map: Room Booker

A Bolt is one build pass over a piece of the work, ending in something that
runs. Bolts are listed in `bolt-plan.md`.

The build is fully contained: no outside team, partner API, data feed or
approval is needed. The items below are tools that must be installed on the
mob laptop, not external hand-offs.

| Item | Owner | Needed by | If missing |
|---|---|---|---|
| Python 3.12+ (or python3) | mob laptop | B1 | Makefile falls back to `python3`; install 3.12 if that is older |
| Node.js 24 + npm | mob laptop | B1 | install Node 24 before `make setup` |
| Package downloads (PyPI, npm registry) | public internet | B1 | `make setup` fails; retry on a network that allows them |
| Docker + Compose | mob laptop | Operation phase deploy only | not needed for any Bolt |

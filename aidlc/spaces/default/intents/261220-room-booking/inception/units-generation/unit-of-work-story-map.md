# Story Map: Room Booker

Stories from `inception/user-stories/stories.md`; units from `unit-of-work.md`.

| Story | Unit IDs | Directories |
|---|---|---|
| US1.1 | U2; U3 | u2-booking-api; u3-web-pages |
| US1.2 | U2; U3 | u2-booking-api; u3-web-pages |
| US1.3 | U2; U3 | u2-booking-api; u3-web-pages |
| US2.1 | U2; U3 | u2-booking-api; u3-web-pages |
| US2.2 | U2; U3 | u2-booking-api; u3-web-pages |
| US2.3 | U2; U3 | u2-booking-api; u3-web-pages |
| US3.1 | U2; U3 | u2-booking-api; u3-web-pages |
| US3.2 | U2; U3 | u2-booking-api; u3-web-pages |
| US4.1 | U1 | u1-walking-skeleton |

## Cross-cutting rows

US1.x, US2.x and US3.x span U2 (endpoint and rule) and U3 (screen and control).
Every screen and control in `inception/refined-mockups/mockups.md` is named in
U3's responsibilities; the app shell, nav and badge are named in U1's.

## Implementation order within each unit

- **U1**: Makefile and backend scaffold with the health test, then the health route, then frontend scaffold with the badge test, then the shell and nav.
- **U2**: schema and no-overlap constraint tests, then rooms (US1.1, US1.2), then booking (US2.1-US2.3), then my bookings and cancel (US3.1, US3.2), then room removal (US1.3).
- **U3**: fetch helper and name prompt, then Rooms page, then Book page, then My bookings page.

## Coverage check

All 9 stories are assigned. Every unit has at least one row.

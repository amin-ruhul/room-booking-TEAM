# Refined Mockups Questions

There are no rough mockups for this workshop, so the screens are designed
straight from `inception/user-stories/stories.md` and
`inception/requirements-analysis/requirements.md`. No design system exists;
styles are plain CSS in `frontend/src/styles.css` (project rule).

## Q1. [Designer] How does Sam move between the three pages?

A. One page with tabs at the top: Rooms, Book, My bookings (no router)
B. Separate URLs per page (/rooms, /book, /mine) with a nav bar
X. Other (please specify)

[Answer]: B

## Q2. [Designer] Where does Sam remove a room? (open review concern on US1.3)

A. A "Remove" button on each row of the Rooms page, with a confirm step that warns future bookings will be cancelled
B. API only, no button on the page
X. Other (please specify)

[Answer]: A

## Q3. [Designer] Which accessibility level should the pages meet?

A. WCAG 2.1 AA (labels on every field, keyboard use, visible focus, 4.5:1 contrast, errors announced)
B. Basic only: labels on every field and keyboard use
X. Other (please specify)

[Answer]: A

## Q4. [Designer] Which screen sizes must work?

A. Laptop only (the office web page; mobile is out of scope)
B. Laptop and narrow screens down to 360 px wide
X. Other (please specify)

[Answer]: B

## Consolidated Summary Confirmation

- Three pages at their own URLs (`/rooms`, `/book`, `/mine`) with a nav bar; `/` opens `/book`. Done with plain links and `window.location.pathname`, no router library (none is in the agreed stack)
- Rooms page rows each have a "Remove" button; a confirm step warns that the room's future bookings will be cancelled
- Pages meet WCAG 2.1 AA: labels on every field, full keyboard use, visible focus, 4.5:1 contrast, errors announced to screen readers
- Layout works on laptops and on narrow screens down to 360 px wide
- Every page handles loading, empty, error and success states; errors show the API's `detail` text; the "API connected" badge sits in the header

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

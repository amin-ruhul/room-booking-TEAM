# Interaction Specification: Room Booker

Screens in `mockups.md`; behaviour traced to `inception/user-stories/stories.md`
and `inception/requirements-analysis/requirements.md`.

## Component: AppShell

- **Purpose**: header, nav, badge, name prompt and status region around each page.
- **Props/inputs**: `window.location.pathname`.
- **Behaviour**: picks the page by path (`/` and `/book` → BookPage, `/rooms` → RoomsPage, `/mine` → MyBookingsPage, anything else → "Page not found" with a link to `/book`). Nav uses plain `<a href>` links. Shows NamePrompt until a name is stored.
- **States**: no name → NamePrompt only; name set → page.

## Component: NamePrompt

- **Inputs**: text field "Your name" (required, trimmed).
- **Behaviour**: Save stores the trimmed name in `localStorage` key `roombooker.user`. Blank → inline error "Enter your name", field gets `aria-invalid="true"`. [change] in the header clears the name and shows the prompt again.

## Component: HealthBadge

- As in `docs/technical-environment.md` example: `fetch("/api/health")` once on load; "Checking API" → "API connected" / "API not reachable".

## Component: StatusMessage

- A `role="status"` region (`aria-live="polite"`) for confirmations and a `role="alert"` region for errors. Shows the API `detail` text verbatim; for HTTP 409 on booking it first says "This room is already booked for that time."

## Component: api (fetch helper)

- Every call goes to `/api/...` with header `X-User: <stored name>`.
- On a non-2xx response, reads `{"detail"}` and throws it as the message; when the body is not JSON, the message is "Something went wrong (HTTP <status>)."
- On network failure, the message is "Could not reach the server. Try again."

## Component: RoomsPage

- Loads `GET /api/rooms` on mount.
- Add form: `POST /api/rooms` `{name, capacity}`; capacity input `type="number" min="1" max="20" step="1"`. The button is disabled while the request runs.
- Remove: `ConfirmDialog` then `DELETE /api/rooms/{id}`; reload the list on success.

## Component: BookPage

- Loads rooms for the select. Start/End selects in 30-minute steps. Submit builds ISO strings `YYYY-MM-DDTHH:MM:00` (local, no zone, NFR3) and sends `POST /api/bookings` `{room_id, start, end}`.
- Button disabled while sending; status shows success or error.

## Component: MyBookingsPage

- Loads `GET /api/bookings/mine`. Cancel: `ConfirmDialog` then `DELETE /api/bookings/{id}`; remove the row on success.

## Component: ConfirmDialog

- Native `<dialog>` opened with `showModal()`: focus moves to the safe button ("Keep ..."), Escape closes it, focus returns to the button that opened it.

## Interaction patterns used

- Confirm before destructive actions (remove room, cancel booking).
- Inline form errors plus a page-level status region.
- No optimistic updates: the list changes after the API confirms.

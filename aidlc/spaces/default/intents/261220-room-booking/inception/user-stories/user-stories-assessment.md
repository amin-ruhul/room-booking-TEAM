# User Stories Assessment

- **Decision**: Execute
- **Rationale**: Room Booker is user-facing. Staff use three web pages (Rooms, Book, My bookings) and the core promise, no double-booking, is a business rule people feel directly through the 409 message. Stories give each page an actor, a goal and testable acceptance criteria.
- **Factors considered**: greenfield web app; user-facing scope across FR1-FR5 in `inception/requirements-analysis/requirements.md`; one office, no sign-in, so personas are few; Minimal depth.
- **Where stories add the most value**: booking and the clash message (FR2), cancelling your own booking (FR3), and room removal cancelling future bookings (FR1.3), because these carry the edge cases the product lead flagged (R-02, R-03).

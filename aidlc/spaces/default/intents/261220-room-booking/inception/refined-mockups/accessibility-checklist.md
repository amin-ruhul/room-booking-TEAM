# Accessibility Checklist: Room Booker (WCAG 2.1 AA)

Target chosen in Q3 of `refined-mockups-questions.md`. Applies to the pages in
`mockups.md`, which implement `inception/user-stories/stories.md` and
FR4 in `inception/requirements-analysis/requirements.md`.

| # | Criterion (WCAG 2.1) | How the design meets it | Check |
|---|---|---|---|
| 1 | 1.3.1 Info and relationships | Every input has a `<label>`; tables have `<caption>` and `<th scope>` | Testing Library queries by label and role |
| 2 | 1.4.3 Contrast (minimum) | Token colours are 4.5:1 or better on white (`design-system-mapping.md`) | Manual contrast check |
| 3 | 1.4.10 Reflow | Works at 360px wide with no horizontal scroll | Manual at 360px |
| 4 | 2.1.1 Keyboard | All actions are buttons, links or native fields; dialogs use native `<dialog>` | Tab through each page |
| 5 | 2.4.3 Focus order | DOM order matches visual order; dialog returns focus to its opener | Manual |
| 6 | 2.4.7 Focus visible | `--focus` ring on every focusable element | Manual |
| 7 | 2.4.2 Page titled | `document.title` is "<Page> - Room Booker" | Vitest |
| 8 | 3.3.1 Error identification | Errors shown as text in `role="alert"`; field gets `aria-invalid` | Vitest |
| 9 | 3.3.2 Labels or instructions | Capacity shows "(1-20)"; times are half-hour selects | Manual |
| 10 | 4.1.3 Status messages | Confirmations in `role="status"`, errors in `role="alert"` | Vitest |
| 11 | 2.4.4 Link purpose | Nav link text is the page name; `aria-current="page"` on the active one | Vitest |
| 12 | 1.4.1 Use of colour | Badge and errors use words, not colour alone | Manual |

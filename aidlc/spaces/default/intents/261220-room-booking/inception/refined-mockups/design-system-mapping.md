# Design System Mapping: Room Booker

There is no existing design system or component library. The project forbids a
CSS framework or UI kit (`aidlc/spaces/default/memory/project.md`), so every
element maps to plain HTML plus classes in `frontend/src/styles.css`
(`inception/practices-discovery/team-practices.md`, Code Style).

## Tokens (CSS custom properties in `:root`)

| Token | Value | Use |
|---|---|---|
| `--color-text` | `#1f2328` | body text |
| `--color-bg` | `#ffffff` | page |
| `--color-muted` | `#57606a` | hints (4.6:1 on white) |
| `--color-primary` | `#0b5cad` | buttons, links (6.4:1 on white) |
| `--color-danger` | `#b42318` | remove, cancel, errors (6.1:1 on white) |
| `--color-ok` | `#1a7f37` | badge connected, confirmations (5.1:1 on white) |
| `--focus` | `3px solid #0b5cad`, offset 2px | focus ring |
| `--space` | `8px` scale (1x, 2x, 3x) | spacing |
| `--radius` | `4px` | inputs, buttons |
| font | system UI stack, 16px base | all text |

## Element mapping

| UI element | HTML | Class |
|---|---|---|
| Nav | `<nav><a>` | `.nav`, `.nav a[aria-current="page"]` |
| Badge | `<span>` | `.badge`, `.badge--ok`, `.badge--down` |
| Primary button | `<button>` | `.btn` |
| Danger button | `<button>` | `.btn .btn--danger` |
| Form field | `<label>` + `<input>`/`<select>` | `.field` |
| Table | `<table>` with `<caption>` | `.table` (stacks to cards below 600px) |
| Status | `<p role="status">` / `<p role="alert">` | `.status`, `.status--error` |
| Dialog | `<dialog>` | `.dialog` |

## Responsive

- One breakpoint at 600px: above, tables and inline forms; below, nav wraps, forms stack, table rows become cards with labelled cells. Minimum width 360px.

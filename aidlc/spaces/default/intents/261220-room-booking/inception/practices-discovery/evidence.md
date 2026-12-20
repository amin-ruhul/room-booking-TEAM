# Evidence — Practices Discovery (Room Booker)

Lead: aidlc-pipeline-deploy-agent, working alone (Collaborators: off, so no
support reviews and no contribution files). Greenfield, workshop scope, Minimal
depth, Minimal test strategy. Interview file:
`aidlc/spaces/default/intents/261220-room-booking/inception/practices-discovery/practices-discovery-questions.md`.

## What was inspected

| Source | What it gave |
|---|---|
| `aidlc/spaces/default/memory/org.md` (Way of Working, Walking Skeleton, Testing Posture, Deployment, Code Style) | Suggested defaults: trunk-based on `main` with squash-merge, changes by pull request; skeleton per scope; test-after when nothing is affirmed; deploy on merge to staging with a manual production gate; defer to project linter/formatter. |
| `aidlc/spaces/default/memory/team.md`, `project.md` | No affirmed content. Not a re-run. |
| `aidlc/spaces/default/intents/261220-room-booking/aidlc-state.md` | Greenfield, scope `workshop`, Depth Minimal, Test Strategy Minimal, Construction Checkpoints enabled, unit-major, serial. |
| `.claude/scopes/aidlc-workshop.md` | `skeleton: on`. |
| `docs/vision.md` | Product scope: book rooms, no double-booking under concurrent requests; no sign-in (`X-User` header). |
| `docs/technical-environment.md` | Stack, layout, `Makefile` commands (`make verify`), skeleton definition, test-first rule, Docker Compose deploy on the mob laptop, GitHub Actions CI, Prohibited table. |
| `README.md` | Ships `.claude/hooks/protect_test_assertions.py`, which blocks edits to existing test assertions. |
| git | Single commit `2009399` on `main`; no remote, no application code, no CI or linter config yet. |

## Lead draft inferences (Step 2)

- Way of Working: org default kept (trunk-based, squash). Replaced by the interview (Q2).
- Walking Skeleton, Testing Posture (`tdd`), Deployment and Code Style: drafted from `docs/technical-environment.md`, which is more specific than `org.md`. The org deployment default (staging plus production gate) did not fit a single mob-laptop target.
- Hard constraints in `docs/technical-environment.md` were held back from `discovered-rules.md` until a human stated them.

## Interview decisions

- **Q1 — what the documents already answer:** answer `B`, in the human's words: "Unflag all four. Only keep docker locally". The conductor interpreted this, and the human confirmed it in the consolidated summary ("Looks correct"), as:
  - the documented practices stand: walking skeleton (`GET /api/health` + "API connected" badge, checked with `make verify`), test first for every behaviour, the code style, and the hard rules;
  - deployment is Docker Compose on the mob laptop only; GitHub Actions CI is dropped and there is no cloud this iteration.
- **Q2 — how changes reach `main`:** answer `C`: feature branches merged into `main` by pull request with regular merge commits (not squash).
- **Hard rules:** the Prohibited table and the no-assertion-change rule become NEVER rules; the database-enforced no-overlap rule, the JSON error shape and test-first become ALWAYS rules. Two more candidates, every API route under `/api` and database access only in `roombooker/db.py`, were not in the human's confirmed list of hard rules. They are therefore recorded only as Code Style conventions in `team-practices.md`, not as Mandated rules.

## Integration choices by the lead

- Health-check smoke test through nginx on port 8080 and rollback by redeploying the previous image tags: kept from the lead draft to meet the Operation guardrails; the human did not object.
- With CI dropped, `make verify` is run locally before each merge.

## Remaining uncertainty

- **Pull requests without a remote:** the repository has no remote yet. Pull requests need a hosted remote (for example GitHub), which will have to be added before the first merge. Until then, how a pull request is opened and reviewed on the mob laptop is unspecified.
- **Bolt merge strategy:** regular merge commits mean Construction worktrees merge with `--strategy merge`, not the framework's squash default.
- **Formatter:** only ruff lint is named; no formatter was chosen for the backend or the frontend.
- **Deploy trigger:** who runs the Compose deploy, and when, was not specified; it is a manual step on the mob laptop.

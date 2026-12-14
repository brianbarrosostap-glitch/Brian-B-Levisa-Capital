# Target-State Delta

Brownfield delta for the Levisa Capital portal. The as-built system is the preserved baseline; the only behavior-neutral delta approved in this run is CR-001 (automated quality gate). Gaps found while documenting the baseline are recorded as proposed deltas, not approved changes.

## Source Context

- Engagement mode: `brownfield`
- Current-state architecture: `stages/design/architecture-hld/current-state-architecture.md` when present; otherwise `stages/design/architecture-hld/high-level-design.md` and the repo code
- Codebase intake sources: `stages/00-project-intake/codebase/README.md`
- Governing requirements or flows: `stages/plan/requirements/requirements.md`, `stages/design/flow/flow.md`
- Related request, ticket, incident, or change: CR-001 (backbone section 9), change slice `CS-001-automated-quality-gate`
- Last updated: 2026-12-14T14:42:52+05:30
- Owner: `solution-architect`

## Delta Summary

Add an automated quality gate (Vitest unit + component tests, Deno backend tests, playwright-core smoke with axe, `npm run quality`) without changing any runtime behavior, flow, schema, or UI. Everything else in `stages/design/solution/solution.md` is preserved as-built.

## Delta Matrix

| Delta ID | Area | Current State | Target State | Change Type | Rationale | Governing Source | Impact | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|
| `DELTA-001` | quality | No automated tests; only `npm run build` and `npm run lint` | Vitest + jsdom + Testing Library (`src/**/*.test.{js,jsx}`, `npm test`), `deno test` on `_shared/*_test.ts` (`npm run test:deno`), playwright-core + axe login smoke (`tests/e2e/`, `npm run test:e2e`), aggregate `npm run quality` | add | Regression safety for a live financial workflow | CR-001; backbone section 8; SOL-DEC-009 | medium | full-stack-feature-implementer | approved |
| `DELTA-002` | runtime | `supabase/config.toml` lists `agree-advance`, function folder removed | Remove stale block | remove | Config drift | flow GAP-FLOW-02; SOL-OPEN-004 | low | solution-architect | proposed |
| `DELTA-003` | data | `ryder_submissions` in PROD schema only | Capture in a repo migration | add | Migration drift | flow GAP-FLOW-03; SOL-OPEN-003 | medium | data-architect | proposed |
| `DELTA-004` | integration | n8n + legacy ingest live on PROD | Retire after cutover | deprecate | Portal automation replaces n8n | charter Portal automation; `docs/GO_LIVE.md` | high | release-readiness-agent | deferred |

## Preservation Rules

| Rule ID | Existing Behavior To Preserve | Scope | Evidence | Exception Source | Notes |
|---|---|---|---|---|---|
| `PRES-001` | Invoice status enum and lifecycle | all | `supabase/migrations/`, charter | n/a | never rename |
| `PRES-002` | Email first, status in after-send hook; dedupe keys | F03, F04, F08 | `_shared/outbox.ts`, `_shared/emailHooks.ts` | n/a | n8n parity |
| `PRES-003` | Customer portal is Ryder-free with friendly labels | F02, F03 | `src/tokens.js` | n/a | |
| `PRES-004` | Timings 12h / 7 d / 48h, 60-day due date, job switches | F08 | `scheduler/index.ts`, `app_settings` | n/a | |
| `PRES-005` | Archive-first delete and restore | F03, F04, F11 | delete/restore functions | n/a | |
| `PRES-006` | Design tokens, shared shell, no Tailwind | all UI | `src/tokens.js`, `src/components/ui.jsx` | n/a | |

## Architecture, Code, Data, UI, Security, And Quality Impacts

| Impact Area | Required Change | Downstream Artifact Or Owner | Notes |
|---|---|---|---|
| quality | Add test tooling, scripts and first tests | CS-001 change slice; qa-architect | no production code behavior change |
| code | Dev dependencies and `package.json` scripts only | full-stack-feature-implementer | runtime bundle unchanged |
| data | none for DELTA-001 | data-architect | DELTA-003 proposed only |
| UI | none | frontend-ui-designer | screenshots captured as evidence only |
| security | guard-level auth tests | security-agent | |
| deployment | CI not in scope; gate runs locally | release-readiness-agent | |

## Non-Goals

- No change to flows, emails, timings, statuses, schema, RLS, or screens in this run.
- No authenticated browser automation (needs DEV credentials and has live email side effects).
- No lint debt cleanup (84 baseline react-hooks errors).

## Open Questions And Risks

| ID | Question Or Risk | Impact | Owner | Resolution Needed Before |
|---|---|---|---|---|
| `TSD-001` | Deno availability on developer machines for `npm run test:deno` | medium | full-stack-feature-implementer | CS-001 build |
| `TSD-002` | Local Chromium path for playwright-core | low | full-stack-feature-implementer | CS-001 build |

## Downstream Instructions

- Planners must sequence slices from approved deltas and preservation rules.
- Low-level design and feature prompts must cite applicable delta IDs.
- Implementers must record which delta IDs were implemented, deferred, blocked, or found not applicable.
- Verifiers must reconcile delivered behavior against this artifact and the regression-risk assessment.

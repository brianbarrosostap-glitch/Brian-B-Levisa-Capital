# Change Slice Plan

## Source Context

- Register: `stages/change-control/change-register.md`.
- Impact analysis: `stages/change-control/impact-analysis/change-impact-analysis.md`.
- Decisions: `stages/change-control/decisions/decision-checkpoint.md`.
- QA strategy and tool decisions: `stages/design/architecture-hld/qa-strategy.md` (QA-DEC-001 to QA-DEC-015), `shared/qa-tooling-stack-matrix.md`.
- Selected stack: backbone section 7 (React 19 + Vite 8 JS frontend; Supabase Edge Functions on Deno TypeScript; Supabase Postgres).
- Harness as built: `adlc/qa-harness/README.md`, `adlc/qa-harness/package.json`.
- Owner: full-stack-feature-implementer. Date: 2026-12-14 (+05:30).

## Approved Change Requests

| CR ID | Decision | Approved Replay Depth | Planned Slices |
|---|---|---|---|
| CR-001 | accepted (user-confirmed) | test-replay | `CS-001-automated-quality-gate` |
| CR-002 | rejected — accepted risk (client decision 2026-12-14) | not-applicable | none |
| CR-003 | rejected — accepted risk (client decision 2026-12-14) | not-applicable | none |
| CR-004 | approved (user-confirmed 2026-12-14) | slice-local | `CS-002-ingest-confirmation-submitted-at` |

## Change Slice Strategy

- CR-001 is one cohesive change: a single isolated npm project with three runners. Splitting by runner (Vitest, Deno, Playwright) was considered and rejected because they share one package, one README contract and one `npm run quality` script; a single slice keeps the scope guard simple (everything under `adlc/qa-harness/`).
- Isolation is the core design rule: the harness has its own `package.json`, `.npmrc` (`legacy-peer-deps=true` so React is not installed twice), `vitest.config.js` with the `@portal` alias to the repo `src/`, and `tests/deno/deno.json` import map. Portal files are imported read-only.
- Product defects found by the harness are kept as expected failures (`it.fails('DEF-NNN ...')` in Vitest; `ignore: true` with a `DEF-NNN` comment in Deno; the e2e script reports the axe critical and exits non-zero). They are never adjusted to match the bug.
- Validation obligations map to test slices TS-01 to TS-08 (`stages/test/test-slices/`).
- CR-004 is a single-file defect fix (DEF-009 / REM-009) inside S13, so it gets its own slice `CS-002-ingest-confirmation-submitted-at` with a scope guard of exactly `supabase/functions/ingest-confirmation/index.ts`. It is the only portal change approved in this run.

## Change Slice Index

| Change Slice | CR ID | Name | Replay Depth | Source Trace | Implementation Scope | Validation Scope | Selected Stack / Tool Family | QA/Security Obligations | Owner | Status | Next Action |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `CS-001-automated-quality-gate` | CR-001 | Isolated automated quality gate | test-replay | CR-001; decision checkpoint (accepted); QA-DEC-001 to QA-DEC-015; backbone sections 8, 9, 13 | `adlc/qa-harness/**` only; portal byte-identical to HEAD `8f2818b` | Direct: harness `npm test`, `npm run test:deno`, `npm run test:e2e`; regression: git scope check, root build, root lint baseline; TS-01 to TS-08 | Vitest 5.1.2 + jsdom + Testing Library (React/Vite JS); Deno 2.9.7 `deno test` (Deno TypeScript edge functions); playwright-core 1.62.1 + axe-core 4.14.1 (browser) | No portal change; no sign-in, email, function call or non-GET Supabase request; defects as expected failures; HARNESS-OBS-01 | full-stack-feature-implementer; qa-architect | implemented | 05.08 then 09.02 |
| `CS-002-ingest-confirmation-submitted-at` | CR-004 | Keep existing `ryder_submitted_at` in ingest-confirmation (DEF-009) | slice-local | CR-004; decision checkpoint (approved, user-confirmed 2026-12-14); DEF-009; REM-009; S13 GAP-S13-02; backbone section 15 | `supabase/functions/ingest-confirmation/index.ts` only (select adds `ryder_submitted_at`; set only when empty) | Direct: `deno check --no-lock` (passes); TS-04-api-contract manual DEV check after deploy (pending); regression: scope guard (`git diff --stat` lists only this file) | Supabase Edge Functions Deno TypeScript (backend-node-typescript, Deno variant); Deno 2.9.7 `deno check`; manual DEV HTTP check | No other behaviour change; guard untouched (DEF-007 accepted risk); no deploy, commit or Supabase request in the activity; DEV before PROD | full-stack-feature-implementer (change); developer (deploy); qa-engineer (retest) | implemented-pending-deploy | Deploy to DEV, 05.05 retest TS-04-api-contract, PROD with approval; 05.08 then 09.02 |

## Blockers And Decisions

| Item | Type | Status | Owner | Next Action |
|---|---|---|---|---|
| CR-002, CR-003 rejected as client-accepted risk | decision | recorded | Client (Brian Barroso) | No slice; reopen only if the client reopens the risk |
| HARNESS-OBS-01: e2e smoke lets GET requests reach `*.supabase.co`, and root `.env` targets PROD (RISK-ENV-01) | harness hygiene | open | full-stack-feature-implementer | Abort every Supabase request in `tests/e2e/smoke.mjs` or point `.env` at DEV before the next e2e run |
| No CI to run `npm run quality` automatically | dependency | open | Developer | Recorded in `stages/build/build-quality-gate.md` |
| CS-002 deploy of ingest-confirmation (DEV, then PROD after approval) | dependency | open | Developer | `deploy-functions.ps1` to DEV, then TS-04-api-contract retest; PROD with `-Target prod` after approval |

## Handoff

- 03.07 executes `CS-001-automated-quality-gate` evidence under `change-slices/CS-001-automated-quality-gate/` and `CS-002-ingest-confirmation-submitted-at` under `change-slices/CS-002-ingest-confirmation-submitted-at/`.
- 05.08 reconciles direct validation and impacted regression separately.

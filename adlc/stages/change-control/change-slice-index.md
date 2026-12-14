# Change Slice Index

| Change Slice | CR ID | Name | Replay Depth | Source Trace | Implementation Scope | Validation Scope | Selected Stack / Tool Family | QA/Security Obligations | Owner | Status | Next Action |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `CS-001-automated-quality-gate` | CR-001 | Isolated automated quality gate | test-replay | `stages/change-control/change-register.md` CR-001; `stages/change-control/decisions/decision-checkpoint.md` (accepted, user-confirmed); `stages/design/architecture-hld/qa-strategy.md` QA-DEC-001 to QA-DEC-015; backbone sections 8, 9, 13 | Only `adlc/qa-harness/**` (package.json, lockfile, .npmrc, .gitignore, vitest.config.js, README.md, tests/setup.js, tests/unit, tests/component, tests/deno, tests/e2e/smoke.mjs). Portal files read-only; must stay byte-identical to HEAD `8f2818b` | Direct: `npm test`, `npm run test:deno`, `npm run test:e2e` in `adlc/qa-harness`; impacted regression: `git status --short` and `git diff --stat` at repo root, root `npm run build`, root `npm run lint` (84-error baseline); test slices TS-01 to TS-08 | Frontend React 19 + Vite 8 (JS/JSX) tested with Vitest 5.1.2 + jsdom 31.3.0 + @testing-library/react 16.3.3; backend Supabase Edge Functions (Deno TypeScript) tested with Deno 2.9.7 `deno test` + `jsr:@std/assert@1`; browser smoke with playwright-core 1.62.1 (local Chromium revision 1234) + axe-core 4.14.1 | No portal change; no sign-in, email, edge-function call or non-GET Supabase request; defects kept as expected failures, never adjusted to the bug; no secrets in tests; HARNESS-OBS-01 follow-up | full-stack-feature-implementer (build); qa-architect (validation) | implemented | 05.08 change validation, then 09.02 Govern rollup |
| `CS-002-ingest-confirmation-submitted-at` | CR-004 | Keep existing `ryder_submitted_at` in ingest-confirmation (DEF-009) | slice-local | `stages/change-control/change-register.md` CR-004; `stages/change-control/decisions/decision-checkpoint.md` (approved, user-confirmed 2026-12-14); DEF-009 in `stages/test/defect-register.md`; `remediations/REM-009/`; backbone section 15 | Only `supabase/functions/ingest-confirmation/index.ts` (select adds `ryder_submitted_at`; `ryder_submitted_at` set only when empty). ADLC records under `adlc/` | Direct: `deno check --no-lock supabase/functions/ingest-confirmation/index.ts` (passes); TS-04-api-contract manual DEV check after deploy (pending); impacted regression: `git status --short` / `git diff --stat` show only this portal file | Supabase Edge Functions Deno TypeScript (backend-node-typescript, Deno variant); Deno 2.9.7 `deno check`; manual DEV HTTP check | No other behaviour change; `isServiceRole` untouched (DEF-007 accepted risk); unit-validation not-applicable (Deno.serve at import); no deploy, commit or Supabase request in the activity; DEV before PROD | full-stack-feature-implementer (change); developer (deploy); qa-engineer (retest) | implemented-pending-deploy | Deploy to DEV; 05.05 retest TS-04-api-contract; PROD with `-Target prod` after approval; 05.08 then 09.02 |

## Status Rules

- `ready`: source trace, scope, validation obligations, owner, and next action are complete.
- `planned`: slice exists but cannot yet execute.
- `blocked`: execution is prevented by missing decision, source, owner, or dependency.
- `implemented`: change work is complete and ready for validation.
- `implemented-pending-deploy`: the change is made and statically checked in the working tree; deployment to DEV (then PROD) and the retest are still pending.
- `validation`: direct or regression validation is in progress.
- `waived`: execution or evidence obligation is waived with recorded approval.
- `closed`: Govern rollup accepted the change evidence.

## Planning Notes

- Two rows. CS-002 (CR-004, approved 2026-12-14) is the only slice that changes a portal file. CR-002 and CR-003 were rejected by the client as accepted risk on 2026-12-14 (`stages/change-control/decisions/decision-checkpoint.md`), so no change slice is planned for them; their fix designs live in REM-001 to REM-008 (status `waived`) and would get new change slices only if the client reopens the risk.
- Status `implemented` reflects that the harness files already exist and run (backbone section 13); validation is reconciled in 05.08.
- Stack context is the project's selected stack (backbone section 7); no MEAN or MERN default is inferred.

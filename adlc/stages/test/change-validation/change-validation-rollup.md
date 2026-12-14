# Change Validation Rollup

## Source Context

- Change slice index: `stages/change-control/change-slice-index.md`.
- Change slice evidence: `change-slices/CS-001-automated-quality-gate/implementation-evidence.md`; `change-slices/CS-002-ingest-confirmation-submitted-at/implementation-evidence.md` (CR-004).
- Decisions: `stages/change-control/decisions/decision-checkpoint.md` (CR-001 accepted; CR-002 and CR-003 rejected — accepted risk, client decision 2026-12-14; CR-004 approved by the user 2026-12-14).
- Remediation evidence for CR-004: `remediations/REM-009/remediation-evidence.md` (DEF-009, `fixed-pending-retest`).
- Test slices: TS-01 to TS-08 under `stages/test/test-slices/` (TS-01-frontend-unit, TS-02-frontend-component, TS-03-backend-unit, TS-04-api-contract, TS-05-browser-e2e-smoke, TS-06-accessibility, TS-07-visual-parity, TS-08-build-static-gate).
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 8, 13, 14.
- Contract: `shared/change-validation-contract.md`. Owner: qa-architect. Date: 2026-12-14 (+05:30).
- Evidence class: rows below are change-control evidence for CR-001 and CR-004, kept separate from first-build evidence (Develop) and remediation evidence (REM-009 executed for CR-004; REM-001 to REM-008 waived).
- Last updated: 2026-12-14T16:30:00+05:30 (CR-004 rows added; TS-07 reconciled with its test execution record).

## Change Trace Summary

| CR ID | Change Slice | Test Slice Ref | Evidence Ref | Disposition |
|---|---|---|---|---|
| CR-001 | `CS-001-automated-quality-gate` | `stages/test/test-slices/TS-01-frontend-unit/` | `npm test` re-run 2026-12-14: Test Files 10 passed; Tests 145 passed, 2 expected fail (DEF-001, DEF-002) | passed |
| CR-001 | `CS-001-automated-quality-gate` | `stages/test/test-slices/TS-02-frontend-component/` | same run: StatusPill 4, ui.jsx 24 | passed |
| CR-001 | `CS-001-automated-quality-gate` | `stages/test/test-slices/TS-03-backend-unit/` | `npm run test:deno` re-run 2026-12-14: 53 passed, 0 failed, 2 ignored (DEF-003, DEF-005) | passed |
| CR-001 | `CS-001-automated-quality-gate` | `stages/test/test-slices/TS-04-api-contract/` | `tests/deno/auth_test.ts` 7 passed (guard level) | passed (guard level); live contracts waived to manual DEV |
| CR-001 | `CS-001-automated-quality-gate` | `stages/test/test-slices/TS-05-browser-e2e-smoke/` | backbone section 13: smoke 10 passed, 1 failed (exit 1, the DEF-004 axe critical) | failed on product finding DEF-004 (client-accepted risk); harness capability works |
| CR-001 | `CS-001-automated-quality-gate` | `stages/test/test-slices/TS-06-accessibility/` | `adlc/qa-harness/tests/e2e/artifacts/axe-report.json` | failed on DEF-004 (client-accepted risk) |
| CR-001 | `CS-001-automated-quality-gate` | `stages/test/test-slices/TS-07-visual-parity/` | `login-desktop.png`, `login-mobile.png`; SM-001 login manual parity passed at close-reference level (TC-050 desktop, TC-051 mobile) with advisory deviations V-01 to V-05, no DEF raised; SM-002 to SM-011 deferred (TC-052 to TC-061: authenticated screens need DEV credentials) — `stages/test/test-slices/TS-07-visual-parity/test-execution-record.md` | passed for SM-001 (close reference, deviations V-01 to V-05); SM-002 to SM-011 deferred |
| CR-001 | `CS-001-automated-quality-gate` | `stages/test/test-slices/TS-08-build-static-gate/` | root build passes; lint 86 problems (84 errors, 2 warnings) | passed (build); baseline recorded (lint) |
| CR-002 | none (rejected) | `stages/test/test-slices/TS-04-api-contract/` (retest path if reopened) | `stages/change-control/decisions/decision-checkpoint.md` | not-applicable — accepted risk |
| CR-003 | none (rejected) | TS-01, TS-03, TS-06, TS-08 (retest path if reopened) | `stages/change-control/decisions/decision-checkpoint.md` | not-applicable — accepted risk |
| CR-004 | `CS-002-ingest-confirmation-submitted-at` | `stages/test/test-slices/TS-04-api-contract/` | `deno check --no-lock supabase/functions/ingest-confirmation/index.ts` exit 0; `git diff --stat` 1 file, 3 insertions, 2 deletions; TS-04-api-contract DEV retest not yet run | pending (deploy to DEV, then retest via 05.05) |

## Direct Validation

Direct validation proves the changed artifacts (the harness) work.

| CR ID | Change Slice | Capability | Evidence Ref | Status | Notes |
|---|---|---|---|---|---|
| CR-001 | `CS-001-automated-quality-gate` | unit-validation (frontend) | `npm test` in `adlc/qa-harness`, 2026-12-14 14:56 | passed | 145 passed; 2 expected failures tied to DEF-001, DEF-002 behave as designed |
| CR-001 | `CS-001-automated-quality-gate` | component-validation | same run | passed | 28 component tests |
| CR-001 | `CS-001-automated-quality-gate` | unit-validation (backend) | `npm run test:deno`, 2026-12-14 | passed | 53 passed; DEF-003, DEF-005 ignored with DEF tags |
| CR-001 | `CS-001-automated-quality-gate` | api-contract-validation | `auth_test.ts` | passed (guard level) | Live endpoint contract: waived to manual UAT on DEV (QA-DEC-006) |
| CR-001 | `CS-001-automated-quality-gate` | browser-e2e-validation | backbone section 13, orchestrator-verified 2026-12-14 | passed as harness capability | Smoke ran and detected DEF-004; not re-run in 05.08 because GET requests can reach Supabase (HARNESS-OBS-01) and this run forbids any Supabase request |
| CR-001 | `CS-001-automated-quality-gate` | accessibility-validation | `axe-report.json` | passed as harness capability | Product result: 1 critical (DEF-004), 1 serious, 3 moderate |
| CR-001 | `CS-001-automated-quality-gate` | visual-parity-validation | screenshots + mock render pairs (TS-07 E-03, E-04) | passed (SM-001 only); SM-002 to SM-011 deferred | SM-001 close-reference parity with deviations V-01 to V-05; authenticated mocks need DEV credentials (owner qa-architect) |
| CR-001 | `CS-001-automated-quality-gate` | scope guard | `git status --short` shows `?? adlc/` only; `git diff --stat` empty | passed | Recorded in `implementation-evidence.md` |
| CR-004 | `CS-002-ingest-confirmation-submitted-at` | build/static gate | `deno check --no-lock` on the changed function, 2026-12-14 | passed | Deno 2.9.7, exit 0 |
| CR-004 | `CS-002-ingest-confirmation-submitted-at` | api-contract-validation (TS-04-api-contract, manual DEV) | not yet run | pending | Blocked on DEV deploy of ingest-confirmation; two cases (existing and empty `ryder_submitted_at`); owner qa-engineer |
| CR-004 | `CS-002-ingest-confirmation-submitted-at` | unit-validation | none | not-applicable | Handler inside `Deno.serve` at import; not importable by `deno test` without a refactor |

## Impacted Regression

Impacted regression proves the portal baseline is unchanged by the change. Direct validation above does not satisfy it.

| CR ID | Change Slice | Regression Scope | Test Slice Ref | Evidence Ref | Status |
|---|---|---|---|---|---|
| CR-001 | `CS-001-automated-quality-gate` | Portal files byte-identical to HEAD `8f2818b` | TS-08 | repo root `git status --short` = `?? adlc/`; `git diff --stat` empty (2026-12-14, after all runs) | passed |
| CR-001 | `CS-001-automated-quality-gate` | Portal production build unaffected | TS-08 | root `npm run build`: 2384 modules transformed, built, PWA `dist/sw.js` generated | passed |
| CR-001 | `CS-001-automated-quality-gate` | Lint baseline unchanged | TS-08 | root `npm run lint`: 86 problems (84 errors, 2 warnings), same as baseline | passed (no new errors) |
| CR-001 | `CS-001-automated-quality-gate` | Portal dependencies and lockfile unchanged | TS-08 | `git diff --stat` empty covers `package.json` and `package-lock.json` | passed |
| CR-001 | `CS-001-automated-quality-gate` | Authenticated runtime behaviour (FLOW-002 to FLOW-011) | TS-05 | not-applicable: no runtime code changed; authenticated journeys remain manual UAT on DEV | not-applicable |
| CR-004 | `CS-002-ingest-confirmation-submitted-at` | Only the approved file changed in the portal | TS-08 | repo root `git status --short` = ` M supabase/functions/ingest-confirmation/index.ts` and `?? adlc/`; `git diff --stat` lists only that file (2026-12-14) | passed |
| CR-004 | `CS-002-ingest-confirmation-submitted-at` | Other ingest-confirmation behaviour (status Acknowledged, `due_date`, `kind = customer`, guard) | TS-04 | code diff review: lines outside 90 and 121-122 unchanged; runtime check is part of the pending DEV retest | passed (code review); runtime pending |

## Capability Evidence

| Capability | Required? | Evidence Ref | Disposition | Release Impact |
|---|---|---|---|---|
| unit-validation | yes | TS-01, TS-03 runs above | satisfied | none |
| component-validation | yes | TS-02 run above | satisfied | none |
| api-contract-validation | yes (guard level) | TS-04 `auth_test.ts` | satisfied (guard level); live contracts waived to manual DEV | none |
| browser-e2e-validation | yes (smoke) | TS-05, backbone section 13 | satisfied as capability; product finding DEF-004 accepted risk | `npm run quality` exits non-zero until DEF-004 is fixed or the gate records the exception |
| accessibility-validation | yes (smoke) | TS-06 `axe-report.json` | satisfied as capability; DEF-004 accepted risk | same as above |
| visual-parity-validation | yes (manual) | TS-07 test execution record (E-03, E-04 screenshot pairs) | SM-001 passed at close-reference level (V-01 to V-05); SM-002 to SM-011 deferred (DEV credentials), owner qa-architect | none on runtime |
| security-validation | partial | `auth_test.ts`; `npm audit` | partial; DEF-006, DEF-007, DEF-008 client-accepted risk; SAST deferred | accepted risk, not a release blocker by client decision |
| data-quality-validation | yes | `extract_test.ts` | satisfied | none |
| performance-validation | no | none | waived (one customer, low volume) | none |
| test-data-management | no for CR-001 | DEV clone script exists | not-applicable for harness (no DB access) | none |

## Defects Waivers Blockers Retests

| Item | Type | Related Slice | Status | Owner | Next Action |
|---|---|---|---|---|---|
| DEF-001 | defect | TS-01 | accepted-risk (client decision 2026-12-14) | Client (Brian Barroso) | Retest TS-01 only if reopened |
| DEF-002 | defect | TS-01 | accepted-risk | Client | Retest TS-01 only if reopened |
| DEF-003 | defect | TS-03 | accepted-risk | Client | Retest TS-03 only if reopened |
| DEF-004 | defect | TS-05, TS-06 | accepted-risk | Client | Retest TS-06 only if reopened |
| DEF-005 | defect | TS-03 | accepted-risk | Client | Retest TS-03 only if reopened |
| DEF-006 | defect (security, critical) | TS-04 | accepted-risk | Client | Read-only anon probe on DEV if reopened |
| DEF-007 | defect (security, high) | TS-04 | accepted-risk | Client | Guard tests if reopened |
| DEF-008 | defect (dependency) | TS-08 | accepted-risk | Client | `npm audit --omit=dev` if reopened |
| REM-001 to REM-008 | waiver | n/a | waived (client decision) | Client | Fix designs kept; resolution trigger: client reopens the risk |
| HARNESS-OBS-01 | blocker for re-running e2e under the no-Supabase-request rule | TS-05, TS-06 | open | full-stack-feature-implementer | Abort all Supabase requests in `smoke.mjs` or use a DEV `.env` |
| TS-07 manual review | SM-001 passed (V-01 to V-05); SM-002 to SM-011 deferred | TS-07 | deferred for authenticated mocks | qa-architect | Review SM-002 to SM-011 on DEV once credentials are available |
| DEF-009 | defect (data integrity, medium) | TS-04-api-contract | fixed-pending-retest (CR-004 / REM-009) | qa-engineer (retest); developer (deploy) | Deploy ingest-confirmation to DEV, retest via 05.05, PROD after approval |
| Retests | retest | all | DEF-001 to DEF-008 not scheduled (waived with REM-001 to REM-008); DEF-009 pending after DEV deploy | qa-architect | Expected-failure tests remain the retest path |

## Release Impact

| CR ID | Change Slice | Release Impact | Residual Risk | Govern Action |
|---|---|---|---|---|
| CR-001 | `CS-001-automated-quality-gate` | None at runtime; adds gate RG-06 | Gate is red on DEF-004 (accepted risk); HARNESS-OBS-01 open; TS-07 authenticated mocks deferred (SM-001 passed); no CI | Record CR-001 as validated with these residuals; record gate exception for DEF-004 |
| CR-002 | none | No change released | Client-accepted critical and high security risk (DEF-006, DEF-007) remains live on PROD | List under What Risk Remains; not a release blocker by client decision |
| CR-003 | none | No change released | Client-accepted functional and accessibility risk (DEF-001 to DEF-005, DEF-008) | List under What Risk Remains; not a release blocker by client decision |
| CR-004 | `CS-002-ingest-confirmation-submitted-at` | ingest-confirmation behaviour change once deployed (DEV first, PROD after approval) | Not deployed yet; DEF-009 retest pending; already-overwritten rows not backfilled | Record CR-004 as implemented-pending-deploy; do not record as validated until the TS-04-api-contract retest evidence exists |

## Handoff

- 09.02 governance-agent: consume this rollup; keep change-control evidence separate from first-build evidence.
- Build: `stages/build/build-quality-gate.md` records the DEF-004 gate exception and the DEF-008 audit exception as accepted risks.

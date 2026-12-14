# Implementation Evidence

Use this template for slice-local implementation evidence under `slices/S01-auth-role-routing/`.

- Slice name: Authentication and role routing
- Delivery surface: full-stack
- Owner: full-stack-feature-implementer
- Tranche: P1 (P1 Foundation)
- Selected Stack / Tool Family: React 19 + Vite 8 (frontend, React family) + Supabase Edge Functions on Deno TypeScript (Node family, Deno variant) + Supabase Postgres (PostgreSQL family); QA tool families per `stages/design/architecture-hld/qa-strategy.md` Required Stack-Aware QA Tooling Matrix (Vitest 3 + jsdom, @testing-library/react, deno test, playwright-core + axe-core, screenshots + human review)

## Slice Context

- Slice ID: `S01`
- Prompt: `slices/S01-auth-role-routing/prompt.md`
- Implementer: `full-stack-feature-implementer`
- Agent run record: `slices/S01-auth-role-routing/agent-run-record/2026-12-14T15-10-00+05-30/` (slice-local) and `stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/` (activity level).
- Status: `implemented`

## Change Summary

- Brownfield: implementation = existing code at HEAD `8f2818b` (portal LIVE). No portal file was changed by this run; `git diff --stat` at 15:11 shows no change to any file of this slice (the only portal diff in the working tree is `supabase/functions/ingest-confirmation/index.ts`, S13 scope, not made by this batch and reported to the coordinator).
- Added in this run: as-built LLD, governed prompt and this evidence record. Tests for the slice already exist in the isolated CR-001 harness `adlc/qa-harness/`.

## Delivered Slice Outcome

- Approved prompt outcome: Users sign in with email and password and land in the admin or customer portal by `profiles.role`; session survives tab focus and token refresh.
- Delivered behavior: Email/password sign-in, role routing from profiles, session continuity, persisted page keys, server-side role guards.
- Scope boundaries honored: yes — read-only reconciliation; no portal, config, dependency or database change.
- Deviations: none from the as-built code; source conflicts are listed under Open Issues.
- Unresolved source gaps: AC-002-1 names an "Overview" group; as-built first nav group has no label (rendered without heading).

Requirement and flow trace: Requirement IDs REQ-001, REQ-002, REQ-003, NFR-001; Flow IDs FLOW-001; Feature F01; Screen mocks SM-001; Acceptance AC-001-1, AC-001-2, AC-002-1, AC-002-2, AC-003-1, AC-003-2.

## Delta Implementation Evidence

Use this section for brownfield, modernization, support, or maintenance slices. Record which approved delta IDs were implemented and how preservation rules were honored.

| Delta ID | Target Change Status | Current Behavior Preservation Status | Evidence | Deviations Or Notes |
|---|---|---|---|---|
| `DELTA-001` | implemented | preserved | `adlc/qa-harness/` (CR-001) | tests live in adlc/qa-harness instead of src/ (live-portal decision) |

Delta summary:

- Approved deltas implemented: DELTA-001 (as an isolated harness)
- Approved deltas deferred: none
- Approved deltas blocked: none
- Preservation rules honored: profile re-fetch only on user id change; Sign Out at sidebar bottom; persisted page keys
- Current-state evidence that differed from actual code: AC-002-1 names an "Overview" group; as-built first nav group has no label (rendered without heading).
- Unauthorized or accidental behavior changes found: none

## Files Changed

| File | Purpose |
|---|---|
| `src/App.jsx` | as-built implementation (unchanged at HEAD 8f2818b): auth listener (getSession + onAuthStateChange), profile fetch keyed on session.user.id, LoadingScreen, ErrorScreen, unknown-role Access error, routing to AdminApp or CustomerApp |
| `src/pages/Login.jsx` | as-built implementation (unchanged at HEAD 8f2818b): email + password form; show/hide password toggle; signInWithPassword; error mapping (email not confirmed, invalid credentials, other) |
| `src/pages/admin/AdminApp.jsx` | as-built implementation (unchanged at HEAD 8f2818b): NAV_GROUPS (unlabelled first group Dashboard, Alerts; Invoices; Payments; System; Help), admin.page persisted with whitelist, review badge poll 30 s, alerts badge poll 120 s |
| `src/pages/customer/CustomerApp.jsx` | as-built implementation (unchanged at HEAD 8f2818b): NAV_ITEMS invoices, advanced, uploads; customer.page persisted |
| `supabase/functions/_shared/auth.ts` | as-built implementation (unchanged at HEAD 8f2818b): adminClient, getCaller (anon client getUser + profiles role), requireRole (401 / 403), isInternalCall (timing-safe x-internal-secret, minimum 16 chars) |
| `supabase/migrations/20260616000001_initial_schema.sql` | as-built implementation (unchanged at HEAD 8f2818b): handle_new_user trigger on auth.users, current_user_role() security definer used by RLS |
| `supabase/migrations/BACKFILL_PROFILES.sql` | as-built implementation (unchanged at HEAD 8f2818b): profiles for users created before the trigger |
| `adlc/slices/S01-auth-role-routing/low-level-design.md` | new: as-built LLD |
| `adlc/slices/S01-auth-role-routing/prompt.md` | new: governed slice prompt |
| `adlc/slices/S01-auth-role-routing/implementation-evidence.md` | new: this record |

## Verification Performed

| Command Or Check | Result | Evidence |
|---|---|---|
| `npm test` in `adlc/qa-harness` (Vitest): Test Files 10 passed; Tests 145 passed, 2 expected fail (DEF-001, DEF-002) | pass | backbone section 13 (orchestrator-verified run 2026-12-14) |
| `npm run test:deno` in `adlc/qa-harness`: 53 passed, 0 failed, 2 ignored (DEF-003, DEF-005) | pass | backbone section 13 |
| `npm run test:e2e` in `adlc/qa-harness`: smoke 10 passed, 1 failed (critical axe violation DEF-004), exit 1 | fail | backbone section 13; `adlc/qa-harness/tests/e2e/artifacts/axe-report.json` |
| root `npm run build`: passes | pass | backbone section 13 |
| root `npm run lint`: 86 problems (84 errors, 2 warnings), unchanged baseline react-hooks debt | fail | baseline debt, not introduced by this slice |
| root `npm audit --omit=dev`: 2 vulnerabilities (1 moderate, 1 high) via react-router / react-router-dom (DEF-008) | fail | DEF-008 open — accepted risk (client decision 2026-12-14) |
| code inspection of slice files at HEAD 8f2818b | pass | this record and the LLD inventory |

## Project Tool Capability Evidence

Record every capability obligation from the slice plan and prompt index. Required capabilities must have pass/fail/blocked/waived evidence before the slice can be considered complete.

Validation Capability Independence Rule:

- Each capability must have evidence specific to that capability, or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition.
- Evidence from one capability must not be used to satisfy another capability.
- `unit-validation` and `component-validation` are separate from `browser-e2e-validation`, `api-contract-validation`, and `visual-parity-validation`; browser E2E evidence must not close unit or component obligations.
- Preserve explicit rows for every QA Strategy capability selected, required, selection-pending, deferred, or marked not-applicable by the slice plan. Do not omit a capability row because it appears irrelevant.
- The slice cannot be marked `verified` unless every required capability row has capability-specific pass evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact.

| Capability | Tool Used | Selected Stack / Tool Family | Command / Check | Test Data Used | Evidence Path | Result | Requirement / Flow / Mock Trace | Failure / Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| `unit-validation` | deno test; Vitest 3 + jsdom | mixed (React + Deno TypeScript) | npm run test:deno; npm test | synthetic Request objects | `tests/deno/auth_test.ts`, `tests/unit/usePersistentState.test.js` | pass | REQ-001, REQ-003, FLOW-001 | App.jsx routing logic is not exported (component-level) |
| `component-validation` | Vitest + @testing-library/react | React | none | n/a | none | blocked | REQ-001, SM-001 | no Login/App render test; needs Supabase client mock (owner qa-automation-engineer) |
| `api-contract-validation` | deno test (guard level) | Node (Deno TypeScript variant) | npm run test:deno | synthetic Request | `tests/deno/auth_test.ts` | pass | NFR-001 | live 403 path manual on DEV |
| `browser-e2e-validation` | playwright-core + local Chromium | browser | npm run test:e2e | none (no credentials) | `tests/e2e/smoke.mjs`; `tests/e2e/artifacts/login-desktop.png`, `login-mobile.png` | pass | REQ-001, REQ-002, FLOW-001, SM-001 | all 10 functional login checks pass |
| `accessibility-validation` | axe-core via playwright-core | browser | npm run test:e2e | none | `tests/e2e/artifacts/axe-report.json` | fail | SM-001 | DEF-004 critical button-name; serious color-contrast; moderate landmark-one-main, page-has-heading-one, region |
| `visual-parity-validation` | screenshots + human review | browser | manual | none | `tests/e2e/artifacts/login-desktop.png` vs `stages/design/ui-design/screen-mocks/SM-001-login.html` | blocked | SM-001 | review notes not recorded yet (TS-07, owner frontend-ui-designer) |
| `security-static-analysis` | none | selection-pending | n/a | n/a | n/a | blocked | NFR-001 | selection-pending until hosted CI |
| `security-validation` | deno guard tests | security | npm run test:deno | synthetic | `tests/deno/auth_test.ts` | pass | NFR-001, NFR-008 | guard level; DEV RLS probe not executed (owner security-agent) |
| `test-data-management` | harness fixtures | PostgreSQL | n/a | synthetic | test files | pass | NFR-004 | none |
| `data-quality-validation` | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | n/a | no data transformation |
| `performance-validation` | not-applicable | performance | n/a | n/a | n/a | waived | n/a | QA-DEC-013 |

Capability closure lines (one per capability, read by the closure validator):

- unit-validation: pass — `tests/deno/auth_test.ts` (isInternalCall accept and reject cases, getCaller null without header, requireRole 401) and `tests/unit/usePersistentState.test.js` (REQ-003) pass in the CR-001 run
- component-validation: blocked — no render test of `Login.jsx` or `App.jsx` exists in `adlc/qa-harness/tests/component/`; Login imports the Supabase client and the harness has no client mock yet (owner qa-automation-engineer, retest path TS-02)
- api-contract-validation: pass — live 403 path manual on DEV (evidence `tests/deno/auth_test.ts`)
- browser-e2e-validation: pass — all 10 functional login checks pass (evidence `tests/e2e/smoke.mjs`; `tests/e2e/artifacts/login-desktop.png`, `login-mobile.png`)
- accessibility-validation: fail — DEF-004 critical button-name; serious color-contrast; moderate landmark-one-main, page-has-heading-one, region (evidence `tests/e2e/artifacts/axe-report.json`)
- visual-parity-validation: blocked — review notes not recorded yet (TS-07, owner frontend-ui-designer) (evidence `tests/e2e/artifacts/login-desktop.png` vs `stages/design/ui-design/screen-mocks/SM-001-login.html`)
- security-static-analysis: blocked — selection-pending until hosted CI (evidence n/a)
- security-validation: pass — guard level; DEV RLS probe not executed (owner security-agent) (evidence `tests/deno/auth_test.ts`)
- test-data-management: pass — none (evidence test files)
- data-quality-validation: not-applicable — no data transformation (evidence n/a)
- performance-validation: waived — QA-DEC-013 (evidence n/a)

## Failed Test Disposition

Any failed check must be classified. Do not hide failures in command output.

| Failure ID | Command / Check | Failed Result | Classification | Defect ID | Blocker | Owner | Required Retest | Disposition |
|---|---|---|---|---|---|---|---|---|
| `FAIL-S01-1` | accessibility-validation npm run test:e2e | DEF-004 critical button-name; serious color-contrast; moderate landmark-one-main, page-has-heading-one, region | product defect | DEF-004 | n/a | client (Brian) / developer | rerun npm run test:e2e if the client reopens the risk | accepted-risk |

Failure handling rules:

- Product defects, parity gaps, regressions, data issues, and integration issues should create or update `stages/test/defect-register.md`.
- Tooling or environment failures should create a blocker with owner and retest path.
- A failed required check prevents `verified` status unless retested successfully or explicitly waived/accepted as risk.
- Waivers must identify the accepting authority and risk rationale.
- Accepting authority for every DEF in this slice: client (Brian), decision 2026-12-14 — known risk accepted, REM waived, portal live.

## Screen Mock Parity Evidence

Use this section for UI-bearing slices. A UI-bearing slice should not be marked implemented or verified without recording whether the mapped screen mocks were used.

| Mock ID | Mock Path | UI Contract Path | Authority | Used In Implementation | UI Contract Used | Parity Status | Deviations | Evidence |
|---|---|---|---|---|---|---|---|---|
| `SM-001` | `stages/design/ui-design/screen-mocks/SM-001-login.html` | `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | close reference | yes (mock reconstructed from this code) | reference (sidecar present at the UI Contract Path, produced by 02.08; status refreshed 2026-12-14) | blocked in this slice run; later reviewed by TS-07 (TC-050, TC-051 passed with deviations V-01 to V-05, see `stages/test/test-slices/TS-07-visual-parity/test-execution-record.md`) | none | `adlc/qa-harness/tests/e2e/artifacts/login-desktop.png`, `login-mobile.png` captured (login is signed-out, no authentication needed) |

Screen mock parity summary:

- Required-parity mocks used: none are required parity (all close reference)
- Required-parity gaps: none
- Approved deviations: none
- Visual parity review needed: yes — SM-001 against authenticated screenshots on DEV (TS-07)

## Mock-To-Flow Implementation Evidence

Use this section for UI-bearing slices. Evidence must prove where each mapped mock was implemented and how a user reaches it. Do not claim parity only because the mock ID was listed in the prompt or evidence.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Implemented Files | Design-System Mapping Evidence | Field / Label / Action / State Parity | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|---|
| `SM-001` | `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | route screen | signed-out root (no session) | `src/pages/Login.jsx` | tokens C.primary, C.textMut; Layers logo lockup | met (labels, fields, Sign In disabled state verified by smoke) | `tests/e2e/smoke.mjs`, `login-desktop.png` | partial | DEF-004 accessibility on this screen |

Mock-to-flow evidence summary:

- Route-level mocks proven: SM-001 by smoke (structure only)
- State/modal mocks proven: none by screenshot
- Required fields/actions/states missing: none found in code inspection
- Prior slice parity preserved: yes (no code change)
- Prior slice parity conflicts: none

## UI Contract Continuity Evidence

Use this section for UI-bearing slices with required UI contract sidecars. Prove that implementation consumed the design-system and shell contract instead of inventing a separate visual system.

| UI Contract Path | Shell Regions Preserved | Tokens / Classes / Primitives Used | Component Patterns Mapped | Responsive Rules Preserved | Accessibility Rules Preserved | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|
| `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | yes | `src/tokens.js` C, R, TONE; inline styles only | tokens C.primary, C.textMut; Layers logo lockup | yes (useIsMobile, overflow-x auto) | partial (DEF-004) | code at HEAD 8f2818b | partial | sidecar present (produced by 02.08; refreshed 2026-12-14); screenshot review outstanding |

UI contract continuity summary:

- Design-system dependencies honored: tokens and `ui.jsx` primitives only (grep shows no Tailwind classes)
- Global shell dependencies honored: Shell, Topbar, PageContent
- Local CSS introduced: none in this run
- Local CSS rationale: n/a
- Visual/system drift risks: some inline hex values outside tokens exist in pages (for example App.jsx splash background); recorded as baseline, not changed

## Review And Verification Evidence

Record implementation review, QA verification, security reconciliation, and prompt-library reconciliation separately from the implementer's own build/test attempts. Do not mark a slice verified by assertion; link the evidence that supports each status change.

| Review Area | Owner | Required | Status | Evidence | Findings Or Notes |
|---|---|---|---|---|---|
| Architecture and standards review | implementer | yes | passed | `slices/S01-auth-role-routing/low-level-design.md` | as-built matches feature-end-to-end-architecture except the conflicts listed in Open Issues |
| Quality gate verification | qa-architect | yes | deferred | backbone section 13 harness results | Test stage (05) owns final rollup |
| Security assurance reconciliation | security-agent | yes | deferred | backbone section 14 | DEF-004 accepted risk |
| Prompt-library status reconciliation | application-prompt-librarian | yes | reconciled | `stages/develop/prompt-library/prompt-index.md` | status ready, drafted, implemented |

Review and verification summary:

- Verification evidence produced: harness results (backbone section 13) mapped per capability; code inspection
- QA findings: DEF-004
- Security findings: none
- Defects opened or updated: none new in this run; existing DEF items cited as open — accepted risk
- Slice status recommendation: `implemented` (not `verified`)
- Evidence supporting status recommendation: code at HEAD 8f2818b; capability lines above
- Central test gate update needed: `stages/test/test-gate-summary.md`
- Central defect register update needed: `stages/test/defect-register.md` (no new DEF; cite DEF-004)

## Reference Parity Rubric Result

Evaluate this slice against `shared/adlc-2.1.0-reference-parity-rubric.md`.

- Result: `parity-gap`
- Source grounding: LLD built from the real files listed; requirement and flow IDs from the backbone
- Slice design depth: endpoints, bodies, validation, states and persistence recorded
- Executable prompt quality: prompt names files, contracts, rules, capabilities and stop conditions
- Implementation discipline: no portal write (live constraint)
- Test and verification evidence: harness evidence mapped per capability; page-level component and authenticated checks missing
- QA and security reconciliation: DEF items cited with client accepted-risk decision
- Run-record integrity: slice and activity triplets written for run `2026-12-14T15-10-00+05-30`
- Planning reconciliation: plan and backlog rows match
- Better-than-reference evidence: source conflicts surfaced from code (see Open Issues)
- Parity gaps or blockers: component-validation blocked; visual parity not reviewed

## Test Environment And Tooling Used

Record tools, runtimes, services, data, credentials status, and dependency strategy used or needed for test execution.

| Test Category | Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| unit | Vitest 3 + jsdom | React | `npm test` | local | app | fixture | not-required | mock | ready | backbone section 13 |
| unit | deno test | Node (Deno TypeScript variant) | `npm run test:deno` | local | backend | fixture | not-required | stub | ready | backbone section 13 |
| functional | playwright-core + Chromium 1234 | browser | `npm run test:e2e` | local | browser | n/a | not-required | local | ready | backbone section 13 |
| accessibility | axe-core 4.14.1 | browser | `npm run test:e2e` | local | browser | n/a | not-required | local | ready | backbone section 13 |
| visual-parity | screenshots + review | browser | manual | manual | browser | existing | required | real-service | missing-env | backbone section 13 |
| security | npm audit; code review | security | `npm audit --omit=dev` | local | n/a | n/a | not-required | n/a | ready | backbone section 13 |

Environment and tooling notes:

- Missing tools: SAST and secrets scanner (selection-pending)
- Missing runtime or services: none locally
- Missing data: none for unit tests
- Missing credentials or secrets: DEV test accounts for authenticated UAT (not used in automation)
- External dependencies: Supabase requests aborted in the smoke
- Central matrix update needed: `stages/test/test-environment-tooling-matrix.md`
- Stack/tool-family substitutions or blockers: none

## Unit Test Metrics

- Unit test generation status: `reused-existing`
- Unit tests generated count: 0 (in this run)
- Unit tests updated count: 0
- Unit tests deleted count: 0
- Unit test files added:
  - none
- Unit test files modified:
  - none
- Unit test scope: `slice` (harness files mapped to this slice: `tests/deno/auth_test.ts`, `tests/unit/usePersistentState.test.js`)
- First run command: `npm test` and `npm run test:deno` in `adlc/qa-harness`
- First run timestamp: 2026-12-14 (CR-001 harness run)
- First run passed count: Vitest 145, Deno 53 (whole harness)
- First run failed count: 0 unexpected; 2 expected-fail Vitest (DEF-001, DEF-002)
- First run skipped count: Deno 2 ignored (DEF-003, DEF-005)
- First run failure summary: expected failures document accepted-risk defects
- Fix iterations after first run: 0
- Final run command: same
- Final run timestamp: 2026-12-14
- Final run passed count: Vitest 145, Deno 53
- Final run failed count: 0 unexpected
- Final run skipped count: 2
- Unit test duration seconds: not recorded
- Coverage available: `no`
- Statement coverage percent: not measured
- Branch coverage percent: not measured
- Function coverage percent: not measured
- Line coverage percent: not measured
- Coverage delta percent: not measured
- Unit test gap reason: private or DB-bound logic cannot be imported without a portal change
- Unit test risk notes: counts are whole-harness; per-slice counts not split
- Central rollup update needed: `stages/test/unit-test-metrics.md`

## Functional, Integration, And Performance Test Cases

Record executable tests generated or updated for planned slice test cases. Manual-only, deferred, blocked, and not-applicable cases should still be listed with a reason.

| Test Case ID | Category | Scenario Type | Generated Or Updated | Executed | Result | Command | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|
| `REG-0011` | functional | auth | reused-existing | yes | pass | `tests/e2e/smoke.mjs` | backbone section 13 | TC-0NN numbering assigned in 05.02 |
| `REG-0012` | functional | auth | reused-existing | yes | pass | `tests/deno/auth_test.ts` | backbone section 13 | TC-0NN numbering assigned in 05.02 |
| `performance` | performance | response-time | not-applicable | not-applicable | not-applicable | n/a | QA-DEC-013 | waived |

Test case generation summary:

- Functional test cases generated: 0 (reused CR-001 harness)
- Functional test cases updated: 0
- Integration test cases generated: 0
- Integration test cases updated: 0
- Performance test cases generated: 0
- Performance test cases updated: 0
- Test cases deferred: authenticated journeys (manual UAT)
- Test cases blocked: page-level render tests
- Central catalog update needed: `stages/test/test-case-catalog.md`

## Acceptance Criteria And UAT Evidence

Record acceptance criteria, acceptance-relevant implementation evidence, and any UAT preparation or execution evidence for this slice. Do not claim stakeholder signoff unless an actual stakeholder approval source exists.

| AC ID | Acceptance Criterion | Validation Method | Executed Or Prepared | Result | Evidence | Signoff Status | Notes |
|---|---|---|---|---|---|---|---|
| `AC-001-1` | Valid credentials open a portal | UAT scenario | prepared | not-run | manual UAT on DEV | pending | none |
| `AC-001-2` | Invalid password shows an error and no portal | UAT scenario | prepared | not-run | smoke never submits the form by design | pending | none |
| `AC-002-1` | Admin sees grouped admin navigation | UAT scenario | prepared | not-run | manual UAT on DEV | pending | none |
| `AC-002-2` | Customer sees only the three customer pages | UAT scenario | prepared | not-run | manual UAT on DEV | pending | none |
| `AC-003-1` | Tab switch does not show loading or close modals | manual verification | prepared | not-run | code review of `App.jsx` userId effect | pending | none |
| `AC-003-2` | Refresh reopens the same screen | manual verification | prepared | not-run | code review of admin.page / customer.page | pending | none |

Acceptance/UAT summary:

- Acceptance criteria evidenced: none
- Acceptance criteria passed: none
- Acceptance criteria failed: none
- Acceptance criteria deferred: AC-001-1, AC-001-2, AC-002-1, AC-002-2, AC-003-1, AC-003-2 (manual UAT on DEV)
- Acceptance criteria blocked: none
- UAT scenarios prepared: 4
- UAT scenarios executed: 0
- Stakeholder signoff status: not requested in this run
- Central acceptance/UAT matrix update needed: `stages/test/acceptance-uat-matrix.md`

## Regression Impact And Checks

Record existing behavior that may be affected by this slice and regression checks attempted, deferred, blocked, or not applicable.

| Regression ID | Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Command Or Check | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `REG-0011` | auth | Signed-out user never sees a portal; deep link shows login | frontend | smoke | `tests/e2e/smoke.mjs` | yes | pass | backbone section 13 | none |
| `REG-0012` | auth | Function guards return 401 for anonymous callers | backend | targeted | `tests/deno/auth_test.ts` | yes | pass | backbone section 13 | none |

Regression summary:

- Regression checks executed: 2
- Regression checks passed: 2
- Regression checks failed: 0 (accepted-risk defects)
- Regression checks deferred: 0
- Regression checks blocked: 0
- Existing behavior risk notes: no code changed, so no new regression risk from this run
- Central regression suite update needed: `stages/test/regression-test-suite.md`

## Security Assurance Evidence

Record security-relevant implementation evidence and any security checks attempted during implementation. `security-agent` reconciles central security assurance in `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Command Or Review | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|
| SAST | deferred | n/a | no | not-run | n/a | selection-pending |
| Secrets scanning | not applicable | n/a | not-applicable | not-applicable | n/a | no secrets in slice code |
| Dependency/SCA scanning | not applicable | covered under S00 | not-applicable | not-applicable | n/a | n/a |
| Security code review support | required | auth: guards, profile keyed on user id, RLS helper | yes | ready | `supabase/functions/_shared/auth.ts` | no new finding |

Security summary:

- Security-sensitive surfaces changed: none (no code change)
- Auth/authz impact: none changed
- Sensitive data impact: none
- Dependency changes: none
- Secrets/config changes: none; no secret values recorded
- Security checks executed: code review of slice functions; npm audit (S00 scope)
- Security checks blocked or deferred: SAST and secrets scanning (selection-pending); DEV RLS probe
- Central security summary update needed: `stages/design/architecture-hld/security-assurance-summary.md`

## Open Issues

- AC-002-1 names an "Overview" group; as-built first nav group has no label (rendered without heading).
- Missing profile row gives ErrorScreen (fix BACKFILL_PROFILES.sql), operational not code.
- DEF-004 (high, a11y critical) `src/pages/Login.jsx` show-password button has no accessible name; labels not linked; low-contrast helper text — open — accepted risk (client decision 2026-12-14)

## Downstream Notes

- Planner reconciliation: plan row `S01` stays `implemented`; no renumbering.
- Prompt librarian reconciliation: promote to `ready, drafted, implemented`; do not mark `verified` while component-validation is blocked and authenticated checks are outstanding.
- Verification guidance: Test stage reruns `npm run quality` in `adlc/qa-harness`; authenticated UAT on DEV with test recipients; visual review against SM-001.

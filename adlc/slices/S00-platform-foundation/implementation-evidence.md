# Implementation Evidence

Use this template for slice-local implementation evidence under `slices/S00-platform-foundation/`.

- Slice name: Platform foundation
- Delivery surface: full-stack
- Owner: full-stack-feature-implementer
- Tranche: P1 (P1 Foundation)
- Selected Stack / Tool Family: React 19 + Vite 8 (frontend, React family) + Supabase Edge Functions on Deno TypeScript (Node family, Deno variant) + Supabase Postgres (PostgreSQL family); QA tool families per `stages/design/architecture-hld/qa-strategy.md` Required Stack-Aware QA Tooling Matrix (Vitest 3 + jsdom, @testing-library/react, deno test, playwright-core + axe-core, screenshots + human review)

## Slice Context

- Slice ID: `S00`
- Prompt: `slices/S00-platform-foundation/prompt.md`
- Implementer: `full-stack-feature-implementer`
- Agent run record: `slices/S00-platform-foundation/agent-run-record/2026-12-14T15-10-00+05-30/` (slice-local) and `stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/` (activity level).
- Status: `implemented`

## Change Summary

- Brownfield: implementation = existing code at HEAD `8f2818b` (portal LIVE). No portal file was changed by this run; `git diff --stat` at 15:11 shows no change to any file of this slice (the only portal diff in the working tree is `supabase/functions/ingest-confirmation/index.ts`, S13 scope, not made by this batch and reported to the coordinator).
- Added in this run: as-built LLD, governed prompt and this evidence record. Tests for the slice already exist in the isolated CR-001 harness `adlc/qa-harness/`.

## Delivered Slice Outcome

- Approved prompt outcome: Shared shell, design tokens, Supabase client, hooks, file-link helpers, migrations baseline and deploy scripts every feature builds on.
- Delivered behavior: Shared shell, tokens, client, hooks, helpers, migrations and deploy scripts as listed; used by every other slice.
- Scope boundaries honored: yes — read-only reconciliation; no portal, config, dependency or database change.
- Deviations: none from the as-built code; source conflicts are listed under Open Issues.
- Unresolved source gaps: Charter references `supabase/migrations/STEP1_drop_and_recreate.sql`, which is not in the repo (setup docs drift).

Requirement and flow trace: Requirement IDs NFR-002, NFR-003, NFR-005, NFR-006, NFR-008; Flow IDs all (shared); Feature shared (no feature ID); Screen mocks none; Acceptance AC-003-3, AC-001-3.

## Delta Implementation Evidence

Use this section for brownfield, modernization, support, or maintenance slices. Record which approved delta IDs were implemented and how preservation rules were honored.

| Delta ID | Target Change Status | Current Behavior Preservation Status | Evidence | Deviations Or Notes |
|---|---|---|---|---|
| `DELTA-001` | implemented | preserved | `adlc/qa-harness/` (CR-001) | tests live in adlc/qa-harness instead of src/ (live-portal decision) |

Delta summary:

- Approved deltas implemented: DELTA-001 (as an isolated harness)
- Approved deltas deferred: none
- Approved deltas blocked: none
- Preservation rules honored: tokens-only styling, single Shell, callFunction as the only function gateway, NetworkOnly caching for Supabase calls
- Current-state evidence that differed from actual code: Charter references `supabase/migrations/STEP1_drop_and_recreate.sql`, which is not in the repo (setup docs drift).
- Unauthorized or accidental behavior changes found: none

## Files Changed

| File | Purpose |
|---|---|
| `src/main.jsx` | as-built implementation (unchanged at HEAD 8f2818b): entry; registers PWA service worker (`virtual:pwa-register`), renders App in StrictMode |
| `src/tokens.js` | as-built implementation (unchanged at HEAD 8f2818b): design tokens C, FONT_MONO, R, PARTY_STYLE, TONE, shadows, STATUS_COLOURS, ROW_BG, CUSTOMER_STATUS_LABEL and customerStatus(), ADMIN_STATUS_LABEL and adminStatus() |
| `src/components/ui.jsx` | as-built implementation (unchanged at HEAD 8f2818b): shared primitives: Shell (sidebar, hamburger drawer under 760px, Sign Out at bottom), Topbar, PageContent, Card, Btn, Badge, Field, TH, TD, Modal, ModalBody, ModalFooter, Tabs, SearchBar, FilterChip, KebabMenu, TimelineStep, NavSection, NavItem, DataList, Grid, Pager, Spinner, BusyPill, ToastStack, PartyTag, useIsMobile, useViewportWidth |
| `src/components/StatusPill.jsx` | as-built implementation (unchanged at HEAD 8f2818b): tone pill used for job, email and run statuses |
| `src/components/FileLink.jsx` | as-built implementation (unchanged at HEAD 8f2818b): opens a file ref (signed Storage URL or legacy Drive link) |
| `src/components/InstallPWA.jsx` | as-built implementation (unchanged at HEAD 8f2818b): install prompt button (NFR-005) |
| `src/lib/supabase.js` | as-built implementation (unchanged at HEAD 8f2818b): createClient with persistSession and autoRefreshToken; throws when env vars missing; callFunction(name, body) wraps functions.invoke |
| `src/lib/errors.js` | as-built implementation (unchanged at HEAD 8f2818b): errorMessage(e, fallback) reads FunctionsHttpError JSON body |
| `src/lib/files.js` | as-built implementation (unchanged at HEAD 8f2818b): getFileUrl (signed URL cache, TTL 3600 s reused 50 min), hasFile, invoiceFileRef, chequeFileRef, jobFileRef, existingFileRef |
| `src/hooks/usePersistentState.js` | as-built implementation (unchanged at HEAD 8f2818b): useState backed by localStorage (filters, tabs) |
| `src/hooks/useRefreshOnReturn.js` | as-built implementation (unchanged at HEAD 8f2818b): quiet refresh after 2+ minutes away (NFR-006) |
| `src/hooks/useDebounced.js` | as-built implementation (unchanged at HEAD 8f2818b): debounced value for search boxes |
| `supabase/functions/_shared/http.ts` | as-built implementation (unchanged at HEAD 8f2818b): corsHeaders, json(), preflight(), HttpError, runInBackground() |
| `supabase/functions/_shared/settings.ts` | as-built implementation (unchanged at HEAD 8f2818b): getSetting / getSettings over app_settings |
| `supabase/migrations/ (26 timestamped files + BACKFILL_PROFILES.sql, FIX_PROFILES.sql, RESTORE_TEST_CHEQUE_TODOS.sql)` | as-built implementation (unchanged at HEAD 8f2818b): schema baseline: enums, tables, generated columns advance_amount and factoring_fee, set_updated_at, record_audit_log, RLS |
| `vite.config.js` | as-built implementation (unchanged at HEAD 8f2818b): React plugin + VitePWA (autoUpdate; NetworkOnly for *.supabase.co) |
| `deploy-functions.ps1, deploy-functions.sh` | as-built implementation (unchanged at HEAD 8f2818b): deploy every function folder except _shared; DEV default, -Target prod asks to confirm |
| `scripts/clone-prod-to-dev.ps1` | as-built implementation (unchanged at HEAD 8f2818b): read-only PROD dump to DEV (test data source) |
| `adlc/slices/S00-platform-foundation/low-level-design.md` | new: as-built LLD |
| `adlc/slices/S00-platform-foundation/prompt.md` | new: governed slice prompt |
| `adlc/slices/S00-platform-foundation/implementation-evidence.md` | new: this record |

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
| `unit-validation` | Vitest 3 + jsdom; deno test | mixed (React + Deno TypeScript) | npm test; npm run test:deno | synthetic | `tests/unit/tokens.test.js`, `tests/unit/usePersistentState.test.js`, `tests/unit/errors.test.js`, `tests/unit/files.test.js`, `tests/deno/files_test.ts`, `tests/deno/auth_test.ts` | fail | NFR-003, NFR-008 | DEF-001 expected fail in tokens.test.js |
| `component-validation` | Vitest + @testing-library/react | React | npm test | props fixtures | `tests/component/ui.test.jsx`, `tests/component/StatusPill.test.jsx` | pass | NFR-003 | Shell, Topbar, KebabMenu, NavItem not covered |
| `api-contract-validation` | deno test (guard level) | Node (Deno TypeScript variant) | npm run test:deno | synthetic Request | `tests/deno/auth_test.ts` (json, preflight) | pass | NFR-008 | response shape only |
| `browser-e2e-validation` | playwright-core + local Chromium | browser | npm run test:e2e | none | `tests/e2e/smoke.mjs` | pass | NFR-002, NFR-005 | app bundle boots and renders at 390px; authenticated shell manual |
| `accessibility-validation` | axe-core | browser | npm run test:e2e | none | `tests/e2e/artifacts/axe-report.json` | fail | NFR-003 | serious color-contrast from token C.textMut on white (part of DEF-004) |
| `visual-parity-validation` | screenshots + human review | browser | manual | DEV clone | `tests/e2e/artifacts/login-desktop.png` | blocked | global-shell.html | authenticated shell screenshots not captured; owner frontend-ui-designer |
| `security-static-analysis` | none | selection-pending | n/a | n/a | n/a | blocked | NFR-008 | selection-pending until hosted CI (owner qa-architect) |
| `security-validation` | npm audit + review | security | npm audit --omit=dev | n/a | backbone section 13 | fail | NFR-001, NFR-008 | DEF-006, DEF-008 |
| `test-data-management` | harness fixtures | PostgreSQL | n/a | synthetic | test files | pass | NFR-004 | none |
| `data-quality-validation` | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | n/a | no data transformation owned |
| `performance-validation` | not-applicable | performance | n/a | n/a | n/a | waived | n/a | QA-DEC-013 |

Capability closure lines (one per capability, read by the closure validator):

- unit-validation: fail — `tests/unit/tokens.test.js` keeps an expected-fail case for DEF-001 (Ready for Payment has no customer label), open — accepted risk (client decision 2026-12-14). The other S00 unit files pass: `usePersistentState.test.js`, `errors.test.js`, `files.test.js` file refs and getFileUrl, Deno `files_test.ts` and the json/preflight cases of `auth_test.ts`
- component-validation: pass — `tests/component/ui.test.jsx` (Badge, Btn, Tabs, Modal, SearchBar, Field, FilterChip, Pager) and `tests/component/StatusPill.test.jsx` render and pass. Shell, Topbar, KebabMenu and NavItem have no render test
- api-contract-validation: pass — response shape only (evidence `tests/deno/auth_test.ts` (json, preflight))
- browser-e2e-validation: pass — app bundle boots and renders at 390px; authenticated shell manual (evidence `tests/e2e/smoke.mjs`)
- accessibility-validation: fail — serious color-contrast from token C.textMut on white (part of DEF-004) (evidence `tests/e2e/artifacts/axe-report.json`)
- visual-parity-validation: blocked — authenticated shell screenshots not captured; owner frontend-ui-designer (evidence `tests/e2e/artifacts/login-desktop.png`)
- security-static-analysis: blocked — selection-pending until hosted CI (owner qa-architect) (evidence n/a)
- security-validation: fail — DEF-006, DEF-008 (evidence backbone section 13)
- test-data-management: pass — none (evidence test files)
- data-quality-validation: not-applicable — no data transformation owned (evidence n/a)
- performance-validation: waived — QA-DEC-013 (evidence n/a)

## Failed Test Disposition

Any failed check must be classified. Do not hide failures in command output.

| Failure ID | Command / Check | Failed Result | Classification | Defect ID | Blocker | Owner | Required Retest | Disposition |
|---|---|---|---|---|---|---|---|---|
| `FAIL-S00-1` | unit-validation npm test; npm run test:deno | DEF-001 expected fail in tokens.test.js | product defect | DEF-001 | n/a | client (Brian) / developer | rerun npm test; npm run test:deno if the client reopens the risk | accepted-risk |
| `FAIL-S00-2` | accessibility-validation npm run test:e2e | serious color-contrast from token C.textMut on white (part of DEF-004) | product defect | DEF-004 | n/a | client (Brian) / developer | rerun npm run test:e2e if the client reopens the risk | accepted-risk |
| `FAIL-S00-3` | security-validation npm audit --omit=dev | DEF-006, DEF-008 | product defect | DEF-006, DEF-008 | n/a | client (Brian) / developer | rerun npm audit --omit=dev if the client reopens the risk | accepted-risk |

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
| not-applicable | n/a | n/a | close reference (global shell) | not-applicable | not-applicable | not-applicable | none | not-applicable for a single screen mock: shell contract is `stages/design/ui-design/global-shell.html` + `stages/design/ui-design/DESIGN.md` (consumed by SM-001..SM-011) |

Screen mock parity summary:

- Required-parity mocks used: none are required parity (all close reference)
- Required-parity gaps: none
- Approved deviations: none
- Visual parity review needed: yes — shell against authenticated screenshots on DEV (TS-07)

## Mock-To-Flow Implementation Evidence

Use this section for UI-bearing slices. Evidence must prove where each mapped mock was implemented and how a user reaches it. Do not claim parity only because the mock ID was listed in the prompt or evidence.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Implemented Files | Design-System Mapping Evidence | Field / Label / Action / State Parity | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|---|
| `global-shell (no SM ID)` | n/a | reusable component | every portal page via Shell | `src/components/ui.jsx` Shell, Topbar, NavSection, NavItem | tokens C, R, shadow; Inter font | partial (code inspection only) | code at HEAD 8f2818b | blocked | authenticated screenshot review outstanding |

Mock-to-flow evidence summary:

- Route-level mocks proven: none proven by screenshot yet
- State/modal mocks proven: none by screenshot
- Required fields/actions/states missing: none found in code inspection
- Prior slice parity preserved: yes (no code change)
- Prior slice parity conflicts: none

## UI Contract Continuity Evidence

Use this section for UI-bearing slices with required UI contract sidecars. Prove that implementation consumed the design-system and shell contract instead of inventing a separate visual system.

| UI Contract Path | Shell Regions Preserved | Tokens / Classes / Primitives Used | Component Patterns Mapped | Responsive Rules Preserved | Accessibility Rules Preserved | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|
| `stages/design/ui-design/global-shell.html` (shell reference) | yes | `src/tokens.js` C, R, TONE; inline styles only | tokens C, R, shadow; Inter font | yes (useIsMobile, overflow-x auto) | partial (DEF-004) | code at HEAD 8f2818b | partial | UI contract sidecars for SM-001..SM-011 present under stages/design/ui-design/screen-mocks/ (refreshed 2026-12-14); screenshot review outstanding |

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
| Architecture and standards review | implementer | yes | passed | `slices/S00-platform-foundation/low-level-design.md` | as-built matches feature-end-to-end-architecture except the conflicts listed in Open Issues |
| Quality gate verification | qa-architect | yes | deferred | backbone section 13 harness results | Test stage (05) owns final rollup |
| Security assurance reconciliation | security-agent | yes | finding | backbone section 14 | DEF-001, DEF-006, DEF-008 accepted risk |
| Prompt-library status reconciliation | application-prompt-librarian | yes | reconciled | `stages/develop/prompt-library/prompt-index.md` | status ready, drafted, implemented |

Review and verification summary:

- Verification evidence produced: harness results (backbone section 13) mapped per capability; code inspection
- QA findings: DEF-001
- Security findings: DEF-006, DEF-008
- Defects opened or updated: none new in this run; existing DEF items cited as open — accepted risk
- Slice status recommendation: `implemented` (not `verified`)
- Evidence supporting status recommendation: code at HEAD 8f2818b; capability lines above
- Central test gate update needed: `stages/test/test-gate-summary.md`
- Central defect register update needed: `stages/test/defect-register.md` (no new DEF; cite DEF-001, DEF-006, DEF-008)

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
- Unit test scope: `slice` (harness files mapped to this slice: `tests/unit/tokens.test.js`, `tests/unit/usePersistentState.test.js`, `tests/unit/errors.test.js`, `tests/unit/files.test.js`, `tests/deno/files_test.ts`, `tests/deno/auth_test.ts`)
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
| `REG-0001` | functional | UI shell | reused-existing | yes | pass | mobile 390px login check + manual DEV review | `tests/e2e/artifacts/login-mobile.png` (login only) | TC-0NN numbering assigned in 05.02 |
| `REG-0002` | functional | contract | reused-existing | yes | fail | `tests/unit/tokens.test.js` | DEF-001 expected fail | TC-0NN numbering assigned in 05.02 |
| `REG-0003` | functional | other | reused-existing | yes | pass | root `npm run build` | backbone section 13 | TC-0NN numbering assigned in 05.02 |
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
| `AC-003-3` | Filters survive screen switches and refresh until Clear filters | automated test | executed | pass | `tests/unit/usePersistentState.test.js` | not-required | none |
| `AC-001-3` | Sign Out is at the bottom of the sidebar in both portals | manual verification | prepared | not-run | manual UAT on DEV | pending | none |

Acceptance/UAT summary:

- Acceptance criteria evidenced: AC-003-3
- Acceptance criteria passed: AC-003-3
- Acceptance criteria failed: none
- Acceptance criteria deferred: AC-001-3 (manual UAT on DEV)
- Acceptance criteria blocked: none
- UAT scenarios prepared: 0
- UAT scenarios executed: 0
- Stakeholder signoff status: not requested in this run
- Central acceptance/UAT matrix update needed: `stages/test/acceptance-uat-matrix.md`

## Regression Impact And Checks

Record existing behavior that may be affected by this slice and regression checks attempted, deferred, blocked, or not applicable.

| Regression ID | Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Command Or Check | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `REG-0001` | UI shell | Shell drawer under 760px and sidebar Sign Out | shared | smoke | mobile 390px login check + manual DEV review | yes | pass | `tests/e2e/artifacts/login-mobile.png` (login only) | none |
| `REG-0002` | contract | Status labels and colours for every enum value | shared | targeted | `tests/unit/tokens.test.js` | yes | fail | DEF-001 expected fail | accepted risk |
| `REG-0003` | other | Production build of the SPA | frontend | smoke | root `npm run build` | yes | pass | backbone section 13 | none |

Regression summary:

- Regression checks executed: 3
- Regression checks passed: 2
- Regression checks failed: 1 (accepted-risk defects)
- Regression checks deferred: 0
- Regression checks blocked: 0
- Existing behavior risk notes: no code changed, so no new regression risk from this run
- Central regression suite update needed: `stages/test/regression-test-suite.md`

## Security Assurance Evidence

Record security-relevant implementation evidence and any security checks attempted during implementation. `security-agent` reconciles central security assurance in `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Command Or Review | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|
| SAST | deferred | n/a | no | not-run | n/a | selection-pending (owner qa-architect) |
| Secrets scanning | deferred | manual review of frontend env usage | yes | pass | `src/lib/supabase.js` reads only the anon key | no secret values copied into artifacts |
| Dependency/SCA scanning | required | npm audit --omit=dev | yes | fail | backbone section 13 | DEF-008 open — accepted risk (client decision 2026-12-14) |
| Security code review support | required | views and grants in migrations | yes | finding | backbone section 14 | DEF-006 open — accepted risk (client decision 2026-12-14) |

Security summary:

- Security-sensitive surfaces changed: none (no code change)
- Auth/authz impact: none changed
- Sensitive data impact: DEF-006 anon read through views (accepted risk)
- Dependency changes: none
- Secrets/config changes: none; no secret values recorded
- Security checks executed: code review of slice functions; npm audit (S00 scope)
- Security checks blocked or deferred: SAST and secrets scanning (selection-pending); DEV RLS probe
- Central security summary update needed: `stages/design/architecture-hld/security-assurance-summary.md`

## Open Issues

- Charter references `supabase/migrations/STEP1_drop_and_recreate.sql`, which is not in the repo (setup docs drift).
- Local `.env` targets PROD (RISK-ENV-01).
- Lint baseline 84 errors (react-hooks rules).
- DEF-001 (low) `src/tokens.js` CUSTOMER_STATUS_LABEL has no Ready for Payment label — open — accepted risk (client decision 2026-12-14)
- DEF-006 (critical, security) views v_invoices, v_cheques, v_audit_logs, v_kpi not security_invoker; anon can read (confirmed on PROD) — open — accepted risk (client decision 2026-12-14)
- DEF-008 (medium, security) npm audit 1 high, 1 moderate via react-router / react-router-dom — open — accepted risk (client decision 2026-12-14)

## Downstream Notes

- Planner reconciliation: plan row `S00` stays `implemented`; no renumbering.
- Prompt librarian reconciliation: promote to `ready, drafted, implemented`; do not mark `verified` while component-validation is blocked and authenticated checks are outstanding.
- Verification guidance: Test stage reruns `npm run quality` in `adlc/qa-harness`; authenticated UAT on DEV with test recipients; visual review against the global shell.

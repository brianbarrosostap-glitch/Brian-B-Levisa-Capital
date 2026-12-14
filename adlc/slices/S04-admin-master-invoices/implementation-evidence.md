# Implementation Evidence

Use this template for slice-local implementation evidence under `slices/S04-admin-master-invoices/`.

- Slice name: Admin Master invoice management
- Delivery surface: full-stack
- Owner: full-stack-feature-implementer
- Tranche: P3 (P3 Admin operations)
- Selected Stack / Tool Family: React 19 + Vite 8 (frontend, React family) + Supabase Edge Functions on Deno TypeScript (Node family, Deno variant) + Supabase Postgres (PostgreSQL family); QA tool families per `stages/design/architecture-hld/qa-strategy.md` Required Stack-Aware QA Tooling Matrix (Vitest 3 + jsdom, @testing-library/react, deno test, playwright-core + axe-core, screenshots + human review)

## Slice Context

- Slice ID: `S04`
- Prompt: `slices/S04-admin-master-invoices/prompt.md`
- Implementer: `full-stack-feature-implementer`
- Agent run record: `slices/S04-admin-master-invoices/agent-run-record/2026-12-14T15-10-00+05-30/` (slice-local) and `stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/` (activity level).
- Status: `implemented`

## Change Summary

- Brownfield: implementation = existing code at HEAD `8f2818b` (portal LIVE). No portal file was changed by this run; `git diff --stat` at 15:11 shows no change to any file of this slice (the only portal diff in the working tree is `supabase/functions/ingest-confirmation/index.ts`, S13 scope, not made by this batch and reported to the coordinator).
- Added in this run: as-built LLD, governed prompt and this evidence record. Tests for the slice already exist in the isolated CR-001 harness `adlc/qa-harness/`.

## Delivered Slice Outcome

- Approved prompt outcome: Admin finds any invoice (invoice, PO, ADV, cheque number), opens its detail and timeline, changes status, sends to Ryder and bulk-deletes with archive.
- Delivered behavior: Master search and filters, ADV summary, detail modal with timeline, manual status actions with follow-up emails, send to Ryder, archive-first bulk delete.
- Scope boundaries honored: yes — read-only reconciliation; no portal, config, dependency or database change.
- Deviations: none from the as-built code; source conflicts are listed under Open Issues.
- Unresolved source gaps: `set_status` lets an admin move to any status (manual override by design).

Requirement and flow trace: Requirement IDs REQ-013, REQ-014, REQ-015, REQ-016, REQ-017; Flow IDs FLOW-008; Feature F04; Screen mocks SM-003, SM-004; Acceptance AC-013-1, AC-013-3, AC-014-1, AC-015-1, AC-015-3, AC-015-4, AC-016-2, AC-017-1.

## Delta Implementation Evidence

Use this section for brownfield, modernization, support, or maintenance slices. Record which approved delta IDs were implemented and how preservation rules were honored.

| Delta ID | Target Change Status | Current Behavior Preservation Status | Evidence | Deviations Or Notes |
|---|---|---|---|---|
| `DELTA-001` | implemented | preserved | `adlc/qa-harness/` (CR-001) | tests live in adlc/qa-harness instead of src/ (live-portal decision) |
| `DELTA-003` | deferred | preserved | none | proposed by design; not changed in this run |

Delta summary:

- Approved deltas implemented: DELTA-001 (as an isolated harness)
- Approved deltas deferred: DELTA-003
- Approved deltas blocked: none
- Preservation rules honored: ADV search ignores the Status filter; Mark Advance Paid never jumps to Paid; archive before delete
- Current-state evidence that differed from actual code: `set_status` lets an admin move to any status (manual override by design).
- Unauthorized or accidental behavior changes found: none

## Files Changed

| File | Purpose |
|---|---|
| `src/pages/admin/Master.jsx` | as-built implementation (unchanged at HEAD 8f2818b): invoice table: persisted tab/search/status/pageSize (admin.master.*), ADV search (ADV-N or bare number), cheque-number search via cheques + cheque_invoices, STATUS_GROUPS, ADV summary bar, server paging and counts, StatusActionModal, DeleteInvoicesModal, legacy BatchModal (approve-batch), row quick actions with BusyPill and ToastStack, admin upload |
| `src/pages/admin/InvoiceDetailModal.jsx` | as-built implementation (unchanged at HEAD 8f2818b): reads invoices, invoice_timeline, cheque_invoices, audit_logs; timeline steps; PO, ADV, confirmations; FileLink invoice and cheque; status action via mark-invoice-status |
| `src/lib/masterFilters.js` | as-built implementation (unchanged at HEAD 8f2818b): STATUS_GROUPS (seven groups incl. Overdue with Ryder), presetMasterFilters |
| `supabase/functions/mark-invoice-status/index.ts` | as-built implementation (unchanged at HEAD 8f2818b): admin only; actions set_status, mark_advance_paid, mark_ryder_paid, mark_paid_override, resubmit, set_void; timestamps; Acknowledged sets due date +60 days; optional timeline note; audit row; queues RZR paid email or Ryder resubmission |
| `supabase/functions/send-to-ryder/index.ts` | as-built implementation (unchanged at HEAD 8f2818b): admin only; at most 25; SENDABLE Advance Paid, Submitted to Ryder, Resubmitted; one queued email per invoice; returns queued and skipped |
| `supabase/functions/admin-delete-invoices/index.ts` | as-built implementation (unchanged at HEAD 8f2818b): admin only; at most 200 UUIDs; archive to deleted_invoices then delete, undo archive on failure; audit rows; returns deleted and failed |
| `supabase/functions/_shared/ryder.ts` | as-built implementation (unchanged at HEAD 8f2818b): queueRyderSubmission, queueAdvancePaidEmail |
| `supabase/migrations/20261013000001_advance_number.sql` | as-built implementation (unchanged at HEAD 8f2818b): advance_number_seq, batches/invoices.advance_number, trigger assign_advance_number |
| `adlc/slices/S04-admin-master-invoices/low-level-design.md` | new: as-built LLD |
| `adlc/slices/S04-admin-master-invoices/prompt.md` | new: governed slice prompt |
| `adlc/slices/S04-admin-master-invoices/implementation-evidence.md` | new: this record |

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
| `unit-validation` | Vitest 3 + jsdom; deno test | mixed (React + Deno TypeScript) | npm test; npm run test:deno | synthetic | `tests/unit/masterFilters.test.js`, `tests/unit/tokens.test.js` (adminStatus), `tests/deno/templates_test.ts` | pass | REQ-013, REQ-015, FLOW-008 | ADV search parsing is private inside Master.jsx |
| `component-validation` | Vitest + @testing-library/react | React | none | n/a | none | blocked | REQ-013, REQ-014, SM-003, SM-004 | no render test of Master or InvoiceDetailModal |
| `api-contract-validation` | deno test (guard level) | Node (Deno TypeScript variant) | none | n/a | none | blocked | REQ-015, REQ-016 | handlers inline; S01 guard tests do not count for these endpoints |
| `browser-e2e-validation` | playwright-core | browser | manual UAT | DEV clone | UAT notes (not yet recorded) | blocked | FLOW-008 | authenticated, live email |
| `accessibility-validation` | axe-core | browser | none | n/a | none | blocked | SM-003, SM-004 | authenticated screens |
| `visual-parity-validation` | screenshots + human review | browser | manual | DEV clone | none | blocked | SM-003, SM-004 | no authenticated screenshot captured |
| `security-static-analysis` | none | selection-pending | n/a | n/a | n/a | blocked | NFR-001 | selection-pending |
| `security-validation` | code review | security | review | n/a | function sources | fail | NFR-001, NFR-007 | admin guards present; DEF-006 open — accepted risk (client decision 2026-12-14) |
| `test-data-management` | harness fixtures | PostgreSQL | n/a | synthetic | test files | pass | NFR-004 | none |
| `data-quality-validation` | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | n/a | none |
| `performance-validation` | not-applicable | performance | n/a | n/a | n/a | waived | n/a | QA-DEC-013 |

Capability closure lines (one per capability, read by the closure validator):

- unit-validation: pass — `tests/unit/masterFilters.test.js` (STATUS_GROUPS, presetMasterFilters), the adminStatus cases of `tests/unit/tokens.test.js` and `tests/deno/templates_test.ts` (ryderSubmissionEmail, advancePaidEmail) pass. ADV-search parsing and query building are private inside `Master.jsx`
- component-validation: blocked — no render test of `Master.jsx` or `InvoiceDetailModal.jsx` exists; S00 primitive tests are not counted here (owner qa-automation-engineer, retest path TS-02)
- api-contract-validation: blocked — handlers inline; S01 guard tests do not count for these endpoints (evidence none)
- browser-e2e-validation: blocked — authenticated, live email (evidence UAT notes (not yet recorded))
- accessibility-validation: blocked — authenticated screens (evidence none)
- visual-parity-validation: blocked — no authenticated screenshot captured (evidence none)
- security-static-analysis: blocked — selection-pending (evidence n/a)
- security-validation: fail — admin guards present; DEF-006 open — accepted risk (client decision 2026-12-14) (evidence function sources)
- test-data-management: pass — none (evidence test files)
- data-quality-validation: not-applicable — none (evidence n/a)
- performance-validation: waived — QA-DEC-013 (evidence n/a)

## Failed Test Disposition

Any failed check must be classified. Do not hide failures in command output.

| Failure ID | Command / Check | Failed Result | Classification | Defect ID | Blocker | Owner | Required Retest | Disposition |
|---|---|---|---|---|---|---|---|---|
| `FAIL-S04-1` | security-validation review | admin guards present; DEF-006 open — accepted risk (client decision 2026-12-14) | product defect | DEF-006 | n/a | client (Brian) / developer | rerun review if the client reopens the risk | accepted-risk |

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
| `SM-003` | `stages/design/ui-design/screen-mocks/SM-003-admin-master.html` | `stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md` | close reference | yes (mock reconstructed from this code) | reference (sidecar present at the UI Contract Path, produced by 02.08; status refreshed 2026-12-14) | blocked (no authenticated screenshot) | none | no authenticated screenshot yet; manual review on DEV owned by frontend-ui-designer |
| `SM-004` | `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.html` | `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md` | close reference | yes (mock reconstructed from this code) | reference (sidecar present at the UI Contract Path, produced by 02.08; status refreshed 2026-12-14) | blocked (no authenticated screenshot) | none | no authenticated screenshot yet; manual review on DEV owned by frontend-ui-designer |

Screen mock parity summary:

- Required-parity mocks used: none are required parity (all close reference)
- Required-parity gaps: none
- Approved deviations: none
- Visual parity review needed: yes — SM-003, SM-004 against authenticated screenshots on DEV (TS-07)

## Mock-To-Flow Implementation Evidence

Use this section for UI-bearing slices. Evidence must prove where each mapped mock was implemented and how a user reaches it. Do not claim parity only because the mock ID was listed in the prompt or evidence.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Implemented Files | Design-System Mapping Evidence | Field / Label / Action / State Parity | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|---|
| `SM-003` | `stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md` | route screen | admin page key `master` | `Master.jsx` | Card, SearchBar, FilterChip, Tabs, KebabMenu, Pager, Badge, BusyPill, ToastStack | partial (code inspection only) | code at HEAD 8f2818b | blocked | authenticated screenshot review outstanding |
| `SM-004` | `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md` | modal/dialog | row click on Master (or Dashboard drill-down) | `InvoiceDetailModal.jsx` | Modal, TimelineStep, Field, Badge, FileLink | partial (code inspection only) | code at HEAD 8f2818b | blocked | authenticated screenshot review outstanding |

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
| `stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md` | yes | `src/tokens.js` C, R, TONE; inline styles only | Card, SearchBar, FilterChip, Tabs, KebabMenu, Pager, Badge, BusyPill, ToastStack | yes (useIsMobile, overflow-x auto) | partial (not audited) | code at HEAD 8f2818b | partial | sidecar present (produced by 02.08; refreshed 2026-12-14); screenshot review outstanding |
| `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md` | yes | `src/tokens.js` C, R, TONE; inline styles only | Card, SearchBar, FilterChip, Tabs, KebabMenu, Pager, Badge, BusyPill, ToastStack | yes (useIsMobile, overflow-x auto) | partial (not audited) | code at HEAD 8f2818b | partial | sidecar present (produced by 02.08; refreshed 2026-12-14); screenshot review outstanding |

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
| Architecture and standards review | implementer | yes | passed | `slices/S04-admin-master-invoices/low-level-design.md` | as-built matches feature-end-to-end-architecture except the conflicts listed in Open Issues |
| Quality gate verification | qa-architect | yes | deferred | backbone section 13 harness results | Test stage (05) owns final rollup |
| Security assurance reconciliation | security-agent | yes | finding | backbone section 14 | DEF-006 accepted risk |
| Prompt-library status reconciliation | application-prompt-librarian | yes | reconciled | `stages/develop/prompt-library/prompt-index.md` | status ready, drafted, implemented |

Review and verification summary:

- Verification evidence produced: harness results (backbone section 13) mapped per capability; code inspection
- QA findings: none beyond baseline lint
- Security findings: DEF-006
- Defects opened or updated: none new in this run; existing DEF items cited as open — accepted risk
- Slice status recommendation: `implemented` (not `verified`)
- Evidence supporting status recommendation: code at HEAD 8f2818b; capability lines above
- Central test gate update needed: `stages/test/test-gate-summary.md`
- Central defect register update needed: `stages/test/defect-register.md` (no new DEF; cite DEF-006)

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
| functional | playwright-core + Chromium 1234 | browser | `npm run test:e2e` | local | browser | n/a | not-required | local | missing-credentials | backbone section 13 |
| accessibility | axe-core 4.14.1 | browser | `npm run test:e2e` | local | browser | n/a | not-required | local | missing-credentials | backbone section 13 |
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
- Unit test scope: `slice` (harness files mapped to this slice: `tests/unit/masterFilters.test.js`, `tests/unit/tokens.test.js` (adminStatus), `tests/deno/templates_test.ts`)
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
| `REG-0041` | functional | contract | reused-existing | yes | pass | `tests/unit/masterFilters.test.js` | backbone section 13 | TC-0NN numbering assigned in 05.02 |
| `REG-0042` | functional | contract | reused-existing | yes | pass | `tests/deno/templates_test.ts` | backbone section 13 | TC-0NN numbering assigned in 05.02 |
| `REG-0043` | integration | flow | manual-only | no | not-run | manual UAT on DEV | live data side effects | TC-0NN numbering assigned in 05.02 |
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
| `AC-013-1` | ADV-12 lists exactly that advance with totals | UAT scenario | prepared | not-run | manual UAT on DEV | pending | none |
| `AC-013-3` | Overdue with Ryder lists Acknowledged past due | automated test | executed | pass | `tests/unit/masterFilters.test.js` | not-required | none |
| `AC-014-1` | One timeline entry per status change | UAT scenario | prepared | not-run | manual UAT on DEV | pending | none |
| `AC-015-1` | Advance Paid only, RZR paid email queued | UAT scenario | prepared | not-run | code + `tests/deno/templates_test.ts` advancePaidEmail | pending | none |
| `AC-015-3` | Max 25, SENDABLE statuses, one email each | manual verification | prepared | not-run | code: MAX and SENDABLE | pending | none |
| `AC-015-4` | Non-admin callers rejected | manual verification | prepared | not-run | code review; live probe on DEV | pending | none |
| `AC-016-2` | More than 200 ids rejected | manual verification | prepared | not-run | code: MAX_PER_CALL | pending | none |
| `AC-017-1` | Batch invoices share one ADV number | UAT scenario | prepared | not-run | DB trigger; manual on DEV | pending | none |

Acceptance/UAT summary:

- Acceptance criteria evidenced: AC-013-3
- Acceptance criteria passed: AC-013-3
- Acceptance criteria failed: none
- Acceptance criteria deferred: AC-013-1, AC-014-1, AC-015-1, AC-015-3, AC-015-4, AC-016-2, AC-017-1 (manual UAT on DEV)
- Acceptance criteria blocked: none
- UAT scenarios prepared: 4
- UAT scenarios executed: 0
- Stakeholder signoff status: not requested in this run
- Central acceptance/UAT matrix update needed: `stages/test/acceptance-uat-matrix.md`

## Regression Impact And Checks

Record existing behavior that may be affected by this slice and regression checks attempted, deferred, blocked, or not applicable.

| Regression ID | Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Command Or Check | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `REG-0041` | contract | Status group filters | frontend | targeted | `tests/unit/masterFilters.test.js` | yes | pass | backbone section 13 | none |
| `REG-0042` | contract | Ryder and RZR email wording | backend | targeted | `tests/deno/templates_test.ts` | yes | pass | backbone section 13 | none |
| `REG-0043` | flow | Manual status actions and bulk delete | full-stack | release-regression | manual UAT on DEV | no | not-run | live data side effects | none |

Regression summary:

- Regression checks executed: 2
- Regression checks passed: 2
- Regression checks failed: 0 (accepted-risk defects)
- Regression checks deferred: 1
- Regression checks blocked: 0
- Existing behavior risk notes: no code changed, so no new regression risk from this run
- Central regression suite update needed: `stages/test/regression-test-suite.md`

## Security Assurance Evidence

Record security-relevant implementation evidence and any security checks attempted during implementation. `security-agent` reconciles central security assurance in `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Command Or Review | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|
| SAST | deferred | n/a | no | not-run | n/a | selection-pending |
| Secrets scanning | not applicable | n/a | not-applicable | not-applicable | n/a | n/a |
| Dependency/SCA scanning | not applicable | covered under S00 | not-applicable | not-applicable | n/a | n/a |
| Security code review support | required | authorization: admin-only functions, audit trail | yes | finding | backbone section 14 | DEF-006 open — accepted risk (client decision 2026-12-14) |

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

- `set_status` lets an admin move to any status (manual override by design).
- DELTA-003: delete cascades into `ryder_submissions`, which has no repo migration.
- DEF-006 (critical, security) views v_invoices, v_cheques, v_audit_logs, v_kpi not security_invoker; anon can read (confirmed on PROD) — open — accepted risk (client decision 2026-12-14)

## Downstream Notes

- Planner reconciliation: plan row `S04` stays `implemented`; no renumbering.
- Prompt librarian reconciliation: promote to `ready, drafted, implemented`; do not mark `verified` while component-validation is blocked and authenticated checks are outstanding.
- Verification guidance: Test stage reruns `npm run quality` in `adlc/qa-harness`; authenticated UAT on DEV with test recipients; visual review against SM-003, SM-004.

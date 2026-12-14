# Implementation Evidence

Use this template for slice-local implementation evidence under `slices/S03-customer-advance-request/`.

- Slice name: Customer advance request
- Delivery surface: full-stack
- Owner: full-stack-feature-implementer
- Tranche: P2 (P2 Customer intake and advance)
- Selected Stack / Tool Family: React 19 + Vite 8 (frontend, React family) + Supabase Edge Functions on Deno TypeScript (Node family, Deno variant) + Supabase Postgres (PostgreSQL family); QA tool families per `stages/design/architecture-hld/qa-strategy.md` Required Stack-Aware QA Tooling Matrix (Vitest 3 + jsdom, @testing-library/react, deno test, playwright-core + axe-core, screenshots + human review)

## Slice Context

- Slice ID: `S03`
- Prompt: `slices/S03-customer-advance-request/prompt.md`
- Implementer: `full-stack-feature-implementer`
- Agent run record: `slices/S03-customer-advance-request/agent-run-record/2026-12-14T15-10-00+05-30/` (slice-local) and `stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/` (activity level).
- Status: `implemented`

## Change Summary

- Brownfield: implementation = existing code at HEAD `8f2818b` (portal LIVE). No portal file was changed by this run; `git diff --stat` at 15:11 shows no change to any file of this slice (the only portal diff in the working tree is `supabase/functions/ingest-confirmation/index.ts`, S13 scope, not made by this batch and reported to the coordinator).
- Added in this run: as-built LLD, governed prompt and this evidence record. Tests for the slice already exist in the isolated CR-001 harness `adlc/qa-harness/`.

## Delivered Slice Outcome

- Approved prompt outcome: Customer selects Uploaded/Eligible invoices and submits an advance request; RZR is emailed; customer sees only friendly statuses.
- Delivered behavior: Advance request from the customer portal, RZR payment-request email queued, customer views with friendly labels, archive-first removal.
- Scope boundaries honored: yes — read-only reconciliation; no portal, config, dependency or database change.
- Deviations: none from the as-built code; source conflicts are listed under Open Issues.
- Unresolved source gaps: Source conflict: charter says customer remove is UI-only in localStorage `customer.hiddenInvoices`; as-built code has no such key and calls `delete-invoice` (archive-first DB delete). REQ-012 wording vs AC-012-1/2 to be reconciled by business-analyst.

Requirement and flow trace: Requirement IDs REQ-008, REQ-009, REQ-011, REQ-012; Flow IDs FLOW-003, FLOW-004; Feature F03; Screen mocks SM-009, SM-010; Acceptance AC-008-1, AC-008-2, AC-008-3, AC-009-1, AC-009-2, AC-011-2, AC-011-3, AC-012-1, AC-012-2.

## Delta Implementation Evidence

Use this section for brownfield, modernization, support, or maintenance slices. Record which approved delta IDs were implemented and how preservation rules were honored.

| Delta ID | Target Change Status | Current Behavior Preservation Status | Evidence | Deviations Or Notes |
|---|---|---|---|---|
| `DELTA-001` | implemented | preserved | `adlc/qa-harness/` (CR-001) | tests live in adlc/qa-harness instead of src/ (live-portal decision) |
| `DELTA-002` | deferred | preserved | none | proposed by design; not changed in this run |

Delta summary:

- Approved deltas implemented: DELTA-001 (as an isolated harness)
- Approved deltas deferred: DELTA-002
- Approved deltas blocked: none
- Preservation rules honored: no admin approval step (email sent = Advance Confirmed); customer never sees internal statuses or Ryder data
- Current-state evidence that differed from actual code: Source conflict: charter says customer remove is UI-only in localStorage `customer.hiddenInvoices`; as-built code has no such key and calls `delete-invoice` (archive-first DB delete). REQ-012 wording vs AC-012-1/2 to be reconciled by business-analyst.
- Unauthorized or accidental behavior changes found: none

## Files Changed

| File | Purpose |
|---|---|
| `src/pages/customer/InvoicesToAdvance.jsx` | as-built implementation (unchanged at HEAD 8f2818b): lists own Uploaded/Eligible invoices, multi-select, submit modal (submit-advance-request), remove modal (delete-invoice), upload entry |
| `src/pages/customer/AdvancedInvoices.jsx` | as-built implementation (unchanged at HEAD 8f2818b): own invoices with submitted_at, customerStatus badges, APPROVED list gates the 97% advance, persisted search/status/period/pageSize, mobile cards |
| `supabase/functions/submit-advance-request/index.ts` | as-built implementation (unchanged at HEAD 8f2818b): customer only; ownership + Uploaded/Eligible check (422); REQ-YYYY-NNN; batch Pending; invoices Payment Requested; audit; admin notification; queues payment_request email (dedupe payment_request:BATCH) and kicks the outbox |
| `supabase/functions/delete-invoice/index.ts` | as-built implementation (unchanged at HEAD 8f2818b): customer only; own invoice; Uploaded/Eligible only (409); snapshot to deleted_invoices then delete; undo archive on failure; admin notification |
| `supabase/functions/_shared/templates.ts` | as-built implementation (unchanged at HEAD 8f2818b): paymentRequestEmail, paymentRequestSubject |
| `src/tokens.js` | as-built implementation (unchanged at HEAD 8f2818b): CUSTOMER_STATUS_LABEL and customerStatus() (shared with S00) |
| `adlc/slices/S03-customer-advance-request/low-level-design.md` | new: as-built LLD |
| `adlc/slices/S03-customer-advance-request/prompt.md` | new: governed slice prompt |
| `adlc/slices/S03-customer-advance-request/implementation-evidence.md` | new: this record |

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
| `unit-validation` | Vitest 3 + jsdom; deno test | mixed (React + Deno TypeScript) | npm test; npm run test:deno | synthetic rows | `tests/unit/tokens.test.js`, `tests/deno/templates_test.ts` | fail | REQ-009, REQ-011, FLOW-003 | DEF-001 expected fail |
| `component-validation` | Vitest + @testing-library/react | React | none | n/a | none | blocked | REQ-011, SM-009, SM-010 | no render test of InvoicesToAdvance or AdvancedInvoices |
| `api-contract-validation` | deno test (guard level) | Node (Deno TypeScript variant) | none | n/a | none | blocked | REQ-008, REQ-012 | handlers inline and build their own clients; live contract manual on DEV |
| `browser-e2e-validation` | playwright-core | browser | manual UAT | DEV customer + test recipient | UAT notes (not yet recorded) | blocked | FLOW-003, FLOW-004 | live email side effects |
| `accessibility-validation` | axe-core | browser | none | n/a | none | blocked | SM-009, SM-010 | authenticated screens |
| `visual-parity-validation` | screenshots + human review | browser | manual | DEV clone | none | blocked | SM-009, SM-010 | no authenticated screenshot captured |
| `security-static-analysis` | none | selection-pending | n/a | n/a | n/a | blocked | NFR-001 | selection-pending |
| `security-validation` | code review | security | review | n/a | function sources | fail | NFR-001 | ownership guards present; DEF-006 open — accepted risk (client decision 2026-12-14) |
| `test-data-management` | harness fixtures | PostgreSQL | n/a | synthetic | `tests/deno/templates_test.ts` | pass | NFR-004 | none |
| `data-quality-validation` | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | n/a | no transformation beyond templates |
| `performance-validation` | not-applicable | performance | n/a | n/a | n/a | waived | n/a | QA-DEC-013 |

Capability closure lines (one per capability, read by the closure validator):

- unit-validation: fail — `tests/unit/tokens.test.js` customerStatus keeps the DEF-001 expected-fail case (Ready for Payment leaks to the customer), open — accepted risk (client decision 2026-12-14). `tests/deno/templates_test.ts` (paymentRequestEmail, paymentRequestSubject round trip) passes
- component-validation: blocked — no render test of `InvoicesToAdvance.jsx` or `AdvancedInvoices.jsx` exists; both import the Supabase client (owner qa-automation-engineer, retest path TS-02)
- api-contract-validation: blocked — handlers inline and build their own clients; live contract manual on DEV (evidence none)
- browser-e2e-validation: blocked — live email side effects (evidence UAT notes (not yet recorded))
- accessibility-validation: blocked — authenticated screens (evidence none)
- visual-parity-validation: blocked — no authenticated screenshot captured (evidence none)
- security-static-analysis: blocked — selection-pending (evidence n/a)
- security-validation: fail — ownership guards present; DEF-006 open — accepted risk (client decision 2026-12-14) (evidence function sources)
- test-data-management: pass — none (evidence `tests/deno/templates_test.ts`)
- data-quality-validation: not-applicable — no transformation beyond templates (evidence n/a)
- performance-validation: waived — QA-DEC-013 (evidence n/a)

## Failed Test Disposition

Any failed check must be classified. Do not hide failures in command output.

| Failure ID | Command / Check | Failed Result | Classification | Defect ID | Blocker | Owner | Required Retest | Disposition |
|---|---|---|---|---|---|---|---|---|
| `FAIL-S03-1` | unit-validation npm test; npm run test:deno | DEF-001 expected fail | product defect | DEF-001 | n/a | client (Brian) / developer | rerun npm test; npm run test:deno if the client reopens the risk | accepted-risk |
| `FAIL-S03-2` | security-validation review | ownership guards present; DEF-006 open — accepted risk (client decision 2026-12-14) | product defect | DEF-006 | n/a | client (Brian) / developer | rerun review if the client reopens the risk | accepted-risk |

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
| `SM-009` | `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.html` | `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md` | close reference | yes (mock reconstructed from this code) | reference (sidecar present at the UI Contract Path, produced by 02.08; status refreshed 2026-12-14) | blocked (no authenticated screenshot) | none | no authenticated screenshot yet; manual review on DEV owned by frontend-ui-designer |
| `SM-010` | `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.html` | `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md` | close reference | yes (mock reconstructed from this code) | reference (sidecar present at the UI Contract Path, produced by 02.08; status refreshed 2026-12-14) | blocked (no authenticated screenshot) | none | no authenticated screenshot yet; manual review on DEV owned by frontend-ui-designer |

Screen mock parity summary:

- Required-parity mocks used: none are required parity (all close reference)
- Required-parity gaps: none
- Approved deviations: none
- Visual parity review needed: yes — SM-009, SM-010 against authenticated screenshots on DEV (TS-07)

## Mock-To-Flow Implementation Evidence

Use this section for UI-bearing slices. Evidence must prove where each mapped mock was implemented and how a user reaches it. Do not claim parity only because the mock ID was listed in the prompt or evidence.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Implemented Files | Design-System Mapping Evidence | Field / Label / Action / State Parity | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|---|
| `SM-009` | `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md` | route screen + modal/dialog | customer page key `invoices`; submit and remove are modals | `InvoicesToAdvance.jsx` | Card, Btn, Modal, Badge, tokens | partial (code inspection only) | code at HEAD 8f2818b | blocked | authenticated screenshot review outstanding |
| `SM-010` | `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md` | route screen | customer page key `advanced` | `AdvancedInvoices.jsx` | Card, SearchBar, FilterChip, Badge, Pager, tokens | partial (code inspection only) | code at HEAD 8f2818b | blocked | authenticated screenshot review outstanding |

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
| `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md` | yes | `src/tokens.js` C, R, TONE; inline styles only | Card, Btn, Modal, Badge, tokens | yes (useIsMobile, overflow-x auto) | partial (not audited) | code at HEAD 8f2818b | partial | sidecar present (produced by 02.08; refreshed 2026-12-14); screenshot review outstanding |
| `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md` | yes | `src/tokens.js` C, R, TONE; inline styles only | Card, Btn, Modal, Badge, tokens | yes (useIsMobile, overflow-x auto) | partial (not audited) | code at HEAD 8f2818b | partial | sidecar present (produced by 02.08; refreshed 2026-12-14); screenshot review outstanding |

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
| Architecture and standards review | implementer | yes | passed | `slices/S03-customer-advance-request/low-level-design.md` | as-built matches feature-end-to-end-architecture except the conflicts listed in Open Issues |
| Quality gate verification | qa-architect | yes | deferred | backbone section 13 harness results | Test stage (05) owns final rollup |
| Security assurance reconciliation | security-agent | yes | finding | backbone section 14 | DEF-001, DEF-003, DEF-006 accepted risk |
| Prompt-library status reconciliation | application-prompt-librarian | yes | reconciled | `stages/develop/prompt-library/prompt-index.md` | status ready, drafted, implemented |

Review and verification summary:

- Verification evidence produced: harness results (backbone section 13) mapped per capability; code inspection
- QA findings: DEF-001
- Security findings: DEF-006
- Defects opened or updated: none new in this run; existing DEF items cited as open — accepted risk
- Slice status recommendation: `implemented` (not `verified`)
- Evidence supporting status recommendation: code at HEAD 8f2818b; capability lines above
- Central test gate update needed: `stages/test/test-gate-summary.md`
- Central defect register update needed: `stages/test/defect-register.md` (no new DEF; cite DEF-001, DEF-003, DEF-006)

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
- Unit test scope: `slice` (harness files mapped to this slice: `tests/unit/tokens.test.js`, `tests/deno/templates_test.ts`)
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
| `REG-0031` | functional | contract | reused-existing | yes | fail | `tests/unit/tokens.test.js` | DEF-001 open — accepted risk (client decision 2026-12-14) | TC-0NN numbering assigned in 05.02 |
| `REG-0032` | functional | contract | reused-existing | yes | pass | `tests/deno/templates_test.ts` | backbone section 13 | TC-0NN numbering assigned in 05.02 |
| `REG-0033` | integration | flow | manual-only | no | not-run | manual UAT on DEV | needs live SMTP to test recipient | TC-0NN numbering assigned in 05.02 |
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
| `AC-008-1` | Only Uploaded/Eligible can be selected | manual verification | prepared | not-run | code: query filter + 422 guard | pending | none |
| `AC-008-2` | One REQ-YYYY-NNN batch per submit | UAT scenario | prepared | not-run | manual UAT on DEV | pending | none |
| `AC-008-3` | Payment Requested shown as Submitted | automated test | executed | pass | `tests/unit/tokens.test.js` customerStatus | not-required | none |
| `AC-009-1` | Payment-request email with invoice, PO, amount, 97% table | automated test | executed | pass | `tests/deno/templates_test.ts` paymentRequestEmail | not-required | none |
| `AC-009-2` | Sent email moves invoices to Advance Confirmed, batch Approved | UAT scenario | prepared | not-run | manual UAT on DEV (S08 hook) | pending | none |
| `AC-011-2` | Every customer status uses CUSTOMER_STATUS_LABEL | automated test | executed | fail | `tests/unit/tokens.test.js` DEF-001 expected fail | not-required | defect accepted as risk |
| `AC-011-3` | 97% shows a dash before approval | manual verification | prepared | not-run | code: APPROVED list | pending | none |
| `AC-012-1` | Remove only for Uploaded/Eligible | manual verification | prepared | not-run | code: DELETABLE_STATUSES + 409 | pending | none |
| `AC-012-2` | Removed invoice snapshotted to deleted_invoices | UAT scenario | prepared | not-run | manual UAT on DEV | pending | none |

Acceptance/UAT summary:

- Acceptance criteria evidenced: AC-008-3, AC-009-1, AC-011-2
- Acceptance criteria passed: AC-008-3, AC-009-1
- Acceptance criteria failed: AC-011-2
- Acceptance criteria deferred: AC-008-1, AC-008-2, AC-009-2, AC-011-3, AC-012-1, AC-012-2 (manual UAT on DEV)
- Acceptance criteria blocked: none
- UAT scenarios prepared: 3
- UAT scenarios executed: 0
- Stakeholder signoff status: not requested in this run
- Central acceptance/UAT matrix update needed: `stages/test/acceptance-uat-matrix.md`

## Regression Impact And Checks

Record existing behavior that may be affected by this slice and regression checks attempted, deferred, blocked, or not applicable.

| Regression ID | Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Command Or Check | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `REG-0031` | contract | Customer status wording | frontend | targeted | `tests/unit/tokens.test.js` | yes | fail | DEF-001 open — accepted risk (client decision 2026-12-14) | accepted risk |
| `REG-0032` | contract | Payment-request subject round-trips for RZR reply matching | backend | targeted | `tests/deno/templates_test.ts` | yes | pass | backbone section 13 | none |
| `REG-0033` | flow | Submit to Advance Confirmed via email send | full-stack | release-regression | manual UAT on DEV | no | not-run | needs live SMTP to test recipient | none |

Regression summary:

- Regression checks executed: 2
- Regression checks passed: 1
- Regression checks failed: 1 (accepted-risk defects)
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
| Security code review support | required | authorization: customer ownership + status guards | yes | finding | backbone section 14 | DEF-006 open — accepted risk (client decision 2026-12-14) |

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

- Source conflict: charter says customer remove is UI-only in localStorage `customer.hiddenInvoices`; as-built code has no such key and calls `delete-invoice` (archive-first DB delete). REQ-012 wording vs AC-012-1/2 to be reconciled by business-analyst.
- GAP-FLOW-01: guide says delete only at Uploaded; code allows Uploaded and Eligible.
- GAP-FLOW-02 / DELTA-002: no `agree-advance` function or Agree button; agreement only by RZR email reply (S08).
- REQ number = count of batches this year + 1; a deleted batch could reuse a number (observation, not a registered defect).
- DEF-001 (low) `src/tokens.js` CUSTOMER_STATUS_LABEL has no Ready for Payment label — open — accepted risk (client decision 2026-12-14)
- DEF-003 (medium) `_shared/mailParse.ts` quote at index 0 not stripped; empty reply can auto-approve (owned by S08, impacts FLOW-004 of this slice) — open — accepted risk (client decision 2026-12-14)
- DEF-006 (critical, security) views v_invoices, v_cheques, v_audit_logs, v_kpi not security_invoker; anon can read (confirmed on PROD) — open — accepted risk (client decision 2026-12-14)

## Downstream Notes

- Planner reconciliation: plan row `S03` stays `implemented`; no renumbering.
- Prompt librarian reconciliation: promote to `ready, drafted, implemented`; do not mark `verified` while component-validation is blocked and authenticated checks are outstanding.
- Verification guidance: Test stage reruns `npm run quality` in `adlc/qa-harness`; authenticated UAT on DEV with test recipients; visual review against SM-009, SM-010.

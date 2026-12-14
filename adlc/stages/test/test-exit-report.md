# Test Exit Report

## Source Context

- Test Plan: `stages/test/test-planning/test-plan.md` (Exit Criteria section)
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md` (TC-001 to TC-067, GAP-01 to GAP-09)
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md` (RISK-ENV-01, HARNESS-OBS-01)
- Test Execution Record: `stages/test/test-slices/TS-01-frontend-unit/test-execution-record.md` and the seven sibling records under `stages/test/test-slices/TS-02-frontend-component/`, `TS-03-backend-unit/`, `TS-04-api-contract/`, `TS-05-browser-e2e-smoke/`, `TS-06-accessibility/`, `TS-07-visual-parity/`, `TS-08-build-static-gate/`; index `stages/test/test-slices/test-slice-index.md`
- Defect Register: `stages/test/defect-register.md` (DEF-001 to DEF-008 `accepted-risk`; DEF-009 `fixed-pending-retest`)
- Remediation: `stages/test/defect-triage/remediation-plan.md`; `stages/develop/remediation-records/remediation-index.md` (REM-001 to REM-008 `waived`); `remediations/REM-0NN/remediation-evidence.md`
- Change validation: `stages/test/change-validation/change-validation-rollup.md` (CR-001 / `CS-001-automated-quality-gate`; CR-002, CR-003 rejected — accepted risk)
- Build gate: `stages/build/build-quality-gate.md` (G1 to G10, exceptions EXC-01, EXC-02)
- QA Strategy: `stages/design/architecture-hld/qa-strategy.md` (Required Stack-Aware QA Tooling Matrix, QA-DEC-013 performance waiver)
- Requirements and flows: `stages/plan/requirements/requirements.md` (REQ-001 to REQ-033, NFR-001 to NFR-008); `stages/design/flow/flow.md` (FLOW-001 to FLOW-011)
- QA Status Dashboard: `stages/test/qa-status-dashboard.md` (refreshed by this activity)
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 8, 13, 14 (client decision 2026-12-14: "ignore these known risks, we can avoid it")
- Last updated: 2026-12-14T16:40:00+05:30
- Maintained by: `qa-architect`

- Approved change after execution: backbone section 15 — DEF-009 / CR-004 / change slice `CS-002-ingest-confirmation-submitted-at` / REM-009 (`fixed-pending-retest`); evidence `remediations/REM-009/remediation-evidence.md`

Scope note: this is a brownfield retro-application on a LIVE portal. All test execution evidence TS-01 to TS-08 (05.05) was taken with the portal byte-identical to HEAD `8f2818b`. After execution the user approved exactly one portal change (2026-12-14, "okay you can fix this"): CR-004 fixes DEF-009 in `supabase/functions/ingest-confirmation/index.ts` (keep an existing `ryder_submitted_at` on Ryder confirmation). Scope guard at the close of this activity: `git status --short` shows ` M supabase/functions/ingest-confirmation/index.ts` and `?? adlc/` only; that edit was made by the orchestrator under CR-004, not by this activity; it is not committed and not deployed. This activity executed no new test slice. As a freshness check it re-ran the two offline harness suites that make no network request (results below, 2026-12-14 15:09 +05:30). It did not run `npm run test:e2e`, any portal build, or any request to Supabase.

| Fresh check (in `adlc/qa-harness`) | Observed output | Matches recorded execution |
|---|---|---|
| `npm test` (Vitest 5.1.2) at 15:09:31 | "Test Files 10 passed (10)"; "Tests 145 passed, 2 expected fail (147)" | yes (TS-01, TS-02; expected fails = DEF-001, DEF-002) |
| `npm run test:deno` (Deno 2.9.7) | "ok, 53 passed, 0 failed, 2 ignored" | yes (TS-03, TS-04; ignored = DEF-003, DEF-005) |

## Exit Recommendation

- Recommendation: `conditional-pass`
- Recommendation basis: every test slice TS-01 to TS-08 has an execution record with executed or reconciled evidence; every failed check traces to one of DEF-001 to DEF-008; every one of those defects carries the recorded client accepted-risk decision of 2026-12-14; every remediation REM-001 to REM-008 is `waived` with its fix design kept; the Retest queue holds one live item (DEF-009, medium, fixed-pending-retest after the approved CR-004 fix, retest path TS-04 manual on DEV) and eight waived items with a resolution trigger; every validation capability has its own evidence or an explicit pending, blocked, waived or not-applicable disposition. The exit criteria in the Test Plan are therefore met in their accepted-risk form, not in their clean form, so the recommendation is conditional rather than `pass`. It is not `blocked` or `fail` because the owning authority (the client) has recorded the risk decision for each open critical/high Defect.
- Conditions attached to this recommendation:
  1. DEF-006 (critical, RLS bypass through views, confirmed on PROD) and DEF-007 (high, unsigned service_role claim accepted by ingest-*) stay listed as live accepted risks in Release Readiness and Govern; QA recommends the client reopen REM-006 first, then REM-007 (or retire ingest-* at n8n shutdown).
  2. DEF-003 should be reopened before the n8n cutover routes every RZR reply through poll-mailbox (an empty quoted reply can approve an advance).
  3. Authenticated journeys (FLOW-002 to FLOW-010), live edge-function contracts and SM-002 to SM-011 parity are deferred, not passed; they run on DEV with an explicit DEV env file (RISK-ENV-01).
  4. The CR-001 gate `npm run quality` is red on DEF-004 (gate exception EXC-01); the e2e smoke may not be re-run until HARNESS-OBS-01 is fixed.
  5. CR-004 (DEF-009 fix in `ingest-confirmation`) must be deployed to DEV first and pass its TS-04 Retest (POST a `kind = ryder` confirmation for a DEV invoice that already has `ryder_submitted_at`; the value must stay unchanged) before any PROD deploy with `-Target prod` and approval. Until that Retest is recorded, DEF-009 stays open and this recommendation does not cover a PROD deploy of CR-004.
- Release impact: no open Defect blocks release by client decision; eight accepted risks (one critical, two high, three medium, two low) remain live in PROD and must be carried in Release Readiness as accepted risks with their reopen triggers. DEF-009 (medium) is still live on PROD because CR-004 is not deployed; deploying CR-004 is gated on its DEV Retest (condition 5). CR-001 itself has no runtime impact (harness only, under `adlc/`).
- Required approvals or accepted-risk decisions: client accepted-risk decision (Brian Barroso, Levisa Capital, relayed 2026-12-14) covering DEF-001 to DEF-008 — recorded, not re-decided here; user approval of CR-004 for DEF-009 (2026-12-14, "okay you can fix this"); a PROD deploy of CR-004 still needs its own approval after the DEV Retest. QA recommendation is not deployment approval: `release-readiness-agent` (Deploy) still owns release approval and RG-06.

## Exit Criteria Assessment

| Criterion | Required Threshold | Actual Status | Evidence | Pass / Fail / Waived |
|---|---|---|---|---|
| Test execution completion | Every TS-01 to TS-08 has an execution record with executed or reconciled evidence, or an explicit deferred / blocked / waived disposition per test case | 8 of 8 slices recorded: 3 passed (TS-02, TS-05, TS-07 for SM-001 scope), 5 failed only on accepted-risk checks (TS-01, TS-03, TS-04, TS-06, TS-08); 14 TCs deferred and visible as deferred (TC-024, TC-041, TC-046, TC-049, TC-052 to TC-061) | `stages/test/test-slices/test-slice-index.md`; eight `test-execution-record.md` files | Pass (with deferred scope visible) |
| Critical/high defects | Zero open critical/high, or each one carries a recorded client accepted-risk decision | 3 open critical/high: DEF-006 critical, DEF-004 high, DEF-007 high — each `accepted-risk` by client decision 2026-12-14 | `stages/test/defect-register.md`; `stages/test/defect-triage/remediation-plan.md` | Waived (accepted risk) |
| Retest queue | Empty, or each item waived with owner and resolution trigger | 9 items: DEF-001 to DEF-008 `waived (not scheduled)`, owner qa-engineer, resolution trigger client reopens the risk; DEF-009 Retest pending (TS-04 manual DEV after deploy of CR-004) | defect register Retest Queue; remediation index Retest Handoff; backbone section 15 | Waived for 8; not met for DEF-009 (condition 5) |
| Waivers / accepted risks | Every waiver traced to a decision ID or client decision | DEF-001 to DEF-008 and REM-001 to REM-008 traced to the client decision 2026-12-14; performance-validation traced to QA-DEC-013; build exceptions EXC-01, EXC-02 traced to the same client decision | `qa-strategy.md`; `build-quality-gate.md`; backbone section 14 | Pass |
| Capability readiness | Every capability row has capability-specific evidence or an explicit pending, blocked, waived or not-applicable disposition | 11 capability rows dispositioned independently (see rollup below); security-static-analysis selection-pending and blocked; pgTAP pending; performance waived | QA Status Dashboard Capability Evidence Status | Pass (with pending and blocked items visible) |

## Defect And Retest Posture

| Severity / Category | Open | Retest Pending | Waived / Accepted Risk | Notes |
|---|---:|---:|---:|---|
| Critical | 1 | 0 | 1 | DEF-006 RLS bypass through owner-rights views (`v_invoices`, `v_cheques`, `v_audit_logs`, `v_kpi`), confirmed on PROD with the public anon key; REM-006 waived; retest path TS-04 anon probe DEV then PROD |
| High | 2 | 0 | 2 | DEF-004 login show-password button has no accessible name (axe critical `button-name`, serious `color-contrast`), REM-004 waived, retest path TS-06 + TS-05; DEF-007 ingest-* accepts unsigned service_role JWT, REM-007 waived, retest path TS-04 |
| Medium | 4 | 1 | 3 | DEF-002 dashboard date presets one day early east of UTC (TS-01); DEF-003 empty quoted RZR reply read as approval (TS-03); DEF-008 react-router-dom advisories, 1 high + 1 moderate (TS-08 / TS-04 audit) — all three accepted-risk. DEF-009 `ingest-confirmation` overwrote `ryder_submitted_at` on Ryder confirmation (found by S13 LLD review GAP-S13-02): fixed in the working tree under CR-004 / REM-009, `fixed-pending-retest`, not committed, not deployed |
| Low | 2 | 0 | 2 | DEF-001 `Ready for Payment` has no customer label (TS-01); DEF-005 double entity decoding in mailParse (TS-03) |

Defect posture notes:

- "Open" here means not closed. DEF-001 to DEF-008 are `accepted-risk` with no fix made (no code, config or database change approved for them). DEF-009 has an approved code fix in the working tree (`deno check --no-lock` passes per REM-009 evidence) and stays open as `fixed-pending-retest` until Test records Retest evidence through `05.05 Execute Test Slice`. No Defect has been closed.
- DEF-009 Retest: TS-04-api-contract, manual on DEV after deploying `ingest-confirmation` with `deploy-functions.ps1` (DEV default). A unit test is not possible without refactoring (`Deno.serve` runs at import), so unit-validation for CS-002 is not-applicable with that rationale.
- Retest status is `waived (not scheduled)` for DEF-001 to DEF-008; the expected-fail tests (`it.fails` for DEF-001 and DEF-002, `ignore: true` for DEF-003 and DEF-005) and the axe check (DEF-004) remain in the harness as the ready-made Retest path.
- Remediation status: REM-001 to REM-008 `waived`, decision `accepted-risk`, fix path `fix-existing-slice` if reopened; no remediation evidence beyond the documented fix designs. REM-009 decision `fix-existing-slice`, status `fixed-pending-retest` (1 file, 3 insertions, 2 deletions).
- Failed-test linkage: FAIL-0001 to FAIL-0008 in the QA Status Dashboard each link to exactly one Defect; no failed check is unlinked. DEF-009 came from design review, not from a failed test, so it has no FAIL row.

## Capability Readiness Rollup

Selection status and tool families are preserved from the QA Strategy Required Stack-Aware QA Tooling Matrix (frontend React 19 + Vite 8; backend Deno TypeScript edge functions; datastore Supabase Postgres; browser; security; build/static). Each capability keeps its own result even where one tool run feeds several capabilities.

| Capability | Selection Status | Latest Result | Evidence | Exit Disposition |
|---|---|---|---|---|
| unit-validation | selected (React / Vitest 5.1.2 + jsdom; Deno TypeScript / deno test 2.9.7) | fail on accepted-risk checks only: Vitest 145 passed + 2 expected fail (DEF-001, DEF-002); Deno 53 passed + 2 ignored (DEF-003, DEF-005); re-confirmed 2026-12-14 15:09 | TS-01, TS-03 execution records; fresh rerun lines in Source Context | satisfied with accepted risk |
| component-validation | selected (React / Vitest + @testing-library/react 16.3.3) | pass: 28 of 28 for TC-015 to TC-023 | TS-02 execution record | satisfied; TC-024 Login component test deferred (GAP-05) |
| api-contract-validation | selected at guard level (Deno TypeScript / deno test); live contracts manual on DEV | pass at guard level: `auth_test.ts` 7 passed (TC-036 to TC-038) | TS-04 execution record | partial: TC-041 live edge-function contracts deferred (GAP-03); DEF-009 Retest (CR-004) pending on DEV |
| browser-e2e-validation | selected (browser / playwright-core 1.62.1 + Chromium rev 1234) | pass for the unauthenticated login smoke: 10 of 10 smoke checks (TC-042 to TC-045); the single failing step of the run is the axe check owned by accessibility-validation | TS-05 execution record; `adlc/qa-harness/tests/e2e/artifacts/login-desktop.png`, `login-mobile.png` | satisfied for smoke scope; TC-046 authenticated journeys deferred (GAP-02); re-run blocked by HARNESS-OBS-01 |
| visual-parity-validation | selected (browser / screenshots + human review, close-reference authority) | pass for SM-001 desktop and mobile (TC-050, TC-051) with advisory deviations V-01 to V-05 | TS-07 execution record (manual judgement 2026-12-14T15:18+05:30) | partial: SM-002 to SM-011 deferred (TC-052 to TC-061, GAP-06) |
| accessibility-validation | selected (browser / axe-core 4.14.1 via playwright-core) | fail: 1 critical `button-name`, 1 serious `color-contrast`, 3 moderate on SM-001 = DEF-004 | TS-06 execution record; `adlc/qa-harness/tests/e2e/artifacts/axe-report.json` | accepted risk (DEF-004); TC-049 manual keyboard review deferred |
| security-validation | selected, partial (deno test guards, mailer redirect, npm audit, reconciled probes) | fail on accepted-risk findings: DEF-006 (TC-040 reconciled PROD probe), DEF-007 (TC-039 reconciled review), DEF-008 (TC-065 audit); TC-035 redirect safety net pass | TS-03, TS-04, TS-08 execution records; `stages/design/architecture-hld/security-strategy.md` | accepted risk; pgTAP RLS tests pending (GAP-04) |
| security-static-analysis | selection-pending (Semgrep / gitleaks / CodeQL candidates; owner qa-architect; resolution trigger hosted CI) | not-run | none | blocked (no hosted CI) — visible, not hidden |
| data-quality-validation | selected (Deno TypeScript / deno test) | pass: TC-025 to TC-028 extraction validators | TS-03 execution record | satisfied; DB-bound `matchLinesToInvoices` / `findDuplicateFile` blocked (GAP-01) |
| test-data-management | selected (synthetic fixtures + grep; DEV clone for UAT) | pass: TC-066 fixtures contain no JWT-shaped strings or project refs | TS-08 execution record | satisfied for the harness; DEV clone not run this cycle (blocked until DEV UAT) |
| build/static gate | selected (Vite 8 build, ESLint, deno check, git guard) | pass: build passes, lint 84 errors = baseline (no new), deno check 20 of 20, portal unchanged (TC-062 to TC-064, TC-067) | TS-08 execution record; `stages/build/build-quality-gate.md` | satisfied; lint baseline debt open |
| performance-validation | not-applicable (waived by QA-DEC-013: one customer, low volume) | not-run | waiver in `qa-strategy.md` | waived |

Stack families marked not-applicable in the QA Strategy matrix (backend-python, backend-dotnet, backend-java, datastore-mongodb, datastore-mssql, mobile native) carry no evidence obligation and stay not-applicable.

## Pending Evidence And Release Impact

| Capability / Area | Pending Evidence | Reason | Owner | Required Action | Release Impact |
|---|---|---|---|---|---|
| browser-e2e-validation | TC-046 authenticated journeys FLOW-002 to FLOW-010 (GAP-02) | needs DEV credentials; creates live email side effects; local `.env` targets PROD (RISK-ENV-01) — deferred | qa-architect with client admin | DEV UAT session with an explicit DEV env file | conditional risk |
| browser-e2e-validation / accessibility-validation | re-run of `npm run test:e2e` (HARNESS-OBS-01) | smoke builds with the root `.env` (PROD) and only aborts auth, function and non-GET Supabase requests — blocked | full-stack-feature-implementer | abort every Supabase request in `smoke.mjs` or use a DEV env | conditional risk (gate RG-06 cannot be refreshed) |
| visual-parity-validation | TC-052 to TC-061, SM-002 to SM-011 (GAP-06) | authenticated screens — deferred | frontend-ui-designer | same DEV UAT session | conditional risk |
| api-contract-validation | TC-041 live edge-function contracts (GAP-03) | calls have side effects; no Supabase request from Test this cycle — deferred | qa-architect | manual run on DEV | conditional risk |
| component-validation | TC-024 Login component test (GAP-05) | not implemented in the harness — deferred | qa-automation-engineer | add to harness backlog | no impact |
| accessibility-validation | TC-049 keyboard and focus order (admin and customer screens) | manual on DEV — deferred | qa-architect | DEV UAT session | conditional risk |
| security-validation | RLS policy tests, pgTAP (GAP-04) | tool selection-pending — pending | qa-architect | select tool when hosted CI exists | conditional risk (DEF-006 shows the exposure) |
| security-static-analysis | SAST and secrets scanning (GAP-07) | selection-pending, no hosted CI — blocked | qa-architect | adopt hosted CI | conditional risk |
| data-quality-validation | cheque line matching and duplicate-after-delete (GAP-01) | private DB-bound functions; testing needs a portal refactor — blocked | full-stack-feature-implementer | client-approved refactor, or DEV manual check | conditional risk |
| NFR-005, NFR-006, NFR-007 | PWA install, polling budgets, audit-trail checks | need running authenticated app — deferred | qa-architect | DEV UAT session | no impact (as-built behaviour unchanged) |
| performance-validation | none required | waived (QA-DEC-013) | client | revisit on volume growth | accepted |
| Retest queue | DEF-001 to DEF-008 retests | waived by client decision | qa-engineer | run owning slice only if a risk is reopened | accepted |
| api-contract-validation (CR-004) | DEF-009 Retest on DEV: `ryder_submitted_at` unchanged after a `kind = ryder` confirmation | fix made but not deployed — pending | full-stack-feature-implementer (deploy DEV), qa-engineer (Retest) | deploy `ingest-confirmation` to DEV, run the TS-04 manual check, record it in the TS-04 execution record | blocks PROD deploy of CR-004 only; no impact on the current PROD baseline |
| Unit test metrics rollup | `stages/test/unit-test-metrics.md` not present | central rollup not written by 05.05 — pending | qa-architect | write from 05.05 worklog Unit Test Metrics | no impact |

Release impact summary: nothing in this table blocks release by itself; the deferred authenticated coverage means the main business flows are evidenced only at unit and contract level this cycle, which Deploy must read as conditional risk, not as passed journeys.

## Waiver And Accepted Risk Rollup

| Waiver / Risk ID | Capability / Slice / Test Case | Accepted By | Rationale | Expiry / Follow-Up | Release Impact |
|---|---|---|---|---|---|
| DEF-001 / REM-001 | unit-validation / S03 / TC-003 (TS-01) | client, 2026-12-14 | low; raw status label leak to customer | reopen trigger: client reopens the risk; retest TS-01 | accepted |
| DEF-002 / REM-002 | unit-validation / S05 / TC-014 (TS-01) | client, 2026-12-14 | medium; dashboard presets shift a day east of UTC | reopen trigger: client reopens; retest TS-01 (TZ Asia/Kolkata and UTC) | accepted |
| DEF-003 / REM-003 | unit-validation / S08 / TC-031 (TS-03) | client, 2026-12-14 | medium; RZR approver writes text, admin sees Advance Agreed before 12h payout | QA recommends reopening before n8n cutover; retest TS-03 + DEV mailbox check | conditional risk |
| DEF-004 / REM-004 / EXC-01 | accessibility-validation, browser-e2e-validation / S01 / TC-047, TC-048 (TS-06, TS-05) | client, 2026-12-14 | high; three named users, none reported to depend on assistive technology | reopen trigger: new user or accessibility requirement; retest TS-06, TS-05, TS-07 | conditional risk; keeps `npm run quality` red |
| DEF-005 / REM-005 | unit-validation / S08 / TC-032 (TS-03) | client, 2026-12-14 | low; double entity decoding | may bundle with REM-003; retest TS-03 | accepted |
| DEF-006 / REM-006 | security-validation / S00 (S04, S06, S10) / TC-040 (TS-04) | client, 2026-12-14 | critical; client accepted while portal is live; migration small and reversible | QA and security-agent recommend reopening first; retest TS-04 anon probe DEV then PROD | conditional risk (live exposure, not a release blocker by client decision) |
| DEF-007 / REM-007 | security-validation / S13 / TC-039 (TS-04) | client, 2026-12-14 | high; exposure ends when ingest-* are removed at n8n shutdown (go-live step 8) | reopen trigger: client reopens, or ingest-* kept after cutover; retest TS-04 | conditional risk |
| DEF-008 / REM-008 / EXC-02 | security-validation, build/static gate / S00 / TC-065 (TS-08) | client, 2026-12-14 | medium; advisories in an unused dependency | reopen at next dependency maintenance; retest TS-04 audit, TS-08 build | accepted |
| QA-DEC-013 | performance-validation / all | client via QA Strategy | one customer, low volume | revisit on volume growth | accepted |
| CR-002, CR-003 | change-control fixes for DEF-006/DEF-007 and DEF-001 to DEF-005, DEF-008 | client, 2026-12-14 | rejected — accepted risk | reopen with the matching REM | accepted |
| RISK-ENV-01 | environment (not a Defect) | recorded, not waived | local `.env` targets PROD, contrary to the charter | use an explicit DEV env file before any authenticated or e2e run | conditional risk |

## Govern Traceability Handoff

| Trace Surface | Status | Evidence Path | Notes |
|---|---|---|---|
| Requirements to test evidence | partial | `stages/test/qa-status-dashboard.md` (Requirements Coverage Rollup); `stages/test/test-case-design/test-case-catalog.md` | REQ-001 to REQ-033 and NFR-001 to NFR-008 each mapped to TCs or to a pending item; REQ-008, REQ-012, REQ-016, REQ-017, REQ-019, REQ-029, REQ-031, REQ-032 have only deferred UAT/parity evidence |
| Flows to test evidence | partial | `stages/test/qa-status-dashboard.md` (Flow Coverage Rollup) | FLOW-001 smoke executed; FLOW-002 to FLOW-011 evidenced at unit / contract level only |
| Slices to capability evidence | ready | `stages/test/qa-status-dashboard.md` (Slice QA Status, Capability Evidence Status); `stages/test/test-slices/test-slice-index.md` | S00 to S13 and CS-001 mapped to TS-01 to TS-08 with per-capability rows |
| Screen mocks to visual parity evidence | partial | `stages/test/test-slices/TS-07-visual-parity/test-execution-record.md` | SM-001 passed (close reference); SM-002 to SM-011 deferred |
| Defects, waivers, blockers, retests | ready | `stages/test/defect-register.md`; `stages/test/defect-triage/remediation-plan.md`; `stages/develop/remediation-records/remediation-index.md`; `remediations/REM-009/remediation-evidence.md`; `stages/build/build-quality-gate.md` | DEF-001 to DEF-008 accepted-risk, REM-001 to REM-008 waived, their Retest waived; DEF-009 / REM-009 fixed-pending-retest (CR-004, CS-002); blockers HARNESS-OBS-01 and GAP-01 open |

Reconciliation note for Govern: `stages/test/change-validation/change-validation-rollup.md` lists TS-07 as "pending human review"; the later TS-07 execution record (manual judgement 2026-12-14T15:18+05:30) records SM-001 as passed. This report and the dashboard follow the execution record.

## Govern And Deploy Handoff

- Traceability evidence ready: QA Status Dashboard (requirements, flows, slices, capabilities, failures, gate notes), this Test Exit Report, defect register, remediation plan and index, eight test execution records, change-validation rollup, build quality gate. Evidence binaries live in `adlc/qa-harness/tests/e2e/artifacts/` (git-ignored by the harness).
- Open risks: DEF-006 (critical) and DEF-007 (high) security exposures live on PROD; DEF-004 (high) accessibility gap on sign-in; DEF-003 approval-parsing risk ahead of n8n cutover; RISK-ENV-01; HARNESS-OBS-01; DEF-009 (medium) still live on PROD until CR-004 is deployed after its DEV Retest; deferred authenticated coverage (GAP-02, GAP-03, GAP-06).
- Waivers / accepted risks: DEF-001 to DEF-008 accepted-risk and REM-001 to REM-008 waived (client decision 2026-12-14); performance-validation waived (QA-DEC-013); build exceptions EXC-01 (DEF-004) and EXC-02 (DEF-008); CR-002 and CR-003 rejected — accepted risk.
- Deployment considerations: this is a QA recommendation (`conditional-pass`), not deployment approval. Release Readiness (`stages/deploy/release-readiness.md`, RG-06) should record DEF-001 to DEF-008 as accepted risks rather than release blockers, record that `npm run quality` exits non-zero on DEF-004 under EXC-01, and keep RISK-ENV-01 in the go-live checklist. CR-001 adds no runtime change (harness only). CR-004 (`ingest-confirmation`, legacy n8n endpoint until cutover) is the only portal code change in this run: commit, deploy to DEV, Retest DEF-009, then PROD only with `-Target prod` and approval.
- Follow-up validation: DEF-009 Retest on DEV (TS-04, recorded through 05.05) before CR-004 reaches PROD; DEV UAT session (TC-041, TC-046, TC-049, TC-052 to TC-061, NFR-005 to NFR-007) with an explicit DEV env file; fix HARNESS-OBS-01 before any e2e rerun; select pgTAP and SAST when hosted CI exists; write `stages/test/unit-test-metrics.md`; on any reopened risk, move the REM to `ready` and Retest through `05.05 Execute Test Slice` on the owning slice.

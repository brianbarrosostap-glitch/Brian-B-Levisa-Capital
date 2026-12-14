# Change Impact Analysis

## Source Context

- Register: `stages/change-control/change-register.md` (CR-001, CR-002, CR-003, CR-004).
- CR-004 source: backbone section 15 (DEF-009, user approval 2026-12-14); code read: `supabase/functions/ingest-confirmation/index.ts`; S13 LLD GAP-S13-02.
- Binding backbone: `docs/levisa-adlc-run-backbone.md` sections 3 to 9, 13 and 14 (including the client decision of 2026-12-14 to accept DEF-001 to DEF-008 as known risks).
- Baseline artifacts read: `stages/plan/requirements/requirements.md`, `stages/design/flow/flow.md`, `stages/design/architecture-hld/high-level-design.md`, `stages/design/architecture-hld/qa-strategy.md` (QA-DEC-001 to QA-DEC-015), `stages/design/architecture-hld/security-strategy.md` (RISK-01 to RISK-06), `stages/design/solution/solution.md`, `stages/deploy/release-readiness.md` (RG-06, REL-B).
- Code and harness read: `adlc/qa-harness/README.md`, `adlc/qa-harness/package.json`, `adlc/qa-harness/vitest.config.js`, `adlc/qa-harness/tests/**`; repo `package.json` (no test script), `src/tokens.js`, `src/hooks/useDateRange.js`, `src/pages/Login.jsx`, `supabase/functions/_shared/mailParse.ts`, `supabase/functions/_shared/auth.ts`, `supabase/functions/ingest-invoice/index.ts`.
- Path note: the 01.02 prompt suggests per-CR subfolders; the executable contract `activity-contracts/01-02-change-impact-analysis.contract.json` fixes a singleton path, so this one artifact covers all three CRs with one section per surface.
- Owner: business-analyst. Date: 2026-12-14 (+05:30).

## Change Request Summary

| CR ID | Type | Summary | Register Status / Disposition |
|---|---|---|---|
| CR-001 | enhancement | Isolated automated quality gate in `adlc/qa-harness/` (Vitest 5.1.2 + jsdom + Testing Library, Deno 2.9.7 tests, playwright-core 1.62.1 + axe-core 4.14.1 smoke). Imports portal code read-only. Zero portal file change. | implemented / accepted |
| CR-002 | security-hardening | Fix DEF-006 (owner-rights views, anon grant on `v_invoices`) and DEF-007 (unsigned `service_role` claim accepted by ingest-*). | rejected / rejected — accepted risk (client decision 2026-12-14) |
| CR-003 | defect-driven-change | Fix DEF-001 to DEF-005 and DEF-008. | rejected / rejected — accepted risk (client decision 2026-12-14) |
| CR-004 | defect-driven-change | Fix DEF-009: ingest-confirmation keeps an existing `ryder_submitted_at` on a Ryder confirmation (select the column; set it only when empty). One file, 3 insertions, 2 deletions. | approved / approved (user 2026-12-14); implemented-pending-deploy |

## Impacted Requirements

| CR ID | Surface Type | Requirement | Impact | Evidence Ref |
|---|---|---|---|---|
| CR-001 | requirement | REQ-001, REQ-002 | Validated read-only by e2e smoke on the login screen (SM-001); no behaviour change | `adlc/qa-harness/tests/e2e/smoke.mjs` |
| CR-001 | requirement | REQ-005, REQ-020 | Extraction validators (`validateInvoice`, `validateCheque`) covered by Deno unit tests; no behaviour change | `adlc/qa-harness/tests/deno/extract_test.ts` |
| CR-001 | requirement | REQ-011, REQ-013, REQ-018, REQ-019, REQ-027 | Customer status labels, Master filters, date range, alerts covered by Vitest unit tests | `adlc/qa-harness/tests/unit/tokens.test.js`, `masterFilters.test.js`, `useDateRange.test.js`, `alerts.test.js` |
| CR-001 | requirement | REQ-024, REQ-025 | Email templates, reply parsing and DEV redirect covered by Deno tests | `adlc/qa-harness/tests/deno/templates_test.ts`, `mailParse_test.ts`, `mailer_test.ts` |
| CR-001 | requirement | REQ-033, NFR-001, NFR-008 | Auth guard level (`isInternalCall`, `requireRole`, http helpers) covered by Deno tests | `adlc/qa-harness/tests/deno/auth_test.ts` |
| CR-001 | requirement | NFR-003, NFR-004 | Design tokens and DEV email redirect exercised; no change | `tests/unit/tokens.test.js`, `tests/deno/mailer_test.ts` |
| CR-002 | requirement | NFR-001, NFR-008, REQ-030, REQ-033 | Would change view security mode, anon grants and ingest auth; not executed (rejected, accepted risk) | DEF-006, DEF-007; `stages/design/architecture-hld/security-strategy.md` RISK-01, RISK-02 |
| CR-003 | requirement | REQ-011 (DEF-001), REQ-018 (DEF-002), REQ-010 and REQ-025 (DEF-003, DEF-005), REQ-001 (DEF-004), NFR-008 dependency hygiene (DEF-008) | Would change portal source and dependencies; not executed (rejected, accepted risk) | backbone section 14 |
| CR-004 | requirement | REQ-033 (AC-033-2 confirmation stamping), NFR-007 | Corrects the persisted outcome of a Ryder confirmation: `ryder_submitted_at` keeps the real submission time; all other fields unchanged | DEF-009; `supabase/functions/ingest-confirmation/index.ts:90,121-122` |

## Impacted Flows

| CR ID | Surface Type | Flow | Impact |
|---|---|---|---|
| CR-001 | flow | FLOW-001 | Login screen smoke and accessibility (read-only) |
| CR-001 | flow | FLOW-002, FLOW-006 | Validator unit coverage only |
| CR-001 | flow | FLOW-004, FLOW-005 | Mail parsing and template unit coverage only |
| CR-001 | flow | FLOW-003, FLOW-007 to FLOW-011 | not-applicable for direct change; covered indirectly by unit modules (alerts, filters) or left to manual UAT on DEV |
| CR-002 | flow | FLOW-011 (ingest), FLOW-008 and FLOW-009 (views) | Would be affected by the fix; accepted risk, no change |
| CR-003 | flow | FLOW-001, FLOW-003, FLOW-004, FLOW-009 | Would be affected by the fixes; accepted risk, no change |
| CR-004 | flow | FLOW-011 (direct); FLOW-005 days-out and FLOW-009 overdue aging (consumers of `ryder_submitted_at`) | Days-out anchor no longer resets at confirmation; no flow step changes |

## Impacted Design Artifacts

| CR ID | Surface Type | Artifact | Impact |
|---|---|---|---|
| CR-001 | design-artifact | `stages/design/architecture-hld/qa-strategy.md` | Already selects the tools (QA-DEC-003 to QA-DEC-015). Version note: QA-DEC-003 says Vitest 3; the harness pins Vitest 5.1.2. Recorded as a version drift note, no redesign needed. |
| CR-001 | design-artifact | `stages/design/architecture-hld/high-level-design.md`, `solution.md` | not-applicable: no runtime architecture change |
| CR-002 | design-artifact | `stages/design/architecture-hld/security-strategy.md` | RISK-01 and RISK-02 move from "reported, remediation planned" to client-accepted risk; Govern records the acceptance |
| CR-003 | design-artifact | none | not-applicable: fixes would align code to existing design |
| CR-004 | design-artifact | `slices/S13-legacy-ingest-api/low-level-design.md` | GAP-S13-02 becomes DEF-009 / REM-009 (fixed-pending-retest); no HLD or solution change |

## Impacted Screen Mocks And UI Contracts

| CR ID | Surface Type | Mock | Impact |
|---|---|---|---|
| CR-001 | screen-mock | SM-001 | Screenshots `login-desktop.png`, `login-mobile.png` captured for manual visual parity review (TS-07); mock unchanged |
| CR-001 | screen-mock | SM-002 to SM-011 | not-applicable: no authenticated screen is driven by the harness |
| CR-003 | screen-mock | SM-001 (DEF-004), SM-002 (DEF-002), SM-009 and SM-010 (DEF-001) | Would need UI contract notes if reopened; accepted risk, no change |
| CR-004 | screen-mock | none | not-applicable: machine API; Dashboard and Master read the same column with no UI change |

## Impacted Implementation Slices

| CR ID | Surface Type | Slice | Impact |
|---|---|---|---|
| CR-001 | implementation-slice | S00, S01, S02, S03, S04, S05, S06, S08, S09, S13 | Read-only import targets of the harness; no slice code changed; no slice LLD changed |
| CR-001 | implementation-slice | S07, S10, S11, S12 | not-applicable: not imported by the harness |
| CR-002 | implementation-slice | S00 (migrations), S10 (`v_audit_logs`), S13 (ingest-*) | Would change; accepted risk |
| CR-003 | implementation-slice | S00 (`tokens.js`, `package.json`), S01 (`Login.jsx`), S05 (`useDateRange.js`), S08 (`mailParse.ts`) | Would change; accepted risk |
| CR-004 | implementation-slice | S13 (`ingest-confirmation`) | Changed (one file); S05 and S04 only consume the corrected value |

## Impacted Test Cases And Test Slices

| CR ID | Surface Type | Test Slice | Impact |
|---|---|---|---|
| CR-001 | test-slice | TS-01-frontend-unit, TS-02-frontend-component | New automated suites (Vitest) |
| CR-001 | test-slice | TS-03-backend-unit, TS-04-api-contract | New automated suites (Deno), guard level only for API contract |
| CR-001 | test-slice | TS-05-browser-e2e-smoke, TS-06-accessibility | New automated smoke (playwright-core + axe-core), login screen only |
| CR-001 | test-slice | TS-07-visual-parity | Manual review of captured screenshots |
| CR-001 | test-slice | TS-08-build-static-gate | Root build and lint recorded as gate inputs |
| CR-002, CR-003 | test-slice | TS-01, TS-03, TS-04, TS-06 | Expected-failure tests (`it.fails`, Deno `ignore`) stay as the documented retest path if the risk is reopened |
| CR-004 | test-slice | TS-04-api-contract | Manual DEV retest of ingest-confirmation after deploy (two cases: existing and empty `ryder_submitted_at`); no automated unit test possible (Deno.serve at import) |

## QA And Security Obligations

| CR ID | Surface Type | Obligation | Disposition |
|---|---|---|---|
| CR-001 | qa-obligation | Harness must never adjust a test to a product bug; defects stay as expected failures | satisfied by design (`README.md` known-defects rule) |
| CR-001 | qa-obligation | Direct validation of each harness suite and impacted regression of the portal kept separate | required in 05.08 |
| CR-001 | security-obligation | Harness must not change portal files, must not send email, must not call edge functions, must not sign in | satisfied by design; e2e aborts sign-in, function and non-GET Supabase requests |
| CR-001 | security-obligation | e2e smoke allows GET requests to `*.supabase.co` and the bundle is built from root `.env`, which targets PROD (RISK-ENV-01) | open observation HARNESS-OBS-01; recommend aborting every Supabase request in the smoke or pointing `.env` at DEV |
| CR-002 | security-obligation | Critical and high exposure on PROD (DEF-006 confirmed; DEF-007 code-confirmed) | client-accepted risk; recorded in Govern |
| CR-003 | qa-obligation | Accessibility critical (DEF-004) and functional defects | client-accepted risk; recorded in Govern |
| CR-004 | qa-obligation | Retest on DEV before PROD; deploy DEV first; no backfill of already-overwritten rows | pending (deploy and retest) |

## Data And Integration Assumptions

| CR ID | Surface Type | Assumption |
|---|---|---|
| CR-001 | data-assumption | No database access; Supabase client is mocked in Vitest (`vi.mock('@portal/lib/supabase')`); Deno tests import pure `_shared` helpers only |
| CR-001 | integration-assumption | No SMTP, Composio, Gemini, Docufree or converter call; Deno downloads `jsr:@std/assert@1` and `npm:@supabase/supabase-js@2` from public registries only |
| CR-002 | data-assumption | A view migration would run DEV first; write-through via `v_invoices` untested; not executed |
| CR-003 | integration-assumption | DEF-003 affects poll-mailbox processing of real RZR replies; not executed |
| CR-004 | integration-assumption | Caller is legacy n8n with the service-role key until the cutover; request and response bodies unchanged, so n8n needs no change |

## Release Risk

| CR ID | Surface Type | Release Risk Level | Rationale |
|---|---|---|---|
| CR-001 | release-risk | low | No runtime change; new gate RG-06 is additive. Residual: `npm run quality` is red against the current portal because of DEF-004 (accepted risk), so the gate needs a recorded accepted-risk exception to be usable. |
| CR-002 | release-risk | critical | Confirmed anon read exposure of invoices, cheques and audit logs on PROD; forged-token write path. Client accepted the risk on 2026-12-14. |
| CR-003 | release-risk | medium | DEF-003 can advance invoices from an empty reply; DEF-004 is an accessibility critical. Client accepted the risk on 2026-12-14. |
| CR-004 | release-risk | low | 3-line change in one legacy function; behaviour only differs when `ryder_submitted_at` was already set; rollback is a revert plus redeploy |

## Recommended Replay Depth

| CR ID | Recommended Replay Depth | Rationale |
|---|---|---|
| CR-001 | test-replay | No runtime code, config, data script or implementation slice changes (rules out develop-replay); the change creates new validation scope and executes it. The harness is code, so it is governed through one change slice `CS-001-automated-quality-gate`; Govern refresh follows as a consequence. |
| CR-002 | develop-replay (only if reopened) | Migration plus edge function auth change; with the client decision the CR is rejected and no replay runs |
| CR-003 | develop-replay (only if reopened) | Portal source and dependency changes; with the client decision the CR is rejected and no replay runs |
| CR-004 | slice-local | One file inside S13; no design, requirement, flow or UI change; validation is a slice-local retest (TS-04-api-contract) |

## Decision Checkpoint Recommendation

- CR-001: Decision Checkpoint required (replay depth above artifact-only). Recommended option: accept with test-replay and the isolation constraint. The user already directed the change and confirmed "no portal code change".
- CR-002: Decision Checkpoint required (release risk critical). Recommended option by the analyst: accept and remediate DEV first. Client decision on 2026-12-14: reject and accept the risk. The checkpoint must record the accepted-risk owner, rationale, follow-up trigger and release impact.
- CR-003: Decision Checkpoint required (validation waiver and accepted risk). Same client decision; same accepted-risk fields required.
- CR-004: Decision Checkpoint required (portal change on a live system). The user approved the fix on 2026-12-14 ("okay you can fix this").

## Traceability Handoff

- 01.03: record the three decisions in `stages/change-control/decisions/decision-checkpoint.md`.
- 03.06: plan `CS-001-automated-quality-gate` and `CS-002-ingest-confirmation-submitted-at` (CR-004).
- 05.08 and 09.02: carry CR-002 and CR-003 as client-accepted risks under What Risk Remains; carry HARNESS-OBS-01 and RISK-ENV-01 as open observations.
- Requirement and flow IDs touched: REQ-001, REQ-002, REQ-005, REQ-010, REQ-011, REQ-013, REQ-018, REQ-019, REQ-020, REQ-024, REQ-025, REQ-027, REQ-030, REQ-033, NFR-001, NFR-003, NFR-004, NFR-008; FLOW-001 to FLOW-006, FLOW-008, FLOW-009, FLOW-011.

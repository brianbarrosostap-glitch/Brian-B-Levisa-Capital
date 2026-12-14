# Remediation Record — REM-001 Low-Level Design

## Source Context

- Remediation ID: REM-001
- Defect IDs: DEF-001 (low) — Customer status label missing for Ready for Payment
- Affected Implementation Slice: S03 (`slices/S03-customer-advance-request/`)
- Failed Test Slices: TS-01
- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md`
- Remediation Index: `stages/develop/remediation-records/remediation-index.md`
- Defect Register: `stages/test/defect-register.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `full-stack-feature-implementer`

Status: `waived` — client accepted known risk (user, 2026-12-14: "ignore these known risks, we can avoid it"); portal is live and no code/DB change is approved; resolution trigger: client reopens the risk. This design is kept so the fix can be executed unchanged if the client reopens the risk. Nothing below has been applied to the portal.

## Low-Level Remediation Design

| Area | Decision |
|---|---|
| Root cause | See "Root Cause Detail" |
| Fix boundary | Only `src/tokens.js` (CUSTOMER_STATUS_LABEL, lines 94-107); no other behaviour changes |
| Files / components likely affected | `src/tokens.js` (CUSTOMER_STATUS_LABEL, lines 94-107) |
| Data or migration impact | None. Display-only mapping; the DB enum is unchanged (charter: keep the enum as-is). |
| Security impact | Positive: removes one internal-status leak on the Ryder-free customer portal (REQ-011). No auth impact. |
| QA capability obligations | unit-validation |
| Selected stack / tool family | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` |

## Root Cause Detail

`CUSTOMER_STATUS_LABEL` maps 12 of the 13 `invoice_status` enum values. `Ready for Payment` (a legacy enum value still counted by `dashboard_metrics` and by the admin filter group in `src/lib/masterFilters.js:12`) has no entry, so `customerStatus(s)` falls back to `s` and the customer portal shows the raw internal status. The customer status filters in `customer/AdvancedInvoices.jsx` only know the five customer words, so such an invoice matches no filter.

## Exact Fix Design

- In `src/tokens.js`, add one entry to `CUSTOMER_STATUS_LABEL`: `'Ready for Payment': 'Submitted',` placed between `Payment Requested` and `Advance Confirmed` (same lifecycle position as Payment Requested, so the customer word is `Submitted`).
- No other mapping changes; `customerStatus()` stays as is; `ADMIN_STATUS_LABEL` is not touched.

## Validation Design

In `adlc/qa-harness/tests/unit/tokens.test.js` flip `it.fails('DEF-001 ...')` to `it(...)`; run `npm test` in `adlc/qa-harness` — expect 0 failed and no remaining DEF-001 expected-fail. Root `npm run build` must still pass.

## Deployment Order

Frontend only: merge to `develop` (Vercel Preview, DEV), customer UAT, then `main`. Portal is live: nothing is deployed until the client reopens the risk and approves the change.

## Rollback

Revert the one-line commit.

## Trace

- Requirements: REQ-011
- Flows: FLOW-003
- Screen mocks: SM-009, SM-010
- Feature: F03
- Retest test slices: TS-01

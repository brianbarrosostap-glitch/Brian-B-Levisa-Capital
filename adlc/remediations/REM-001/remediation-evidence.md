# Remediation Evidence — REM-001

## Source Context

- Remediation ID: REM-001
- Record path pattern: `remediations/{remediationId}/` with {remediationId} = REM-001
- Defect IDs: DEF-001 (severity low; register status `accepted-risk`)
- Affected Implementation Slice: S03 (`slices/S03-customer-advance-request/`)
- Failed Test Slices: TS-01
- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md` (decision `accepted-risk`)
- Remediation Index: `stages/develop/remediation-records/remediation-index.md` (status `waived`)
- Defect Register: `stages/test/defect-register.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `full-stack-feature-implementer`

## Remediation Status

- Status: `waived`
- Reason: client accepted known risk (user, 2026-12-14: "ignore these known risks, we can avoid it"); portal is live and no code/DB change is approved; resolution trigger: client reopens the risk. Before the client decision this item was `blocked` (portal is live — awaiting client approval for code/DB change); the client decision supersedes that.
- Waiver owner: client (Brian / Levisa Capital); recorded by `full-stack-feature-implementer`
- Resolution trigger: client reopens the risk; then status moves to `ready` and this prompt is executed.
- No code, config or database change was made. Portal files remain byte-identical to HEAD `8f2818b`.

## Remediation Evidence

| Evidence Area | Selected Stack / Tool Family | Result | Evidence Path | Notes |
|---|---|---|---|---|
| Code changes | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | none (waived) | `remediations/REM-001/low-level-design.md` | Fix designed only: `src/tokens.js` (CUSTOMER_STATUS_LABEL, lines 94-107) |
| Unit validation | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | not run (waived) | `adlc/qa-harness/` | Defect evidence remains the CR-001 harness result (backbone section 13) |
| Component validation | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | not-applicable / not run | n/a | No change made |
| API / browser / data / security validation | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | not run (waived) | `stages/test/defect-register.md` | In `adlc/qa-harness/tests/unit/tokens.test.js` flip `it.fails('DEF-001 ...')` to `it(...)`; run `npm test` in `adlc/qa-harness` — expect 0 failed and no remaining DEF-001 expected-fail |
| Defect disposition | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | waived | `stages/test/defect-register.md` | Defect stays `accepted-risk` (open but accepted); Test owns closure |

## Changed Files

None. Planned files if reopened: `src/tokens.js` (CUSTOMER_STATUS_LABEL, lines 94-107).

## Retest Handoff

Retest is waived and not scheduled. If the client reopens DEF-001 and the fix reaches `fixed-pending-retest`, retest runs through `05.05 Execute Test Slice` with retestTestSlices: TS-01.

| Retest Test Slice | Scope | Evidence Expected | Owner |
|---|---|---|---|
| TS-01 | DEF-001: Customer status label missing for Ready for Payment | In `adlc/qa-harness/tests/unit/tokens.test.js` flip `it.fails('DEF-001 ...')` to `it(...)`; run `npm test` in `adlc/qa-harness` — expect 0 failed and no remaining DEF-001 expected-fail | qa-engineer |

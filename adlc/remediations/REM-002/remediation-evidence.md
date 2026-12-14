# Remediation Evidence — REM-002

## Source Context

- Remediation ID: REM-002
- Record path pattern: `remediations/{remediationId}/` with {remediationId} = REM-002
- Defect IDs: DEF-002 (severity medium; register status `accepted-risk`)
- Affected Implementation Slice: S05 (`slices/S05-dashboard-audit-todos/`)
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
| Code changes | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | none (waived) | `remediations/REM-002/low-level-design.md` | Fix designed only: `src/hooks/useDateRange.js` line 19 (`iso` helper) |
| Unit validation | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | not run (waived) | `adlc/qa-harness/` | Defect evidence remains the CR-001 harness result (backbone section 13) |
| Component validation | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | not-applicable / not run | n/a | No change made |
| API / browser / data / security validation | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | not run (waived) | `stages/test/defect-register.md` | In `adlc/qa-harness/tests/unit/useDateRange.test.js` flip `it.fails('DEF-002 ...')` to `it(...)`; run `npm test` with TZ=Asia/Kolkata and again with TZ=UTC — both must pass |
| Defect disposition | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` | waived | `stages/test/defect-register.md` | Defect stays `accepted-risk` (open but accepted); Test owns closure |

## Changed Files

None. Planned files if reopened: `src/hooks/useDateRange.js` line 19 (`iso` helper).

## Retest Handoff

Retest is waived and not scheduled. If the client reopens DEF-002 and the fix reaches `fixed-pending-retest`, retest runs through `05.05 Execute Test Slice` with retestTestSlices: TS-01.

| Retest Test Slice | Scope | Evidence Expected | Owner |
|---|---|---|---|
| TS-01 | DEF-002: Dashboard date presets one day early east of UTC | In `adlc/qa-harness/tests/unit/useDateRange.test.js` flip `it.fails('DEF-002 ...')` to `it(...)`; run `npm test` with TZ=Asia/Kolkata and again with TZ=UTC — both must pass | qa-engineer |

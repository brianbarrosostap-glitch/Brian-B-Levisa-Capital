# Remediation Evidence — REM-008

## Source Context

- Remediation ID: REM-008
- Record path pattern: `remediations/{remediationId}/` with {remediationId} = REM-008
- Defect IDs: DEF-008 (severity medium; register status `accepted-risk`)
- Affected Implementation Slice: S00 (`slices/S00-platform-foundation/`)
- Failed Test Slices: TS-04 (npm audit review), TS-08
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
| Code changes | Frontend dependency set (npm; frontend-react); `npm audit --omit=dev`, `npm run build` (Vite 8), `npm run lint` (ESLint) | none (waived) | `remediations/REM-008/low-level-design.md` | Fix designed only: `package.json` line 17 (`react-router-dom ^7.17.0`), `package-lock.json` |
| Unit validation | Frontend dependency set (npm; frontend-react); `npm audit --omit=dev`, `npm run build` (Vite 8), `npm run lint` (ESLint) | not run (waived) | `adlc/qa-harness/` | Defect evidence remains the CR-001 harness result (backbone section 13) |
| Component validation | Frontend dependency set (npm; frontend-react); `npm audit --omit=dev`, `npm run build` (Vite 8), `npm run lint` (ESLint) | not-applicable / not run | n/a | No change made |
| API / browser / data / security validation | Frontend dependency set (npm; frontend-react); `npm audit --omit=dev`, `npm run build` (Vite 8), `npm run lint` (ESLint) | not run (waived) | `stages/test/defect-register.md` | Root `npm audit --omit=dev` shows 0 high; `npm run build` passes; `npm run lint` stays at the 84-error baseline; `npm run test:e2e` in `adlc/qa-harness` still loads the login screen. |
| Defect disposition | Frontend dependency set (npm; frontend-react); `npm audit --omit=dev`, `npm run build` (Vite 8), `npm run lint` (ESLint) | waived | `stages/test/defect-register.md` | Defect stays `accepted-risk` (open but accepted); Test owns closure |

## Changed Files

None. Planned files if reopened: `package.json` line 17 (`react-router-dom ^7.17.0`), `package-lock.json`.

## Retest Handoff

Retest is waived and not scheduled. If the client reopens DEF-008 and the fix reaches `fixed-pending-retest`, retest runs through `05.05 Execute Test Slice` with retestTestSlices: TS-04, TS-08.

| Retest Test Slice | Scope | Evidence Expected | Owner |
|---|---|---|---|
| TS-04, TS-08 | DEF-008: Unused react-router-dom with advisories | Root `npm audit --omit=dev` shows 0 high; `npm run build` passes; `npm run lint` stays at the 84-error baseline; `npm run test:e2e` in `adlc/qa-harness` still loads the login screen. | qa-engineer |

# Remediation Record — REM-008 Low-Level Design

## Source Context

- Remediation ID: REM-008
- Defect IDs: DEF-008 (medium) — Unused react-router-dom with advisories
- Affected Implementation Slice: S00 (`slices/S00-platform-foundation/`)
- Failed Test Slices: TS-04 (npm audit review), TS-08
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
| Fix boundary | Only `package.json` line 17 (`react-router-dom ^7.17.0`), `package-lock.json`; no other behaviour changes |
| Files / components likely affected | `package.json` line 17 (`react-router-dom ^7.17.0`), `package-lock.json` |
| Data or migration impact | None. |
| Security impact | Removes 1 high and 1 moderate dependency advisory from the production bundle surface. |
| QA capability obligations | security-validation, build/static gate |
| Selected stack / tool family | Frontend dependency set (npm; frontend-react); `npm audit --omit=dev`, `npm run build` (Vite 8), `npm run lint` (ESLint) |

## Root Cause Detail

`react-router-dom` (and its transitive `react-router`) is declared in `dependencies` but nothing under `src/` imports it — the portal routes by `profiles.role` and a localStorage tab key, not by URL routes. `npm audit --omit=dev` reports 2 vulnerabilities (1 high, 1 moderate) through these two packages.

## Exact Fix Design

- Preferred: `npm uninstall react-router-dom` at the repo root (removes it from `package.json` and the lockfile; `react-router` goes with it).
- Alternative: upgrade to the patched 7.x release named by `npm audit` if the client wants to keep it for future URL routing.
- Confirm first with a search that no file under `src/` imports `react-router` (true at HEAD `8f2818b`).

## Validation Design

Root `npm audit --omit=dev` shows 0 high; `npm run build` passes; `npm run lint` stays at the 84-error baseline; `npm run test:e2e` in `adlc/qa-harness` still loads the login screen.

## Deployment Order

Frontend dependency change: `develop` (Vercel Preview) then `main`. Portal is live: nothing is deployed until the client reopens the risk and approves the change.

## Rollback

Re-add the dependency (revert commit).

## Trace

- Requirements: NFR-008
- Flows: not-applicable
- Screen mocks: not-applicable
- Feature: F00 foundation (S00)
- Retest test slices: TS-04, TS-08

# Remediation Record — REM-002 Low-Level Design

## Source Context

- Remediation ID: REM-002
- Defect IDs: DEF-002 (medium) — Dashboard date presets one day early east of UTC
- Affected Implementation Slice: S05 (`slices/S05-dashboard-audit-todos/`)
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
| Fix boundary | Only `src/hooks/useDateRange.js` line 19 (`iso` helper); no other behaviour changes |
| Files / components likely affected | `src/hooks/useDateRange.js` line 19 (`iso` helper) |
| Data or migration impact | None. Query parameters only; no schema change. |
| Security impact | None. |
| QA capability obligations | unit-validation |
| Selected stack / tool family | Frontend React 19 + Vite 8 (frontend-react); Vitest 3 + jsdom in `adlc/qa-harness` |

## Root Cause Detail

`const iso = (d) => d.toISOString().slice(0, 10)` formats a Date built at LOCAL midnight (`new Date(y, m, 1)`) in UTC. In Asia/Kolkata (UTC+05:30) local midnight is 18:30 of the previous day in UTC, so every preset start and end is one day early (This Month on 2026-11-14 gives 2026-10-31 to 2026-11-29). The dashboard RPCs `dashboard_metrics`, `dashboard_volume`, `dashboard_profit_trend` then count the last day of the previous period and drop the last day of the current one.

## Exact Fix Design

- Replace the helper in `src/hooks/useDateRange.js:19` with a local-components formatter:

```js
const pad = (n) => String(n).padStart(2, '0')
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
```

- No change to `rangeForPreset`, to the persisted keys (`admin.dashboard.preset`, `admin.dashboard.custom`) or to the RPC signatures. Custom ranges already arrive as YYYY-MM-DD strings and are unaffected.

## Validation Design

In `adlc/qa-harness/tests/unit/useDateRange.test.js` flip `it.fails('DEF-002 ...')` to `it(...)`; run `npm test` with TZ=Asia/Kolkata and again with TZ=UTC — both must pass. Root `npm run build` must pass; lint count stays at the 84-error baseline.

## Deployment Order

Frontend only: `develop` (Vercel Preview, DEV) then `main`; admin compares dashboard tile counts for This Month before and after. Portal is live: nothing is deployed until the client reopens the risk and approves the change.

## Rollback

Revert the commit.

## Trace

- Requirements: REQ-018
- Flows: FLOW-009
- Screen mocks: SM-002
- Feature: F05
- Retest test slices: TS-01

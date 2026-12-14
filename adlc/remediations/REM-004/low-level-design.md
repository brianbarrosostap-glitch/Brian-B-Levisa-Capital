# Remediation Record — REM-004 Low-Level Design

## Source Context

- Remediation ID: REM-004
- Defect IDs: DEF-004 (high) — Sign-in screen accessibility violations
- Affected Implementation Slice: S01 (`slices/S01-auth-role-routing/`)
- Failed Test Slices: TS-06, TS-05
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
| Fix boundary | Only `src/pages/Login.jsx` (outer wrapper line 38, heading line 72, labels lines 94-98 and 118-122, inputs lines 100 and 125, show-password button lines 140-149, helper text line 171); no other behaviour changes |
| Files / components likely affected | `src/pages/Login.jsx` (outer wrapper line 38, heading line 72, labels lines 94-98 and 118-122, inputs lines 100 and 125, show-password button lines 140-149, helper text line 171) |
| Data or migration impact | None. |
| Security impact | None (no change to `signInWithPassword`). |
| QA capability obligations | accessibility-validation, browser-e2e-validation, visual-parity-validation |
| Selected stack / tool family | Frontend React 19 + Vite 8 (frontend-react); axe-core 4.14.1 injected via playwright-core 1.62.1 on local Chromium (revision 1234); screenshot review |

## Root Cause Detail

The show/hide-password button contains only an icon (Eye / EyeOff) and has no text, aria-label or title, so it has no accessible name (axe critical `button-name`). The two label elements have no `htmlFor` and the inputs no `id`, so the labels are not programmatically associated. The "Need access? Contact" helper text uses `C.textMut` (#8fa3b0) on white, about 2.6:1, below the 4.5:1 WCAG AA minimum (axe serious `color-contrast`). The page has no main landmark and no level-1 heading (axe moderate `landmark-one-main`, `page-has-heading-one`, `region`).

## Exact Fix Design

- Show-password button: add `aria-label={showPw ? 'Hide password' : 'Show password'}`, `aria-pressed={showPw}` and the same text as `title`; change the icon colour from `C.textMut` to `C.textSm` (non-text contrast 3:1).
- Labels: add `htmlFor="login-email"` / `htmlFor="login-password"` and matching `id` on the two inputs.
- Helper text (line 171): `color: C.textSm` (#4a6070, about 6.6:1 on white) instead of `C.textMut`. Tokens only, no hex (NFR-003).
- Landmarks: render the outer wrapper (line 38) as a main element instead of a div, and the "Welcome back" title (line 72) as a level-1 heading element with `margin: 0` added to keep the same look.
- No change to sign-in logic, error messages or routing.

## Validation Design

`npm run test:e2e` in `adlc/qa-harness` must exit 0 with zero critical and zero serious axe violations in `tests/e2e/artifacts/axe-report.json`; smoke assertions still pass. Review `login-desktop.png` and `login-mobile.png` against SM-001 (TS-07). Root `npm run build` passes.

## Deployment Order

Frontend only: `develop` (Vercel Preview) then `main`. Portal is live: nothing is deployed until the client reopens the risk and approves the change.

## Rollback

Revert the commit.

## Trace

- Requirements: REQ-001
- Flows: FLOW-001
- Screen mocks: SM-001
- Feature: F01
- Retest test slices: TS-06, TS-05, TS-07

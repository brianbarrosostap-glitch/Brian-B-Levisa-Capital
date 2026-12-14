# QA Status Dashboard

Use this artifact as the central QA readiness rollup for project owners, Test, Govern, and cs-dashboard.

## Source Context

- QA Strategy: `stages/design/architecture-hld/qa-strategy.md`
- Develop Slice Execution Plan: `stages/develop/implementation-plan/implementation-plan.md`
- Slice Execution Records: `stages/develop/prompt-library/prompt-index.md`
- Defect Register: `stages/test/defect-register.md`
- Last updated:
- Maintained by: `qa-architect`

## Overall QA Readiness

| Area | Status | Evidence | Notes |
|---|---|---|---|
| Requirements coverage | `<pass | fail | blocked | partial | not-started>` | `<path>` | `<notes>` |
| Flow coverage | `<pass | fail | blocked | partial | not-started>` | `<path>` | `<notes>` |
| Slice QA status | `<pass | fail | blocked | partial | not-started>` | `<path>` | `<notes>` |
| Screen mock parity | `<pass | fail | blocked | partial | not-applicable>` | `<path>` | `<notes>` |
| Project tool capability readiness | `<pass | fail | blocked | partial | not-applicable>` | `<path>` | `<notes>` |
| Defect posture | `<pass | fail | blocked | partial>` | `<path>` | `<notes>` |
| Release quality gate | `<pass | fail | blocked | waived | pending>` | `<path>` | `<notes>` |

## Slice QA Status

| Slice ID | Capability Obligations | Tests Required | Tests Created | Latest Result | Defects / Blockers | Waivers | Evidence | QA Status |
|---|---|---|---|---|---|---|---|---|
| `<Sx>` | `<capabilities or n/a>` | `<unit/API/E2E/accessibility/security/etc.>` | `<yes | no | partial | blocked>` | `<pass | fail | blocked | not-run | not-applicable>` | `<DEF ids or blocker>` | `<waiver ids or none>` | `<evidence path>` | `<ready | needs-fix | blocked | waived | pending>` |

## Project Tool Capability Status

| Capability | Selected Tool | Selected Stack / Tool Family | Selection Status | Slices | Execution Profile | Evidence Expected | Latest Result | Readiness |
|---|---|---|---|---|---|---|---|---|
| `<browser-e2e-validation>` | `<tool or TBD>` | `<Angular | React | Node | Python | .NET | Java | MongoDB | PostgreSQL | Microsoft SQL | browser | security | performance | mixed | not-applicable | selection-pending>` | `<selected | selection-pending | not-applicable>` | `<Sx list>` | `<local | CI | platform runner | manual | TBD>` | `<screenshots/traces/reports/logs>` | `<pass | fail | blocked | not-run>` | `<ready | blocked | partial | not-applicable>` |

## Capability Evidence Status

| Capability | Selected Stack / Tool Family | Required Scope | Test Case IDs | Test Slice Keys | Evidence Paths | Latest Result | Missing Evidence | Defects / Waivers / Blockers | Release Impact |
|---|---|---|---|---|---|---|---|---|---|
| unit-validation |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |
| component-validation |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |
| api-contract-validation |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |
| browser-e2e-validation |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |
| visual-parity-validation |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |
| accessibility-validation |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |
| security-validation |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |
| test-data-management |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |
| data-quality-validation |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |
| performance-validation |  |  |  |  |  | pass / fail / blocked / pending / waived / not-applicable |  |  |  |

## Failed Test And Defect Summary

| Failure ID | Slice ID | Capability / Test Type | Failure Classification | Defect ID | Blocker | Owner | Retest Status | Disposition |
|---|---|---|---|---|---|---|---|---|
| `<FAIL-####>` | `<Sx>` | `<unit | API | browser-e2e | accessibility | security | regression | UAT>` | `<product defect | parity gap | regression | data issue | integration issue | tooling/environment blocker | accepted risk | deferred>` | `<DEF-#### or n/a>` | `<blocker or n/a>` | `<owner>` | `<pending | passed | failed | blocked | not-required>` | `<open | fixed | waived | deferred | accepted-risk>` |

## QA Gate Notes

- Open critical/high defects:
- Blocked capabilities:
- Pending required evidence:
- Failed tests requiring remediation:
- Accepted risks or waivers:
- Retest queue:
- Release recommendation:

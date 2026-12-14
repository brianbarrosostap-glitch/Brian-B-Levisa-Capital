# Test Automation Record

## Slice Identity

- Test Slice Key:
- Test Slice Name:
- Status:
- Automation Owner:
- Source Test Slice Plan:

## Automation Assets

| Asset ID | Path / Command | Capability | Selected Stack / Tool Family | Test Cases | Source Trace | Status | Evidence / Smoke Result | Notes |
|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  | planned / implemented / blocked / deferred / waived |  |  |

## Capability Boundary

| Capability | Selected Tool | Selected Stack / Tool Family | Implemented Here | Execution Activity | Notes |
|---|---|---|---|---|---|
| browser-e2e-validation |  |  | yes / no / blocked | 05.05 Execute Test Slice |  |
| visual-parity-validation |  |  | yes / no / blocked | 05.05 Execute Test Slice |  |
| unit-validation |  |  | no | Develop / Build evidence reconciliation | Keep separate from component validation. |
| component-validation |  |  | no / selection-pending | 05.05 Execute Test Slice or manual/reconciled evidence | Keep separate from unit validation. |

## Automation Disposition By Capability

| Capability | Selected Stack / Tool Family | Test Case IDs | Automation Disposition | Asset / Command | Evidence Output | Blocker / Waiver / Notes |
|---|---|---|---|---|---|---|
|  |  |  | automated / manual / blocked / not-automatable / deferred / waived / not-applicable |  |  |  |

## UI Contract Automation Mapping

Use this section when browser-e2e-validation or visual-parity-validation is in scope. Automation should verify screen mock and UI contract continuity, not only content presence.

| Mock ID | UI Contract Path | Route / State | Checks Implemented | Evidence Output | Status | Notes |
|---|---|---|---|---|---|---|
|  |  |  | `<screenshot | DOM structure | style/token assertion | responsive viewport | accessibility>` |  | `<ready | blocked | not-applicable>` |  |

## Commands

| Command | Purpose | Scope Guard | Status | Notes |
|---|---|---|---|---|
|  |  |  | ready / blocked / deferred |  |

## Evidence Capture

| Evidence Kind | Path / Convention | Produced By | Status |
|---|---|---|---|
|  |  |  | configured / produced / blocked / not-applicable |

## Handoff To Execution

- Ready for `05.05 Execute Test Slice`: yes / no
- Known blockers:
- Waivers / accepted risks:
- Do not claim execution pass/fail from this record.

# Test Slice Index

## Source Context

- Test Plan:
- Test Case Catalog:
- Test Data And Environment Readiness:
- QA Strategy:
- Last updated:
- Maintained by: `qa-architect`

## Test Slices

| testSliceKey | testSliceName | scopeType | sourceTrace | capabilityFocus | selectedStackOrToolFamily | sliceKeys | testCaseIds | environment | status | automationStatus | executionStatus | testSlicePath | automationRecordPath | executionRecordPath | defectIds | retestStatus | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  |  | functional / browser-e2e-validation / visual-parity-validation / api-contract-validation / data-quality-validation / migration-validation / regression / security / accessibility / performance |  |  |  |  |  |  | planned / ready / automation-ready / in-progress / passed / failed / blocked / deferred / waived | not-started / in-progress / ready / blocked / deferred / waived | not-run / in-progress / passed / failed / blocked / deferred / waived | stages/test/test-slices/{testSliceKey}/test-slice-plan.md | stages/test/test-slices/{testSliceKey}/test-automation-record.md | stages/test/test-slices/{testSliceKey}/test-execution-record.md |  | not-required / pending / passed / failed / blocked |  |

## Executable Validation Scope

Use this section to prove each test slice has a coherent execution scope. Mixed-capability slices must preserve separate results per capability.

| testSliceKey | Capability Focus | Selected Stack / Tool Family | Execution Command Or Manual Protocol | Shared Fixture / Environment | Evidence Flow | Mixed-Capability Rationale |
|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |

## Rollup

| Status | Count | Notes |
|---|---:|---|
| Planned |  |  |
| Ready |  |  |
| Automation Ready |  |  |
| In Progress |  |  |
| Passed |  |  |
| Failed |  |  |
| Blocked |  |  |
| Deferred |  |  |
| Waived |  |  |

## Governance Notes

- Register one row per independently executable test slice.
- Keep `testSliceKey` stable once assigned.
- Preserve selected stack/tool-family from QA Strategy and Develop evidence through automation and execution records.
- Use only statuses listed in the Test Slices table.
- Do not mark a test slice passed unless its execution record contains executed or reconciled evidence.

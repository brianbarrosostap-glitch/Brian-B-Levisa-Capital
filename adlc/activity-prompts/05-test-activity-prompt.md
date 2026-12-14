# Test Stage Overview Prompt

Use the ADLC 2.1.0 Test phase as a stage workflow, not as a single omnibus activity.

## Objective

Coordinate independent QA validation across focused Test activities:

1. `05.01 Test Planning`
2. `05.02 Test Case And Slice Planning`
3. `05.03 Test Data And Environment Readiness`
4. `05.04 Implement Test Slice Automation` repeatable per-test-slice automation entries
5. `05.05 Execute Test Slice` repeatable per-test-slice execution entries
6. `05.06 Defect Triage And Remediation Planning`
7. `05.07 QA Evidence And Exit Report`

## Required Outputs

- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Per-slice Test Slice Plans: `stages/test/test-slices/<testSliceKey>/test-slice-plan.md`
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`
- Per-slice Test Automation Records: `stages/test/test-slices/<testSliceKey>/test-automation-record.md`
- Per-slice Test Execution Records: `stages/test/test-slices/<testSliceKey>/test-execution-record.md`
- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md`
- Defect Register: `stages/test/defect-register.md`
- QA Status Dashboard: `stages/test/qa-status-dashboard.md`
- Test Exit Report: `stages/test/test-exit-report.md`

The legacy `stages/test/test-strategy.md` artifact remains as a compatibility alias and may summarize or point to the focused Test stage outputs.

## Overlay Check

Review Quality, Automation, Security, Risk, and Compliance obligations that apply to this phase. Record applicable obligations in the generated artifacts or as referenced evidence.

## Rules

- Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.
- Stay within the active phase by default.
- Treat cross-phase changes as proposals unless explicitly approved.
- Do not recreate standalone QA, Security, UI Design, or Prompt Library stages.
- Keep prompt/package guidance slice-local during Develop.
- Treat slice-local tests, fixtures, implementation evidence, and QA Overlay reconciliation as Develop-owned evidence inputs.
- Test owns independent validation, test case design, execution evidence, defect triage, retest disposition, traceability rollup, and exit recommendation.
- Test owns test-slice planning, automation implementation, independent execution evidence, defect triage, retest disposition, traceability rollup, and exit recommendation.
- `05.02 Test Case And Slice Planning` creates both the QA test case catalog and the executable test slice inventory.
- `05.04 Implement Test Slice Automation` builds automation assets for one test slice; `05.05 Execute Test Slice` runs or reconciles them and records evidence.
- `05.06 Defect Triage And Remediation Planning` maps failures to remediation work; Develop fixes through `03.04` and `03.05`; `05.05` retests impacted test slices.
- `05.07 QA Evidence And Exit Report` produces the final Test rollup after triage, remediation, and retest are dispositioned.
- Do not mark a slice, capability, or release gate as passed when open critical/high defects remain unless an explicit accepted-risk disposition is recorded.
- Preserve selected vs selection-pending project tool capability status; do not silently promote pending capabilities to passed.

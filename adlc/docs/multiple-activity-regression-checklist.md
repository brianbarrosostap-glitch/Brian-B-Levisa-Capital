# Multiple Activity Regression Checklist

Use this checklist before validating a fresh ADLC project such as `YASH-SL-L2C-V4`.

## Methodology Contract

- `02.07 Screen Mock Planning` produces only `screen-mock-inventory.md` and support records.
- `02.08 Generate Screen Mock Slices` is a repeatable template with `02.08.{mockId}` instances.
- `03.01 Develop Slice Execution Plan` creates the implementation workload.
- `03.02 Slice Execution Records` preserves slice package and prompt-index obligations.
- `03.03 Implement Slice` is a repeatable template with `03.03.{sliceKey}` instances.
- `05.04 Implement Test Slice Automation` and `05.05 Execute Test Slice` are repeatable templates with `{testSliceKey}` instances.
- Repeatable templates include `instanceExecutionPolicy`, `rollupPolicy`, and `displayPolicy`.

## Platform Checks

- Stage workspaces show singleton activities separately from generated work items.
- Generated screen mocks appear under Screen Mock Generation after `02.07`.
- Generated implementation slices appear under Implementation Slices after `03.01` and `03.02`.
- Generated test slices appear under Test Slice Workload after `05.02 Test Case And Slice Planning` creates or refreshes the Test Slice Index.
- Opening a generated row routes to one activity instance.
- Running a generated activity affects only the selected instance.

## codestudioSAA Dashboard Checks

- Design workspace shows the screen mock generation workload from `screen-mock-inventory.md`.
- Develop workspace shows implementation slices from physical slice folders or plan/prompt index rows, not handoff rows.
- Test workspace shows the test-slice workload from `test-slice-index.md`.
- Status is derived from source rows and evidence, with blocked/deferred/not-applicable rows not treated as executable ready work.

## Rollup Checks

- Planning artifacts are counted once.
- Generated executable instances are counted once.
- Support records contribute evidence but do not create workload rows.
- Parent stage status reflects required planning outputs plus generated instance posture.

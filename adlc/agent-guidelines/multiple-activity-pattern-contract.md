# Multiple Activity Pattern Contract

## Purpose

Use this contract when one methodology activity must produce many executable work items.

The canonical lifecycle is:

`planning activity -> generated instance inventory -> repeatable activity template -> one selected execution run -> rollup`

## Vocabulary

- Planning activity: a singleton activity that creates or refreshes the governing inventory.
- Generated instance inventory: the markdown table or slice registry that lists executable rows.
- Repeatable activity template: a methodology `activityTemplates` entry with `templateKind: repeatable`.
- Generated activity instance: one row-derived activity, such as `02.08.{mockId}`, `03.03.{sliceKey}`, or `05.05.{testSliceKey}`.
- Execution run: one run against one generated activity instance.
- Rollup: parent activity and stage status derived from required planning artifacts plus generated executable instance status.

## Contract

1. A planning activity must not bulk-execute generated instances.
2. A repeatable template must execute exactly one selected generated instance.
3. Generated instance IDs must be stable and derived from the source row key.
4. Generated instance display IDs must show the template display ID plus the selected row key.
5. Source rows, not handoff/support rows, are the canonical workload inventory.
6. Support records provide evidence only; they must not create additional executable rows.
7. Parent rollups must count executable generated instances once.
8. A generated instance may be skipped only when its source row is `not-applicable`, `deferred`, `waived`, or explicitly blocked.

## ADLC 2.1.0 Reference Patterns

| Pattern | Planning Activity | Repeatable Template | Source Inventory | Instance Key |
|---|---|---|---|---|
| Screen mocks | `02.07 Screen Mock Planning` | `02.08 Generate Screen Mock Slices` | `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` | `mockId` |
| Implementation slices | `03.01 Develop Slice Execution Plan` and `03.02 Slice Execution Records` | `03.03 Implement Slice` | `stages/develop/prompt-library/prompt-index.md` | `sliceKey` |
| Test slices | `05.01` through `05.03` planning outputs, with `05.02` creating the test case catalog and test slice inventory | `05.04`, `05.05` | `stages/test/test-slices/test-slice-index.md` | `testSliceKey` |

## Required Metadata

Every repeatable template should define:

- `templateKind: repeatable`
- `instanceSource.sourceKind`
- `instanceSource.path`
- `instanceSource.rowKey`
- `instanceSource.statusField`
- `instanceSource.includeStatuses`
- `instanceIdPattern`
- `instanceDisplayIdPattern`
- `instanceNamePattern`
- `parameterKeys`
- `instanceExecutionPolicy`
- `rollupPolicy`
- `displayPolicy`

## Execution Policy

Use:

```json
{
  "scope": "single-instance",
  "selectionRequired": true,
  "bulkExecutionAllowed": false
}
```

This means a user instruction such as `Run 02.08.MOCK-001` or `implement S8` must bind to one row and must not process the entire inventory.

## Rollup Policy

Rollups should use the source status field and evidence from generated instance artifacts. Support records can strengthen evidence, but they cannot add workload rows.

# Implementation Plan

Use this document to translate approved requirements, approved flow artifacts, and `stages/design/solution/solution.md` into a staged delivery plan for prompt authoring and implementation across the whole application.

## Planning Context

Source trace:
- `<planning run reference and source artifacts when applicable>`

- Planning target: `<application or initiative>`
- Plan status: `<draft|approved|revised>`
- Primary sources:
  - `<requirements artifact>`
  - `<flow artifact>`
  - `stages/design/solution/solution.md`
- Scope summary: `<one or two sentences>`

## Delivery Phases

Source trace:
- `<planning run reference and source artifacts when applicable>`

| Phase | Goal | Entry criteria | Exit criteria | Notes |
|---|---|---|---|---|
| `<phase>` | `<goal>` | `<entry>` | `<exit>` | `<notes>` |

## Implementation Slices

Source trace:
- `<planning run reference and source artifacts when applicable>`

Use the canonical slice-id convention `S0`, `S1`, `S2`, and so on in ascending sequence.

| Slice ID | Slice Name | User / business outcome | Delivery surface | Route, API, data, or area | Requirement IDs | Flow IDs | Required Screen Mock IDs | Required Mock Paths | Required UI Contract Paths | Mock Authority | Dependencies | Prerequisites | Authoring readiness | Status | Planned handoff |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `S0` | `<name>` | `<outcome>` | `<frontend|backend|data|integration|full-stack>` | `<route-area>` | `<REQ ids or n/a>` | `<flow ids or n/a>` | `<mock ids or n/a>` | `<paths or n/a>` | `<ui-contract paths or n/a>` | `<required parity | close reference | inspiration only | not-applicable>` | `<deps>` | `<bootstrap|data|integration|QA|mock-approval|ui-contract-approval|none>` | `<ready|blocked>` | `<planned|drafted|implemented|verified>` | `<feature prompt or implementation target>` |

For UI-bearing slices, `Required Screen Mock IDs`, `Required Mock Paths`, `Required UI Contract Paths`, and `Mock Authority` are mandatory. If screen mocks or their UI contract sidecars are not yet generated, reviewed, or approved enough for implementation, mark the slice `blocked` or record `mock-approval` / `ui-contract-approval` as a prerequisite instead of treating visual parity as optional.

## Project Tool Capability Plan

Map QA Strategy capability decisions into slice-level obligations. Do not select a concrete tool here unless QA Strategy or an explicit project decision already selected it.

| Slice ID | Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Source REQ / FLOW / MOCK | Required Tests Or Checks | Required Test Data | Evidence Expected | Execution Profile | Status | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `S0` | `<unit-validation | component-validation | api-contract-validation | browser-e2e-validation | accessibility-validation | visual-parity-validation | security-static-analysis | other>` | `<required | recommended | not-applicable | blocked>` | `<tool | TBD | not-applicable>` | `<Angular | React | Node | Python | .NET | Java | MongoDB | PostgreSQL | Microsoft SQL | browser | security | performance | mixed | not-applicable | selection-pending>` | `<REQ/FLOW/MOCK refs>` | `<tests/checks>` | `<fixture/seed/account/customer/etc.>` | `<reports/logs/screenshots/traces/evidence path>` | `<local | CI | platform runner | manual | TBD>` | `<ready | selection-pending | blocked | waived | not-applicable>` | `<notes>` |

Capability planning rules:

- UI-bearing critical journeys should explicitly evaluate `browser-e2e-validation`, accessibility, and visual/mock parity.
- Every slice must explicitly evaluate `unit-validation` and, for UI-bearing slices, `component-validation`; mark either capability `not-applicable`, `waived`, `blocked`, or `pending` with rationale when no slice-specific evidence is required.
- Every slice must have explicit rows for every QA Strategy capability that is selected, required, selection-pending, deferred, or not applicable; never omit a capability row because it appears irrelevant.
- Backend/data/integration slices should mark browser E2E `not-applicable` with rationale rather than leaving it blank.
- Evidence from one validation capability must not be used to satisfy another capability. Browser E2E evidence does not close `unit-validation` or `component-validation`; API evidence does not close unit/component obligations; each capability needs its own evidence or explicit disposition.
- Required capabilities with no selected tool must be marked `selection-pending` or `blocked` according to QA Strategy severity.
- Selected stack/tool-family must be preserved from QA Strategy and `Required Stack-Aware QA Tooling Matrix`; do not substitute methodology-supported defaults for project-selected choices.
- Evidence expectations must be concrete enough for `03.03 Implement Slice` to create or update tests, data, and evidence without rediscovering QA scope.
- A slice cannot be considered `verified` unless every required capability row is supported by capability-specific evidence or explicitly dispositioned as `waived`, `blocked`, `pending`, or `not-applicable` with rationale, owner, and downstream impact.

## Shared Prerequisites

Source trace:
- `<planning run reference and source artifacts when applicable>`

- `<shared shell / platform / design-system / data prerequisite>`

## Dependency And Sequencing Model

Source trace:
- `<planning run reference and source artifacts when applicable>`

- Build first:
- Parallelizable next:
- Deferred until prerequisites land:

## Risks, Blockers, And `TBD` Gaps

Source trace:
- `<planning run reference and source artifacts when applicable>`

- `<risk or gap>`

## Slice ID Reconciliation

- Preserved slice IDs:
- Renumbered slice IDs:
- Downstream references reconciled:

## Downstream Prompting Guidance

Source trace:
- `<planning run reference and source artifacts when applicable>`

- Prompt authoring order:
- Slices needing stricter source clarification:
- Slices safe for immediate prompt authoring:
- Non-frontend or cross-surface slices and their intended execution targets:

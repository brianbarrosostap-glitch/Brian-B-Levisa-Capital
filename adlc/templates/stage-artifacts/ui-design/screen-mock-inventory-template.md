# Screen Mock Inventory

Use this template to create or refresh the generated screen mock inventory under `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`.

## Source Context

- Scope target: `<project or scope>`
- Requirements discovery source: `stages/plan/requirements/requirements.md`
- Flow discovery source: `stages/design/flow/flow.md`
- Feature reconciliation source: `stages/design/solution/feature-end-to-end-architecture.md`
- Design-system source: `stages/design/ui-design/DESIGN.md`
- Global shell source: `stages/design/ui-design/global-shell.html`
- UI contract sidecar convention: `stages/design/ui-design/screen-mocks/<feature>/<screen-or-state>.ui-contract.md`
- Global-shell source: `stages/design/ui-design/global-shell.html`
- Last updated: `<date>`
- Maintained by: `agents/frontend-ui-designer.md`

## Screen Inventory Summary

- Feature screen sets analyzed:
- Route/workspace screen count:
- Material state mock count:
- Planned mock count:
- Generated mock count:
- Review-ready mock count:
- Approved authoritative mock count:
- Deferred mock count:
- Blocked mock count:
- Not-applicable feature count:
- Required-parity mock count:
- Close-reference mock count:
- Inspiration-only mock count:
- Required-parity ready count:
- Required-parity blocked/deferred count:

## Feature Screen Set Decisions

Use one row per user-facing feature or feature family. Derive the required screen set from Requirements and Flow first, then reconcile against Feature End To End Architecture for feature, route, and slice completeness before generation begins. Include persona, role, and scope variants when they materially change visible fields, actions, navigation, data visibility, masking, workflow path, or restricted/error behavior.

| Feature / Source Reference | Route Or Workspace Family | Required Screen Set | Generated Mock Rows | Deferred Or Blocked Rows | Not-Applicable Rows | Decision Notes |
|---|---|---|---|---|---|---|
| `<feature id/name>` | `<route/workspace family>` | `<landing/detail/default/partial-data/access/etc.>` | `<mock ids>` | `<mock ids or none>` | `<mock ids or none>` | `<notes>` |

## Screen Mock Catalog

Each row represents one route, workspace, dialog, drawer, or material screen state, not a whole feature unless the feature truly has only one material user-facing screen.

`required parity` means the mock is authoritative for implementation. The row must summarize the rendered labels, fields, actions, statuses, navigation elements, validations, and material state elements that make the mock ready for functional and visual parity review.

| Mock ID | Feature / Source Reference | Screen Or State | Mock Path | UI Contract Path | Authority Level | Requirement References | Flow References | Primary Role | Route / Workspace | State Coverage | Rendered Elements Summary | Design-System Dependencies | Parity Readiness | Candidate Slice Relevance | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `<mock-id>` | `<feature id/name>` | `<screen/state>` | `stages/design/ui-design/screen-mocks/<feature>/<file>.html` | `stages/design/ui-design/screen-mocks/<feature>/<file>.ui-contract.md` | `<required parity | close reference | inspiration only | blocked | not-applicable>` | `<REQ ids>` | `<flow ids/sections>` | `<role>` | `<route/workspace/TBD>` | `<default/loading/empty/error/etc.>` | `<labels/fields/actions/statuses/navigation/validations rendered>` | `<design tokens/components/shell regions/layout primitives>` | `<planned | generated | review-ready | approved | deferred | blocked | not-applicable>` | `<capability/likely future slice area, not final slice id unless already known>` | `<notes>` |

Slice IDs are usually not known when this inventory is first generated. Use `Candidate Slice Relevance` for capability-level planning hints only. Final slice-to-mock mapping is owned by `03.01 Develop Slice Execution Plan` and reconciled by `03.02 Slice Execution Records`.

## Required-Parity Checklist

| Mock ID | Labels Rendered | Fields / Columns Rendered | Actions Rendered | Navigation / Shell Rendered | States / Validations Rendered | Missing Or Deferred Elements | Functional And Visual Parity Ready |
|---|---|---|---|---|---|---|---|
| `<mock-id>` | `<yes/no/partial>` | `<yes/no/partial>` | `<yes/no/partial>` | `<yes/no/partial>` | `<yes/no/partial>` | `<none or list>` | `<yes/no>` |

## Not-Applicable Feature Surfaces

| Feature / Source Reference | Reason UI Mock Is Not Applicable | Evidence Source | Downstream Note |
|---|---|---|---|
| `<feature id/name>` | `<backend/data/integration-only/etc.>` | `<source path/section>` | `<planning or prompt-library note>` |

## Deferred Or Blocked Mock Coverage

| Feature / Screen | Status | Blocking Or Deferral Reason | Required Upstream Decision | Owner / Follow-Up |
|---|---|---|---|---|
| `<feature/screen>` | `<deferred | blocked>` | `<reason>` | `<artifact or TBD>` | `<owner>` |

## Design Adherence Summary

| Check | Result | Evidence |
|---|---|---|
| `DESIGN.md` token and component adherence | `<pass | partial | blocked>` | `<notes>` |
| UI contract sidecar present for generated mocks | `<pass | partial | blocked>` | `<notes>` |
| Global shell inheritance documented | `<pass | partial | blocked>` | `<notes>` |
| `global-shell.html` shell/navigation/content-region adherence | `<pass | partial | blocked>` | `<notes>` |
| Responsive desktop/tablet/mobile behavior | `<pass | partial | blocked>` | `<notes>` |
| Accessibility and non-color-only status cues | `<pass | partial | blocked>` | `<notes>` |

## Downstream Recommendations

- Planning updates:
- Slice-mock mapping recommendations:
- Prompt-library updates:
- Slice implementation notes:
- QA and visual-parity notes:

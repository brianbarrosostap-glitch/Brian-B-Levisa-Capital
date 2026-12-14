# Flow

Use this template to create or refresh generated flow-stage artifacts under `stages/design/flow/`.

## Source Context

- Scope target: `<project or scope>`
- Source requirements:
  - `<requirements artifact or decision>`
- Intake source paths:
  - `<stages/00-project-intake/...>`
- Last updated: `<date>`
- Maintained by: `agents/business-analyst.md`

## Flow Inventory

| Flow ID | Flow Name | Primary Actor | Trigger | Outcome | E2E Candidate | UAT Critical |
|---|---|---|---|---|---|---|
| `FLOW-001` | `<flow name>` | `<actor>` | `<trigger>` | `<outcome>` | `<yes | no | TBD>` | `<yes | no | TBD>` |

## Start And End Conditions

- Start conditions:
  - `<condition>`
- End conditions:
  - `<condition>`

## Main Flow

### `FLOW-001` - `<flow name>`

1. `<step>`
2. `<step>`
3. `<step>`

## Alternate And Exception Flows

| Flow ID | Condition | Behavior | Resolution |
|---|---|---|---|
| `FLOW-001A` | `<condition>` | `<behavior>` | `<resolution>` |

## Data And Integration Touchpoints

- Inputs:
  - `<input>`
- Outputs:
  - `<output>`
- External systems:
  - `<system>`

## QA And Evidence Touchpoints

| Flow ID | Persona / Role Variant | Test Data Setup | External Dependency Setup | Evidence To Capture | Notes |
|---|---|---|---|---|---|
| `FLOW-001` | `<persona/role>` | `<records, fixtures, seed data, account/customer state, or TBD>` | `<service, browser, queue, file, auth, or not-applicable>` | `<screenshot, trace, API result, audit log, report, or TBD>` | `<notes>` |

## Validation And Decision Rules

- `<rule>`

## Warnings, Confirmations, And Transactions

- Warnings:
  - `<warning behavior>`
- Confirmation behavior:
  - `<confirmation behavior>`
- Persistence or transaction checkpoints:
  - `<checkpoint>`

## Dependencies And Open Gaps

- External approvals or data inputs:
  - `<dependency>`
- Unresolved flow gaps:
  - `<TBD>`

## Downstream Notes

- Architecture:
- UI design:
- Quality:
- Browser and project-tool capability considerations:
- Planning:

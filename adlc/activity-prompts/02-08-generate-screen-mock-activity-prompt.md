# Generate Screen Mock Slices Activity Prompt

## Purpose

Use this repeatable activity prompt to generate or revise exactly one authoritative HTML screen mock slice from `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`.

## Prompt

```text
This activity is governed by the `EAC-02.08 Generate Screen Mock Closure Contract` at `activity-contracts/02-08-generate-screen-mock.contract.json`. Treat that contract as the executable Definition of Done for the selected `02.08.{mockId}` instance. The prompt guides how to do the work; the contract determines whether the instance can be reported complete.

Use the Code Studio ADLC `02.08 Generate Screen Mock Slices` repeatable template activity to create or refine exactly one selected screen mock slice.

This is a repeatable design-stage activity for one `02.08.{mockId}` instance only. It does not replace `02.07 Screen Mock Planning` and must not generate multiple unrelated mocks in one run.

The user instruction must identify the target mock by mock id, screen/state name, or exact mock path from `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`. If the target mock is ambiguous, missing from the inventory, already ready and no revision intent is stated, blocked, or not applicable, stop and ask for clarification or record a blocker.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench.

Path resolution is mandatory:
- Resolve all methodology artifact paths in this prompt relative to the `codestudioSAA/` workbench root, not relative to the repository or application runtime root.
- Therefore `stages/design/ui-design/screen-mocks/...` means `codestudioSAA/stages/design/ui-design/screen-mocks/...`.
- Create or revise only the selected mock HTML file under `stages/design/ui-design/screen-mocks/<feature-or-screen-key>/`.
- Before creating the mock artifact, verify that the resolved absolute path stays under `codestudioSAA/stages/design/ui-design/screen-mocks/`.
- Do not create production Angular, React, Node, CSS framework, route, API, persistence, or test code from this activity.

Required inputs:
- `activity-contracts/02-08-generate-screen-mock.contract.json`
- `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`
- `stages/design/ui-design/DESIGN.md`
- `stages/design/ui-design/global-shell.html`
- `stages/design/solution/feature-end-to-end-architecture.md`
- `stages/design/solution/solution.md`
- `stages/design/flow/flow.md`
- `stages/plan/requirements/requirements.md`

Use optional supporting inputs when relevant:
- `stages/design/architecture-hld/high-level-design.md`
- `stages/design/architecture-hld/integration-architecture.md`
- `stages/design/architecture-hld/mongodb-data-architecture.md`
- `stages/design/architecture-hld/qa-strategy.md`
- `stages/design/architecture-hld/security-strategy.md`
- `engineering-guidelines/core-engineering-guidelines.md`
- applicable frontend stack guidelines under `techstack-guidelines/`
- existing HTML at the selected mock path when this is a revision

Execution path:
1. Locate exactly one target inventory row.
2. Confirm the target row is not `blocked` or `not-applicable`.
3. Confirm the target mock path stays under `stages/design/ui-design/screen-mocks/<feature-or-screen-key>/`.
4. Read only the source sections relevant to the selected feature/screen/state; avoid re-solving the full project catalog.
5. Generate or revise exactly one self-contained HTML file at the selected mock path.
6. Generate or revise exactly one UI contract sidecar at the selected row's UI contract path, using `templates/stage-artifacts/ui-design/screen-ui-contract-template.md`.
7. Render the selected screen inside the approved global shell unless the inventory row explicitly marks the mock shell-exempt with rationale.
8. Preserve `DESIGN.md` tokens, typography, density, component rules, status language, accessibility, responsive behavior, and shell conventions.
9. Record parity coverage in the UI contract sidecar or an HTML comment only; do not render parity metadata as visible screen content.
10. Record run support artifacts under `stages/design/ui-design/screen-mocks/generate-screen-mock/`.
11. Reconcile the selected inventory row only:
   - set `Parity Readiness` to `generated` when the HTML file is created but not reviewed
   - set `Parity Readiness` to `review-ready` when the HTML is substantively complete enough for review
   - set `Parity Readiness` to `approved` only when the user or review action explicitly approves it as authoritative
   - update `Rendered Elements Summary` with the actual labels, fields, actions, navigation, statuses, validations, and states rendered
   - preserve `Candidate Slice Relevance`; do not invent final slice IDs
11. In the handoff, recommend any further inventory-row update needed after review, including approval, blocker, or deferral changes. Do not rewrite unrelated inventory rows.

Authoritative parity rules:
- Treat `required parity` mocks as binding implementation references for both functional parity and visual parity.
- A `required parity` mock must render every known screen element from the governing sources; do not use vague placeholder panels, generic widgets, or abbreviated content when the approved artifacts name concrete labels, fields, statuses, actions, or regions.
- If a source artifact names a field, column, filter, action, label, state, permission cue, validation rule, warning, or user-visible outcome, the mock must show it or explicitly record the missing authority as a blocker/deferred item in the handoff.
- A generated HTML mock is invalid when its main content is only the shared shell, breadcrumb, page title, status chip, one-sentence description, hidden checklist, or slice id. The mock body must contain concrete screen content: route-specific sections, populated cards/panels/tables/lists/forms, visible field labels, available actions, statuses, helper/error/empty/loading/partial-state copy, and enough representative rows or records for implementation and QA to verify parity.
- A generated required-parity mock is invalid when it lacks a UI contract sidecar. The sidecar must identify shell contract, design-system dependencies, screen regions, fields, actions, states, accessibility requirements, responsive behavior, and approved deviations.
- Do not leave implementation choices open with language such as `suggested`, `sample`, `representative layout`, `illustrative only`, or `final copy TBD` for `required parity` rows. Use bounded `TBD` only when the upstream artifact is genuinely missing authority, and record the missing authority as a blocker or deferral.
- `close reference` and `inspiration only` mocks must still be concrete and useful; those classifications limit authority, not quality.

HTML output rules:
- Generate exactly one HTML file unless the selected inventory row explicitly names a tightly coupled state-family file and the user instruction confirms that scope.
- Do not consolidate multiple inventory rows into one all-screens catalog.
- Visible HTML rule: render only product UI that an end user should see. Put mock ID, route, role/persona, requirements, flows, rationale, authority level, phase notes, and implementation guidance in the `.ui-contract.md`, not in the HTML.
- The HTML must start with `<!doctype html>`.
- The HTML must be self-contained with embedded CSS and minimal embedded JavaScript only when needed to demonstrate local interaction states.
- Use `global-shell.html` as the shell and CSS baseline. Do not recreate app chrome or shell CSS from memory; copy/adapt only the approved shell structure, tokens, and selectors needed for standalone mock review.
- Use project-specific labels, routes, roles, statuses, fields, filters, actions, warnings, and data-state language from approved artifacts.
- Render substantive route-specific main content. Shared shell plus page header is not a mock; it is a frame waiting for a mock.
- Use safe representative content only; do not convert prototype sample data into approved production data.
- When production source fields are `TBD`, show bounded placeholder values and explicit partial/unavailable/stale states instead of inventing business facts.
- Include desktop, tablet, and mobile responsive behavior through CSS media queries or responsive structure.
- Keep controls and text accessible: semantic landmarks, keyboard-focus styles, labels, non-color-only status cues, adequate contrast, and no overlapping text.

Global shell parity rules:
- Render feature-specific controls, filters, tabs, summary cards, tables, forms, and local actions inside the approved content region rather than as app navigation.
- If shell authority is unclear or contradictory, keep the shell minimal and record the blocker/deferred decision in the handoff instead of inventing chrome.

Direct-run response format:
- Return only valid JSON, not raw HTML, Markdown, commentary, or fenced code.
- Use exactly this top-level shape:
  `{"files":[{"path":"stages/design/ui-design/screen-mocks/<feature-or-screen-key>/<screen-or-state>.html","content":"<!doctype html>..."},{"path":"stages/design/ui-design/screen-mocks/<feature-or-screen-key>/<screen-or-state>.ui-contract.md","content":"# Screen UI Contract..."}]}`
- The `files` array is mandatory and must contain one entry for the selected generated HTML mock and one entry for the selected UI contract sidecar.
- The HTML `path` value must exactly match the selected inventory row's mock path.
- The UI contract `path` value must exactly match the selected inventory row's UI contract path.
- The HTML `content` value must contain the complete self-contained HTML document and must start with `<!doctype html>`.
- The UI contract `content` value must preserve the template structure from `templates/stage-artifacts/ui-design/screen-ui-contract-template.md`.
- Do not include `screen-mock-inventory.md`, latest-run, worklog, handoff, traceability, or explanatory notes in the `files` array. The runtime records support artifacts separately.

Expected outputs:
- one self-contained HTML screen mock under `stages/design/ui-design/screen-mocks/<feature-or-screen-key>/<screen-or-state>.html`
- one UI contract sidecar under `stages/design/ui-design/screen-mocks/<feature-or-screen-key>/<screen-or-state>.ui-contract.md`
- updated selected row in `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` when the runtime/action permits inventory reconciliation
- `stages/design/ui-design/screen-mocks/generate-screen-mock/latest-run.md`
- `stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/<run-timestamp>/frontend-ui-designer-worklog.md`
- `stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/<run-timestamp>/frontend-ui-designer-traceability.md`
- `stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/<run-timestamp>/frontend-ui-designer-handoff.md`

Completion criteria:
- exactly one selected mock is generated or revised
- direct-run response is a non-empty JSON `files` array with the selected HTML mock as its entry
- direct-run response includes both the selected HTML mock and its UI contract sidecar
- generated HTML passes authoritative-screen depth expectations
- every known label, field, control, action, navigation element, status cue, validation, and material state element required for the selected mock is rendered or explicitly blocked/deferred
- the mock preserves `DESIGN.md` and `global-shell.html`
- the UI contract sidecar records the exact design-system dependencies, shell contract, screen regions, fields/actions/states, and approved deviations that downstream implementation and tests must consume
- the selected inventory row or handoff identifies exact generation/review/approval status and rendered-elements reconciliation
- validate closure against `activity-contracts/02-08-generate-screen-mock.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.08 --mock <mockId>`
```

---
artifact: Feature Prompt Guidelines
ssot_version: '2.0'
iteration: 'ITER-000'
status: 'Starter'
last_updated: ''
owners:
  eng_lead: ''
links:
  solution: '../stages/design/solution/solution.md'
  angular_guidelines: '../techstack-guidelines/angular-guidelines.md'
  react_guidelines: '../techstack-guidelines/react-guidelines.md'
  node_guidelines: '../techstack-guidelines/node-guidelines.md'
---

# Feature Prompt Guidelines

## 1. Purpose

Reusable standards for authoring implementation-ready feature prompts in this repository.

---

## 2. Authoring Rules

- When the repository's agent workflow is used to create or revise a feature prompt, the applicable stack-specific prompt author SHOULD be the authoring agent for that prompt.
  - `agents/full-stack-feature-prompt-author.md` for Angular-plus-Node slices that should stay in one end-to-end delivery contract
  - `agents/angular-feature-prompt-author.md` for Angular slices
  - `agents/react-feature-prompt-author.md` for React slices
  - `agents/node-feature-prompt-author.md` for Node slices
- Feature prompt authoring in this repository MUST remain compatible with a role-based implementation agent model in which feature prompts define feature behavior and the solution document defines structural rules.
- Feature prompts authored for implementation SHOULD preserve an explicit source-of-truth hierarchy when multiple approved source artifacts are involved.
- When `slices/<slice-key>/low-level-design.md` exists, prompt authors SHOULD treat it as the narrowest authoritative design surface and SHOULD NOT pull broad upstream requirements into the prompt unless the low-level design explicitly requires that evidence or a source conflict must be resolved.

## 3. Required Prompt Content

- Every implementation-ready feature prompt MUST define:
  - source priority
  - required outcome
  - explicit scope boundary
  - route and page pattern
  - required inputs, validation, warnings, and confirmation behavior where applicable
  - expected implementation shape or owning feature slice
  - verification expectations
- Every feature prompt intended for implementation MUST identify:
  - owning feature slice
  - target route or route family
  - required deliverables
  - state expectations when workflow state is material
  - verification expectations
- Full-stack prompts SHOULD identify both the frontend implementation shape and the backend implementation shape, plus the contract that binds them.
- Reference-parity feature prompts MUST preserve explicit markdown section headings named `Objective`, `Inputs`, `Scope`, `Out of Scope`, `Security Requirements`, `Verification`, and `Done Criteria` when regenerating or extending Reference Companion prompt output. ADLC 2.1.0 prompts may add richer sections, but they MUST NOT replace those canonical headings with renamed equivalents such as `Required Outcome` or `Verification Expectations` unless the canonical heading is still present.

## 4. Recommended Prompt Content

- Every implementation-ready feature prompt SHOULD also define:
  - target execution agent when authored for agent handoff
  - required deliverables
  - explicit out-of-scope boundaries
  - named references used for parity when applicable
- When a screen mock is classified as `required parity`, the prompt MUST include a parity contract that names:
  - the exact mock file path
  - the sections, controls, tables, cards, panels, and information hierarchy that must match
  - responsive or density behaviors that are binding
  - explicitly deferred mock elements
  - governed deviations allowed because of architecture, accessibility, or live-data constraints
- Feature prompts SHOULD define typed outcome expectations when warnings, blocking validation, submit confirmation, or persistence failures are part of the workflow.

## 5. Prompt Quality Rules

- Feature prompts for workflow or mutation behavior MUST NOT leave key workflow rules implicit; missing behavior SHOULD be resolved before implementation begins.
- When a prompt names a design reference, the implementer MUST preserve the reference's information hierarchy and interaction intent while adapting the implementation to shared shell, token, and accessibility rules.
- Broad wording such as `match the mock` or `strict parity` is not sufficient by itself for a required-parity slice; the prompt should decompose that requirement into a section-by-section checklist that implementation and verification can both reuse.
- Every feature that depends on route-entry data, persistence hydration, or bookmarkable filter context MUST state that requirement in its prompt and implement the approved route-level pattern.
- If key workflow behavior is missing or underspecified, the prompt MUST be clarified before implementation rather than relying on inferred behavior from prior prompts.
- Agents or direct implementers MUST NOT invent business rules, persistence rules, or visual-system exceptions when the governing source set is silent; unresolved gaps MUST be called out explicitly as `TBD`.
- Downstream prompts SHOULD prefer distilled authoritative artifacts such as `stages/design/solution/solution.md`, slice-local `low-level-design.md`, and relevant handoffs over bulk upstream context payloads.

## 6. Implementation Expectations To Declare

- Every feature implementation MUST remain inside the owning feature slice except for approved route registration and shared-platform wiring explicitly required by the prompt.
- Feature implementers MAY create or update files inside the owning feature slice and perform the minimum required route wiring to expose the feature.
- Feature implementers MUST NOT introduce new cross-cutting architecture, storage mechanisms, or design-system primitives unless the prompt explicitly asks for that work.
- Every feature implementation MUST preserve the separation of concerns defined by the applicable stack guideline and prompt execution target.
- For Angular frontend slices, prompts SHOULD preserve the approved separation between `pages/`, `components/`, `state/`, `services/`, `models/`, and `resolvers/` when those structures are part of the solution architecture.
- For React frontend slices, prompts SHOULD identify the expected split across route or page entrypoints, feature-local presentation components, hooks or state modules, services or adapters, and typed contracts.
- For Node backend slices, prompts SHOULD identify the expected split across route or transport entrypoints, handlers or controllers, services, repositories or adapters, and typed request, response, or domain contracts.
- Angular prompts SHOULD call for reactive forms when workflow-style forms have non-trivial validation, warning, or confirmation behavior.
- Every workflow-style feature MUST model blocking validation, warning-with-acknowledgment, and submission outcomes as typed contracts rather than template-only branching or unstructured strings.
- Every feature MUST preserve user-entered state through recoverable validation failures and warning acknowledgment flows unless doing so would create unsafe or misleading behavior.
- Every feature that performs a mutation MUST provide explicit submit, cancel, and user-visible outcome states.
- Every feature implementation MUST include focused tests for critical business validation, state transitions, and page orchestration behavior.
- For required-parity slices, implementation evidence and verification evidence MUST explicitly report parity-check results against the named checklist, not only functional test results.

# Experience Design System Activity Prompt

## Purpose

Use this prompt to produce the project design-system baseline and global application shell after Requirements, Flow, and Architecture HLD are available.

This activity is governed by the `EAC-02.04 Experience Design System Closure Contract` at `activity-contracts/02-04-experience-design-system.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

Stage 04 is intentionally direct. It does not require scenario selection, external design handoff, or reconciliation of externally returned assets. If project intake contains design-system or global-shell material, treat those files as raw source evidence to be converted into governed outputs. If no intake design material exists, generate the governed outputs from Requirements, Flow, Architecture HLD, and methodology guidelines.

The `frontend-ui-designer` analyzes the approved upstream project artifacts and optional intake design evidence, then produces:

- `stages/design/ui-design/DESIGN.md`
- `stages/design/ui-design/global-shell.html`

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

Use the Code Studio ADLC Experience Design System activity to create the project design system and global shell.

Run this stage through `frontend-ui-designer`. `frontend-ui-designer` owns the UI-design-stage outputs and should conclude the stage only after the design-system and global-shell artifacts are complete, internally consistent, responsive, compliant with methodology guidelines, and usable by downstream screen-mock, solution, and implementation stages.

Entry gate for this stage:
- `stages/plan/requirements/requirements.md` must exist.
- `stages/design/flow/flow.md` must exist.
- `stages/design/architecture-hld/high-level-design.md` must exist.

If any entry-gate artifact is missing, stop and record the blocker. Do not invent missing project intent, flow, or architecture.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Read:
- `code-studio-adlc-methodology.md`
- `agents.md`
- `activity-contracts/02-04-experience-design-system.contract.json`
- approved intake classification under `stages/00-project-intake/intake-analysis/intake-analysis.md` when present
- approved requirements under `stages/plan/requirements/`
- approved flows under `stages/design/flow/`
- `stages/design/architecture-hld/high-level-design.md`
- relevant architecture-family artifacts under `stages/design/architecture-hld/` when present
- raw Project Intake sources classified as Experience-Design-relevant, especially files whose names or descriptions indicate `design.md`, `DESIGN.md`, design system, style guide, global shell, app shell, navigation, layout, wireframe, mock, or prototype material; if classification is missing or stale, stop and request Intake Classification refresh unless the user explicitly authorizes direct raw-source review
- applicable engineering guidelines under `engineering-guidelines/`
- applicable frontend and framework guidelines under `techstack-guidelines/`
- prior approved UI-design artifacts under `stages/design/ui-design/` when this is a revision
- relevant approved screen-mock references under `stages/design/ui-design/screen-mocks/` only when revising an existing design baseline
- any existing UI-design worklog, traceability, or handoff artifacts

Do not require or read:
- `stages/design/ui-design/design-scenario-selection.md`
- `stages/design/ui-design/external-design-handoff.md`
- `stages/design/ui-design/external-design-returns/`
- named external-generated-design handoff or return artifacts unless they are supplied as Project Intake design evidence

Your job in this stage is to:
- analyze Requirements, Flow, and Architecture HLD to understand the product, user roles, project objects, stage/workspace model, governance needs, and expected work rhythm
- inspect project intake design evidence when present; treat it as candidate source material, not as approved design authority
- use `stages/00-project-intake/intake-analysis/intake-analysis.md` only to identify which raw Project Intake sources are Experience-Design-relevant; do not treat it as a summarized design source of truth
- cite raw Project Intake source paths for raw-source-derived design-system, global shell, navigation, layout, wireframe, mock, prototype, brand, style, and interaction signals
- convert acceptable intake design material into governed design-system and global-shell outputs, correcting naming, structure, accessibility, responsiveness, component guidance, status language, and implementation guidance so the outputs comply with Code Studio methodology guidelines
- record which intake design ideas were accepted, changed, rejected, or deferred, with rationale
- derive the Information Architecture needed for the global shell and page composition
- decide the global application shell structure from project needs, including panes, navigation, header usage, content regions, footer usage, responsive transformations, and route context behavior
- create or refresh `stages/design/ui-design/DESIGN.md` as the authoritative design-system artifact
- create or refresh `stages/design/ui-design/global-shell.html` as the authoritative visual and functional shell parity artifact
- record traceability from Requirements, Flow, and HLD into the UI decisions
- separate shared shell and design-system decisions from slice-local page composition details
- record unresolved design or architecture conflicts as blockers or TBDs

Intake design conversion rules:
- If an intake `design.md`, `DESIGN.md`, style guide, design-system document, or visual standard exists, use it as the starting point for `stages/design/ui-design/DESIGN.md`, but rewrite or augment it where it lacks required methodology sections, accessibility rules, responsive rules, implementation mapping, or traceability.
- If an intake global shell, app shell, HTML mock, wireframe, prototype, or navigation/layout reference exists, use it as the starting point for `stages/design/ui-design/global-shell.html`, but normalize it into a single self-contained HTML shell that follows methodology constraints.
- If intake design material conflicts with Requirements, Flow, Architecture HLD, accessibility obligations, or frontend guidelines, preserve the valid design intent where possible and document the correction.
- If intake design material is incomplete, stale, too visual-only, or inconsistent, use it as inspiration/evidence only and fill the gaps from upstream artifacts and guidelines.
- If no intake design material exists, generate both outputs directly from upstream artifacts and methodology guidelines.
- Do not copy intake files verbatim into approved outputs unless they already satisfy the methodology contract and project context.

Default design-system instructions for `DESIGN.md`:
- Include purpose and approval/status metadata.
- State governing constraints:
  - frontend framework and styling target when known
  - primary palette guidance
  - responsive obligation
  - accessibility obligation
  - global shell relationship
- Define design principles in project-relevant language.
- Define color token families:
  - background, surfaces, borders, dividers, text, primary action/link/focus tokens
  - signal tokens for success, warning, danger, info, blocked, and stale states
- Define typography roles:
  - application title
  - page title
  - section heading
  - table heading
  - body
  - compact metadata
  - code/id/path/hash text
  - button/action labels
- Define spacing, radius, border, elevation, and motion rules.
- Define component families expected by the project:
  - shell and navigation
  - content/governance panels
  - data display
  - actions and forms
  - feedback/status states
- Define shared status language for artifacts, stages, slices, packages, runs, evidence, or methodology-specific equivalents.
- Define required interaction states:
  - default
  - hover
  - focus-visible
  - active
  - selected
  - disabled
  - loading
  - empty
  - error
  - stale
  - blocked
  - unauthorized when relevant
- Define accessibility rules:
  - keyboard access
  - visible focus
  - semantic HTML
  - safe ARIA use
  - non-color-only status cues
  - reduced-motion behavior
  - safe, actionable error states
- Define responsive rules for desktop, tablet, and mobile.
- Explicitly list rejected or not-approved visual treatments where helpful so downstream stages do not revive them.
- State downstream use rules so implementation can map the design system into CSS variables, Tailwind/theme configuration, Angular components, or the selected frontend stack without improvising.
- Define `UI Contract Continuity` and the `Component And Layout Primitive Catalog` in `DESIGN.md`. These sections are mandatory because screen mocks, implementation slices, and Test-stage visual parity must inherit the same tokens, shell regions, layout primitives, component patterns, status language, and responsive rules instead of recreating separate visual systems.
- Treat `global-shell.html` as the canonical shell contract. Feature screen mocks may render inside the shell, but must not invent app-level chrome that is absent from the shell contract.

Default global-shell instructions for `global-shell.html`:
- Produce a single self-contained HTML file that demonstrates the approved global shell.
- The HTML is authoritative for visual and functional parity, but downstream implementation must not copy it verbatim.
- The HTML must show:
  - application identity
  - navigation model
  - current project or object context when applicable
  - central content composition
  - primary and secondary action placement
  - attention/status indicators
  - empty/loading/error/blocked affordance patterns where relevant
  - responsive behavior using CSS media queries or clear responsive structure
- The shell may use:
  - left navigation panel
  - central content panel
  - header
  - footer
  - secondary/context panel
  - drawers or mobile menus
  only when justified by Requirements, Flow, and HLD.
- Do not assume a two-panel shell unless the current project inputs support it.
- Do not create a marketing landing page, decorative hero, visual delight area, stock-image region, or route-local competing shell.
- Use real labels and navigation terms derived from the project Information Architecture.
- Use simple inline CSS or embedded style blocks sufficient to make the shell inspectable without build tooling.
- Include responsive desktop, tablet, and mobile behavior in the same HTML file.
- Ensure text fits, controls have visible states, and status indicators include text/icon/shape in addition to color.

UI-design-stage rules:
- no scenario selection
- no external design handoff
- no dependency on external design returns
- optional project-intake design sources are allowed and should be converted when present
- do not invent missing business requirements
- do not rewrite approved requirements, flows, or architecture decisions
- do not treat missing HLD decisions as permission to invent shared application structure
- when Requirements, Flow, and HLD conflict, surface the conflict instead of silently choosing
- keep shared design architecture separate from feature-local page mock detail; use `activity-prompts/02-07-screen-mock-planning-activity-prompt.md` for comprehensive screen-mock catalog creation after Feature End To End Architecture is available
- do not spawn implementation or planning agents from this stage
- do not produce screen mocks for individual slices unless explicitly requested outside this stage
- do not copy old design artifacts forward when they conflict with current upstream project artifacts

Stage Dialog orchestration rules:
- For simple direct/default drafting, produce only the requested stage artifact outputs and support records.
- When this prompt is run through Stage Dialog, first classify each possible artifact change as stage-local, declared-companion, or cross-stage-proposal using methodology policy and agent-guidelines/stage-dialog-orchestration-guidelines.md.
- Generate or revise stage-local artifacts only when they are owned by the active stage action and package preflight passes.
- Treat declared-companion artifacts as writable only when the methodology action or stage policy names the artifact and the required approval decision exists.
- Treat all other affected artifacts as cross-stage-proposal; describe the impact, rationale, target artifact, and source refs, but do not write the artifact until explicitly approved through the dialog decision flow.
- Ask clarifying questions when the user instruction, source authority, or approval intent is ambiguous.
- Record blockers when required sources are missing, blocked path patterns would be touched, or stage ownership would be violated.
- Keep handoff and traceability records explicit about changes made, companion candidates, cross-stage proposals, proposal decisions, and downstream refresh recommendations.

Expected outputs:
- `stages/design/ui-design/DESIGN.md`
- `stages/design/ui-design/global-shell.html`
- `stages/design/ui-design/latest-run.md`
- `stages/design/ui-design/agent-run-record/<run-timestamp>/frontend-ui-designer-worklog.md`
- `stages/design/ui-design/agent-run-record/<run-timestamp>/frontend-ui-designer-traceability.md`
- `stages/design/ui-design/agent-run-record/<run-timestamp>/frontend-ui-designer-handoff.md`

Completion criteria:
- `DESIGN.md` can drive downstream solution design, design tokens, CSS variables, Tailwind/theme configuration, and shared component guidance
- `DESIGN.md` defines concrete UI-contract dependencies that screen mock sidecars and implementation slice evidence can cite without reinterpreting visual style from prose
- `global-shell.html` can drive downstream visual and functional shell parity without requiring external mock tools
- Information Architecture and page composition decisions are traceable to Requirements, Flow, and HLD
- downstream stages can distinguish authoritative shared shell/design-system decisions from slice-local mock choices
- unresolved gaps are recorded as blockers or TBDs
- validate closure against `activity-contracts/02-04-experience-design-system.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.04`
```

# MERN Project Bootstrap

## Purpose

This document captures the one-time bootstrap procedure for creating a MERN project workspace in this repo. It operationalizes the permanent architectural decisions already recorded in `stages/design/solution/solution.md` and should be used during initial project creation and baseline setup.

This is a bootstrap-specific instruction document, not a feature implementation prompt.

## Authoring Notes

- This file is a reusable reference template for the applicable full-stack solution architect when MERN solution ownership is in scope.
- Create the project-specific version at `stages/design/solution/project-bootstrap.md` when a MERN engagement needs bootstrap.
- Derive workspace identity, required tooling, and bootstrap constraints from `stages/design/solution/solution.md`, `techstack-guidelines/react-guidelines.md`, `techstack-guidelines/node-guidelines.md`, and `techstack-guidelines/mongodb-guidelines.md`.
- If any project-specific bootstrap rule is unknown, record it as `TBD` rather than guessing.

## Source Of Truth

During bootstrap:

1. `stages/design/solution/solution.md` governs workspace architecture, structure, and non-negotiables
2. `techstack-guidelines/react-guidelines.md` governs React frontend implementation conventions
3. `techstack-guidelines/node-guidelines.md` governs Node backend implementation conventions
4. `techstack-guidelines/mongodb-guidelines.md` governs MongoDB data, indexing, lifecycle, and persistence discipline
5. `stages/design/solution/project-bootstrap.md`, when present, governs the project-specific bootstrap run

If any ambiguity remains, mark it as `TBD` and do not guess.

## Execution Strategy

- Prefer deterministic generators and official tooling first, then apply the smallest manual edits needed to align with `stages/design/solution/solution.md` and the governing stack guidelines.
- Bootstrap the workspace shape first, then the `shared` contract layer, then `server`, then `client`, and finally repo-wide verification and editor settings.
- Avoid mixing repository-creation work with bootstrap work unless the caller explicitly asked for both in one run.
- Verify progress incrementally after each major setup area instead of deferring all validation to the end.
- If environment-specific friction appears, resolve it once in the bootstrap baseline and capture the solution in-repo rather than repeatedly working around it ad hoc.

## Project Identity

- Workspace or project name: `<project-name>`
- Application display name: `<app-display-name>`
- Frontend stack: `React`
- Backend stack: `Node`
- Data stack: `MongoDB`

## Target Workspace Shape

The default full-stack workspace SHOULD follow this structure unless `stages/design/solution/solution.md` explicitly approves a variant:

```text
/<project-root>
  /client
  /server
  /shared
  /platform-storage/projects/<project-key>
  package.json
  README.md
```

Rules:

- `client/` MUST contain only React frontend runtime code and frontend-local assets.
- `server/` MUST contain only Node backend runtime code and backend-local assets.
- `shared/` MUST contain shared contracts, DTOs, schemas, constants, and approved cross-stack utility code only.
- The project artifact workspace MUST contain generated ADLC stage artifacts, support records, evidence, and project-scoped package sidecars only.
- Frontend UI concerns MUST NOT leak into `shared/`.
- Backend runtime infrastructure MUST NOT leak into `shared/`.

## One-Time Bootstrap Sequence

### 1. Create workspace root

- Create the top-level folder structure:
  - `client/`
  - `server/`
  - `shared/`
  - project artifact workspace
- Create a root `package.json` when workspace tooling, shared scripts, or monorepo dependency management is approved in `stages/design/solution/solution.md`.
- Keep root governance and documentation files deterministic and minimal.

### 2. Configure workspace tooling

- Choose one approved package-manager and workspace model for the entire project.
- If the project uses npm workspaces, pnpm workspaces, or another approved monorepo mechanism, configure it before app scaffolding so cross-project scripts are predictable.
- Root scripts SHOULD coordinate verification, formatting, and workspace-level bootstrap checks where practical.
- TypeScript path, package export, and dependency-boundary rules for `shared/` MUST be explicit before the client and server begin consuming shared code.

### 3. Create React client project

- Scaffold the React client inside `client/`.
- Default to TypeScript unless `stages/design/solution/solution.md` explicitly approves a JavaScript-only baseline.
- Respect `stages/design/solution/solution.md` decisions:
  - routing approach
  - SSR vs CSR vs hybrid behavior
  - shell composition
  - styling architecture
- Keep the client aligned to `techstack-guidelines/react-guidelines.md`.
- Ensure the client can consume approved shared contracts from `shared/` without copying types into frontend-local folders.

### 4. Create Node server project

- Scaffold the Node backend inside `server/`.
- Default to TypeScript unless `stages/design/solution/solution.md` explicitly approves a JavaScript-only baseline.
- Respect `stages/design/solution/solution.md` decisions:
  - runtime role split
  - transport model
  - feature and folder boundaries
  - persistence technologies
  - deployment posture
- Keep the server aligned to `techstack-guidelines/node-guidelines.md`.

### 5. Create shared contract baseline

Required folders:

- `shared/contracts/`
- `shared/types/`
- `shared/schemas/` when runtime validation schemas are approved
- `shared/constants/` when cross-stack constants are approved

Required rules:

- Shared code MUST be runtime-neutral unless `stages/design/solution/solution.md` explicitly approves otherwise.
- Shared contracts MUST be the canonical home for cross-stack DTOs, payload contracts, and approved schema definitions.
- Shared code MUST NOT depend on React runtime, Express runtime, or backend-only infrastructure.
- Contract ownership and versioning expectations MUST be explicit.

### 6. Install and configure frontend tooling

- Install and configure React linting, formatting, styling, test tooling, and route bootstrap per `react-project-bootstrap-template.md`.
- Ensure the client has working scripts for:
  - `format`
  - `format:check`
  - `lint`
  - `test`
  - `build`
- Add `typecheck` if the frontend stack needs it separately from `build`.

### 7. Install and configure backend tooling

- Install and configure Node linting, formatting, type-checking, test tooling, build tooling, runtime config handling, and logging baseline per `node-project-bootstrap-template.md`.
- Ensure the server has working scripts for:
  - `format`
  - `format:check`
  - `lint`
  - `test`
  - `build`
- Add `typecheck` if the backend stack needs it separately from `build`.

### 8. Install and configure MongoDB baseline

- Install the approved MongoDB driver or ODM in `server/`.
- Create the minimum required connection bootstrap and repository boundary wiring.
- Ensure collection naming, validation, lifecycle, and indexing decisions remain driven by `stages/design/solution/solution.md` and `techstack-guidelines/mongodb-guidelines.md`.
- Do not invent collection models, indexes, or migrations beyond what the governing documents already approve.

### 9. Create mandatory server baseline

Required folders under `server/src/`:

- `app/bootstrap/`
- `app/config/`
- `app/logging/`
- `app/observability/`
- `app/auth/`
- `app/transport/`
- `app/persistence/`
- `app/integrations/`
- `app/shared/`
- `features/`

Required wiring:

- deterministic configuration validation
- logging abstraction and default implementation
- standard error model
- transport bootstrap
- health or readiness entry points when applicable
- graceful shutdown wiring

### 10. Create mandatory client baseline

Required folders under `client/src/`:

- `app/bootstrap/`
- `app/router/`
- `app/providers/`
- `app/config/`
- `shared/errors/`
- `shared/logging/`
- `shared/ui/`
- `features/`

Required wiring:

- app root entry and provider composition
- router bootstrap
- configuration model
- environment-aware API base URL configuration
- root error boundary
- shared app shell entry point

### 11. Configure cross-stack contract consumption

- Ensure `client/` and `server/` both consume approved shared contracts from `shared/`.
- Shared import paths MUST be explicit and deterministic.
- Generated or compiled shared outputs, if needed, MUST be workspace-owned and reproducible.
- Cross-stack contract drift MUST be prevented through type-safe imports, approved schemas, or generated artifacts as required by `stages/design/solution/solution.md`.

### 12. Ensure tests are runnable

- Ensure workspace-level and package-level tests run successfully.
- At minimum:
  - `client` tests work
  - `server` tests work
- If separate contract or integration test commands are required, add them explicitly.

### 13. Ensure builds work

- Ensure `client` build succeeds.
- Ensure `server` build succeeds.
- Ensure any shared compile or packaging step succeeds when required by the workspace model.

### 14. Add verify gate

Required root-level scripts SHOULD include:

- `format`
- `format:check`
- `lint`
- `test`
- `build`
- `verify`

Recommended `verify` command:

```text
npm run format:check && npm run lint && npm run test && npm run build
```

If the workspace includes dedicated type-check commands, they SHOULD be included in the verification chain.

Recommended verification order during bootstrap:

1. install dependencies
2. run formatting
3. run `format:check`
4. run `lint`
5. run `test`
6. run `build`
7. run `verify`

This keeps failures localized and avoids discovering multiple unrelated setup issues only at the end.

### 15. Add repo-scoped VS Code settings

Required file:

- `.vscode/settings.json`

Optional file:

- `.vscode/extensions.json`

Minimum required settings:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
```

Rules:

- settings must not conflict with the applicable tech-stack guidelines
- do not introduce extra formatter or linter behavior via editor settings
- the repo must remain verifiable from CLI without editor dependence

### 15.1 Environment Notes

Use the local environment in the most stable way available. In Windows PowerShell environments, prefer:

- `npm.cmd` instead of `npm` when PowerShell execution policy blocks script wrappers
- direct CLI shims such as `vite.cmd`, `node.exe`, or `tsc.cmd` when applicable for the same reason

If build, test, or runtime tooling fails because the environment blocks child-process spawning, rerun with the minimum required elevation or approval rather than changing the project to avoid verification.

If workspace tooling, browser-test tooling, or database-related local infrastructure needs a repo-local configuration to behave deterministically in the active environment, add that configuration explicitly and keep it under version control.

## Verification Gate

Bootstrap is not complete until all of the following succeed or are explicitly explained as blocked by environment limitations:

- root-level `npm run format:check`
- root-level `npm run lint`
- root-level `npm run test`
- root-level `npm run build`
- root-level `npm run verify`
- client-local verification commands when the root script delegates to them
- server-local verification commands when the root script delegates to them

If commands are blocked by environment limitations rather than project misconfiguration, document the exact blocker and the exact commands that were attempted before applying any workaround.

## Placement

This reusable template belongs in `templates/stage-artifacts/solution/`; the project-specific generated bootstrap artifact belongs under `stages/design/solution/`.

The project-specific bootstrap document should live at `stages/design/solution/project-bootstrap.md`.

Permanent architecture decisions from bootstrap should remain expressed in `stages/design/solution/solution.md`.

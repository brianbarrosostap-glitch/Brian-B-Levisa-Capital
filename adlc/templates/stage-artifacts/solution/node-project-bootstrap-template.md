# Node Project Bootstrap

## Purpose

This document captures the one-time bootstrap procedure for creating the Node project in this workspace. It operationalizes the permanent architectural decisions already recorded in `stages/design/solution/solution.md` and should be used during initial project creation and baseline setup.

This is a bootstrap-specific instruction document, not a feature implementation prompt.

## Authoring Notes

- This file is a reusable reference template for the applicable Node solution architect when Node solution ownership is in scope.
- Create the project-specific version at `stages/design/solution/project-bootstrap.md` when a Node engagement needs bootstrap.
- Derive project identity, required tooling, and bootstrap constraints from `stages/design/solution/solution.md` and `techstack-guidelines/node-guidelines.md`.
- If MongoDB is in scope, also derive persistence bootstrap constraints from `techstack-guidelines/mongodb-guidelines.md`.
- If any project-specific bootstrap rule is unknown, record it as `TBD` rather than guessing.

## Source Of Truth

During bootstrap:

1. `stages/design/solution/solution.md` governs architecture, structure, and non-negotiables
2. `techstack-guidelines/node-guidelines.md` governs coding, runtime, resilience, security, and backend implementation conventions
3. `techstack-guidelines/mongodb-guidelines.md`, when MongoDB is in scope, governs data-model, indexing, lifecycle, and persistence discipline
4. `stages/design/solution/project-bootstrap.md`, when present, governs the project-specific bootstrap run

If any ambiguity remains, mark it as `TBD` and do not guess.

## Execution Strategy

- Prefer deterministic generators and official tooling first, then apply the smallest manual edits needed to align with `stages/design/solution/solution.md`, `techstack-guidelines/node-guidelines.md`, and any approved persistence guidelines.
- Avoid mixing repository-creation work with bootstrap work unless the caller explicitly asked for both in one run.
- Verify progress incrementally after each major setup area instead of deferring all validation to the end.
- If environment-specific friction appears, resolve it once in the bootstrap baseline and capture the solution in-repo rather than repeatedly working around it ad hoc.

## Project Identity

- Node project or service name: `<project-name>`
- Service display name: `<service-display-name>`
- Runtime role summary: `<http-api | worker | scheduler | webhook-processor | hybrid>`

## One-Time Bootstrap Sequence

### 1. Create Node project

- Use an approved Node scaffold, package-manager init flow, framework generator, or other project-approved baseline.
- Default to TypeScript unless `stages/design/solution/solution.md` explicitly approves a JavaScript-only baseline.
- Respect `stages/design/solution/solution.md` decisions:
  - runtime role split
  - transport model
  - feature and folder boundaries
  - persistence technologies
  - deployment posture
- Keep existing root governing documents in place when scaffolding into an already-prepared workspace.

### 2. Install and configure TypeScript

- Ensure the project is TypeScript-based unless `stages/design/solution/solution.md` explicitly says otherwise.
- Add or verify:
  - `tsconfig.json`
  - output and module settings aligned with the approved runtime
  - path alias rules if approved in `stages/design/solution/solution.md`
- Ensure type-checking is deterministic and repo-owned rather than editor-dependent.

### 3. Install and configure ESLint

- Add TypeScript-aware ESLint support.
- Configure lint targets for source, test, and scripts when applicable.
- Prefer official or well-supported ecosystem packages and generated baseline configuration where feasible.
- Ensure `npm run lint` works and exits successfully.

### 4. Install and configure Prettier

- Add Prettier config files.
- Ensure `npm run format` and `npm run format:check` exist and work.

### 5. Create mandatory service baseline

Required folders:

- `src/app/bootstrap/`
- `src/app/config/`
- `src/app/logging/`
- `src/app/observability/`
- `src/app/auth/`
- `src/app/transport/`
- `src/app/persistence/`
- `src/app/integrations/`
- `src/app/shared/`
- `src/features/`
- `test/`

Required bootstrap artifacts:

- process bootstrap entry
- configuration model and validated config loading
- logging abstraction and default implementation
- standard error model
- base transport bootstrap for the approved runtime role
- health or readiness entry points when applicable
- graceful shutdown wiring

Required wiring:

- register shared platform dependencies in deterministic order
- ensure configuration validation happens before runtime boot
- ensure logging is available before transport or worker startup
- wire graceful shutdown for open connections, listeners, and background work
- ensure runtime roles remain explicit rather than inferred from ad hoc imports

### 6. Install and configure testing baseline

- Install the approved unit and integration test tooling.
- Ensure `npm test` works.
- If separate contract, end-to-end, or worker-focused test commands are required by the chosen stack, add them explicitly.

### 7. Install and configure build baseline

- Ensure the approved build or compile command is present.
- Ensure `npm run build` succeeds.
- Ensure emitted artifacts align with the deployment model described in `stages/design/solution/solution.md`.

### 8. Install and configure environment handling

- Add approved environment configuration handling.
- Ensure runtime configuration, secrets, and service endpoints are sourced from environment or approved config boundaries rather than hardcoded values.
- If local development requires `.env` support, keep it explicit and compatible with the approved security posture.

### 9. Install and configure persistence baseline when needed

If MongoDB is in scope:

- install the approved MongoDB driver or ODM
- create the minimum required connection bootstrap and repository boundary wiring
- ensure connection lifecycle is explicit
- ensure collection naming, validation, and lifecycle decisions remain driven by `stages/design/solution/solution.md` and `techstack-guidelines/mongodb-guidelines.md`

If another persistence technology is in scope:

- create only the minimum approved baseline needed for connection bootstrap, repository ownership, and deterministic verification

Do not invent collection models, indexes, or migrations beyond what the governing documents already approve.

### 9.1 Environment Notes

Use the local environment in the most stable way available. In Windows PowerShell environments, prefer:

- `npm.cmd` instead of `npm` when PowerShell execution policy blocks script wrappers
- direct CLI shims such as `node.exe`, `tsc.cmd`, or framework-specific `.cmd` tools when applicable for the same reason

If build, test, or runtime tooling fails because the environment blocks child-process spawning, rerun with the minimum required elevation or approval rather than changing the project to avoid verification.

If runtime tooling, database emulation, or test infrastructure needs a repo-local configuration to behave deterministically in the active environment, add that configuration explicitly and keep it under version control.

### 10. Add verify gate

Required scripts:

- `format`
- `format:check`
- `lint`
- `test`
- `build`
- `verify`

Recommended additional script:

- `typecheck`

Recommended `verify` command:

```text
npm run format:check && npm run lint && npm run test && npm run build
```

If the project includes a dedicated `typecheck` script, it SHOULD be included in the verification chain.

Recommended verification order during bootstrap:

1. install dependencies
2. run formatting
3. run `format:check`
4. run `lint`
5. run `test`
6. run `build`
7. run `verify`

This keeps failures localized and avoids discovering multiple unrelated setup issues only at the end.

### 11. Add repo-scoped VS Code settings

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

- settings must not conflict with `techstack-guidelines/node-guidelines.md`
- do not introduce extra formatter or linter behavior via editor settings
- the repo must remain verifiable from CLI without editor dependence

## Verification Gate

Bootstrap is not complete until all of the following succeed or are explicitly explained as blocked by environment limitations:

- `npm run format:check`
- `npm run lint`
- `npm test`
- `npm run build`
- `npm run verify`

If a project uses a dedicated type-check command, include its status in the bootstrap record as well.

If a command is blocked by environment limitations rather than project misconfiguration, document the exact blocker and the exact command that was attempted before applying any workaround.

## Placement

This reusable template belongs in `templates/stage-artifacts/solution/`; the project-specific generated bootstrap artifact belongs under `stages/design/solution/`.

The project-specific bootstrap document should live at `stages/design/solution/project-bootstrap.md`.

Permanent architecture decisions from bootstrap should remain expressed in `stages/design/solution/solution.md`.

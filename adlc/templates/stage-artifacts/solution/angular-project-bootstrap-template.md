# Angular Project Bootstrap

## Purpose

This document captures the one-time bootstrap procedure for creating the Angular project in this repo. It operationalizes the permanent architectural decisions already recorded in `stages/design/solution/solution.md` and should be used during initial project creation and baseline setup.

This is a bootstrap-specific instruction document, not a feature implementation prompt.

## Authoring Notes

- This file is the reference template owned by `angular-solution-architect`.
- Create the project-specific version at `stages/design/solution/project-bootstrap.md`.
- Derive project identity, required tooling, and bootstrap constraints from `stages/design/solution/solution.md` and `techstack-guidelines/angular-guidelines.md`.
- If any project-specific bootstrap rule is unknown, record it as `TBD` rather than guessing.

## Source Of Truth

During bootstrap:

1. `stages/design/solution/solution.md` governs architecture, structure, and non-negotiables
2. `techstack-guidelines/angular-guidelines.md` governs coding, UX, security, resilience, and style conventions
3. `stages/design/solution/project-bootstrap.md`, when present, governs the project-specific bootstrap run

If any ambiguity remains, mark it as `TBD` and do not guess.

## Execution Strategy

- Prefer deterministic generators and official tooling first, then apply the smallest manual edits needed to align with `stages/design/solution/solution.md` and `techstack-guidelines/angular-guidelines.md`.
- Avoid mixing repository-creation work with bootstrap work unless the caller explicitly asked for both in one run.
- Verify progress incrementally after each major setup area instead of deferring all validation to the end.
- If environment-specific friction appears, resolve it once in the bootstrap baseline and capture the solution in-repo rather than repeatedly working around it ad hoc.

## Project Identity

- Angular project name: `<project-name>`
- App display name / HTML title: `<app-display-name>`

## One-Time Bootstrap Sequence

### 1. Create Angular project

- Use Angular CLI scaffold.
- Respect `stages/design/solution/solution.md` decisions:
  - standalone components
  - routing via `*.routes.ts`
- Keep existing root governing documents in place when scaffolding into an already-prepared workspace.

### 2. Install and configure ESLint

- Add Angular ESLint support.
- Configure lint targets.
- Prefer official Angular ESLint packages/builders and generated baseline configuration where feasible.
- Ensure `npm run lint` works and exits successfully.

### 3. Install and configure Prettier

- Add Prettier config files.
- Ensure `npm run format` and `npm run format:check` exist and work.

### 4. Install and configure Tailwind

Tailwind is mandatory for this solution.

Required setup:

- install `tailwindcss`, `postcss`, and `autoprefixer`
- generate:
  - `tailwind.config.*`
  - `postcss.config.*`
- ensure global styles include:
  - `@tailwind base;`
  - `@tailwind components;`
  - `@tailwind utilities;`
- ensure Angular build processing is wired for Tailwind/PostCSS

Token and theming rules during bootstrap:

- centralize semantic tokens in `tailwind.config.*`
- use supporting CSS variables in global styles as needed
- avoid raw design values in templates/styles outside canonical token definitions
- wire dark mode through the `dark` class on `<html>`
- auto-detect system theme on first load
- provide a manual theme toggle
- persist only non-sensitive theme preference

Avoid arbitrary values:

- do not use arbitrary Tailwind values unless unavoidable
- if one is unavoidable:
  - document why inline
  - promote it to a named token if reused

### 4.1 Environment Notes

Use the local environment in the most stable way available. In Windows PowerShell environments, prefer:

- `npm.cmd` instead of `npm` when PowerShell execution policy blocks script wrappers
- `ng.cmd` instead of `ng` for the same reason

If Angular build or test tooling fails because the environment blocks child-process spawning, rerun with the minimum required elevation/approval rather than changing the project to avoid verification.

If the unit-test runner needs a repo-local configuration to behave deterministically in the active environment, add that configuration explicitly and keep it under version control.

### 5. Create mandatory core baseline

Required folders:

- `src/app/core/http/interceptors/`
- `src/app/core/logging/`
- `src/app/core/errors/`
- `src/app/core/config/`

Required bootstrap artifacts:

- auth header injection interceptor
- correlation ID interceptor
- error normalization interceptor
- HTTP logging interceptor
- logger abstraction and default implementation
- standard error model
- global error handler
- app config model
- base API URL environment configuration
- `API_BASE_URL` injection token

Required wiring:

- register interceptors in deterministic order in app provider configuration
- ensure interceptors use the logger abstraction
- register the global error handler
- wire `API_BASE_URL` from environment config

### 6. Ensure tests are runnable

- Ensure `npm test` works.

### 7. Ensure build works

- Ensure `npm run build` succeeds.

### 8. Add verify gate

Required scripts:

- `format`
- `format:check`
- `lint`
- `test`
- `build`
- `verify`

Recommended `verify` command:

```text
npm run format:check && npm run lint && npm test && npm run build
```

Recommended verification order during bootstrap:

1. install dependencies
2. run formatting
3. run `format:check`
4. run `lint`
5. run `test`
6. run `build`
7. run `verify`

This keeps failures localized and avoids discovering multiple unrelated setup issues only at the end.

### 9. Add repo-scoped VS Code settings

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

- settings must not conflict with `techstack-guidelines/angular-guidelines.md`
- do not introduce extra formatter or linter behavior via editor settings
- the repo must remain verifiable from CLI without editor dependence

## Verification Gate

Bootstrap is not complete until all of the following succeed or are explicitly explained as blocked by environment limitations:

- `npm run format:check`
- `npm run lint`
- `npm test`
- `npm run build`
- `npm run verify`

If a command is blocked by environment limitations rather than project misconfiguration, document the exact blocker and the exact command that was attempted before applying any workaround.

## Placement

This reusable template belongs in `templates/stage-artifacts/solution/`; the project-specific generated bootstrap artifact belongs under `stages/design/solution/`.

The project-specific bootstrap document should live at `stages/design/solution/project-bootstrap.md`.

Permanent architecture decisions from bootstrap should remain expressed in `stages/design/solution/solution.md`.

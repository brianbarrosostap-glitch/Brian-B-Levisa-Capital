# React Project Bootstrap

## Purpose

This document captures the one-time bootstrap procedure for creating the React project in this workspace. It operationalizes the permanent architectural decisions already recorded in `stages/design/solution/solution.md` and should be used during initial project creation and baseline setup.

This is a bootstrap-specific instruction document, not a feature implementation prompt.

## Authoring Notes

- This file is a reusable reference template for the applicable React solution architect when React solution ownership is in scope.
- Create the project-specific version at `stages/design/solution/project-bootstrap.md` when a React engagement needs bootstrap.
- Derive project identity, required tooling, and bootstrap constraints from `stages/design/solution/solution.md` and `techstack-guidelines/react-guidelines.md`.
- If any project-specific bootstrap rule is unknown, record it as `TBD` rather than guessing.

## Source Of Truth

During bootstrap:

1. `stages/design/solution/solution.md` governs architecture, structure, and non-negotiables
2. `techstack-guidelines/react-guidelines.md` governs coding, UX, security, resilience, and style conventions
3. `stages/design/solution/project-bootstrap.md`, when present, governs the project-specific bootstrap run

If any ambiguity remains, mark it as `TBD` and do not guess.

## Execution Strategy

- Prefer deterministic generators and official tooling first, then apply the smallest manual edits needed to align with `stages/design/solution/solution.md` and `techstack-guidelines/react-guidelines.md`.
- Avoid mixing repository-creation work with bootstrap work unless the caller explicitly asked for both in one run.
- Verify progress incrementally after each major setup area instead of deferring all validation to the end.
- If environment-specific friction appears, resolve it once in the bootstrap baseline and capture the solution in-repo rather than repeatedly working around it ad hoc.

## Project Identity

- React project name: `<project-name>`
- App display name / HTML title: `<app-display-name>`

## One-Time Bootstrap Sequence

### 1. Create React project

- Use an approved React scaffold such as Vite, a framework-specific official generator, or another explicit project-approved baseline.
- Default to TypeScript unless `stages/design/solution/solution.md` explicitly approves a JavaScript-only baseline.
- Respect `stages/design/solution/solution.md` decisions:
  - routing approach
  - SSR vs CSR vs hybrid behavior
  - app shell composition
  - approved styling architecture
- Keep existing root governing documents in place when scaffolding into an already-prepared workspace.

### 2. Install and configure TypeScript

- Ensure the project is TypeScript-based unless `stages/design/solution/solution.md` explicitly says otherwise.
- Add or verify:
  - `tsconfig.json`
  - environment-appropriate JSX settings
  - path alias rules if approved in `stages/design/solution/solution.md`
- Ensure type-checking is deterministic and repo-owned rather than editor-dependent.

### 3. Install and configure ESLint

- Add React and TypeScript ESLint support.
- Configure lint targets for source and test files.
- Prefer official or well-supported ecosystem packages and generated baseline configuration where feasible.
- Ensure `npm run lint` works and exits successfully.

### 4. Install and configure Prettier

- Add Prettier config files.
- Ensure `npm run format` and `npm run format:check` exist and work.

### 5. Install and configure the approved styling system

Styling must follow the architecture approved in `stages/design/solution/solution.md`.

If the project uses Tailwind:

- install `tailwindcss`, `postcss`, and `autoprefixer`
- generate:
  - `tailwind.config.*`
  - `postcss.config.*`
- ensure the main stylesheet includes:
  - `@tailwind base;`
  - `@tailwind components;`
  - `@tailwind utilities;`
- ensure the build tool processes Tailwind and PostCSS correctly

If the project uses CSS Modules, shared CSS variables, or another approved styling approach:

- create the minimum required global style and theme files
- ensure token ownership is centralized
- ensure the styling system is deterministic, documented, and wired into the app root

Token and theming rules during bootstrap:

- centralize semantic tokens in approved theme configuration or global token files
- use supporting CSS variables in global styles as needed
- avoid raw design values in components or styles outside canonical token definitions
- wire theme behavior through approved root-level token mechanisms
- if dark mode is in scope:
  - auto-detect system theme on first load
  - provide a manual theme toggle
  - persist only non-sensitive theme preference

Avoid arbitrary values:

- do not use arbitrary styling values unless unavoidable
- if one is unavoidable:
  - document why inline
  - promote it to a named token if reused

### 5.1 Environment Notes

Use the local environment in the most stable way available. In Windows PowerShell environments, prefer:

- `npm.cmd` instead of `npm` when PowerShell execution policy blocks script wrappers
- direct CLI shims such as `vite.cmd` when applicable for the same reason

If build or test tooling fails because the environment blocks child-process spawning, rerun with the minimum required elevation or approval rather than changing the project to avoid verification.

If the unit-test runner, bundler, or browser-test tooling needs a repo-local configuration to behave deterministically in the active environment, add that configuration explicitly and keep it under version control.

### 6. Create mandatory platform baseline

Required folders:

- `src/app/bootstrap/`
- `src/app/router/`
- `src/app/providers/`
- `src/app/config/`
- `src/shared/errors/`
- `src/shared/logging/`
- `src/shared/ui/`
- `src/features/`

Required bootstrap artifacts:

- app root entry and provider composition
- router bootstrap file
- configuration model
- environment-aware API base URL configuration
- logging abstraction and default implementation
- standard error model
- root error boundary
- shared app shell entry point

Required wiring:

- register providers in deterministic order at the app root
- ensure router wiring remains explicit
- ensure error-boundary registration is visible at the app root
- wire configuration from approved environment sources
- ensure logging and shared config can be consumed without feature-local duplication

### 7. Install and configure routing

- Add the approved router library if it is not provided by the chosen scaffold.
- Ensure the route entry file and route ownership model match `stages/design/solution/solution.md`.
- Create the baseline route wiring needed to host the shared shell and future feature routes.

### 8. Ensure tests are runnable

- Ensure `npm test` works.
- If the stack uses a separate browser or component-test runner, ensure the approved command is present and runnable.

### 9. Ensure build works

- Ensure `npm run build` succeeds.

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

- settings must not conflict with `techstack-guidelines/react-guidelines.md`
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

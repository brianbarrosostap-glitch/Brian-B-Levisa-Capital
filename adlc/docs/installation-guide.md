# Code Studio SAA Installation Guide

This guide installs and prepares the local `codestudioSAA/` workbench.

## Prerequisites

- The Code Studio Platform repository.
- Node.js and npm for dashboard generation and quality checks.
- VSCode or another editor with Codex access.
- Optional: Codex CLI for scripted or local execution flows.

## Use The In-Repo Workbench

From an existing checkout:

```powershell
cd C:\code-studio-platform-v3
npm install
```

The workbench is already present:

```text
codestudioSAA/
```

## Create A Project Copy

For a standalone project, copy `codestudioSAA/` into the project root:

```powershell
Copy-Item -Recurse -Force C:\code-studio-platform-v3\codestudioSAA C:\MyProject\codestudioSAA
```

Keep project-generated artifacts in the copied workbench. Do not copy project `stages/` and `slices/` back into the repo baseline unless you intentionally want to preserve them as examples.

## Prepare Intake

Place source files under:

```text
codestudioSAA/stages/00-project-intake/sources/uploads/
```

## Run Activities With Codex

Open the project folder in VSCode. Ask Codex to run one activity at a time.

Examples:

```text
Run 01.01 Intake Classification.
Run 01.02 Requirements Definition.
Run 02.07 Screen Mock Planning only.
Run Generate Screen Mock for SM-001.
Implement S1.
```

Prefer precise activity names and ids. For Screen Mock Planning, explicitly say not to create HTML mocks.

## Generate The Static Dashboard

From the repository root:

```powershell
node codestudioSAA/cs-dashboard/scripts/update-saa-dashboard.js
```

From a copied project root:

```powershell
node .\codestudioSAA\cs-dashboard\scripts\update-saa-dashboard.js
```

Open:

```text
codestudioSAA/cs-dashboard/workflow-dashboard.html
```

## Validate Package Alignment

When working in the platform repo, validate the SAA workbench against the platform ADLC package:

```powershell
npm.cmd run quality:adlc-package-parity
```

Refresh source hashes after changing methodology package assets:

```powershell
node scripts/refresh-methodology-source-hash-manifest.mjs codestudioSAA
node scripts/refresh-methodology-source-hash-manifest.mjs platform-storage/methodology/code-studio-adlc/2.1.0
```

## Troubleshooting

- Dashboard missing Screen Mock Generation rows: regenerate the dashboard after `screen-mock-inventory.md` exists.
- Planning generated HTML files: rerun Screen Mock Planning with instructions to overwrite only inventory and support records.
- Generated mock uses wrong shell: revise the mock and cite `global-shell.html` as binding app chrome.
- Generated mock targets wrong screen: run the repeatable activity using the exact mock id from the inventory.
- Package parity fails: sync changed methodology assets across `codestudioSAA` and the platform ADLC package, refresh hashes, and rerun parity.

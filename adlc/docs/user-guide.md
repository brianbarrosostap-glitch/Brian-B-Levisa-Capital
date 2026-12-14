# Code Studio SAA User Guide

This guide is for using `codestudioSAA/` directly as a local Codex workbench for Code Studio ADLC 2.1.0.

`codestudioSAA` is not the web platform and not the VSCode extension. It is a file-based companion workbench that keeps methodology prompts, agents, templates, guidelines, stages, slices, and dashboard assets visible in one folder.

## Core Concepts

- Workbench root: the `codestudioSAA/` folder.
- Stage artifact: a governed lifecycle output under `stages/`.
- Activity prompt: a prompt under `activity-prompts/` that tells Codex how to perform one activity.
- Activity template: a repeatable activity, such as Generate Screen Mock or Implement Slice.
- Slice: implementation work under `slices/<slice-key>/`.
- Static dashboard: local HTML dashboard under `cs-dashboard/`.

## Recommended Operating Model

Open the repository in VSCode and start Codex with `codestudioSAA/` as the working context.

Use short, explicit instructions:

```text
Run 02.07 Screen Mock Planning only. Overwrite only screen-mock-inventory.md and support records. Do not create or revise HTML mocks.
```

For generated work items:

```text
Run Generate Screen Mock for <mock-id>.
```

For slices:

```text
Implement <slice-id>.
```

## Lifecycle Flow

1. Put raw project inputs under `stages/00-project-intake/sources/uploads/`.
2. Run Plan activities.
3. Run Design activities.
4. Run Screen Mock Planning to create the inventory.
5. Generate individual screen mocks from inventory rows.
6. Run Develop planning and prompt-library activities.
7. Implement slices one at a time.
8. Use Build, Test, Deploy, Operate, and Monitor stages as the methodology matures.

## Screen Mock Workflow

`02.07 Screen Mock Planning` reads requirements and flow first, reconciles against feature-end-to-end architecture, applies the experience design system and global shell, and writes `screen-mock-inventory.md`. It does not create HTML mocks.

`Generate Screen Mock` targets one inventory row, writes one HTML mock, preserves `global-shell.html`, and avoids invented app chrome such as left navigation when not present in the global shell.

## Static Dashboard

Open:

```text
cs-dashboard/workflow-dashboard.html
```

For a stage workspace:

```text
cs-dashboard/stage-workspace.html?stage=02-design
```

Regenerate the dashboard snapshot after artifact changes:

```powershell
node codestudioSAA/cs-dashboard/scripts/update-saa-dashboard.js
```

The Design workspace shows a Screen Mock Generation panel when `screen-mock-inventory.md` contains planned or ready mock rows.

## Keeping In Sync

When methodology assets change, keep these aligned:

- `codestudioSAA/`
- `platform-storage/methodology/code-studio-adlc/2.1.0/`
- any active test project copy such as `C:\C360-mean-v10\codestudioSAA`

Run parity checks after package changes:

```powershell
npm.cmd run quality:adlc-package-parity
```

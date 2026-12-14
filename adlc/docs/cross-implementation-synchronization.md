# Cross-Implementation Synchronization

## Purpose

Keep the Platform ADLC Package, repo `codestudioSAA`, and approved test-project `codestudioSAA` copies aligned without overwriting generated project artifacts.

## CIS0 Source Of Truth Contract

| Surface | Authoritative Source | Sync Direction |
|---|---|---|
| ADLC methodology contract | `platform-storage/methodology/code-studio-adlc/2.1.0/methodology.json` and repo `codestudioSAA/methodology.json` must remain equivalent | Bidirectional by deliberate repo change only |
| Activity prompts, agents, guidelines, templates, shared methodology assets | Platform ADLC Package and repo `codestudioSAA` are co-authoritative after parity validation | Bidirectional by deliberate repo change only |
| SAA dashboard generator | Repo `codestudioSAA/cs-dashboard/` source files | Repo to approved project copy |
| SAA dashboard generated metadata | Local to the owning `codestudioSAA` copy | Regenerate in place, do not copy between projects |
| Test-project `codestudioSAA` methodology copy | Repo `codestudioSAA` after user approval | Repo to named project only |
| Project stages and slices | The owning project workspace | Never copied by methodology sync |

## CIS1 Sync Surface Inventory

Syncable methodology surfaces:

- `methodology.json`
- `adlc-config.json`
- `agents.md`
- `code-studio-adlc-methodology.md`
- `README.md`
- `activity-prompts/`
- `agent-guidelines/`
- `agents/`
- `engineering-guidelines/`
- `shared/`
- `stage-prompts/`
- `techstack-guidelines/`
- `templates/`
- `cs-dashboard/scripts/`
- `cs-dashboard/shared/`
- `cs-dashboard/*.html`

Generated or project-owned surfaces that must not be copied between projects:

- `stages/`
- `slices/`
- `cs-dashboard/workflow-dashboard.generated.json`
- `cs-dashboard/workflow-dashboard.generated.js`
- `source-hash-manifest.json` when copying into a project; refresh it in the target after copy
- `agent-run-record/`
- `latest-run.md`
- uploaded project intake sources

## CIS2 Platform Package Validation Checklist

After changing platform methodology assets:

1. Mirror approved methodology assets into repo `codestudioSAA`.
2. Refresh both source hash manifests:
   - `node scripts/refresh-methodology-source-hash-manifest.mjs codestudioSAA`
   - `node scripts/refresh-methodology-source-hash-manifest.mjs platform-storage/methodology/code-studio-adlc/2.1.0`
3. Run package parity:
   - `npm.cmd run quality:adlc-package-parity`
4. Run methodology package compatibility:
   - `npm.cmd run test --workspace @codestudio/server -- methodology-package`
5. Run build when platform TypeScript or UI changed:
   - `npm.cmd run build`

## CIS3 SAA Dashboard Regeneration Checklist

Regenerate the repo SAA dashboard when any of these change:

- `codestudioSAA/methodology.json`
- `codestudioSAA/cs-dashboard/scripts/`
- `codestudioSAA/cs-dashboard/shared/`
- activity-template metadata that affects generated work items
- status parsing or rollup logic

Command:

```text
node codestudioSAA/cs-dashboard/scripts/update-saa-dashboard.js
```

Verify:

- stage workspaces render
- screen mock generation rows appear after `screen-mock-inventory.md`
- Develop workload rows come from implementation slices or plan/prompt index rows, not handoff rows
- Test workload rows come from `test-slice-index.md`

## CIS4 Test Project Sync Checklist

Before syncing into `YASH-SL-L2C-V4` or another project:

1. Obtain explicit user approval for that target path.
2. Run safe sync in dry-run mode.
3. Review the listed writes and skipped protected paths.
4. Run safe sync with `--write` only after approval.
5. Refresh the target `source-hash-manifest.json`.
6. Regenerate the target SAA dashboard snapshot locally.
7. Run drift check against repo `codestudioSAA`.

## CIS5 Feasibility Assessment

Safe automation is feasible if it is whitelist-only, dry-run-first, target-explicit, and does not delete target files.

Automation must not infer a target project. It must require `--to <path>` and should refuse to write unless `--write` is present.

## CIS6 Safe Sync Tooling

Use:

```text
node scripts/sync/sync-adlc-methodology-surfaces.mjs --from codestudioSAA --to <target-codestudioSAA> --dry-run
node scripts/sync/sync-adlc-methodology-surfaces.mjs --from codestudioSAA --to <target-codestudioSAA> --write
```

The tool copies only approved methodology/dashboard source surfaces and never copies `stages/`, `slices/`, generated dashboard snapshots, or run records.

## CIS7 Drift Check

Use:

```text
node scripts/quality/check-adlc-sync-drift.mjs
node scripts/quality/check-adlc-sync-drift.mjs --target-saa-root <target-codestudioSAA>
```

The first command compares platform ADLC 2.1.0 and repo `codestudioSAA`. The second also compares an approved project copy.

## CIS8 Governance Verification

Treat synchronization as verified only when:

- syncable surfaces are aligned
- protected project surfaces are untouched
- manifests are refreshed in the owning copy
- dashboard snapshots are regenerated locally
- package parity and drift checks pass

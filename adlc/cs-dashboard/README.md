# Code Studio SAA Dashboard

This folder contains the standalone HTML dashboard for the `codestudioSAA/` workbench. It is not part of the Code Studio Platform application runtime and does not use Angular or server APIs.

## Files

- `workflow-dashboard.html` opens the current dashboard snapshot in a browser.
- `stage-workspace.html` opens any stage drill-in (`?stage=<stage-id>`) from the lifecycle overview or the sidebar.
- `records.html` lists artifacts, handoffs, worklogs, and traceability records across stages (`?view=artifacts|handoffs|worklogs|traceability`).
- `plan-workspace.html` forwards to `stage-workspace.html?stage=01-plan` so existing links keep working.
- `assets/saa-ui.css` is the single design system (tokens, shell, components, responsive rules). Pages must not define their own colours, radii, or spacing.
- `assets/saa-ui.js` is the shared UI runtime (`window.SAAUI`): app shell, status badges, progress, empty states, Ctrl+K search, and toasts. It only presents snapshot data and never calculates readiness.
- `legacy-v1/` holds the pre-redesign pages. They still open from disk against the current snapshot.
- `workflow-dashboard.json` is the portable blank baseline snapshot.
- `workflow-dashboard.generated.json` and `workflow-dashboard.generated.js` are generated from the local `codestudioSAA/` artifacts.
- `scripts/update-saa-dashboard.js` regenerates the snapshot.
- `shared/saa-dashboard-core.js` contains the pure dashboard evaluation logic.
- `shared/template-detector.js` detects placeholder/template-only markdown.

## Generate

From the repository root:

```bash
node codestudioSAA/cs-dashboard/scripts/update-saa-dashboard.js
```

Or, from inside a standalone `codestudioSAA` folder:

```bash
node cs-dashboard/scripts/update-saa-dashboard.js
```

Then open `cs-dashboard/workflow-dashboard.html` in a browser. No server or install is needed.

The dashboard is intentionally decision-first: SAA phase readiness, overlay posture, next actions, slice/tranche readiness, evidence and handoff coverage, and risks/gaps. Each lifecycle stage links to a generated workspace with stage metrics, row-based activity status, embedded artifact status, and readiness gates. The Develop workspace also shows the implementation plan path and slice execution workload between Activities and Gates. Slice workload is derived from physical `slices/` folders when present, and from the Develop implementation plan / prompt index when slice folders have not been created yet. A folder such as `slices/S1-login/` is matched to planned slice `S1`; folders not listed in the plan are still registered. Tranches come from the plan's `Tranche` column or a slice's `Tranche:` line, otherwise `Unassigned`.

Readiness rules:

- Handoffs, worklogs, and traceability records count only when they sit under an `agent-run-record/<runId>/` folder.
- Change Control activities (00.02, 01.02, 01.03, 03.06, 03.07, 05.08, 09.02) block phases only after `stages/change-control/change-register.md` is populated; until then their artifacts and gates are optional.
- Defect remediation activities (03.04, 03.05, 05.06) block phases only after `stages/test/defect-register.md` is populated.
- Slice name, delivery surface, and owner come from a slice's `Slice name:`, `Delivery surface:`, and `Owner:` lines when present; keyword fallbacks match whole words only.

## GitHub Sync Signals

GitHub sync is an Enterprise Interoperability-backed movement path between local `codestudioSAA`
execution and the platform. When a project includes GitHub binding and transaction metadata, the
dashboard should surface it as evidence beside stage, activity, and slice readiness:

- active provider instance and repository binding
- slice branch or pull request reference
- latest commit, pull request, or check event
- failed/open sync transactions
- path-root and evidence freshness warnings

See `../docs/github-sync-workflow.md` for the branch, commit, pull request, and evidence conventions.

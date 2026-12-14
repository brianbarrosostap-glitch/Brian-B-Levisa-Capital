# SAA CS Dashboard

## Slice Context

- Slice ID: `saa-cs-dashboard`
- Slice name: `Standalone SAA cs-dashboard`
- Governing plan: user-approved direct implementation request
- Source architecture: `codestudioSAA/shared/adlc-backbone.js`; `codestudioSAA/adlc-config.json`
- Status: `approved`
- Tranche: `T1`

## Outcome

- User or business outcome: Provide a cleaner `codestudioSAA/cs-dashboard` equivalent to the old `codestudio/cs-dashboard`, deliberately limited to local HTML and generated snapshot files.
- Delivery surface: `documentation-tooling`

## Design Detail

- Route or entry point: `codestudioSAA/cs-dashboard/workflow-dashboard.html`
- Runtime boundary: static HTML reads `workflow-dashboard.generated.js` from the same folder.
- Generator boundary: `scripts/update-saa-dashboard.js` scans only the local `codestudioSAA/` workbench.
- Dashboard core: `shared/saa-dashboard-core.js` converts collected local signals into a stable snapshot DTO.
- Template detection: `shared/template-detector.js` treats empty, placeholder, and template-only markdown as missing.
- Data sources: SAA backbone, stage folders, slice folders, handoffs, worklogs, evidence-like markdown, and overlay-named files.
- Non-goals: Angular route, server API, database read model, or platform runtime navigation.

## Acceptance And Verification Notes

- Acceptance signals: dashboard opens directly from disk and renders generated SAA phase, overlay, action, coverage, slice, and risk sections.
- Required tests: JavaScript syntax checks and generator execution.
- Manual checks: inspect generated JSON for expected nine SAA phases and current blocker/readiness signals.
- Evidence expected: `implementation-evidence.md`.

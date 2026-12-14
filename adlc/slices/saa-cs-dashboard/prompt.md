# Standalone SAA cs-dashboard Prompt

Create a `codestudioSAA/cs-dashboard` folder that provides a local HTML dashboard equivalent to the older `codestudio/cs-dashboard`, but reimagined for ADLC 2.1.0 SAA.

Constraints:

- Use HTML, CSS, and JavaScript only.
- Do not add Angular routes, Angular components, server APIs, or database-backed read models.
- Keep the dashboard part of the `codestudioSAA/` methodology/workbench assets, not the application being built.
- Use `codestudioSAA/shared/adlc-backbone.js` and `codestudioSAA/adlc-config.json` as the structural source.
- Preserve useful old dashboard ideas: phase health, blocker visibility, handoff coverage, worklog/run metric detection, slice/tranche readiness, evidence coverage, and risks/gaps.

Expected outputs:

- `codestudioSAA/cs-dashboard/README.md`
- `codestudioSAA/cs-dashboard/workflow-dashboard.html`
- `codestudioSAA/cs-dashboard/workflow-dashboard.json`
- `codestudioSAA/cs-dashboard/workflow-dashboard.generated.json`
- `codestudioSAA/cs-dashboard/workflow-dashboard.generated.js`
- `codestudioSAA/cs-dashboard/shared/saa-dashboard-core.js`
- `codestudioSAA/cs-dashboard/shared/template-detector.js`
- `codestudioSAA/cs-dashboard/scripts/update-saa-dashboard.js`

# codestudioSAA GitHub Sync Workflow

## Purpose

GitHub sync is an alternate movement path between local `codestudioSAA` execution and Code Studio Platform. It does not replace the VS Code extension. It provides a repository-backed way to move project artifacts, implementation slices, screen mocks, evidence, and governed reviews while preserving Code Studio traceability.

## Binding Model

Each project should bind to a GitHub repository through the Enterprise Interoperability GitHub provider.

Required binding metadata:

- `projectId`: Code Studio project key or platform project ID.
- `providerInstanceKey`: active GitHub provider instance.
- `repository`: `owner/repository`.
- `defaultBranch`: usually `main`.
- `pathRoots`: safe relative roots such as `stages`, `slices`, `codestudioSAA`, or a platform project folder.
- `sliceBranchPrefix`: `cs/<project-key>/`.
- `pullRequestLabels`: at minimum `code-studio` and `slice-implementation`.

Unsafe roots such as absolute paths or `..` traversal are not allowed.

## Slice Branch Convention

Use one branch per feature or implementation slice:

```text
cs/<project-key>/<slice-id>-<short-slug>
```

Examples:

```text
cs/yash-sl-l2c/GH7-codestudioSAA-github-sync
cs/c360-v4/SL-014-account-360-customer-view
```

## Commit Provenance

Every sync commit should include slice and activity provenance in the commit body:

```text
Code-Studio-Project: <project-key>
Code-Studio-Slice: <slice-id>
Code-Studio-Activity: <activity-id>
Code-Studio-Artifact-Refs: <comma-separated relative paths>
```

When screen mocks are authoritative inputs for implementation, include:

```text
Code-Studio-Screen-Mocks: <comma-separated mock paths>
```

## Pull Request Convention

Pull request title:

```text
[<slice-id>] <slice-name>
```

Pull request body should include:

- Project key.
- Slice ID and slice name.
- Activity ID when the work came from an activity template.
- Requirements, flows, and screen mock references.
- Changed path roots.
- Quality commands and results.
- Security checks and results.
- Open blockers or manual review notes.

## Dashboard Interpretation

The `cs-dashboard` should treat GitHub sync as evidence, not as the source of lifecycle truth by itself.

Display GitHub sync signals alongside stage/activity/slice readiness:

- Active provider instance.
- Active repository binding.
- Current branch/PR reference.
- Latest commit hash or PR update event.
- Check/status events.
- Failed or open sync transactions.
- Missing evidence or stale artifact warnings.

## Quality And Security Expectations

- Never write tokens or webhook secrets to project files, prompts, run records, or dashboard JSON.
- Use secret reference IDs only.
- Keep commits within configured path roots.
- Treat failed checks as readiness warnings or blockers depending on the methodology gate.
- Preserve agent run-record triplets and slice evidence files in the synchronized changes.

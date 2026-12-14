# Code Studio SAA Workbench

`codestudioSAA/` is the SAA-native Code Studio workbench for running Code Studio ADLC 2.1.0 directly with Codex in VSCode.

It is a peer of `codestudio/`, not a VSCode extension and not the platform runtime registry. Use it as a local methodology workbench when you want Codex to reason over the SAA stage/activity model and produce project artifacts in a visible folder structure.

## Terminology

Use these names when comparing Code Studio ADLC 2.1.0 generation paths:

- SAA Workbench Companion: this `codestudioSAA/` Codex-in-VSCode workbench for ADLC 2.1.0 and the Stage Activity Architecture object model.
- Platform ADLC Package: the platform-registered methodology package at `platform-storage/methodology/code-studio-adlc/2.1.0/`.
- Platform VSCode Sync Client: the `vscode-extension/code-studio-sync/` extension that moves Platform ADLC Package execution packages between the platform and VSCode. It is a transport client, not a separate methodology baseline.
- Reference Companion: the existing `codestudio/` Codex-in-VSCode companion used as the current parity benchmark.
- Parity Target: SAA Workbench Companion and Platform ADLC Package output must be equal to or better than Reference Companion output for slice planning, prompt authoring, implementation discipline, and verification evidence.
- Slice Workspace: ADLC 2.1.0 slice-local execution artifacts live under `slices/<slice-key>/`.

## Basis

- Methodology: Code Studio ADLC
- Version: 2.1.0
- Source baseline: copied from `platform-storage/methodology/code-studio-adlc/2.1.0`
- Object model: Stage Activity Architecture

The copied methodology package files remain in this workbench so Codex can use the same agents, activity prompts, templates, guidelines, and schema contract that the platform uses.

## How To Use

Open the repository in VSCode and start Codex from this workspace context:

```text
C:\code-studio-platform-v3\codestudioSAA
```

For a new project run:

1. Put source documents under `stages/00-project-intake/sources/uploads/`.
2. Ask Codex to run the next activity using the matching prompt under `activity-prompts/`.
3. Generated stage/activity artifacts go under `stages/`.
4. Slice execution work goes under `slices/<slice-key>/`.
5. Use `docs/change-log.md` to record workbench-level changes and decisions.

Detailed guides:

- [SAA User Guide](docs/user-guide.md)
- [SAA Installation Guide](docs/installation-guide.md)
- [Cross-Implementation Synchronization](docs/cross-implementation-synchronization.md)

## Activity Spine

```text
00 - Project Intake

01 - Plan
  01.01 - Intake Classification
  01.02 - Requirements Definition

02 - Design
  02.01 - Process And Experience Flow Design
  02.02 - Architecture Decisioning
  02.03 - QA Strategy
  02.04 - Experience Design System
  02.05 - Solution Design
  02.06 - Feature End To End
  02.07 - Screen Mock Planning
  02.08.{mockId} - Generate Screen Mock Slice
  02.09 - Data Scripts

03 - Develop
  03.01 - Develop Slice Execution Plan
  03.02 - Slice Execution Records
  03.03 - Implement Slice activity template

04 - Build
05 - Test
  05.01 - Test Planning
  05.02 - Test Case And Slice Planning
  05.03 - Test Data And Environment Readiness
  05.04 - Implement Test Slice Automation activity template
  05.05 - Execute Test Slice activity template
  05.06 - QA Evidence And Exit Report
06 - Deploy
07 - Operate
08 - Monitor
09 - Govern
  09.01 - Traceability Consolidation
  09.02 - Change Govern Rollup
```

## Important Paths

- `methodology.json`: structured ADLC 2.1.0 methodology contract
- `activity-prompts/`: SAA activity prompts
- `agents/`: agent personas and skills
- `templates/`: reusable artifact and evidence templates
- `agent-guidelines/`, `engineering-guidelines/`, `techstack-guidelines/`: governing guidance
- `stages/`: generated activity artifacts for this workbench run
- `slices/`: slice-local low-level design, prompt, implementation, tests, and evidence
- `docs/`: workbench notes, decisions, and change log

## Runtime Boundary

This folder is a workbench. It does not automatically register methodology packages in MongoDB and does not replace `platform-storage/methodology/...`.

When a reusable methodology change is proven here and should become platform-visible, promote it deliberately into the registered methodology package and update MongoDB registration separately.

## Parity Evaluation

Use the shared Reference Parity Rubric and CLI evaluator when comparing generated slice output:

```text
npm run quality:adlc-slice-parity -- --slice-dir codestudioSAA/slices/<slice-key> --mode adlc
npm run quality:adlc-slice-parity -- --slice-dir "codestudio/feature-prompts/<reference-slice>" --mode reference
npm run quality:adlc-slice-parity -- --slice-dir codestudioSAA/slices/<slice-key> --mode adlc --reference-slice-dir "codestudio/feature-prompts/<reference-slice>"
npm run quality:adlc-package-parity
npm run quality:adlc-sync-drift
npm run quality:adlc-parity-corpus -- --config codestudioSAA/docs/adlc-parity-corpus.json
```

SAA Workbench Companion slice output should return `parity-met` or `better-than-reference`; `parity-gap` means the slice needs remediation before it is used as proof of companion parity.

The package parity check verifies that SAA Workbench Companion and Platform ADLC Package generation assets are aligned, allowing only explicit workbench-vs-platform boundary wording differences.

The corpus check evaluates named SAA and Platform candidate slice outputs against named Reference Companion baselines and records missing candidate output as a parity gap. Each corpus candidate also carries `generation-proof.json`; the current proof class is `candidate-artifact-generation`, which validates declared variant, output path, baseline path, and run-record references. Final parity signoff should replace or supplement that with `live-runtime-generation` proof from fresh SAA Workbench Companion and Platform ADLC Package runs.

Final live-runtime audit command:

```text
npm run quality:adlc-parity-corpus -- --config codestudioSAA/docs/adlc-parity-corpus.json --required-generation-evidence-class live-runtime-generation
npm run quality:adlc-final-live-parity
```

`quality:adlc-final-live-parity` runs `quality:baseline` first, then the strict live-runtime audit.

Live-generation checklist:

```text
npm run quality:adlc-live-generation-plan -- --config codestudioSAA/docs/adlc-parity-corpus.json
```

Each checklist item includes the remaining proof status, wrapper command skeleton, `suggestedHostedCodexCommandArgs`, and `externalModelEgress` metadata. Treat `externalModelEgress.approvalRequired: true` as an execution gate for hosted companion runs.

To inspect the exact wrapper invocations for the pending matrix without executing hosted model calls:

```text
npm run quality:adlc-run-live-generation-matrix -- --config codestudioSAA/docs/adlc-parity-corpus.json --dry-run
```

To execute the pending matrix after explicit external-model egress approval:

```text
npm run quality:adlc-run-live-generation-matrix -- --config codestudioSAA/docs/adlc-parity-corpus.json --allow-external-model-egress
```

Use `--max-runs 1` or combine `--entry` and `--variant` with the egress flag to run a small, reviewable batch before completing the full matrix.

The matrix runner prints only summary metadata for executed commands, including exit codes, byte counts, and output hashes. Detailed run logs remain under each candidate slice's `live-run-logs/` directory through the wrapped live-generation command.

After a real SAA or Platform run completes, record the live proof:

```text
npm run quality:adlc-record-live-proof -- --config codestudioSAA/docs/adlc-parity-corpus.json --entry <entry-key> --variant "<SAA Workbench Companion|Platform ADLC Package>" --run-transcript <path-to-live-run-transcript.json>
```

The transcript must come from an actual generation run that added or changed candidate output files. A successful no-op command is rejected, even when the existing candidate already passes parity.

When the generation command uses `codex exec` or another hosted LLM-backed companion, treat the run as external model execution: it can transmit the selected workspace context, companion assets, prompts, and candidate slice artifacts to the provider. Capture live-runtime proof only after that egress is explicitly approved for the target corpus entries. Without that approval, leave the final live-runtime audit failing rather than substituting hand-authored or simulated proof.

Or run and record in one step:

```text
npm run quality:adlc-run-live-generation -- --config codestudioSAA/docs/adlc-parity-corpus.json --entry <entry-key> --variant "<SAA Workbench Companion|Platform ADLC Package>" --runner <runner-name> --run-id <stable-run-id> -- <generation-command>
```

The wrapper records before/after output manifest files, captures stdout/stderr logs, and stamps live proof only when at least one generated `.md`, `.json`, or `.txt` candidate artifact was added or changed and the candidate still passes the Reference Companion parity evaluator. The recorder and strict corpus audit verify the manifest file hashes and recompute the change summary from the before/after manifests. The live-generation plan and strict corpus audit also recompute the current candidate-output manifest, so post-proof edits make the proof stale until the candidate is regenerated. Prefer fresh candidate slice directories for final signoff, or use generation commands that rewrite the tracked candidate artifacts.

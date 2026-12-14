# Operate Activity Prompt

Use the ADLC 2.1.0 Operate phase to create or refine the phase artifacts for the current project.

## Objective

Govern production verification, support, incident handling, patching, maintenance, recovery, and SLA checks.

## Required Outputs

- Operating Model: `stages/operate/operating-model.md`
- Support Readiness: `stages/operate/support-readiness.md`

## Overlay Check

Review Quality, Automation, Security, Risk, and Compliance obligations that apply to this phase. Record applicable obligations in the generated artifacts or as referenced evidence.

## Rules

- Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.
- Stay within the active phase by default.
- Treat cross-phase changes as proposals unless explicitly approved.
- Do not recreate standalone QA, Security, UI Design, or Prompt Library stages.
- Keep prompt/package guidance slice-local during Develop.

# Intake Classification Activity Prompt

## Purpose

Use this prompt to create or refresh the governed intake classification artifact for the current project.

This activity is governed by the `EAC-00.01 Intake Classification Closure Contract` at `activity-contracts/00-01-intake-classification.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

Use the Code Studio ADLC 2.1.0 Intake Classification Activity to classify available Project Intake sources by downstream relevance without converting raw source material into interpreted requirements, flows, architecture, or design.

Run this activity as a single-owner Plan activity. Default to `business-analyst` as the canonical owner when that agent is available. The current runner owns the intake-classification execution and should not perform requirements authoring, flow design, architecture, experience design, QA, planning, or implementation work from this prompt.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Treat the local SAA methodology package as binding:
- read `code-studio-adlc-methodology.md`
- read `agents.md`
- read `activity-contracts/00-01-intake-classification.contract.json`
- read relevant source material under `stages/00-project-intake/`, especially `documents/`, `data/`, `integrations/`, `design/`, `codebase/`, and `references/`
- read any existing `stages/00-project-intake/intake-analysis/intake-analysis.md` to preserve approved classifications, detect drift, and produce a change summary
- read `templates/stage-artifacts/plan/intake-analysis-template.md`

Your job in this activity is to turn raw intake material into a durable, reviewable, source-cited classification map that tells downstream activities which raw sources to read. The classification artifact is a routing index and provenance aid, not a substitute for the raw intake sources.

Intake-classification rules:
- inspect all available files under `stages/00-project-intake/`; do not limit review to one folder or one document type
- classify each source by relevance to the currently supported downstream activities: Requirements Definition, Process And Experience Flow Design, Architecture Decisioning/HLD, and Experience Design System
- keep enterprise tool and evidence classification light: capture enterprise-mandated tools, CI limitations, browser support requirements, and regulated evidence needs when raw sources state them
- keep the classification lightweight: record source identity, type, authority, freshness, confidence, relevant downstream activities, and the reason each activity should or should not read the source
- do not summarize the project into a single interpreted narrative for downstream use
- do not convert raw source statements into authored requirements, flow steps, HLD decisions, UI design rules, solution decisions, implementation plans, or prompt-library entries
- preserve exact source paths and, when practical, section names, page labels, object names, or anchors that help downstream agents find the relevant raw evidence quickly
- identify contradictions or conflicts between intake sources and mark them as conflicts; do not silently resolve them without source evidence
- classify source authority and freshness so downstream agents know which sources are binding, supporting, reference-only, stale, superseded, or unclear
- record design artifacts supplied in intake, including `design.md`, global shell files, visual handoffs, wireframes, or style guidance, and state whether Experience Design should convert, normalize, or treat them as reference-only
- separate source-stated facts from classification notes
- list open questions as `TBD`
- cite project-intake source paths for every material classification
- do not generate requirements, flow, HLD, UI design, solution, implementation plan, or prompt-library artifacts from this activity
- update `stages/00-project-intake/intake-analysis/intake-analysis.md` as the only primary artifact for this activity

Expected outputs:
- `stages/00-project-intake/intake-analysis/intake-analysis.md`
- `stages/00-project-intake/intake-analysis/latest-run.md`
- `stages/00-project-intake/intake-analysis/agent-run-record/<run-timestamp>/business-analyst-worklog.md`
- `stages/00-project-intake/intake-analysis/agent-run-record/<run-timestamp>/business-analyst-traceability.md`
- `stages/00-project-intake/intake-analysis/agent-run-record/<run-timestamp>/business-analyst-handoff.md`

Completion criteria:
- downstream Requirements Definition, Process And Experience Flow Design, Architecture Decisioning/HLD, Experience Design System, and QA Strategy activities can use `stages/00-project-intake/intake-analysis/intake-analysis.md` to select the relevant raw Project Intake sources they must read
- the classification does not act as a lossy replacement for the raw intake sources
- every material classification has a source path
- unresolved ambiguity is explicit rather than hidden
- validate closure against `activity-contracts/00-01-intake-classification.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 00.01`
```

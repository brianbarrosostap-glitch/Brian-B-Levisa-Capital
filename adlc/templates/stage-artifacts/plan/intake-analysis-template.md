# Intake Classification

Use this template to create or refresh the governed Project Intake classification artifact under `stages/00-project-intake/intake-analysis/intake-analysis.md`.

This artifact is a source-routing map, not a summarized substitute for the raw Project Intake sources. Downstream activities must read the relevant raw sources identified here before authoring Requirements, Flow, HLD, Experience Design, or QA Strategy outputs.

## Source Inventory

| Source ID | Source Path                      | Source Type | Received Or Updated | Authority   | Freshness | Status   | Notes     |
| --------- | -------------------------------- | ----------- | ------------------: | ----------- | --------- | -------- | --------- |
| `SRC-001` | `<stages/00-project-intake/...>` | `<document  |                data | integration | design    | codebase | reference | other>` | `<date or unknown>` | `<binding | supporting | reference | unknown>` | `<current | stale | superseded | unknown>` | `<active | conflicting | unclear | excluded>` | `<notes>` |

## Classification Rules Applied

- Classification is limited to source relevance for Requirements Definition, Process And Experience Flow Design, Architecture Decisioning/HLD, Experience Design System, and lightweight QA Strategy routing.
- Classification does not approve, rewrite, summarize, or replace raw source content.
- Downstream agents must read the classified raw sources and cite the raw source paths for authored requirements, flows, HLD decisions, and experience design decisions.
- Sources marked `excluded`, `superseded`, `stale`, `conflicting`, or `unclear` require rationale before downstream use.

## Downstream Relevance Matrix

| Source ID | Requirements | Flow | Architecture HLD | Experience Design | QA Strategy | Reason / Routing Notes |
| --------- | ------------ | ---- | ---------------- | ----------------- | ----------- | ---------------------- |
| `SRC-001` | `<yes        | no   | partial          | TBD>`             | `<yes                  | no  | partial | TBD>` | `<yes | no  | partial | TBD>` | `<yes | no  | partial | TBD>` | `<yes | no | partial | TBD>` | `<why this source is relevant or not relevant>` |

## Requirements-Relevant Sources

| Source ID | Source Path | Relevance Reason                                                                                               | Raw Evidence Locator                                       | Authority | Confidence | Notes     |
| --------- | ----------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------- | ---------- | --------- |
| `SRC-001` | `<path>`    | `<business goal, user group, capability, constraint, acceptance note, non-goal, dependency, or open question>` | `<section, heading, page, file region, or not-applicable>` | `<binding | supporting | reference | unknown>` | `<high | medium | low>` | `<notes>` |

## Flow-Relevant Sources

| Source ID | Source Path | Relevance Reason                                                                                                                 | Raw Evidence Locator                                       | Authority | Confidence | Notes     |
| --------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------- | ---------- | --------- |
| `SRC-001` | `<path>`    | `<workflow, process, actor sequence, validation, warning, exception, support path, current behavior, or target behavior signal>` | `<section, heading, page, file region, or not-applicable>` | `<binding | supporting | reference | unknown>` | `<high | medium | low>` | `<notes>` |

## Architecture-HLD-Relevant Sources

| Source ID | Source Path | Relevance Reason                                                                                                                                                                 | Raw Evidence Locator                                       | Authority | Confidence | Notes     |
| --------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------- | ---------- | --------- |
| `SRC-001` | `<path>`    | `<frontend framework, backend runtime, datastore, identity, hosting, integration, reporting, accessibility, security, compliance, operating, deployment, or scalability signal>` | `<section, heading, page, file region, or not-applicable>` | `<binding | supporting | reference | unknown>` | `<high | medium | low>` | `<notes>` |

## QA-Strategy-Relevant Sources

Keep this lightweight. Capture only source-stated quality and tooling constraints that downstream QA Strategy must consider.

| Source ID | Source Path | Relevance Reason | Raw Evidence Locator | Authority | Confidence | Notes |
| --------- | ----------- | ---------------- | -------------------- | --------- | ---------- | ----- |
| `SRC-001` | `<path>` | `<enterprise-mandated tools, CI limitation, browser support requirement, regulated evidence need, test environment constraint, or quality gate signal>` | `<section, heading, page, file region, or not-applicable>` | `<binding | supporting | reference | unknown>` | `<high | medium | low>` | `<notes>` |

## Experience-Design-Relevant Sources

| Source ID | Source Path | Relevance Reason                                                                                                                       | Raw Evidence Locator                                       | Intended Use | Authority | Confidence | Notes                  |
| --------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------ | --------- | ---------- | ---------------------- |
| `SRC-001` | `<path>`    | `<design.md, DESIGN.md, global shell, app shell, navigation, layout, wireframe, mock, prototype, brand, style, or interaction signal>` | `<section, heading, page, file region, or not-applicable>` | `<convert    | normalize | reference  | exclude with rationale | TBD>` | `<binding | supporting | reference | unknown>` | `<high | medium | low>` | `<notes>` |

## Conflicts And Ambiguities

| ID               | Issue                                        | Affected Downstream Activity | Sources | Classification Impact | Recommended Resolution Path |
| ---------------- | -------------------------------------------- | ---------------------------- | ------- | --------------------- | --------------------------- |
| `INTAKE-GAP-001` | `<conflict, missing decision, or ambiguity>` | `<requirements               | flow    | architecture-hld      | experience-design           | multiple>` | `<source ids and paths>` | `<route with caution | exclude until clarified | partial relevance | blocker>` | `<clarify | defer | propose assumption | block downstream>` |

## Change Summary

| Change                                             | Previous Classification | Updated Classification | Source             | Downstream Refresh Needed |
| -------------------------------------------------- | ----------------------- | ---------------------- | ------------------ | ------------------------- |
| `<new, changed, or removed source classification>` | `<previous>`            | `<updated>`            | `<source id/path>` | `<yes                     | no and why>` |

## Downstream Source Read Plan

- Requirements Definition:
  - Read these raw sources:
    - `<source id/path>`
  - Do not read by default:
    - `<source id/path and reason>`
- Process And Experience Flow Design:
  - Read these raw sources:
    - `<source id/path>`
  - Do not read by default:
    - `<source id/path and reason>`
- Architecture Decisioning / HLD:
  - Read these raw sources:
    - `<source id/path>`
  - Do not read by default:
    - `<source id/path and reason>`
- QA Strategy:
  - Read these raw sources:
    - `<source id/path>`
  - Do not read by default:
    - `<source id/path and reason>`
- Experience Design System:
  - Read these raw sources:
    - `<source id/path>`
  - Do not read by default:
    - `<source id/path and reason>`

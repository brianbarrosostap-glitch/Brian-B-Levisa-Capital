# Feature End-To-End Architecture Template

Use this template during the Solution Stage when the project spans multiple feature families, multiple layers, or non-trivial persistence and integration dependencies.

Purpose:

- translate shared architecture into feature-by-feature implementation structure before planning
- show how frontend, shared contracts, backend, integrations, and persistence fit together for each feature family
- keep planners, prompt authors, and implementers from inventing cross-layer structure locally

This is a project-level architecture artifact, not a slice-local low-level design.

## 1. Document Scope

- Project or scope:
- Owning solution architect:
- Last updated:
- Governing artifacts:
  - `stages/00-project-intake/` when checking provenance, approved promotion, or unresolved source gaps
  - `stages/design/solution/solution.md`
  - `stages/design/architecture-hld/high-level-design.md`
  - approved requirements
  - approved flows
  - relevant UI-design, integration, selected data architecture, selected datastore specialist, and QA handoffs

## 2. How To Read This Artifact

- `Frontend artifacts`:
- `Shared artifacts`:
- `Backend artifacts`:
- `Persistence artifacts`:
- `Upstream dependencies`:
- `Slice dependencies`:

## 3. Cross-Layer Reference Model

```mermaid
flowchart LR
    Sources["Upstream sources"]
    Worker["Integration / worker / scheduler"]
    Data["Persistence / read models"]
    Api["Backend API / services / repositories"]
    Shared["Shared contracts / schemas / constants / types"]
    Client["Frontend routes / pages / state / repositories"]

    Sources --> Worker
    Worker --> Data
    Data --> Api
    Shared --> Api
    Shared --> Client
    Api --> Client
```

## 4. Shared Platform Baseline Used By Every Feature

| Concern                                        | Expected artifacts | Used by |
| ---------------------------------------------- | ------------------ | ------- |
| shell / layout / app frame                     |                    |         |
| frontend transport / observability             |                    |         |
| shared contracts / schemas / constants / types |                    |         |
| backend runtime baseline                       |                    |         |
| auth / authorization                           |                    |         |
| persistence bootstrap / readiness              |                    |         |
| integration / materialization baseline         |                    |         |

## 5. Standard Artifact Pattern Per Feature

```text
client/src/app/features/<feature>/
  pages/
  components/
  state/
  services/
  models/
  routes/

shared/
  contracts/<feature>*.contract.ts
  schemas/<feature>*.schema.ts
  constants/<feature>*.constants.ts
  types/<feature>*.types.ts

server/src/features/<feature>/
  routes/
  services/
  repositories/
  models/
  mappers/
  policies/

persistence:
  collections / tables / indexes / search artifacts / caches as approved
```

## 6. Feature-By-Feature Blueprint

Repeat the section below for each feature family such as dashboard, accounts, contacts, forecasting, renewals, assistant, settings, or other project-relevant areas.

### 6.x [Feature Name]

- Route or page family:
- API family:
- Primary implementation slices:
- ## Frontend artifacts:
- ## Shared artifacts:
- ## Backend artifacts:
- ## Persistence artifacts:
- ## Upstream sources feeding the feature:
- ## End-to-end read flow:
- ## End-to-end write flow:
- ## Dependencies:
- ## Blockers / `TBD`:

## 6.a Required Blueprint Coverage

Each feature family entry should identify:

- route or page ownership
- expected frontend artifact families
- expected shared DTO, schema, constant, and type artifact families
- expected backend route, service, repository, worker, or mapper artifact families
- persistence artifacts consumed or written by the feature
- upstream source and materialization dependencies
- end-to-end read and write flow across frontend, shared, backend, integration, and persistence layers
- blockers, prerequisite slices, and explicit `TBD` gaps

## 7. Persistence-To-Feature Map

| Persistence artifact | Features that read it | Features or jobs that write it | Notes |
| -------------------- | --------------------- | ------------------------------ | ----- |
|                      |                       |                                |       |

## 8. Dependency Summary By Feature

| Feature | Platform baseline dependencies | Data / integration dependencies | Main blockers |
| ------- | ------------------------------ | ------------------------------- | ------------- |
|         |                                |                                 |               |

## 9. Planning And LLD Guidance

- Planning should consume this blueprint and should not invent feature-to-layer structure locally.
- Low-level design should refine one ready slice at a time from this blueprint.
- Prompt authoring should use this blueprint to stay inside approved artifact ownership and dependency boundaries.
- Implementation should not use this artifact as permission to invent unresolved upstream behavior. Preserve explicit `TBD` and blocker notes.

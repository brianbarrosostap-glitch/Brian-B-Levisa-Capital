# Skill: Service Repository Layering

## Purpose

Protect the boundary between Angular UI layers and persistence or transport concerns.

## Rules

- Components do not call `HttpClient`, `IndexedDB`, or raw browser storage.
- Services and repositories own lookups, persistence access, payload construction, and transaction sequencing.
- Normalize and validate data at the service or repository boundary before it reaches page state.
- Keep component-facing contracts stable even if the backing persistence mechanism changes.

## Success Criteria

- persistence logic is centralized
- components consume typed, UI-ready contracts
- storage implementation details do not leak into templates

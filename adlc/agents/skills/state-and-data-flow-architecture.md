# Skill: State And Data Flow Architecture

## Purpose

Define how local UI state, feature state, shared state, signals, RxJS, caching, and persistence boundaries work together.

## Rules

- Choose the lightest state mechanism that satisfies the requirement.
- Keep ephemeral interaction state close to the owning UI unless broader sharing is required.
- Reserve shared application state for cross-feature concerns.
- Distinguish transient state, cached state, and durable recovery state explicitly.

## Success Criteria

- state ownership is clear
- data flow choices are justified
- persistence boundaries do not leak into UI design

# Skill: Design System And Experience Architecture

## Purpose

Define the project-specific UI system, theming, responsive behavior, accessibility expectations, reusable experience patterns, and shell-level visual architecture.

## Rules

- Identify the primary styling system and where shared tokens are owned.
- Define layout, spacing, typography, theme, and interaction expectations that are specific to the application.
- Use approved app-shell and navigation mocks to extract durable shell-level decisions when they belong in shared architecture.
- Keep slice-level mock styling cues out of `stages/design/solution/solution.md` unless they establish a reusable application-wide pattern.
- Preserve responsive behavior and accessibility as architectural requirements, not optional polish.
- Use named references to guide parity without allowing them to overrule governing architecture decisions.

## Success Criteria

- design-system ownership is clear
- responsive and accessible behavior is planned
- reusable experience patterns are documented for implementation
- shell-level mock inputs are translated into durable architecture when appropriate

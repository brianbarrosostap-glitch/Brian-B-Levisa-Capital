# External Design Handoff

Use this file when `scenario-1-external-design-generation` is active.

This file is the authoritative handoff package for the external design tool. It should define what must be produced, what must not be changed, and what must be returned for reconciliation and approval.

## Run Summary

- Scope target: `<project or scope>`
- Owning stage: `ui-design`
- Scenario: `scenario-1-external-design-generation`
- Status: `<draft | issued | awaiting-return | reconciling | approved | superseded>`
- Last updated: `<date>`

## Required External Outputs

- `DESIGN.md` or equivalent design-system artifact:
  - `<required content>`
- page shell artifacts:
  - `<artifact>`
- header, navigation, and footer artifacts:
  - `<artifact>`
- screen mocks:
  - `<artifact>`

## Architectural Constraints

- `<constraint>`

## Required Handoff Coverage

- Handoff scope:
  - `<scope>`
- Page shell, header, navigation, footer, and screen-level artifacts required from the external tool:
  - `<artifact>`
- Constraints the external tool must not violate:
  - `<constraint>`
- Return approval state: `<awaiting-return | draft-returned | reconciling | approved>`
- Returned artifacts promoted into authoritative downstream design inputs:
  - `<artifact or none>`

## Required Classifications On Return

- Which returned artifacts are expected to become shared-shell architecture inputs
- Which returned artifacts are expected to remain slice-local references
- Which returned artifacts require explicit parity contracts
- Which returned artifacts may remain reference-only

## Approval Checklist

- UI designer approval:
  - `<pending | approved | rejected>`
- Solution architect approval:
  - `<pending | approved | rejected>`
- Approved authoritative package identified:
  - `<yes | no>`

## Notes

- `<note>`

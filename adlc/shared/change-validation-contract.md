# Change Validation Contract

## Purpose

Change validation proves that an implemented change slice is safe to release. It must keep direct validation separate from impacted regression.

## Required Trace

Each validation rollup must trace:

- CR ID
- change slice key
- changed artifact refs
- direct validation refs
- impacted regression refs
- test slice refs
- defect refs
- waiver refs
- blocker/retest status
- release impact

## Evidence Rules

- Passed validation requires executed evidence refs.
- Failed or retest-required validation requires defect refs.
- Waived validation requires waiver refs and release impact.
- Pending or blocked validation requires owner and next action.
- Direct validation cannot automatically satisfy impacted regression.


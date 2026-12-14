# Skill: MongoDB Indexing And Query Architecture

## Purpose

Define indexing and query-architecture expectations that support MongoDB performance, scalability, and operability goals.

## Rules

- Align index recommendations to approved query patterns rather than defaulting to generic indexing habits.
- Specify when single-field, compound, unique, TTL, text, wildcard, geospatial, or partial indexes are needed.
- Record sorting, filtering, pagination, aggregation, and search expectations that materially affect index design.
- Consider read and write tradeoffs, index maintenance cost, and high-volume operation behavior when making recommendations.
- Separate durable index strategy from low-level query implementation details.
- Record unresolved performance assumptions, missing workload estimates, and index-risk areas explicitly rather than assuming future tuning will solve them.

## Success Criteria

- indexing decisions are grounded in real query behavior
- performance-sensitive data paths are visible
- downstream implementation and testing can validate the intended MongoDB query model

# Skill: MongoDB Modeling And Access Patterns

## Purpose

Define MongoDB document models and access patterns that match real business behavior, query needs, and persistence boundaries.

## Rules

- Identify the major data domains, entities, collections, consumers, and business capabilities that must be supported by MongoDB.
- Specify document shapes, nested structures, arrays, references, denormalization choices, and schema-flexibility expectations at the correct level of architectural detail.
- Define when embedding, referencing, duplicating, aggregating, precomputing, or materializing data is appropriate based on access and consistency needs.
- Record key read and write paths, filters, sorting, pagination, search, aggregation pipelines, and high-volume operations when they materially shape the model.
- Distinguish durable data-architecture decisions from implementation-level schema or repository code.
- Mark unresolved access-pattern assumptions, reporting needs, and collection-boundary questions as `TBD`, risks, or constraints rather than inventing certainty.

## Success Criteria

- document modeling decisions align with actual usage patterns
- access-pattern assumptions are explicit
- downstream roles understand why the chosen MongoDB model exists

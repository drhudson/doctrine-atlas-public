# ADR 0032: Use the comparison catalog as the doctrine index

- Status: Accepted
- Date: 2026-08-26
- Decision owner: Project owner

## Context

Doctrine Atlas organizes cross-denominational study around shared, source-backed
comparison questions. User-supplied beliefs are independent of the permanent
taxonomy.

## Decision

1. The doctrine index uses eight shared areas: Scripture & Authority, Salvation,
   Baptism, Communion, Church & Ministry, Sacraments & Ordinances, Last Things,
   and Christian Life.
2. The index exposes the comparison catalog’s narrower key questions.
3. Compare Your Beliefs begins as an empty private workspace. User-supplied
   positions are mapped to the shared areas without defining the global index.
4. Positions without a clear structural destination remain user-specific.
   Missing information must not be represented as disagreement.
5. New global topics require source review through the comparison catalog.

## Why

The shared taxonomy supports repeatable comparisons while distinguishing
documented denominational positions from user-provided beliefs.

## Consequences

Coverage is measured against the shared areas, and user material is handled
according to the privacy and human-review requirements in ADR 0028.

## Revisit triggers

Revisit the taxonomy when reviewed comparison work identifies a recurring
doctrinal area that cannot be represented responsibly within the existing catalog.

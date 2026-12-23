# ADR 0001: Human-reviewed doctrine updates

- Status: Accepted
- Date: 2026-07-27
- Decision owner: Project owner

## Context

Doctrine Atlas summarizes denominational doctrine from official primary
sources. A denomination may revise a confession, catechism, discipline, policy,
or public explanation. It is technically possible to fetch those pages on a
schedule and replace local content automatically.

That approach is unsafe. A changed page may reflect a redesign, moved content,
temporary outage, revised navigation, or wording that requires interpretation.
An automated importer could mistake a formatting change for a doctrinal change,
lose source context, or publish a misleading summary.

Doctrine also changes infrequently enough that immediate, unattended
publication provides little benefit.

## Decision

Doctrine Atlas will use a **detect, review, then publish** workflow:

1. Keep the official source URL and the date it was last reviewed with every
   denomination profile.
2. Check sources periodically or when a denomination announces a doctrinal
   revision.
3. Automation may report that a source changed, moved, or became unavailable.
4. A person must inspect the official source, decide whether the doctrine
   actually changed, revise the Atlas entry, and verify its citations.
5. Every accepted denomination update is recorded in its own Git commit before
   it is published.

Automated checks must never rewrite or publish doctrine without review.

## Why

- Accuracy matters more than update speed.
- Official pages can change structure without changing doctrine.
- Doctrinal wording often needs context and denominationally specific
  interpretation.
- Human review protects authoritative tone and prevents accidental
  overstatement.
- Git preserves the history, reasoning, and reversibility of every edition.
- Periodic review is proportionate because formal doctrine changes slowly.

## Review cadence

A quarterly source check is a reasonable default. A source should also be
reviewed when:

- a denomination adopts a new confession, catechism, discipline, or prayer
  book;
- an official source URL moves or fails;
- church leadership announces a doctrinal or sacramental change; or
- an Atlas reader identifies a possible mismatch with the cited source.

## Future automation

A future monitor may store a content fingerprint for each official source and
open a review task when that fingerprint changes. The notification should show
the affected denomination and source URL, but it should not infer that doctrine
changed or edit the published profile.

## Alternatives considered

### Fully automatic ingestion and publication

Rejected because layout changes, inaccessible pages, and ambiguous revisions
could silently corrupt or misrepresent doctrine.

### Entirely manual checking with no reminders

Acceptable initially, but less reliable as the source register grows. Periodic
reminders or change-detection reports are useful as long as publication remains
human-reviewed.


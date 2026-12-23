# ADR 0028: Compare Your Beliefs privacy and gap analysis

- Status: Accepted
- Date: 2026-07-28
- Decision owner: Project owner

> Taxonomy update: ADR 0032 establishes eight shared doctrine areas. The
> privacy, provenance, human-review, and unanswered-gap decisions below remain
> accepted.

## Context

Doctrine Atlas must support churches and individual users who want to compare
their statements of faith. Their material should be comparable with
source-backed denominational profiles, but automated extraction cannot be
allowed to turn an inference—or silence—into adopted doctrine.

User-provided material remains separate from the denomination directory.

## Decision

### Keep the first edition private and transient

Doctrine text and supported files are processed in the browser tab. The first
edition does not create accounts, upload files, or persist doctrine drafts.
Refreshing or closing the tab clears the working session.

Supported files are text, Markdown, HTML, JSON, and CSV. PDF and DOCX are
rejected with a clear instruction to paste extracted text until a separately
reviewed document-processing design is implemented.

### Extract candidates, not doctrine

Automated topic matching creates candidate excerpts across the eight shared doctrine areas. Every topic then receives one of these visible statuses:

- candidate extraction;
- direct claim;
- editorial synthesis;
- interpretation;
- user-approved doctrine; or
- unanswered.

Only the user can mark a working statement as approved doctrine. Editing a
missing topic creates a synthesis draft; it does not silently approve it.

### Preserve gaps and provenance in comparison

Compare Your Beliefs places reviewed user language beside the matching topic in
one selected source-backed denominational profile. If either side lacks that
shared topic, the interface says so.

“Unanswered” means the supplied material does not establish a position. It
must never be rendered as agreement, disagreement, or rejection.

### Keep publication separate

This edition stops at private review and comparison. Publishing, organizational
approval, durable revisions, and collaborative governance require a later
workflow with identity, permissions, version history, and explicit approval.

## Why

- Users can immediately compare their belief documents with the Atlas.
- Visible provenance prevents extracted text from acquiring false authority.
- Gap analysis produces useful questions without inventing positions.
- Local processing offers a clear privacy boundary for the first release.
- A transient edition validates the editorial workflow before storage and
  organizational governance are introduced.

## Consequences

- Work is lost on refresh by design.
- Binary office-document extraction is deferred.
- Topic matching is an aid to human review, not a theological classifier.
- Future persistence should use authenticated, platform-backed structured and
  file storage rather than browser storage as the source of truth.
- The cost-recovery, privacy, sharing, and account boundaries for that future
  capability are defined in ADR 0029.

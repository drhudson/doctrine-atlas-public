# ADR 0029: Sustain Compare Your Beliefs persistence through opt-in accounts and cost recovery

- Status: Accepted
- Date: 2026-07-28
- Decision owner: Project owner
- Target milestone: v2.5.0

## Context

Doctrine Atlas currently offers a temporary Compare Your Beliefs session.
Material is processed in the browser tab and disappears when the session ends.
That privacy boundary makes exploration broadly accessible and avoids storing
sensitive belief material without a user's deliberate choice.

Some users will want to return to a doctrine profile, revise it over time, use
it on another device, or share it. Durable accounts and storage introduce real
operating costs beyond raw database size, including authentication, file
processing, backups, bandwidth, support, and any metered analysis. The project
does not need to maximize revenue, but it must prevent persistent usage from
becoming an uncapped liability.

## Decision

### Preserve a free temporary comparison

The temporary Compare Your Beliefs experience remains free, browser-local, and
available without an account. A user may paste or upload supported text, review
extracted candidates, compare the working profile with denominations, and
export their work without purchasing persistence.

Temporary doctrine content must not be sent to persistent application storage
unless the user takes an explicit save action. Product language must distinguish
temporary processing from saved storage before that action occurs.

### Make persistence optional and authenticated

Saving a doctrine profile requires an authenticated account. Ownership and
authorization checks occur on the server for every read, write, sharing, export,
and deletion operation; client-side visibility controls are not security
boundaries.

Structured profiles, ownership, revisions, visibility, and file metadata belong
in platform-backed relational storage. Original uploaded documents, when
retained, belong in object storage with their ownership metadata kept alongside
the structured record. Browser storage is not the source of truth for a profile
the service promises to remember.

The public authentication path must be confirmed against the hosting platform
before implementation. This decision does not authorize a speculative
application-owned authentication stack.

### Recover costs rather than manufacture scarcity

Persistence may be supported by a modest included allowance, a supporter plan,
sponsorships, grants, or a combination of those mechanisms. Limits should
correspond to measured storage, backup, file-processing, bandwidth, support,
and analysis costs.

The project will not set pricing or quotas in advance of observing those costs.
Temporary exploration and core denomination comparisons must not be degraded to
make the saved tier appear more valuable. If metered analysis is materially
more expensive than storage, its usage limits may be separate and visibly
explained.

### Keep saved material private by default

Every saved profile begins with `private` visibility. The owner must make a
separate, informed choice to change it.

The intended visibility model is:

- `private`: accessible only to the owner;
- `unlisted`: accessible to people with an unpredictable sharing link; and
- `public`: intentionally published and eligible for discovery.

Private persistence and unlisted sharing are in scope for v2.5.0. Fully public,
discoverable publishing requires later moderation, abuse reporting,
search-indexing, takedown, and publication-governance decisions. An unlisted
link is a sharing convenience, not a substitute for access control when the
owner needs named-recipient restrictions.

### Give users control over retained material

Before persistent storage launches, the product must document:

- what doctrine text, files, metadata, and revision history are retained;
- how encryption, backups, and restoration affect deletion timing;
- applicable profile, file-size, processing, and retention limits;
- how users export and permanently delete their profiles and accounts;
- whether public or unlisted copies survive account changes; and
- how policy changes are communicated.

Stored doctrine material must not be repurposed for advertising, public
discovery, or model training without a separate explicit consent and governance
decision.

## Why

- The free local session preserves broad access and a strong privacy boundary.
- Explicit saving prevents a temporary experiment from silently becoming a
  retained sensitive record.
- Authenticated, server-authorized storage supports dependable ownership across
  devices.
- Cost-based limits make the service sustainable without turning doctrine
  comparison into an artificial premium product.
- Private-by-default visibility reduces accidental disclosure.
- Deferring public discovery keeps the first persistence release from becoming
  an inadequately governed social platform.

## Consequences

- v2.5.0 is a platform milestone, not only a database change; it requires
  identity, authorization, storage, billing or sponsorship policy, export,
  deletion, observability, and support planning.
- The project may launch persistence with conservative limits and adjust them
  after publishing the reason for the change.
- A saved profile must retain the same provenance and human-approval states as
  a temporary profile.
- Public sharing may arrive after private persistence rather than blocking it.
- No database, object-storage, authentication, or billing dependency is added
  until the implementation milestone begins.

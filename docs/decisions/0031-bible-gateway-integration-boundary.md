# ADR 0031: Start with API.Bible behind a replaceable Scripture provider boundary

- Status: Accepted
- Date: 2026-07-28
- Decision owner: Project owner

## Context

Doctrine Atlas needs a consistent Scripture-study experience across doctrine
profiles and comparisons. The first desired interaction expands a cited passage
directly below its reference. Bible Gateway remains useful for external study,
but its public tools do not provide this product shape and its authenticated API
does not have a clear self-service onboarding path.

The application deploys as a Cloudflare-compatible site and can also be
exported as a static site. Provider credentials must not appear in browser code,
and doctrine records must not depend on one provider's identifiers or response
format.

## Decision

### Use API.Bible for the initial inline reader

Doctrine Atlas will begin with API.Bible's non-commercial Starter plan. The
initial production configuration exposes the three editions authorized for the
application: NIV 2011, the King James Version, and the Amplified Bible. The
reader's selection is stored as a device-local preference.

The API key remains server-side. API responses request plain text, preserve the
provider's copyright notice, and report each displayed passage through
API.Bible's required Fair Use Management System. Responses are not cached until
the selected translation's terms and API.Bible's content-recency requirements
have been recorded.

The Starter plan is treated as non-commercial. Before Doctrine Atlas adds
advertising, sponsorship, paid access, revenue-producing subscriptions, or
other monetization, the owner must upgrade to an applicable commercial plan or
complete the provider migration.

### Plan YouVersion as the preferred migration target

YouVersion Platform is the planned next provider when translation breadth,
quota, commercial terms, or operating needs justify migration. Provider-neutral
references and response objects prevent that change from rewriting the doctrine
records or inline-reader interface.

### Keep a public-domain resilience path

The World English Bible is the preferred future locally hosted fallback because
its text is public domain. Until that dataset is incorporated, provider failure
falls back to an outbound Bible Gateway passage link.

### Keep credentials and provider responses server-side

The server-side Scripture endpoint:

- accepts a normalized passage reference;
- converts it to an API.Bible passage identifier;
- calls API.Bible without exposing credentials to the browser;
- requests plain text and validates the response;
- returns a provider-neutral result with attribution metadata;
- reports the returned FUMS token when text is displayed;
- does not cache provider text in the initial release; and
- falls back to a Bible Gateway link when unavailable.

The browser never receives or stores the API.Bible key.

The browser contract is a `GET` request with a `reference` query parameter. A
successful JSON response contains `reference`, `translation`, plain-text
`content`, optional `copyright`, provider `attribution`, and the FUMS view
token. The default endpoint is `/api/scripture`; deployments may override it
with `NEXT_PUBLIC_SCRIPTURE_API_URL`.

### Preserve the provider-neutral study model

Doctrine records continue to store references, study prompts, and categories,
not third-party verse text or provider IDs. Provider adapters translate those
records into authorized passage results or external links.

## Production configuration

The API.Bible deployment requires:

- `API_BIBLE_KEY`: secret API key;
- `API_BIBLE_BIBLE_ID`: authorized Bible edition ID; and
- `API_BIBLE_TRANSLATION_LABEL`: reader-facing translation name.

The initial site must use only these authorized editions:

- NIV 2011: `78a9f6124f344018-01`;
- KJV: `a6aee10bb058511c-01`; and
- AMP: `a81b73293d3080c9-01`.

The identifiers are public provider metadata, not credentials. API.Bible's
returned copyright notice remains authoritative for each rendered passage.

## Acceptance gates

- [x] Initial provider and non-commercial plan boundary recorded.
- [x] API.Bible FUMS view reporting implemented.
- [x] Server-only credential boundary implemented.
- [x] Passage normalization and provider fallback implemented.
- [x] Plain-text response rendered accessibly.
- [ ] API.Bible application approved and production key configured.
- [ ] Default Bible ID and exact translation label configured.
- [ ] Selected translation license and attribution reviewed.
- [x] Live NIV call verified against a single verse.
- [x] NIV, KJV, and AMP verified against a verse range with copyright and FUMS metadata.
- [ ] Provider outage, invalid-reference, and quota fallbacks verified.
- [ ] Privacy notice covers API.Bible's anonymous FUMS measurement.

## Consequences

- The inline reader can be completed without waiting for Bible Gateway access.
- The initial free plan cannot support monetized product features.
- FUMS adds a third-party anonymous usage-measurement request whenever
  API.Bible Scripture is displayed.
- A provider outage does not remove the study trail or outbound passage link.
- A fully static export retains fallback links but cannot make authenticated
  API.Bible calls without a separately hosted Scripture endpoint.

## Revisit triggers

Revisit this decision before monetization, when the Starter quota becomes
material, when YouVersion provides a better licensed translation set, or when a
public-domain translation is added as an in-app fallback.

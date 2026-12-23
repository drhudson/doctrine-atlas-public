# Doctrine Atlas

Doctrine Atlas is a study-oriented knowledge base for documenting and comparing
Christian beliefs, guidance, and doctrine. Its public index is organized around
eight shared, source-backed comparison areas rather than any single supplied
belief statement.

The original uploaded sample doctrine has been removed. **Compare Your Beliefs**
starts with an empty private workspace for the user’s own material.

The current release has no accounts or durable user storage. Doctrine material
entered in **Compare Your Beliefs** remains in the current browser tab and is
cleared when the page closes or refreshes.

The planned v2.5.0 persistence milestone preserves that free temporary
experience while adding optional authenticated saving. Saved profiles will be
private by default, with cost-based allowances intended to cover storage,
processing, backup, and support rather than manufacture a premium product.
Pricing and quotas will be set only after real operating costs are measured.

Doctrine Atlas remains a founder-led educational study project. Its roadmap
uses organizational decision gates rather than assuming that infrastructure
costs alone justify a standalone nonprofit. Fiscal sponsorship is the preferred
first experiment if charitable funding becomes useful; independent formation
is deferred until usage, funding, governance, and compliance capacity support
it. The governing principle distinguishes reasonable compensation for real
work from personally owned profit: any future organizational surplus should
remain dedicated to the study mission.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by the development server.

## Content architecture

The UI distinguishes user-provided doctrine profiles from source-backed
denominational profiles. Both are mapped to the eight comparison areas and
their narrower key questions so claims can be reviewed without implying that
differently governed churches have the same kind of doctrinal authority.

Each user claim carries an explicit provenance status:

- candidate extraction;
- direct claim;
- editorial synthesis;
- interpretation;
- user-approved doctrine; or
- unanswered.

An unanswered topic is a gap in the supplied material, not evidence that the
user or church disagrees with another denomination.

**Compare Your Beliefs** accepts pasted text and TXT, Markdown, HTML, JSON, or
CSV files. Files are read locally in the browser. Candidate
passages must be reviewed before the user marks anything as approved doctrine.
The current edition deliberately rejects PDF and DOCX files instead of
attempting an unreliable extraction; their text can be pasted into the
comparison.

When another denomination is added, it should receive its own profile and
primary-source citations. Comparisons should be generated only between
equivalent doctrine topics after both profiles have been reviewed.

Reviewed comparisons add a narrower key-point layer beneath a doctrine topic.
For example, `salvation` may contain key points for justification, assurance,
perseverance, sanctification, and baptism. Every key point asks the same
questions of each selected denomination, preserves qualifications, and links
back to institutionally appropriate primary sources.

The first source-backed comparison draft is **Salvation → Eternal security**.
It includes a two-to-four-column comparison table, official source trail,
related-passage workbench, concordance links, theological term guide, and
handoffs to external commentaries and dictionaries. It remains visibly marked
as a draft until a human reviewer approves every synthesis.

The global **Compare** entry point opens a reusable catalog spanning eight
doctrine areas. Its key questions carry explicit `reviewed`, `draft`, `queued`,
or `planned` states. Only reviewed or source-backed draft records can open a
comparison; Doctrine Atlas does not generate a denomination's position live to
fill missing coverage. New comparisons reuse the same question, evidence,
Scripture-study, and review model.

## External study services

Doctrine Atlas uses API.Bible for its inline Scripture reader when a production
key and authorized translation are configured. Passage text is requested
server-side, displayed with its supplied copyright notice, and reported through
API.Bible's required anonymous Fair Use Management System. API responses are not
cached in the initial integration.

The initial API.Bible edition selector offers the three translations currently
authorized for Doctrine Atlas: NIV 2011, KJV, and AMP.

Bible Gateway remains the outbound study provider for passage, concordance,
dictionary, and commentary links. Readers can choose a Bible Gateway
translation for those links; that preference stays in local browser storage.

Provider-specific URLs are isolated from the comparison records so a future
licensed Scripture API can be added without rewriting the doctrinal content.
Before embedding third-party text, document the selected translations,
licensing terms, attribution, usage measurement, caching rules, and fallback
behavior.

The accepted provider boundary, API.Bible launch checklist, and planned
YouVersion migration are recorded in
[`ADR 0031`](docs/decisions/0031-bible-gateway-integration-boundary.md).

Planned profile families include Baptist, Roman Catholic, Episcopalian,
Anglican, Methodist, and Presbyterian. These names are placeholders, not
single uniform viewpoints; subtraditions will need separate profiles where
their teachings materially differ.

## Build options

### Current local and Cloudflare-compatible build

```bash
npm run build
```

### Vercel or another Next.js host

Use `npm run build:next` as the build command. Vercel can run this application
as a standard Next.js project.

For private repositories, commits must use an email address associated with
the GitHub account connected to the Vercel project. Otherwise Vercel may block
the deployment before the build begins because it cannot verify the commit
author.

### GitHub Pages or another static host

```bash
npm run build:static
```

This writes a static site to `out/`. For a GitHub project page, set the
repository base path:

```bash
NEXT_PUBLIC_BASE_PATH=/repository-name npm run build:static
```

Set `NEXT_PUBLIC_SITE_URL` to the final public origin when building for
deployment so social preview links use the deployed domain.

No server is required for the exported site.

## Editorial principles

- Represent a denomination from its own primary sources.
- Separate direct claims, editorial summaries, and interpretation.
- Treat missing material as unanswered rather than as disagreement.
- Require human approval before extracted language becomes adopted doctrine.
- Preserve citation trails and review source wording before publication.
- Do not treat a denomination as monolithic when recognized subtraditions
  materially disagree.
- Publish comparisons only after both sides have sourced profiles.

## Decision record

Important editorial, architectural, and product decisions are documented in
[`docs/decisions`](docs/decisions) so the project preserves why a choice was
made, the alternatives considered, and what would justify revisiting it.
Every material product, editorial, architecture, privacy, funding, or
governance decision should receive a durable record covering its context,
decision, rationale, alternatives, consequences, and revisit triggers before
the related pull request is merged.

Future release direction, including denominational reviewer and maintainer
governance planned for v2.0.0, is tracked in the
[`project roadmap`](docs/roadmap.md).

- [ADR 0001: Human-reviewed doctrine updates](docs/decisions/0001-human-reviewed-source-updates.md)
- [ADR 0002: Denomination scope and source boundaries](docs/decisions/0002-denomination-scope-and-source-boundaries.md)
- [ADR 0023: Doctrine comparison and study tools](docs/decisions/0023-doctrine-comparison-and-study-tools.md)
- [ADR 0028: Compare Your Beliefs privacy and gap analysis](docs/decisions/0028-compare-your-beliefs-privacy-and-gap-analysis.md)
- [ADR 0029: Sustainable Compare Your Beliefs persistence](docs/decisions/0029-sustainable-compare-your-beliefs-persistence.md)
- [ADR 0030: Organizational stewardship](docs/decisions/0030-organizational-stewardship.md)
- [ADR 0032: Comparison-led doctrine index](docs/decisions/0032-comparison-led-index.md)

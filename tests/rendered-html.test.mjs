import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import {
  comparisonCatalog,
  sourceOfAuthorityComparison,
} from "../app/doctrine-comparisons.ts";
import {
  initialComparisonSelection,
  toggleComparisonSelection,
} from "../app/comparison-selection.ts";
import { researchProfiles } from "../app/denomination-research.ts";
import {
  MAX_CACHED_SCRIPTURE_PASSAGES,
  clearScripturePassageCacheForTests,
  loadScripturePassage,
  scripturePassageCacheKey,
  scripturePassageCacheSizeForTests,
} from "../app/scripture-passage-cache.ts";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Doctrine Atlas study interface", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Doctrine Atlas/);
  assert.match(html, /aria-label="Doctrine Atlas home"/);
  assert.match(html, /aria-label="Browse doctrine comparisons"/);
  assert.match(html, /aria-label="Search Doctrine Atlas"/);
  assert.match(html, /aria-label="Browse 20 denominations"/);
  assert.match(html, /aria-label="Open Compare Your Beliefs"/);
  assert.match(html, /aria-label="Open doctrine index"/);
  assert.match(html, />Doctrine Atlas</);
  assert.match(html, /8(?:<!-- -->)? shared areas organized around the questions/);
  assert.match(html, />Compare Your Beliefs</);
  assert.match(html, />20</);
  assert.match(html, /Scripture &amp; Authority/);
  assert.match(html, /What this area studies/);
  assert.match(html, /Key comparison questions/);
  assert.doesNotMatch(html, /19 teachings in the|Statement in brief/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/i);
});

test("provides Compare Your Beliefs review, provenance, and gap comparison", async () => {
  const [component, model, library, readme, decision, persistence, roadmap] =
    await Promise.all([
    readFile(new URL("../app/compare-your-beliefs.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/user-doctrine.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/doctrine-library.tsx", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(
      new URL(
        "../docs/decisions/0028-compare-your-beliefs-privacy-and-gap-analysis.md",
        import.meta.url,
      ),
      "utf8",
    ),
    readFile(
      new URL(
        "../docs/decisions/0029-sustainable-compare-your-beliefs-persistence.md",
        import.meta.url,
      ),
      "utf8",
    ),
    readFile(new URL("../docs/roadmap.md", import.meta.url), "utf8"),
  ]);

  assert.match(component, /Private working session/);
  assert.match(component, /Private comparison/);
  assert.match(component, /Compare Your Beliefs/);
  assert.match(component, /aria-label="Close Compare Your Beliefs"/);
  assert.match(component, /processed locally/);
  assert.match(component, /Candidate passages are ready for human review/);
  assert.match(component, /This is a gap,\s+not evidence of disagreement/);
  assert.match(component, /Mark as user-approved doctrine/);
  assert.match(component, /<table className="belief-comparison-table">/);
  assert.match(component, /PDF or DOCX/);
  assert.match(model, /export function extractDoctrineClaims/);
  assert.equal((model.match(/^    id: "/gm) ?? []).length, 8);
  assert.match(model, /candidate: "Candidate extraction"/);
  assert.match(model, /unanswered: "Unanswered"/);
  assert.match(library, /initialSourceText=""/);
  assert.match(library, /initialProfileName=""/);
  assert.match(readme, /The original uploaded sample doctrine has been removed\./);
  assert.match(decision, /Extract candidates, not doctrine/);
  assert.match(decision, /“Unanswered” means the supplied material does not establish a position/);
  assert.match(persistence, /Preserve a free temporary comparison/);
  assert.match(persistence, /Keep saved material private by default/);
  assert.match(persistence, /Recover costs rather than manufacture scarcity/);
  assert.match(persistence, /does not authorize a speculative\s+application-owned authentication stack/);
  assert.match(roadmap, /v2\.5\.0 — Accounts and sustainable persistence/);
  assert.match(roadmap, /Pricing and quotas are deliberately deferred/);
});

test("roadmaps nonprofit formation through mission and governance gates", async () => {
  const [readme, roadmap, decision] = await Promise.all([
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../docs/roadmap.md", import.meta.url), "utf8"),
    readFile(
      new URL(
        "../docs/decisions/0030-organizational-stewardship.md",
        import.meta.url,
      ),
      "utf8",
    ),
  ]);

  assert.match(readme, /organizational decision gates/);
  assert.match(roadmap, /v2\.2\.0 — Organizational stewardship decision/);
  assert.match(roadmap, /Fiscal sponsorship is the preferred experiment/);
  assert.match(decision, /Keep the current project founder-led/);
  assert.match(decision, /Test fiscal sponsorship before standalone formation/);
  assert.match(decision, /Form an independent organization only after thresholds are met/);
  assert.match(decision, /Keep cost recovery subordinate to the mission/);
  assert.match(decision, /Distinguish fair compensation from personal profit/);
  assert.match(decision, /This principle does not require permanent unpaid labor/);
  assert.match(decision, /net surplus remains with the organization/);
  assert.match(decision, /Doctrine Atlas should not describe\s+itself as a church/);
  assert.match(decision, /Alternatives considered/);
  assert.match(decision, /Revisit triggers/);
  assert.match(readme, /Every material product, editorial, architecture, privacy, funding, or\s+governance decision/);
});

test("models a reusable source-backed comparison catalog", async () => {
  const [data, component, directory, library, css, readme, decision] = await Promise.all([
    readFile(new URL("../app/doctrine-comparisons.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/salvation-comparison.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/comparison-directory.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/doctrine-library.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(
      new URL(
        "../docs/decisions/0023-doctrine-comparison-and-study-tools.md",
        import.meta.url,
      ),
      "utf8",
    ),
  ]);

  assert.match(data, /id: "eternal-security"/);
  assert.match(data, /id: "justification"/);
  assert.match(data, /id: "source-of-authority"/);
  assert.match(data, /status: "draft"/);
  assert.doesNotMatch(data, /status: "reviewed",/);
  assert.match(data, /id: "final-apostasy"/);
  assert.match(data, /id: "assurance"/);
  assert.match(data, /id: "serious-sin"/);
  assert.match(data, /id: "restoration"/);
  assert.equal((data.match(/number: "0[1-8]"/g) ?? []).length, 8);
  assert.match(data, /title: "Scripture & Authority"/);
  assert.match(data, /title: "Last Things"/);
  assert.match(data, /title: "Christian Life"/);

  assert.match(component, /export function DoctrineComparison/);
  assert.match(component, /Select two to four columns/);
  assert.match(component, /Remove a selected denomination before adding another/);
  assert.match(component, /<table className="comparison-table">/);
  assert.match(component, /scope="col"/);
  assert.match(component, /scope="row"/);
  assert.match(component, /Source-backed draft/);
  assert.match(component, /Reviewed-source boundary/);
  assert.match(data, /addExplicitUnavailablePositions/);
  assert.match(component, /Scripture workbench/);
  assert.match(component, /Concordance/);
  assert.match(component, /Term guide/);
  assert.match(component, /Commentaries & dictionaries/);
  assert.match(directory, /Doctrine Atlas does not generate positions live/);
  assert.match(directory, /\["available", "Available"\]/);
  assert.match(directory, /statusLabels/);
  assert.match(directory, /<DoctrineComparison/);
  assert.match(library, /aria-label="Doctrine comparison library"/);
  assert.match(library, /<ComparisonDirectory/);
  assert.match(library, /initialSelection=\{comparisonSelection\}/);
  assert.match(css, /\.comparison-layer\s*\{[^}]*position:\s*fixed/s);
  assert.match(css, /\.comparison-topic-grid\s*\{[^}]*display:\s*grid/s);
  assert.match(css, /\.comparison-table-wrap\s*\{[^}]*overflow-x:\s*auto/s);
  assert.match(css, /\.comparison-table th:first-child\s*\{[^}]*position:\s*sticky/s);
  assert.match(readme, /catalog spanning eight\s+doctrine areas/);

  assert.match(decision, /Use doctrine key points as the comparison unit/);
  assert.match(decision, /Expose the comparison catalog before all content exists/);
  assert.match(decision, /does not generate missing denominational\s+positions live/);
  assert.match(decision, /Separate institutional doctrine from study resources/);
  assert.match(decision, /Link to providers before embedding licensed content/);
  assert.match(decision, /Require human review for every published key point/);
});

test("requires complete supported-denomination coverage for every published comparison", () => {
  const publishedComparisons = [
    ...new Map(
      comparisonCatalog
        .flatMap((topic) =>
          topic.keyPoints.flatMap((keyPoint) =>
            keyPoint.comparison ? [keyPoint.comparison] : [],
          ),
        )
        .map((comparison) => [comparison.id, comparison]),
    ).values(),
  ];
  const supportedProfileIds = researchProfiles
    .map((profile) => profile.denominationId)
    .sort();

  assert.ok(
    publishedComparisons.every((comparison) => comparison.status === "draft"),
    "Every published comparison must remain a Source-Backed Draft.",
  );

  for (const comparison of publishedComparisons) {
    const denominationIds = comparison.positions.map(
      (position) => position.denominationId,
    );

    assert.deepEqual(
      [...denominationIds].sort(),
      supportedProfileIds,
      `Comparison "${comparison.id}" must include every supported denomination exactly once. Add a documented position or an explicit unavailable entry.`,
    );

    for (const position of comparison.positions) {
      assert.ok(position.positionLabel.trim());
      assert.ok(position.summary.trim());
      assert.ok(position.sources.length > 0);
      assert.ok(
        position.sources.every(
          (source) =>
            source.title.trim() &&
            source.publisher.trim() &&
            source.locator.trim() &&
            URL.canParse(source.url),
        ),
      );

      for (const question of comparison.questions) {
        assert.ok(position.answers[question.id]?.trim());
      }

      if (position.availability === "unavailable") {
        assert.match(position.positionLabel, /unavailable/i);
        assert.match(position.summary, /do not establish/i);
        for (const question of comparison.questions) {
          assert.match(position.answers[question.id], /No position is inferred/);
        }
      }
    }
  }
});

test("keeps comparison selection between two and four while allowing later profiles", () => {
  const denominationIds = sourceOfAuthorityComparison.positions.map(
    (position) => position.denominationId,
  );
  const initial = initialComparisonSelection(denominationIds);

  assert.deepEqual(initial, denominationIds.slice(0, 4));

  const atMinimum = initial
    .slice(2)
    .reduce(
      (selected, denominationId) =>
        toggleComparisonSelection(selected, denominationId),
      initial,
    );
  assert.equal(atMinimum.length, 2);
  assert.deepEqual(
    toggleComparisonSelection(atMinimum, atMinimum[0]),
    atMinimum,
  );

  const atMaximum = denominationIds.slice(0, 4);
  assert.deepEqual(
    toggleComparisonSelection(atMaximum, denominationIds[4]),
    atMaximum,
  );

  const withRoom = toggleComparisonSelection(
    atMaximum,
    atMaximum[atMaximum.length - 1],
  );
  const laterProfileId = denominationIds.at(-1);
  const switched = toggleComparisonSelection(withRoom, laterProfileId);
  assert.equal(switched.length, 4);
  assert.ok(switched.includes(laterProfileId));
});

test("normalizes and reuses successful Scripture passage responses", async () => {
  clearScripturePassageCacheForTests();
  let loadCount = 0;
  const passage = {
    reference: "John 3:16",
    translation: "New International Version (NIV 2011)",
    content: "Passage text",
    attribution: "Scripture supplied by API.Bible",
    fumsToken: "view-token",
  };
  const loader = async () => {
    loadCount += 1;
    return passage;
  };

  assert.equal(
    scripturePassageCacheKey("  JOHN   3:16 ", "niv"),
    scripturePassageCacheKey("John 3:16", "NIV"),
  );
  assert.equal(await loadScripturePassage("John 3:16", "NIV", loader), passage);
  assert.equal(
    await loadScripturePassage("  JOHN   3:16 ", "niv", loader),
    passage,
  );
  assert.equal(loadCount, 1);
});

test("shares in-flight Scripture requests and never caches failures", async () => {
  clearScripturePassageCacheForTests();
  let resolveRequest;
  let loadCount = 0;
  const loader = () => {
    loadCount += 1;
    return new Promise((resolve) => {
      resolveRequest = resolve;
    });
  };
  const firstRequest = loadScripturePassage("Romans 8:1", "KJV", loader);
  const secondRequest = loadScripturePassage("romans 8:1", "kjv", loader);

  assert.equal(firstRequest, secondRequest);
  assert.equal(loadCount, 1);
  resolveRequest({
    reference: "Romans 8:1",
    translation: "King James Version (KJV)",
    content: "Passage text",
  });
  await firstRequest;

  clearScripturePassageCacheForTests();
  let failureCount = 0;
  const failingLoader = async () => {
    failureCount += 1;
    throw new Error("Provider unavailable");
  };

  await assert.rejects(
    loadScripturePassage("Romans 8:1", "KJV", failingLoader),
  );
  await assert.rejects(
    loadScripturePassage("Romans 8:1", "KJV", failingLoader),
  );
  assert.equal(failureCount, 2);
  assert.equal(scripturePassageCacheSizeForTests(), 0);
});

test("bounds the session-memory Scripture passage cache", async () => {
  clearScripturePassageCacheForTests();

  for (let index = 0; index <= MAX_CACHED_SCRIPTURE_PASSAGES; index += 1) {
    await loadScripturePassage(`Psalm ${index + 1}`, "NIV", async () => ({
      reference: `Psalm ${index + 1}`,
      translation: "New International Version (NIV 2011)",
      content: `Passage ${index + 1}`,
    }));
  }

  assert.equal(
    scripturePassageCacheSizeForTests(),
    MAX_CACHED_SCRIPTURE_PASSAGES,
  );
});

test("keeps the production shell free of starter-preview dependencies", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<DoctrineLibrary \/>/);
  assert.match(layout, /title:\s*"Doctrine Atlas/);
  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(
    packageJson,
    /"build":\s*"cross-env WRANGLER_LOG_PATH=\.wrangler\/wrangler\.log vinext build"/,
  );

  await assert.rejects(
    access(new URL("../app/_sites-preview", import.meta.url)),
  );
});

test("preserves accessible mobile overlays and compact directory controls", async () => {
  const [library, css] = await Promise.all([
    readFile(new URL("../app/doctrine-library.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(library, /document\.body\.style\.overflow = "hidden"/);
  assert.match(library, /document\.addEventListener\("keydown", trapFocus\)/);
  assert.match(library, /event\.key !== "Tab"/);
  assert.match(library, /returnTarget\?\.focus\(\)/);
  assert.match(library, /aria-controls="directory-filters"/);
  assert.match(library, /aria-label="Search doctrine areas and questions"/);
  assert.match(library, /aria-label="Find a denomination, family, or stream"/);
  assert.match(css, /\.directory-tools\s*\{[^}]*position:\s*sticky/s);
  assert.match(css, /\.filter-groups\.is-open\s*\{\s*display:\s*grid/s);
  assert.match(css, /\.search-trigger\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px/s);
  assert.match(css, /\.filter-group button\s*\{[^}]*min-height:\s*44px/s);
});

test("opens sourced denomination topics inline instead of inside the directory dialog", async () => {
  const library = await readFile(
    new URL("../app/doctrine-library.tsx", import.meta.url),
    "utf8",
  );

  assert.match(
    library,
    /const openResearchProfile = \(id: string\) => \{\s*setDirectoryOpen\(false\);\s*setSelectedResearchId\(id\);/s,
  );
  assert.match(
    library,
    /className="open-research" onClick=\{\(\) => openResearchProfile\(entry\.id\)\}/,
  );
  assert.match(
    library,
    /selectedResearchId && researchProfilesById\.get\(selectedResearchId\)[\s\S]*?<ResearchProfileView/s,
  );

  const directoryDialog = library.slice(library.indexOf("{directoryOpen && ("));
  assert.doesNotMatch(directoryDialog, /<ResearchProfileView/);
});

test("covers the complete Southern Baptist confession without overstating its authority", async () => {
  const [research, library] = await Promise.all([
    readFile(new URL("../app/denomination-research.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/doctrine-library.tsx", import.meta.url), "utf8"),
  ]);
  const start = research.indexOf('denominationId: "sbc"');
  const end = research.indexOf('denominationId: "assemblies-of-god"', start);
  const southernBaptistProfile = research.slice(start, end);

  assert.ok(start >= 0 && end > start);
  assert.equal(
    (southernBaptistProfile.match(/topicId:/g) ?? []).length,
    19,
  );
  assert.match(southernBaptistProfile, /all 18 confession articles/);
  assert.match(southernBaptistProfile, /2023 amendment to Article VI/);
  assert.match(southernBaptistProfile, /not a creed imposed on autonomous congregations/);
  assert.match(southernBaptistProfile, /articleTitle: "I\. The Scriptures"/);
  assert.match(southernBaptistProfile, /articleTitle: "XVIII\. The Family"/);
  assert.match(southernBaptistProfile, /https:\/\/bfm\.sbc\.net\/bfm2000\//);
  assert.match(southernBaptistProfile, /https:\/\/bfm\.sbc\.net\/preamble\//);
  assert.match(southernBaptistProfile, /https:\/\/www\.sbc\.net\/about\/what-we-do\/sbc-governance\//);
  assert.match(library, /Editorial synthesis/);
  assert.match(library, /profile\.doctrines\.length/);
});

test("covers the American Baptist identity while preserving congregational autonomy", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "abcusa"');
  const end = research.indexOf('denominationId: "mennonite-usa"', start);
  const americanBaptistProfile = research.slice(start, end);

  assert.ok(start >= 0 && end > start);
  assert.equal(
    (americanBaptistProfile.match(/topicId:/g) ?? []).length,
    15,
  );
  assert.match(americanBaptistProfile, /full thematic breadth/);
  assert.match(americanBaptistProfile, /autonomous congregations articulate their own doctrine/);
  assert.match(americanBaptistProfile, /policy statements do not obligate regions or churches/);
  assert.match(americanBaptistProfile, /articleTitle: "A Biblical People"/);
  assert.match(americanBaptistProfile, /articleTitle: "A People of Hope"/);
  assert.match(americanBaptistProfile, /standing_rules07\.pdf/);
  assert.match(americanBaptistProfile, /policy-statements-and-resolutions/);
  assert.match(americanBaptistProfile, /baptism-of-believers-by-immersion\.pdf/);
});

test("maps the Roman Catholic profile across all four parts of the Catechism", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "roman-catholic"');
  const end = research.indexOf('denominationId: "eastern-orthodox"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 25);
  assert.match(profile, /complete four-part structure/);
  assert.match(profile, /Part One · The Creed/);
  assert.match(profile, /Part Two · Sacraments of initiation/);
  assert.match(profile, /Part Three · Life in Christ/);
  assert.match(profile, /Part Four · Christian prayer/);
  assert.match(profile, /vatican\.va\/content\/catechism\/en\/part_four\.html/);
});

test("maps Eastern Orthodox teaching through the OCA catechetical series", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "eastern-orthodox"');
  const end = research.indexOf('denominationId: "episcopal-church"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 22);
  assert.match(profile, /no single worldwide administrative authority/);
  assert.match(profile, /OCA-grounded presentation/);
  assert.match(profile, /Volume I · Doctrine and Scripture/);
  assert.match(profile, /Volume II · Worship/);
  assert.match(profile, /Volume IV · Spirituality/);
  assert.match(profile, /oca\.org\/orthodoxy\/the-orthodox-faith\/spirituality/);
});

test("follows the Episcopal Book of Common Prayer Outline of the Faith", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "episcopal-church"');
  const end = research.indexOf('denominationId: "umc"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 18);
  assert.match(profile, /full topical sequence/);
  assert.match(profile, /point of departure for teaching/);
  assert.match(profile, /articleTitle: "The Human Nature"/);
  assert.match(profile, /articleTitle: "The Christian Hope"/);
  assert.match(profile, /book_of_common_prayer\.pdf/);
});

test("covers every United Methodist Article of Religion", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "umc"');
  const end = research.indexOf('denominationId: "pcusa"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 25);
  assert.match(profile, /all twenty-five Articles of Religion/);
  assert.match(profile, /Article I · Faith in the Holy Trinity/);
  assert.match(profile, /Articles V–VI · Scripture and the Old Testament/);
  assert.match(profile, /Article XXV · A Christian’s Oath/);
  assert.match(profile, /Confession of Faith · Article XI/);
  assert.match(profile, /umc\.org\/content\/articles-of-religion/);
});

test("represents PCUSA through its confessional family and current order", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "pcusa"');
  const end = research.indexOf('denominationId: "sbc"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 18);
  assert.match(profile, /mutually illuminate one another/);
  assert.match(profile, /subordinate to Scripture/);
  assert.match(profile, /Book of Order, 2025–2027/);
  assert.match(profile, /God alone is Lord of the conscience/);
  assert.match(profile, /2025_0724_Book_of_Order_Interactive_2025-2027\.pdf/);
});

test("covers every Assemblies of God Fundamental Truth", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "assemblies-of-god"');
  const end = research.indexOf('denominationId: "elca"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 17);
  assert.match(profile, /all sixteen articles/);
  assert.match(profile, /Article 6 is split/);
  assert.match(profile, /1\. The Scriptures Inspired/);
  assert.match(profile, /16\. The New Heavens and the New Earth/);
});

test("covers every Augsburg Confession article for the ELCA", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "elca"');
  const end = research.indexOf('denominationId: "lcms"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 29);
  assert.match(profile, /all twenty-eight articles/);
  assert.match(profile, /Article I · God/);
  assert.match(profile, /Article XXVIII · Ecclesiastical Power/);
  assert.match(profile, /ELCA Constitution · Chapter 2/);
  assert.match(profile, /ELCAConstitutionsBylawsandContinuingResolutionsApr2026\.pdf/);
});

test("covers every LCMS Brief Statement topic", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "lcms"');
  const end = research.indexOf('denominationId: "pca"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 21);
  assert.match(profile, /all nineteen topics/);
  assert.match(profile, /Of the Holy Scriptures/);
  assert.match(profile, /Of Open Questions/);
  assert.match(profile, /Of the Symbols of the Lutheran Church/);
  assert.match(profile, /statement-of-scriptural-and-confessional-principles/);
});

test("covers all Westminster Confession chapters for the PCA", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "pca"');
  const end = research.indexOf('denominationId: "gmc"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 33);
  assert.match(profile, /all thirty-three chapters/);
  assert.match(profile, /Chapter I · Holy Scripture/);
  assert.match(profile, /Chapter XXXIII · The Last Judgment/);
  assert.match(profile, /constitutionally subordinate Westminster Confession/);
});

test("covers the current Global Methodist standards without anticipating revisions", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "gmc"');
  const end = research.indexOf('denominationId: "ame"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 25);
  assert.match(profile, /all twenty-five Articles of Religion/);
  assert.match(profile, /unfinished work is not treated as adopted doctrine/);
  assert.match(profile, /Article XXV · A Christian’s Oath/);
  assert.match(profile, /doctrinal-standards-the-articles-of-religion/);
});

test("covers every AME Article of Religion from the denomination's own text", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "ame"');
  const end = research.indexOf('denominationId: "church-of-england"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 25);
  assert.match(profile, /every one of its Twenty-Five Articles/);
  assert.match(profile, /Article I · Faith in the Holy Trinity/);
  assert.match(profile, /Article XXIII · Civil Government/);
  assert.match(profile, /Article XXV · A Christian’s Oath/);
  assert.match(profile, /ame-church\.com\/our-church\/our-beliefs/);
});

test("covers every Church of England Article of Religion", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "church-of-england"');
  const end = research.indexOf('denominationId: "acna"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 39);
  assert.match(profile, /all Thirty-Nine Articles/);
  assert.match(profile, /Article I · Faith in the Holy Trinity/);
  assert.match(profile, /Article XXXIX · A Christian’s Oath/);
  assert.match(profile, /historical formularies/);
});

test("maps all four parts of the ACNA catechism", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "acna"');
  const end = research.indexOf('denominationId: "abcusa"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 20);
  assert.match(profile, /full four-part teaching structure/);
  assert.match(profile, /Part I · The Apostles’ Creed/);
  assert.match(profile, /Part II · The Lord’s Prayer/);
  assert.match(profile, /Part III · The Ten Commandments/);
  assert.match(profile, /Part IV · The Sacraments/);
});

test("covers all Mennonite Church USA confession articles", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "mennonite-usa"');
  const end = research.indexOf('denominationId: "cogic"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 24);
  assert.match(profile, /all twenty-four articles/);
  assert.match(profile, /Article 1 · God/);
  assert.match(profile, /Article 13 · Foot Washing/);
  assert.match(profile, /Article 24 · The Reign of God/);
  assert.match(profile, /rather than as an exhaustive creed/);

  const articleNumbers = [
    ...profile.matchAll(/articleTitle: "Article (\d+) /g),
  ].map((match) => Number(match[1]));
  assert.deepEqual(
    articleNumbers,
    Array.from({ length: 24 }, (_, index) => index + 1),
  );
});

test("keeps complete numbered confessions in their official order", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const romanValues = new Map([
    ["I", 1],
    ["V", 5],
    ["X", 10],
    ["L", 50],
  ]);
  const parseRoman = (roman) => {
    let total = 0;
    let previous = 0;

    for (const character of [...roman].reverse()) {
      const value = romanValues.get(character);
      total += value < previous ? -value : value;
      previous = Math.max(previous, value);
    }

    return total;
  };
  const articleNumbersFor = (denominationId) => {
    const start = research.indexOf(`denominationId: "${denominationId}"`);
    const remainingResearch = research.slice(start + 1);
    const nextProfileOffset = remainingResearch.search(
      /\r?\n  \{\r?\n    denominationId: "/,
    );
    const nextProfile =
      nextProfileOffset === -1 ? -1 : start + 1 + nextProfileOffset;
    const profile = research.slice(
      start,
      nextProfile === -1 ? research.length : nextProfile,
    );

    return [
      ...profile.matchAll(
        /articleTitle: "Articles? ([IVXLCDM]+|\d+)(?:–[IVXLCDM]+|\d+)? /g,
      ),
    ].map((match) =>
      /^\d+$/.test(match[1]) ? Number(match[1]) : parseRoman(match[1]),
    );
  };

  const methodistArticleNumbers = [
    1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25,
  ];
  assert.deepEqual(articleNumbersFor("umc"), methodistArticleNumbers);
  assert.deepEqual(articleNumbersFor("gmc"), methodistArticleNumbers);
  assert.deepEqual(articleNumbersFor("ame"), methodistArticleNumbers);
  assert.deepEqual(
    articleNumbersFor("church-of-england"),
    Array.from({ length: 39 }, (_, index) => index + 1),
  );
  assert.deepEqual(
    articleNumbersFor("mennonite-usa"),
    Array.from({ length: 24 }, (_, index) => index + 1),
  );
});

test("covers the complete COGIC official beliefs explanation", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "cogic"');
  const end = research.indexOf('denominationId: "seventh-day-adventist"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 18);
  assert.match(profile, /every section/);
  assert.match(profile, /The Baptism of the Holy Ghost/);
  assert.match(profile, /The Ordinances of the Church/);
  assert.match(profile, /Feet Washing/);
  assert.match(profile, /cogic\.org\/about-us\/our-history/);
});

test("covers all 28 Seventh-day Adventist Fundamental Beliefs", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "seventh-day-adventist"');
  const end = research.indexOf('denominationId: "coptic-orthodox"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 28);
  assert.match(profile, /all 28 Fundamental Beliefs/);
  assert.match(profile, /Fundamental Belief 8 · The Great Controversy/);
  assert.match(profile, /Fundamental Belief 18 · The Gift of Prophecy/);
  assert.match(profile, /Fundamental Belief 24 · Christ’s Ministry/);
  assert.match(profile, /Fundamental Belief 28 · The New Earth/);
});

test("covers the Coptic Orthodox Patriarchate’s published faith outline", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "coptic-orthodox"');
  const end = research.indexOf('denominationId: "armenian-apostolic"', start);
  const profile = research.slice(start, end);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 16);
  assert.match(profile, /all published Articles of Our Faith/);
  assert.match(profile, /The seven sacraments/);
  assert.match(profile, /Baptismal practice/);
  assert.match(profile, /Coptic Orthodox Patriarchate/);
});

test("keeps the Armenian Apostolic edition within Mother See sources", async () => {
  const research = await readFile(
    new URL("../app/denomination-research.ts", import.meta.url),
    "utf8",
  );
  const start = research.indexOf('denominationId: "armenian-apostolic"');
  const profile = research.slice(start);

  assert.equal((profile.match(/topicId:/g) ?? []).length, 9);
  assert.match(profile, /not presented as a complete Armenian catechism/);
  assert.match(profile, /Mother See of Holy Etchmiadzin/);
  assert.match(profile, /The Divine Liturgy & Eucharist/);
  assert.match(profile, /armenianchurch\.org\/en\/Overview/);
});

test("omits removed denominations from the directory and its derived options", async () => {
  const library = await readFile(
    new URL("../app/doctrine-library.tsx", import.meta.url),
    "utf8",
  );

  assert.doesNotMatch(library, /Syriac Orthodox Church/);
  assert.doesNotMatch(library, /National Baptist Convention, USA/);
  assert.doesNotMatch(library, /Churches of Christ \(decentralized tradition\)/);
  assert.match(library, /const familyOptions = Array\.from\(new Set\(denominationDirectory\.map/);
  assert.match(library, /const polityOptions = Array\.from\(new Set\(denominationDirectory\.map/);
  assert.match(library, /const streamOptions = Array\.from\(new Set\(denominationDirectory\.map/);
});

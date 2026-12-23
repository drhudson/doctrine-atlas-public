"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ComparisonDirectory } from "./comparison-directory";
import { researchProfilesById } from "./denomination-research";
import { CompareYourBeliefs } from "./compare-your-beliefs";
import {
  comparisonCatalog,
  type ComparisonCatalogStatus,
} from "./doctrine-comparisons";

type DenominationDirectoryEntry = {
  id: string;
  name: string;
  family: string;
  polity: string;
  stream: string;
  status: "sourced" | "planned";
  note?: string;
};

const denominationDirectory: DenominationDirectoryEntry[] = [
  { id: "roman-catholic", name: "Roman Catholic Church", family: "Catholic", polity: "Papal / episcopal", stream: "Catholic", status: "sourced" },
  { id: "eastern-orthodox", name: "Eastern Orthodox Church", family: "Orthodox", polity: "Episcopal / synodal", stream: "Eastern Christian", status: "sourced" },
  { id: "coptic-orthodox", name: "Coptic Orthodox Church", family: "Orthodox", polity: "Episcopal / synodal", stream: "Oriental Christian", status: "sourced" },
  { id: "armenian-apostolic", name: "Armenian Apostolic Church", family: "Orthodox", polity: "Episcopal / synodal", stream: "Oriental Christian", status: "sourced" },
  { id: "episcopal-church", name: "The Episcopal Church", family: "Anglican", polity: "Episcopal", stream: "Mainline", status: "sourced" },
  { id: "church-of-england", name: "Church of England", family: "Anglican", polity: "Episcopal", stream: "Broad church", status: "sourced" },
  { id: "acna", name: "Anglican Church in North America", family: "Anglican", polity: "Episcopal", stream: "Confessional", status: "sourced" },
  { id: "elca", name: "Evangelical Lutheran Church in America", family: "Lutheran", polity: "Synodical", stream: "Mainline", status: "sourced" },
  { id: "lcms", name: "Lutheran Church–Missouri Synod", family: "Lutheran", polity: "Synodical", stream: "Confessional", status: "sourced" },
  { id: "pcusa", name: "Presbyterian Church (USA)", family: "Reformed", polity: "Presbyterian", stream: "Mainline", status: "sourced" },
  { id: "pca", name: "Presbyterian Church in America", family: "Reformed", polity: "Presbyterian", stream: "Confessional", status: "sourced" },
  { id: "umc", name: "United Methodist Church", family: "Methodist", polity: "Connectional", stream: "Mainline Wesleyan", status: "sourced" },
  { id: "gmc", name: "Global Methodist Church", family: "Methodist", polity: "Connectional", stream: "Confessional Wesleyan", status: "sourced" },
  { id: "ame", name: "African Methodist Episcopal Church", family: "Methodist", polity: "Episcopal", stream: "Historically Black", status: "sourced" },
  { id: "sbc", name: "Southern Baptist Convention", family: "Baptist", polity: "Congregational", stream: "Evangelical", status: "sourced" },
  { id: "abcusa", name: "American Baptist Churches USA", family: "Baptist", polity: "Congregational", stream: "Mainline evangelical", status: "sourced" },
  { id: "mennonite-usa", name: "Mennonite Church USA", family: "Anabaptist", polity: "Conference / congregational", stream: "Anabaptist", status: "sourced" },
  { id: "assemblies-of-god", name: "Assemblies of God", family: "Pentecostal", polity: "Cooperative / congregational", stream: "Pentecostal", status: "sourced" },
  { id: "cogic", name: "Church of God in Christ", family: "Pentecostal", polity: "Episcopal", stream: "Historically Black Pentecostal", status: "sourced" },
  { id: "seventh-day-adventist", name: "Seventh-day Adventist Church", family: "Adventist", polity: "Representative", stream: "Adventist", status: "sourced" },
];

const familyOptions = Array.from(new Set(denominationDirectory.map((entry) => entry.family))).sort();
const polityOptions = Array.from(new Set(denominationDirectory.map((entry) => entry.polity))).sort();
const streamOptions = Array.from(new Set(denominationDirectory.map((entry) => entry.stream))).sort();

const topicGroups = [
  { label: "Foundations", ids: ["scripture-authority"] },
  { label: "Grace & Initiation", ids: ["salvation", "baptism"] },
  { label: "Church & Worship", ids: ["communion", "church", "sacraments"] },
  { label: "Hope & Christian Life", ids: ["last-things", "christian-life"] },
];

const comparisonStatusLabels: Record<ComparisonCatalogStatus, string> = {
  reviewed: "Human reviewed",
  draft: "Source-backed draft",
  queued: "Next research batch",
  planned: "Planned",
};

export function DoctrineLibrary() {
  const [activeTopicId, setActiveTopicId] = useState(comparisonCatalog[0].id);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [comparisonSelection, setComparisonSelection] = useState<{
    topicId: string;
    keyPointId: string;
  } | null>(null);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [beliefComparisonOpen, setBeliefComparisonOpen] = useState(false);
  const [directoryQuery, setDirectoryQuery] = useState("");
  const [selectedResearchId, setSelectedResearchId] = useState<string | null>(null);
  const [familyFilter, setFamilyFilter] = useState("All");
  const [polityFilter, setPolityFilter] = useState("All");
  const [streamFilter, setStreamFilter] = useState("All");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchDialogRef = useRef<HTMLDivElement>(null);
  const comparisonDialogRef = useRef<HTMLDivElement>(null);
  const directoryDialogRef = useRef<HTMLDivElement>(null);
  const beliefComparisonDialogRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const layerWasOpenRef = useRef(false);
  const activeTopic =
    comparisonCatalog.find((topic) => topic.id === activeTopicId) ??
    comparisonCatalog[0];
  const availableKeyPoints = activeTopic.keyPoints.filter(
    (keyPoint) => keyPoint.comparison,
  );
  const activeFilterCount = [familyFilter, polityFilter, streamFilter].filter((value) => value !== "All").length;
  const layerOpen =
    searchOpen || comparisonOpen || directoryOpen || beliefComparisonOpen || menuOpen;

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return comparisonCatalog;
    return comparisonCatalog.filter((topic) =>
      [
        topic.title,
        topic.eyebrow,
        topic.description,
        ...topic.keyPoints.flatMap((keyPoint) => [
          keyPoint.title,
          keyPoint.question,
        ]),
      ]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [query]);

  const directoryResults = useMemo(() => {
    const term = directoryQuery.trim().toLowerCase();
    return denominationDirectory.filter((entry) => {
      const research = researchProfilesById.get(entry.id);
      const researchText = research
        ? research.doctrines.map((doctrine) => `${doctrine.articleTitle ?? ""} ${doctrine.title} ${doctrine.statement}`).join(" ")
        : "";
      const matchesQuery = !term || [entry.name, entry.family, entry.polity, entry.stream, researchText].join(" ").toLowerCase().includes(term);
      const matchesFamily = familyFilter === "All" || entry.family === familyFilter;
      const matchesPolity = polityFilter === "All" || entry.polity === polityFilter;
      const matchesStream = streamFilter === "All" || entry.stream === streamFilter;
      return matchesQuery && matchesFamily && matchesPolity && matchesStream;
    });
  }, [directoryQuery, familyFilter, polityFilter, streamFilter]);

  const openSearch = () => {
    setComparisonOpen(false);
    setDirectoryOpen(false);
    setBeliefComparisonOpen(false);
    setMenuOpen(false);
    setSearchOpen(true);
  };

  const openDirectory = () => {
    setSearchOpen(false);
    setComparisonOpen(false);
    setBeliefComparisonOpen(false);
    setMenuOpen(false);
    setDirectoryOpen(true);
    setSelectedResearchId(null);
  };

  const openResearchProfile = (id: string) => {
    setDirectoryOpen(false);
    setSelectedResearchId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openBeliefComparison = () => {
    setSearchOpen(false);
    setComparisonOpen(false);
    setDirectoryOpen(false);
    setMenuOpen(false);
    setBeliefComparisonOpen(true);
  };

  const clearDirectoryFilters = () => {
    setDirectoryQuery("");
    setFamilyFilter("All");
    setPolityFilter("All");
    setStreamFilter("All");
    setFiltersOpen(false);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setComparisonOpen(false);
        setDirectoryOpen(false);
        setMenuOpen(false);
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setComparisonOpen(false);
        setDirectoryOpen(false);
        setBeliefComparisonOpen(false);
        setSelectedResearchId(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!layerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [layerOpen]);

  useEffect(() => {
    const layer = searchOpen
      ? searchDialogRef.current
      : comparisonOpen
        ? comparisonDialogRef.current
        : directoryOpen
          ? directoryDialogRef.current
          : beliefComparisonOpen
            ? beliefComparisonDialogRef.current
            : menuOpen
              ? sidebarRef.current
              : null;

    if (!layer) {
      if (layerWasOpenRef.current) {
        const returnTarget = returnFocusRef.current;
        requestAnimationFrame(() => returnTarget?.focus());
      }
      layerWasOpenRef.current = false;
      returnFocusRef.current = null;
      return;
    }

    if (!layerWasOpenRef.current) {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    layerWasOpenRef.current = true;

    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusable = () => Array.from(layer.querySelectorAll<HTMLElement>(focusableSelector));
    const preferredTarget = searchOpen
      ? searchInputRef.current
      : layer.querySelector<HTMLElement>("[data-initial-focus]") ?? focusable()[0];
    const focusFrame = requestAnimationFrame(() => preferredTarget?.focus());

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const targets = focusable();
      if (!targets.length) {
        event.preventDefault();
        return;
      }

      const first = targets[0];
      const last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trapFocus);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", trapFocus);
    };
  }, [
    comparisonOpen,
    directoryOpen,
    beliefComparisonOpen,
    menuOpen,
    searchOpen,
    selectedResearchId,
  ]);

  const chooseTopic = (id: string) => {
    setActiveTopicId(id);
    setSelectedResearchId(null);
    setSearchOpen(false);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openComparison = (
    selection: { topicId: string; keyPointId: string } | null = null,
  ) => {
    setSearchOpen(false);
    setDirectoryOpen(false);
    setBeliefComparisonOpen(false);
    setMenuOpen(false);
    setComparisonSelection(selection);
    setComparisonOpen(true);
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <button className="brand" onClick={() => chooseTopic(comparisonCatalog[0].id)} aria-label="Doctrine Atlas home">
          <span className="brand-mark" aria-hidden="true">
            <i className="cross-main" />
            <i className="crosslet crosslet-nw" />
            <i className="crosslet crosslet-ne" />
            <i className="crosslet crosslet-sw" />
            <i className="crosslet crosslet-se" />
          </span>
          <span>Doctrine Atlas</span>
        </button>
        <div className="top-actions">
          <button
            className="belief-comparison-trigger"
            onClick={openBeliefComparison}
            aria-label="Open Compare Your Beliefs"
          >
            <span aria-hidden="true">+</span>
            <span>Compare Your Beliefs</span>
          </button>
          <button
            className="compare-trigger"
            onClick={() => openComparison()}
            aria-label="Browse doctrine comparisons"
          >
            <span aria-hidden="true">⇄</span>
            <span>Compare</span>
          </button>
          <button ref={searchTriggerRef} className="search-trigger" onClick={openSearch} aria-label="Search Doctrine Atlas">
            <span aria-hidden="true">⌕</span>
            <span>Search the atlas</span>
            <kbd>⌘ K</kbd>
          </button>
          <button className="directory-trigger" onClick={openDirectory} aria-label={`Browse ${denominationDirectory.length} denominations`}>
            <span aria-hidden="true">◫</span>
            <span>Denominations</span>
            <b>{denominationDirectory.length}</b>
          </button>
          <span className="edition">{comparisonCatalog.length} doctrine areas · Comparison index</span>
          <button
            className="mobile-menu"
            onClick={() => {
              setSearchOpen(false);
              setComparisonOpen(false);
              setDirectoryOpen(false);
              setBeliefComparisonOpen(false);
              setMenuOpen(!menuOpen);
            }}
            aria-expanded={menuOpen}
            aria-controls="doctrine-index"
            aria-label={`${menuOpen ? "Close" : "Open"} doctrine index`}
          >
            {menuOpen ? "Close" : "Index"}
          </button>
        </div>
      </header>

      <div className="workspace">
        <aside ref={sidebarRef} id="doctrine-index" className={`sidebar ${menuOpen ? "is-open" : ""}`}>
          <div className="sidebar-intro">
            <span className="overline">Doctrine index</span>
            <p>{comparisonCatalog.length} shared areas organized around the questions used in source-backed comparisons.</p>
          </div>
          <nav aria-label="Doctrine index">
            {topicGroups.map((group) => (
              <div className="nav-group" key={group.label}>
                <h2>{group.label}</h2>
                {group.ids.map((id) => {
                  const topic = comparisonCatalog.find((item) => item.id === id)!;
                  return (
                    <button
                      className={activeTopicId === id ? "active" : ""}
                      onClick={() => chooseTopic(id)}
                      key={id}
                    >
                      <span>{topic.number}</span>
                      {topic.title}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
          <div className="sidebar-foot">
            <span>Index posture</span>
            <p>The index follows shared comparison questions. User-supplied beliefs are mapped to it without redefining it.</p>
          </div>
        </aside>

        <main className="article">
          {selectedResearchId && researchProfilesById.get(selectedResearchId) ? (
            <>
              <div className="breadcrumb">
                <button onClick={() => chooseTopic(activeTopic.id)}>Doctrine topics</button><i>/</i>
                <button onClick={openDirectory}>Denominations</button><i>/</i>
                <strong>{denominationDirectory.find((entry) => entry.id === selectedResearchId)!.name}</strong>
              </div>
              <ResearchProfileView
                entry={denominationDirectory.find((entry) => entry.id === selectedResearchId)!}
                profile={researchProfilesById.get(selectedResearchId)!}
                onBack={() => setSelectedResearchId(null)}
                onBrowse={openDirectory}
              />
            </>
          ) : (
            <>
              <div className="breadcrumb">
                <button onClick={() => chooseTopic(comparisonCatalog[0].id)}>Doctrine topics</button><i>/</i>
                <strong>{activeTopic.title}</strong>
              </div>

              <section className="article-hero">
                <div>
                  <span className="kicker">{activeTopic.number} · {activeTopic.eyebrow}</span>
                  <h1>{activeTopic.title}</h1>
                  <p className="dek">{activeTopic.description}</p>
                </div>
                <div className="article-stamp" aria-label="Comparison coverage">
                  <span>Comparison area</span>
                  <strong>{availableKeyPoints.length} questions</strong>
                  <small>Source-backed coverage</small>
                </div>
              </section>

              <div className="article-grid">
                <div className="article-body">
                  <section>
                    <div className="section-label"><span>01</span><h2>What this area studies</h2></div>
                    <p className="lead-copy">
                      Doctrine Atlas asks the same focused questions of each tradition,
                      preserves qualifications, and links every published position to
                      institutionally appropriate sources.
                    </p>
                  </section>

                  <section>
                    <div className="section-label"><span>02</span><h2>Key comparison questions</h2></div>
                    <p className="section-intro">
                      Open any available question to compare traditions side by side.
                      Planned questions remain visible until their source work is complete.
                    </p>
                    <div className="topic-key-points">
                      {activeTopic.keyPoints.map((keyPoint) =>
                        keyPoint.comparison ? (
                          <button
                            type="button"
                            onClick={() =>
                              openComparison({
                                topicId: activeTopic.id,
                                keyPointId: keyPoint.id,
                              })
                            }
                            key={keyPoint.id}
                          >
                            <span>
                              <strong>{keyPoint.title}</strong>
                              <small>{keyPoint.question}</small>
                            </span>
                            <b className={`comparison-status ${keyPoint.status}`}>
                              {comparisonStatusLabels[keyPoint.status]}
                            </b>
                            <i aria-hidden="true">→</i>
                          </button>
                        ) : (
                          <div className="topic-key-point-planned" key={keyPoint.id}>
                            <span>
                              <strong>{keyPoint.title}</strong>
                              <small>{keyPoint.question}</small>
                            </span>
                            <b className={`comparison-status ${keyPoint.status}`}>
                              {comparisonStatusLabels[keyPoint.status]}
                            </b>
                          </div>
                        ),
                      )}
                    </div>
                    <button className="browse-directory" onClick={() => openComparison()}>
                      Browse the complete comparison library →
                    </button>
                  </section>

                  <section>
                    <div className="section-label"><span>03</span><h2>Questions for study</h2></div>
                    <ol className="study-questions">
                      <li>Where do the reviewed traditions share substantial common ground?</li>
                      <li>Which differences depend on authority, terminology, or church structure?</li>
                      <li>What remains unavailable rather than safely inferred from current sources?</li>
                    </ol>
                  </section>

                  <footer className="article-footer">
                    <span>Doctrine Atlas · Source-backed study index</span>
                    <button onClick={openSearch}>Explore another doctrine area →</button>
                  </footer>
                </div>

                <aside className="rail">
                  <div className="rail-card">
                    <span className="overline">At a glance</span>
                    <dl>
                      <div><dt>Area</dt><dd>{activeTopic.title}</dd></div>
                      <div><dt>Key questions</dt><dd>{activeTopic.keyPoints.length}</dd></div>
                      <div><dt>Available</dt><dd>{availableKeyPoints.length}</dd></div>
                      <div><dt>Evidence</dt><dd><span className="status-dot" />Official denominational sources</dd></div>
                    </dl>
                  </div>
                  <div className="rail-card">
                    <span className="overline">Questions in this area</span>
                    <div className="tags">
                      {activeTopic.keyPoints.map((keyPoint) => <span key={keyPoint.id}>{keyPoint.title}</span>)}
                    </div>
                  </div>
                  <blockquote>
                    <span>Atlas principle 01</span>
                    “Represent a belief accurately before comparing or critiquing it.”
                  </blockquote>
                </aside>
              </div>
            </>
          )}
        </main>
      </div>

      {beliefComparisonOpen && (
        <CompareYourBeliefs
          dialogRef={beliefComparisonDialogRef}
          onClose={() => setBeliefComparisonOpen(false)}
          initialProfileName=""
          initialSourceText=""
          comparisonOptions={denominationDirectory
            .filter((entry) => entry.status === "sourced")
            .map((entry) => ({ id: entry.id, name: entry.name }))}
        />
      )}

      {comparisonOpen && (
        <div
          ref={comparisonDialogRef}
          className="comparison-layer"
          role="dialog"
          aria-modal="true"
          aria-label="Doctrine comparison library"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setComparisonOpen(false)
          }
        >
          <div className="comparison-panel">
            <ComparisonDirectory
              initialSelection={comparisonSelection}
              onClose={() => {
                setComparisonOpen(false);
                setComparisonSelection(null);
              }}
            />
          </div>
        </div>
      )}

      {searchOpen && (
        <div ref={searchDialogRef} className="search-layer" role="dialog" aria-modal="true" aria-label="Search doctrine atlas" onMouseDown={(e) => e.target === e.currentTarget && setSearchOpen(false)}>
          <div className="search-panel">
            <div className="search-input-wrap">
              <span aria-hidden="true">⌕</span>
              <input ref={searchInputRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search doctrine areas and questions…" aria-label="Search doctrine areas and questions" />
              <button onClick={() => setSearchOpen(false)} aria-label="Close search">Esc</button>
            </div>
            <div className="search-results">
              <span className="result-count">{results.length} {results.length === 1 ? "entry" : "entries"}</span>
              {results.map((item) => (
                <button key={item.id} onClick={() => chooseTopic(item.id)}>
                  <span className="result-number">{item.number}</span>
                  <span><strong>{item.title}</strong><small>{item.description}</small></span>
                  <i>→</i>
                </button>
              ))}
              {!results.length && <div className="no-results">No doctrine area matches “{query}”. Try a broader term.</div>}
            </div>
          </div>
        </div>
      )}

      {directoryOpen && (
        <div ref={directoryDialogRef} className="directory-layer" role="dialog" aria-modal="true" aria-label="Denomination directory" onMouseDown={(e) => e.target === e.currentTarget && setDirectoryOpen(false)}>
          <div className="directory-panel">
            <header className="directory-header">
              <div>
                <span className="overline">Comparison architecture</span>
                <h2>Denomination directory</h2>
                <p>Filter profiles by family, governance, and stream. {researchProfilesById.size} denominations have source-backed profiles, ranging from shared-topic starters to fuller confessional editions.</p>
              </div>
              <button data-initial-focus onClick={() => setDirectoryOpen(false)} aria-label="Close denomination directory">Close</button>
            </header>

            <div className="directory-tools">
              <div className="directory-search">
                <span aria-hidden="true">⌕</span>
                <input value={directoryQuery} onChange={(e) => setDirectoryQuery(e.target.value)} placeholder="Find a denomination, family, or stream…" aria-label="Find a denomination, family, or stream" />
                <button onClick={clearDirectoryFilters}>Clear all</button>
              </div>

              <button
                className="mobile-filter-toggle"
                aria-expanded={filtersOpen}
                aria-controls="directory-filters"
                onClick={() => setFiltersOpen(!filtersOpen)}
              >
                <span>Filters</span>
                <b>{activeFilterCount ? `${activeFilterCount} active` : "All profiles"}</b>
              </button>

              <div id="directory-filters" className={`filter-groups ${filtersOpen ? "is-open" : ""}`}>
                <FilterGroup label="Tradition family" options={familyOptions} value={familyFilter} onChange={setFamilyFilter} />
                <FilterGroup label="Governance" options={polityOptions} value={polityFilter} onChange={setPolityFilter} />
                <FilterGroup label="Stream" options={streamOptions} value={streamFilter} onChange={setStreamFilter} />
              </div>
            </div>

            <div className="directory-result-bar">
              <strong>{directoryResults.length} {directoryResults.length === 1 ? "profile" : "profiles"}</strong>
              <span>{activeFilterCount} active filters</span>
            </div>

            <div className="directory-grid">
              {directoryResults.map((entry) => (
                <article className={`directory-card ${entry.status}`} key={entry.id}>
                  <div className="directory-card-top">
                    <span>{entry.family}</span>
                    <b>{entry.status === "sourced" ? "Source-backed draft" : "Planned"}</b>
                  </div>
                  <h3>{entry.name}</h3>
                  <dl>
                    <div><dt>Governance</dt><dd>{entry.polity}</dd></div>
                    <div><dt>Stream</dt><dd>{entry.stream}</dd></div>
                  </dl>
                  {entry.status === "sourced" ? (
                    <button className="open-research" onClick={() => openResearchProfile(entry.id)}>
                      Read {researchProfilesById.get(entry.id)?.doctrines.length} sourced topics →
                    </button>
                  ) : (
                    <small>{entry.note ?? "Primary sources not yet added"}</small>
                  )}
                </article>
              ))}
              {!directoryResults.length && (
                <div className="directory-empty">
                  <strong>No profiles match these filters.</strong>
                  <button onClick={clearDirectoryFilters}>Reset the directory</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ResearchProfileView({
  entry,
  profile,
  onBack,
  onBrowse,
}: {
  entry: DenominationDirectoryEntry;
  profile: NonNullable<ReturnType<typeof researchProfilesById.get>>;
  onBack: () => void;
  onBrowse: () => void;
}) {
  const sources = new Map(profile.sources.map((source) => [source.id, source]));

  return (
    <div className="research-profile">
      <header className="research-header">
        <button onClick={onBack}>← Doctrine topics</button>
        <button onClick={onBrowse}>Browse denominations</button>
      </header>
      <section className="research-hero">
        <span className="overline">{entry.family} · Source-backed draft</span>
        <h2>{entry.name}</h2>
        <p>{profile.scopeNote}</p>
        <div>
          <span><strong>{profile.doctrines.length}</strong> {profile.coverageLabel ?? "shared profile topics"}</span>
          <span>Sources reviewed {profile.reviewedAt}</span>
        </div>
      </section>
      <div className="research-doctrines">
        {profile.doctrines.map((doctrine, index) => (
          <article key={doctrine.topicId}>
            <div className="research-number">{String(index + 1).padStart(2, "0")}</div>
            <div>
              <span>{doctrine.title}</span>
              <h3>{doctrine.articleTitle ?? doctrine.title}</h3>
              <span className="statement-kind">Editorial synthesis</span>
              <p>{doctrine.statement}</p>
              <div className="doctrine-sources">
                {doctrine.sourceIds.map((sourceId) => {
                  const source = sources.get(sourceId);
                  return source ? (
                    <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>
                      {source.title} ↗
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className="source-register">
        <span className="overline">Official source register</span>
        <h3>{profile.sources.length} primary sources</h3>
        <div>
          {profile.sources.map((source) => (
            <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>
              <span>{source.publisher}</span>
              <strong>{source.title}</strong>
              <i>↗</i>
            </a>
          ))}
        </div>
        <p>These entries are concise editorial syntheses, not quotations. Follow the linked official documents for full context and denominationally authoritative wording.</p>
      </section>
    </div>
  );
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="filter-group">
      <legend>{label}</legend>
      <div>
        {["All", ...options].map((option) => (
          <button type="button" className={value === option ? "selected" : ""} aria-pressed={value === option} onClick={() => onChange(option)} key={option}>
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

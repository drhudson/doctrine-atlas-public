"use client";

import type { RefObject } from "react";
import { useMemo, useState } from "react";
import { researchProfilesById } from "./denomination-research";
import {
  claimStatusLabels,
  doctrineTopics,
  extractDoctrineClaims,
  type ClaimStatus,
  type UserDoctrineClaim,
} from "./user-doctrine";

const supportedExtensions = [".txt", ".md", ".markdown", ".html", ".htm", ".json", ".csv"];

type CompareYourBeliefsProps = {
  dialogRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  initialProfileName: string;
  initialSourceText: string;
  comparisonOptions: { id: string; name: string }[];
};

export function CompareYourBeliefs({
  dialogRef,
  onClose,
  initialProfileName,
  initialSourceText,
  comparisonOptions,
}: CompareYourBeliefsProps) {
  const [profileName, setProfileName] = useState(initialProfileName);
  const [sourceText, setSourceText] = useState(initialSourceText);
  const [sourceName, setSourceName] = useState("Belief statement");
  const [claims, setClaims] = useState<UserDoctrineClaim[]>([]);
  const [view, setView] = useState<"all" | "review" | "gaps">("all");
  const [comparisonId, setComparisonId] = useState(
    comparisonOptions.find((option) => option.id === "sbc")?.id ??
      comparisonOptions[0]?.id ??
      "",
  );
  const [message, setMessage] = useState("");

  const comparisonProfile = researchProfilesById.get(comparisonId);
  const visibleClaims = claims.filter((claim) => {
    if (view === "review") return claim.status !== "unanswered";
    if (view === "gaps") return claim.status === "unanswered";
    return true;
  });
  const coveredCount = claims.filter((claim) => claim.status !== "unanswered").length;
  const approvedCount = claims.filter((claim) => claim.status === "approved").length;

  const comparisonRows = useMemo(
    () =>
      claims.map((claim) => {
        const topic = doctrineTopics.find((item) => item.id === claim.topicId);
        const denominationClaims = comparisonProfile?.doctrines.filter(
          (doctrine) => topic?.profileTopicIds.includes(doctrine.topicId),
        ) ?? [];
        return { claim, denominationClaims };
      }),
    [claims, comparisonProfile],
  );

  const analyze = () => {
    if (!sourceText.trim()) {
      setMessage("Add belief text before creating a review draft.");
      return;
    }
    setClaims(extractDoctrineClaims(sourceText));
    setView("all");
    setMessage(
      "Candidate passages are ready for human review. Nothing has been approved or published.",
    );
  };

  const updateClaim = (
    topicId: string,
    update: Partial<Pick<UserDoctrineClaim, "statement" | "status">>,
  ) => {
    setClaims((current) =>
      current.map((claim) =>
        claim.topicId === topicId ? { ...claim, ...update } : claim,
      ),
    );
  };

  const readFile = async (file: File | undefined) => {
    if (!file) return;
    const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!supportedExtensions.includes(extension)) {
      setMessage(
        "This edition reads text, Markdown, HTML, JSON, and CSV files. Paste text from PDF or DOCX files so Doctrine Atlas does not misread them.",
      );
      return;
    }
    const text = await file.text();
    setSourceText(text);
    setSourceName(file.name);
    setMessage(`${file.name} loaded locally. Review the text, then create the draft.`);
  };

  return (
    <div
      ref={dialogRef}
      className="belief-comparison-layer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-beliefs-heading"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="belief-comparison-panel">
        <header className="belief-comparison-header">
          <div>
            <span className="overline">Private comparison</span>
            <h2 id="compare-beliefs-heading">Compare Your Beliefs</h2>
            <p>
              Review what your documents state, compare it carefully, and find
              unanswered questions without turning silence into disagreement.
            </p>
          </div>
          <button data-initial-focus onClick={onClose} aria-label="Close Compare Your Beliefs">
            Close
          </button>
        </header>

        <div className="belief-comparison-privacy">
          <strong>Private working session</strong>
          <span>
            Files and drafts stay in this browser tab. Closing or refreshing
            clears them; nothing is uploaded or published.
          </span>
        </div>

        <section className="belief-comparison-source" aria-labelledby="source-heading">
          <div className="belief-comparison-step">
            <span>01</span>
            <div>
              <h3 id="source-heading">Add your source material</h3>
              <p>Paste a statement or load a supported text-based file.</p>
            </div>
          </div>
          <div className="belief-comparison-source-grid">
            <label>
              <span>Profile name</span>
              <input
                value={profileName}
                placeholder="Your profile name"
                onChange={(event) => setProfileName(event.target.value)}
              />
            </label>
            <label className="file-control">
              <span>Load a file</span>
              <input
                type="file"
                accept=".txt,.md,.markdown,.html,.htm,.json,.csv,text/plain,text/markdown,text/html,application/json,text/csv"
                onChange={(event) => readFile(event.target.files?.[0])}
              />
              <small>TXT, Markdown, HTML, JSON, or CSV · processed locally</small>
            </label>
          </div>
          <label className="source-text">
            <span>Belief text · {sourceName}</span>
            <textarea
              value={sourceText}
              onChange={(event) => {
                setSourceText(event.target.value);
                setSourceName("Pasted statement");
              }}
              placeholder="Paste a statement of faith, belief summary, doctrinal handbook excerpt, bylaws section, or other source text…"
            />
          </label>
          <div className="belief-comparison-source-actions">
            <button className="primary-action" onClick={analyze}>
              Create review draft
            </button>
            <button
              onClick={() => {
                setSourceText("");
                setClaims([]);
                setMessage("");
                setSourceName("Pasted statement");
              }}
            >
              Clear session
            </button>
            <p role="status" aria-live="polite">{message}</p>
          </div>
        </section>

        {claims.length > 0 && (
          <>
            <section className="claim-review" aria-labelledby="review-heading">
              <div className="belief-comparison-step">
                <span>02</span>
                <div>
                  <h3 id="review-heading">Review every proposed claim</h3>
                  <p>
                    Extraction only locates candidate language. Choose its
                    provenance before treating it as doctrine.
                  </p>
                </div>
              </div>
              <div className="claim-summary">
                <div><strong>{coveredCount}</strong><span>candidates</span></div>
                <div><strong>{doctrineTopics.length - coveredCount}</strong><span>unanswered</span></div>
                <div><strong>{approvedCount}</strong><span>approved</span></div>
                <div><strong>{doctrineTopics.length}</strong><span>topics reviewed</span></div>
              </div>
              <div className="claim-filters" aria-label="Filter doctrine claims">
                {(["all", "review", "gaps"] as const).map((option) => (
                  <button
                    key={option}
                    className={view === option ? "selected" : ""}
                    aria-pressed={view === option}
                    onClick={() => setView(option)}
                  >
                    {option === "all" ? "All topics" : option === "review" ? "Found in source" : "Gaps"}
                  </button>
                ))}
              </div>
              <div className="claim-list">
                {visibleClaims.map((claim) => (
                  <article className={claim.status === "unanswered" ? "is-gap" : ""} key={claim.topicId}>
                    <header>
                      <div>
                        <span>{claim.title}</span>
                        <h4>{claim.question}</h4>
                      </div>
                      <label>
                        <span>Provenance</span>
                        <select
                          value={claim.status}
                          onChange={(event) =>
                            updateClaim(claim.topicId, {
                              status: event.target.value as ClaimStatus,
                            })
                          }
                        >
                          {Object.entries(claimStatusLabels).map(([value, label]) => (
                            <option value={value} key={value}>{label}</option>
                          ))}
                        </select>
                      </label>
                    </header>
                    {claim.excerpt ? (
                      <blockquote>
                        <span>Source excerpt</span>
                        “{claim.excerpt}”
                      </blockquote>
                    ) : (
                      <p className="gap-message">
                        Not addressed in the supplied material. This is a gap,
                        not evidence of disagreement.
                      </p>
                    )}
                    <label className="claim-statement">
                      <span>Working statement</span>
                      <textarea
                        value={claim.statement}
                        placeholder="Draft a statement or leave this topic unanswered…"
                        onChange={(event) =>
                          updateClaim(claim.topicId, {
                            statement: event.target.value,
                            status:
                              claim.status === "unanswered" && event.target.value
                                ? "synthesis"
                                : claim.status,
                          })
                        }
                      />
                    </label>
                    {claim.statement && claim.status !== "approved" && (
                      <button
                        className="approve-claim"
                        onClick={() => updateClaim(claim.topicId, { status: "approved" })}
                      >
                        Mark as user-approved doctrine
                      </button>
                    )}
                  </article>
                ))}
              </div>
            </section>

            <section className="belief-comparison-results" aria-labelledby="belief-comparison-heading">
              <div className="belief-comparison-step">
                <span>03</span>
                <div>
                  <h3 id="belief-comparison-heading">Compare coverage</h3>
                  <p>
                    Place your reviewed language beside one denomination’s
                    source-backed profile. Missing coverage remains visible.
                  </p>
                </div>
              </div>
              <label className="comparison-select">
                <span>Comparison profile</span>
                <select
                  value={comparisonId}
                  onChange={(event) => setComparisonId(event.target.value)}
                >
                  {comparisonOptions.map((option) => (
                    <option value={option.id} key={option.id}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="belief-comparison-table-wrap" role="region" tabIndex={0} aria-label="Belief topic comparison">
                <table className="belief-comparison-table">
                  <thead>
                    <tr>
                      <th scope="col">Topic</th>
                      <th scope="col">{profileName || "Your profile"}</th>
                      <th scope="col">
                        {comparisonOptions.find((option) => option.id === comparisonId)?.name ??
                          comparisonId}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map(({ claim, denominationClaims }) => (
                      <tr key={claim.topicId}>
                        <th scope="row">{claim.title}</th>
                        <td>
                          <span className={`claim-status ${claim.status}`}>
                            {claimStatusLabels[claim.status]}
                          </span>
                          <p>{claim.statement || "Not addressed in supplied material."}</p>
                        </td>
                        <td>
                          {denominationClaims.length ? (
                            <>
                              <span className="claim-status source-backed">Source-backed synthesis</span>
                              {denominationClaims.slice(0, 2).map((denominationClaim) => (
                                <p key={denominationClaim.topicId}>
                                  <strong>{denominationClaim.articleTitle ?? denominationClaim.title}: </strong>
                                  {denominationClaim.statement}
                                </p>
                              ))}
                            </>
                          ) : (
                            <p>Not covered under this shared topic in the current profile.</p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="comparison-note">
                Side-by-side placement does not imply equivalence, agreement,
                or disagreement. Read each denomination’s named primary sources
                before drawing conclusions.
              </p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

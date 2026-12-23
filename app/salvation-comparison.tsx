"use client";

import { useState } from "react";
import {
  BibleGatewayTranslationPicker,
  useBibleGatewayTranslation,
} from "./bible-gateway-preference";
import {
  eternalSecurityComparison,
  type DoctrineKeyPoint,
} from "./doctrine-comparisons";
import {
  bibleGatewayConcordanceUrl,
} from "./bible-gateway";
import { InlineScriptureReader } from "./inline-scripture-reader";
import {
  MAX_COMPARISON_COLUMNS,
  MIN_COMPARISON_COLUMNS,
  initialComparisonSelection,
  toggleComparisonSelection,
} from "./comparison-selection";

export function DoctrineComparison({
  comparison,
  topicTitle,
  context = "article",
}: {
  comparison: DoctrineKeyPoint;
  topicTitle: string;
  context?: "article" | "directory";
}) {
  const [selectedIds, setSelectedIds] = useState(() =>
    initialComparisonSelection(
      comparison.positions.map((position) => position.denominationId),
    ),
  );
  const [bibleTranslation, setBibleTranslation] =
    useBibleGatewayTranslation();

  const selectedPositions = comparison.positions.filter((position) =>
    selectedIds.includes(position.denominationId),
  );
  const passageCategories = [...new Set(comparison.passages.map((passage) => passage.category))];

  const toggleDenomination = (denominationId: string) => {
    setSelectedIds((current) =>
      toggleComparisonSelection(current, denominationId),
    );
  };

  return (
    <section
      id={`${comparison.doctrineId}-${comparison.id}-comparison`}
      className={`comparison-section ${context === "directory" ? "comparison-standalone" : ""}`}
      aria-labelledby={`${comparison.id}-comparison-heading`}
    >
      {context === "article" && (
        <div className="section-label">
          <span>03</span>
          <h2 id={`${comparison.id}-comparison-heading`}>
            Compare denominations
          </h2>
        </div>
      )}

      <div className="comparison-heading">
        <div>
          <span className="comparison-path">{topicTitle} / Key point</span>
          <h3
            id={
              context === "directory"
                ? `${comparison.id}-comparison-heading`
                : undefined
            }
          >
            {comparison.title}
          </h3>
          <p>{comparison.question}</p>
        </div>
        <div className="review-badge">
          <span>
            {comparison.status === "reviewed"
              ? "Human reviewed"
              : "Source-backed draft"}
          </span>
          <strong>Prepared {comparison.preparedAt}</strong>
        </div>
      </div>

      <div className="comparison-synthesis">
        <article>
          <span>Shared ground</span>
          <p>{comparison.commonGround}</p>
        </article>
        <article>
          <span>Central difference</span>
          <p>{comparison.centralDifference}</p>
        </article>
      </div>

      <fieldset className="denomination-picker">
        <legend>Select two to four columns</legend>
        <div>
          {comparison.positions.map((position) => {
            const isSelected = selectedIds.includes(position.denominationId);
            const cannotRemove =
              isSelected && selectedIds.length === MIN_COMPARISON_COLUMNS;
            const cannotAdd =
              !isSelected && selectedIds.length === MAX_COMPARISON_COLUMNS;
            const isUnavailable = cannotRemove || cannotAdd;

            return (
              <button
                type="button"
                className={isSelected ? "selected" : ""}
                aria-pressed={isSelected}
                aria-disabled={isUnavailable}
                title={
                  cannotRemove
                    ? "At least two denominations are required for comparison"
                    : cannotAdd
                      ? "Remove a selected denomination before adding another"
                    : undefined
                }
                onClick={() => toggleDenomination(position.denominationId)}
                key={position.denominationId}
              >
                <span aria-hidden="true">{isSelected ? "✓" : "+"}</span>
                {position.denomination}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div
        className="comparison-table-wrap"
        role="region"
        aria-label={`${comparison.title} denomination comparison`}
        tabIndex={0}
      >
        <table className="comparison-table">
          <thead>
            <tr>
              <th scope="col">Comparison point</th>
              {selectedPositions.map((position) => (
                <th scope="col" key={position.denominationId}>
                  <span>{position.family}</span>
                  <strong>{position.denomination}</strong>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="position-row">
              <th scope="row">
                <span>Position in brief</span>
                <small>Editorial synthesis</small>
              </th>
              {selectedPositions.map((position) => (
                <td
                  className={
                    position.availability === "unavailable"
                      ? "comparison-position-unavailable"
                      : undefined
                  }
                  key={position.denominationId}
                >
                  {position.availability === "unavailable" && (
                    <small className="comparison-availability-note">
                      Reviewed-source boundary
                    </small>
                  )}
                  <strong>{position.positionLabel}</strong>
                  <p>{position.summary}</p>
                </td>
              ))}
            </tr>
            {comparison.questions.map((question) => (
              <tr key={question.id}>
                <th scope="row">
                  <span>{question.label}</span>
                  <small>{question.prompt}</small>
                </th>
                {selectedPositions.map((position) => (
                  <td key={position.denominationId}>
                    <p>{position.answers[question.id]}</p>
                  </td>
                ))}
              </tr>
            ))}
            <tr className="source-row">
              <th scope="row">
                <span>Official basis</span>
                <small>Read each source in full context</small>
              </th>
              {selectedPositions.map((position) => (
                <td key={position.denominationId}>
                  <div className="comparison-sources">
                    {position.sources.map((source) => (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        key={`${position.denominationId}-${source.url}`}
                      >
                        <span>{source.locator}</span>
                        <strong>{source.title}</strong>
                        <small>{source.publisher} ↗</small>
                      </a>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <p className="comparison-note">
        “Yes” and “no” summarize the named institutional standards, not every
        theologian or congregation within a tradition. Source authority and
        local variation remain part of the comparison.
      </p>

      <div className="study-workbench">
        <div className="study-workbench-heading">
          <div>
            <span className="comparison-path">Scripture workbench</span>
            <h3>Study the passages behind the question</h3>
          </div>
          <p>
            Select a passage to read its authorized text here. Doctrine Atlas
            stores the study trail, not third-party Bible or commentary content.
          </p>
          <BibleGatewayTranslationPicker
            translation={bibleTranslation}
            onChange={setBibleTranslation}
          />
        </div>

        <div className="passage-groups">
          {passageCategories.map((category) => (
              <section key={category}>
                <h4>{category} passages</h4>
                <div>
                  <InlineScriptureReader
                    references={comparison.passages
                      .filter((passage) => passage.category === category)
                      .map((passage) => ({
                        reference: passage.reference,
                        label: passage.studyPrompt,
                      }))}
                    translation={bibleTranslation}
                  />
                </div>
              </section>
            ),
          )}
        </div>

        <div className="study-tools">
          <section>
            <span className="tool-number">01</span>
            <h4>Concordance</h4>
            <p>Search related words and phrases across a chosen translation.</p>
            <div className="concordance-links">
              {comparison.concordanceTerms.map((term) => (
                <a
                  href={bibleGatewayConcordanceUrl(term, bibleTranslation)}
                  target="_blank"
                  rel="noreferrer"
                  key={term}
                >
                  {term} ↗
                </a>
              ))}
            </div>
          </section>

          <section>
            <span className="tool-number">02</span>
            <h4>Term guide</h4>
            <p>Distinguish related theological terms before comparing claims.</p>
            <div className="term-list">
              {comparison.terms.map((item) => (
                <details key={item.term}>
                  <summary>{item.term}</summary>
                  <p>{item.definition}</p>
                </details>
              ))}
            </div>
          </section>

          <section>
            <span className="tool-number">03</span>
            <h4>Commentaries & dictionaries</h4>
            <p>
              Consult study resources separately from official denominational
              statements and note each author’s theological setting.
            </p>
            <div className="resource-links">
              <a
                href="https://www.biblegateway.com/resources/commentaries/"
                target="_blank"
                rel="noreferrer"
              >
                Browse Bible Gateway commentaries ↗
              </a>
              <a
                href="https://www.biblegateway.com/resources/dictionaries/"
                target="_blank"
                rel="noreferrer"
              >
                Browse Bible Gateway dictionaries ↗
              </a>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

export function SalvationComparison() {
  return (
    <DoctrineComparison
      comparison={eternalSecurityComparison}
      topicTitle="Salvation"
    />
  );
}

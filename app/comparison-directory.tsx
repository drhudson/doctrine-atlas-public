"use client";

import { useMemo, useState } from "react";
import {
  comparisonCatalog,
  type ComparisonCatalogKeyPoint,
  type ComparisonCatalogStatus,
} from "./doctrine-comparisons";
import { DoctrineComparison } from "./salvation-comparison";

type CatalogFilter = "all" | "available" | "queued" | "planned";

const statusLabels: Record<ComparisonCatalogStatus, string> = {
  reviewed: "Human reviewed",
  draft: "Source-backed draft",
  queued: "Next research batch",
  planned: "Planned",
};

function matchesFilter(
  keyPoint: ComparisonCatalogKeyPoint,
  filter: CatalogFilter,
) {
  if (filter === "all") return true;
  if (filter === "available") {
    return keyPoint.status === "reviewed" || keyPoint.status === "draft";
  }
  return keyPoint.status === filter;
}

export function ComparisonDirectory({
  onClose,
  initialSelection = null,
}: {
  onClose: () => void;
  initialSelection?: { topicId: string; keyPointId: string } | null;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<CatalogFilter>("all");
  const [selected, setSelected] = useState<{
    topicId: string;
    keyPointId: string;
  } | null>(initialSelection);

  const selectedTopic = selected
    ? comparisonCatalog.find((topic) => topic.id === selected.topicId)
    : undefined;
  const selectedKeyPoint = selectedTopic?.keyPoints.find(
    (keyPoint) => keyPoint.id === selected?.keyPointId,
  );

  const visibleTopics = useMemo(() => {
    const term = query.trim().toLowerCase();

    return comparisonCatalog
      .map((topic) => {
        const topicMatches =
          !term ||
          [topic.title, topic.eyebrow, topic.description]
            .join(" ")
            .toLowerCase()
            .includes(term);
        const keyPoints = topic.keyPoints.filter((keyPoint) => {
          const keyPointMatches =
            !term ||
            [keyPoint.title, keyPoint.question]
              .join(" ")
              .toLowerCase()
              .includes(term);
          return (
            matchesFilter(keyPoint, filter) &&
            (topicMatches || keyPointMatches)
          );
        });

        return { ...topic, keyPoints };
      })
      .filter((topic) => topic.keyPoints.length > 0);
  }, [filter, query]);

  const keyPointCount = comparisonCatalog.reduce(
    (total, topic) => total + topic.keyPoints.length,
    0,
  );
  const availableCount = comparisonCatalog.reduce(
    (total, topic) =>
      total +
      topic.keyPoints.filter(
        (keyPoint) =>
          keyPoint.status === "reviewed" || keyPoint.status === "draft",
      ).length,
    0,
  );
  const queuedCount = comparisonCatalog.reduce(
    (total, topic) =>
      total +
      topic.keyPoints.filter((keyPoint) => keyPoint.status === "queued").length,
    0,
  );

  if (selectedTopic && selectedKeyPoint?.comparison) {
    return (
      <div className="comparison-explorer comparison-detail">
        <header className="comparison-explorer-bar">
          <button
            data-initial-focus
            type="button"
            onClick={() => setSelected(null)}
          >
            ← Comparison library
          </button>
          <span>
            {selectedTopic.title} / {selectedKeyPoint.title}
          </span>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </header>
        <div className="comparison-detail-body">
          <DoctrineComparison
            comparison={selectedKeyPoint.comparison}
            topicTitle={selectedTopic.title}
            context="directory"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="comparison-explorer">
      <header className="comparison-explorer-header">
        <div>
          <span className="overline">Doctrine comparison library</span>
          <h2>Choose a question, then compare traditions.</h2>
          <p>
            Doctrine Atlas does not generate positions live. Available
            comparisons are built from official sources; missing questions stay
            visibly queued or planned until researched.
          </p>
        </div>
        <button data-initial-focus type="button" onClick={onClose}>
          Close
        </button>
      </header>

      <div className="comparison-catalog-summary" aria-label="Comparison coverage">
        <div>
          <strong>{comparisonCatalog.length}</strong>
          <span>Doctrine areas</span>
        </div>
        <div>
          <strong>{keyPointCount}</strong>
          <span>Key questions mapped</span>
        </div>
        <div>
          <strong>{availableCount}</strong>
          <span>Available now</span>
        </div>
        <div>
          <strong>{queuedCount}</strong>
          <span>Next research batch</span>
        </div>
      </div>

      <div className="comparison-catalog-tools">
        <label>
          <span aria-hidden="true">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a doctrine, question, or term…"
            aria-label="Find a doctrine comparison"
          />
        </label>
        <div className="comparison-status-filters" aria-label="Filter comparison status">
          {(
            [
              ["all", "All questions"],
              ["available", "Available"],
              ["queued", "Next batch"],
              ["planned", "Planned"],
            ] as const
          ).map(([value, label]) => (
            <button
              type="button"
              className={filter === value ? "selected" : ""}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              key={value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="comparison-topic-grid">
        {visibleTopics.map((topic) => (
          <article className="comparison-topic-card" key={topic.id}>
            <div className="comparison-topic-card-heading">
              <span>{topic.number}</span>
              <div>
                <small>{topic.eyebrow}</small>
                <h3>{topic.title}</h3>
              </div>
            </div>
            <p>{topic.description}</p>
            <div className="comparison-key-points">
              {topic.keyPoints.map((keyPoint) =>
                keyPoint.comparison ? (
                  <button
                    type="button"
                    onClick={() =>
                      setSelected({
                        topicId: topic.id,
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
                      {statusLabels[keyPoint.status]}
                    </b>
                    <i aria-hidden="true">→</i>
                  </button>
                ) : (
                  <div className="comparison-key-point-planned" key={keyPoint.id}>
                    <span>
                      <strong>{keyPoint.title}</strong>
                      <small>{keyPoint.question}</small>
                    </span>
                    <b className={`comparison-status ${keyPoint.status}`}>
                      {statusLabels[keyPoint.status]}
                    </b>
                  </div>
                ),
              )}
            </div>
          </article>
        ))}
      </div>

      {!visibleTopics.length && (
        <div className="comparison-catalog-empty">
          <strong>No comparison questions match this view.</strong>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
          >
            Show the full library
          </button>
        </div>
      )}
    </div>
  );
}

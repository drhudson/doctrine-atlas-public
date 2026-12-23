"use client";

import { useEffect, useState } from "react";
import {
  bibleGatewayPassageUrl,
  type BibleGatewayTranslation,
} from "./bible-gateway";
import {
  loadScripturePassage,
  scripturePassageCacheKey,
  type ScripturePassage,
} from "./scripture-passage-cache";

type PassageState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; passage: ScripturePassage; requestKey: string }
  | { status: "unavailable"; message?: string; requestKey: string };

const scriptureApiUrl =
  process.env.NEXT_PUBLIC_SCRIPTURE_API_URL?.trim() || "/api/scripture";

declare global {
  interface Window {
    fumsData?: unknown[][];
    fums?: (...args: unknown[]) => void;
  }
}

function reportApiBibleView(fumsToken: string | string[]) {
  window.fumsData = window.fumsData || [];
  window.fums =
    window.fums ||
    function (...args: unknown[]) {
      window.fumsData?.push(args);
    };

  if (!document.querySelector('script[data-api-bible-fums="true"]')) {
    const tracker = document.createElement("script");
    tracker.src = "https://pkg.api.bible/fumsV3.min.js";
    tracker.async = true;
    tracker.dataset.apiBibleFums = "true";
    document.head.appendChild(tracker);
  }

  window.fums("trackView", fumsToken);
}

export function InlineScriptureReader({
  references,
  translation,
}: {
  references: Array<string | { reference: string; label?: string }>;
  translation: BibleGatewayTranslation;
}) {
  const passageReferences = references.map((item) =>
    typeof item === "string" ? { reference: item } : item,
  );
  const [selectedReference, setSelectedReference] = useState<string | null>(
    null,
  );
  const [passageState, setPassageState] = useState<PassageState>({
    status: "idle",
  });
  const currentRequestKey = selectedReference
    ? scripturePassageCacheKey(selectedReference, translation)
    : null;
  const passageStateMatchesRequest =
    (passageState.status === "ready" ||
      passageState.status === "unavailable") &&
    passageState.requestKey === currentRequestKey;

  useEffect(() => {
    if (!selectedReference || !scriptureApiUrl) {
      return;
    }

    let active = true;
    const requestKey = scripturePassageCacheKey(
      selectedReference,
      translation,
    );
    const url = new URL(scriptureApiUrl, window.location.origin);
    url.searchParams.set("reference", selectedReference);
    url.searchParams.set("translation", translation);

    void loadScripturePassage(selectedReference, translation, async () => {
      const response = await fetch(url, {
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Scripture provider returned ${response.status}`);
      }

      return response.json();
    })
      .then((passage) => {
        if (!active) return;

        setPassageState({ status: "ready", passage, requestKey });
        if (passage.fumsToken) {
          reportApiBibleView(passage.fumsToken);
        }
      })
      .catch((error: unknown) => {
        if (!active) return;

        setPassageState({
          status: "unavailable",
          requestKey,
          message:
            error instanceof Error
              ? error.message
              : "The passage could not be loaded.",
        });
      });

    return () => {
      active = false;
    };
  }, [selectedReference, translation]);

  const chooseReference = (reference: string) => {
    if (selectedReference === reference) {
      setSelectedReference(null);
      setPassageState({ status: "idle" });
      return;
    }

    setSelectedReference(reference);
    setPassageState({ status: "loading" });
  };

  return (
    <div className="inline-scripture-reader">
      <div className="reference-list">
        {passageReferences.map(({ reference, label }) => {
          const isSelected = selectedReference === reference;

          return (
            <a
              href="#inline-scripture-passage"
              className={isSelected ? "selected" : ""}
              aria-expanded={isSelected}
              aria-controls="inline-scripture-passage"
              onClick={(event) => {
                event.preventDefault();
                chooseReference(reference);
              }}
              key={reference}
            >
              <strong>{reference}</strong>
              {label && <small>{label}</small>}
            </a>
          );
        })}
      </div>

      {selectedReference && (
        <article
          id="inline-scripture-passage"
          className="inline-scripture-passage"
          aria-live="polite"
        >
          <header>
            <div>
              <span>Selected passage</span>
              <h3>{selectedReference}</h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedReference(null)}
              aria-label={`Close ${selectedReference}`}
            >
              Close
            </button>
          </header>

          {(passageState.status === "loading" ||
            !passageStateMatchesRequest) && (
            <p className="passage-loading">Loading passage…</p>
          )}

          {passageState.status === "ready" && passageStateMatchesRequest && (
            <>
              <p className="passage-content">
                {passageState.passage.content}
              </p>
              <footer>
                <span>
                  {passageState.passage.attribution ??
                    passageState.passage.translation}
                </span>
                {passageState.passage.copyright && (
                  <small>{passageState.passage.copyright}</small>
                )}
                <small>
                  API.Bible records anonymous Scripture-view usage through its
                  Fair Use Management System.
                </small>
              </footer>
            </>
          )}

          {passageState.status === "unavailable" &&
            passageStateMatchesRequest && (
            <div className="passage-unavailable">
              <p>
                Inline text is not available in this environment
                {passageState.message ? `: ${passageState.message}` : "."}
              </p>
              <a
                href={bibleGatewayPassageUrl(
                  selectedReference,
                  translation,
                )}
                target="_blank"
                rel="noreferrer"
              >
                Read {selectedReference} in {translation} on Bible Gateway ↗
              </a>
            </div>
          )}
        </article>
      )}
    </div>
  );
}

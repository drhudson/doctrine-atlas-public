"use client";

import { useSyncExternalStore } from "react";
import {
  BIBLE_GATEWAY_TRANSLATIONS,
  DEFAULT_BIBLE_GATEWAY_TRANSLATION,
  isBibleGatewayTranslation,
  type BibleGatewayTranslation,
} from "./bible-gateway";

const STORAGE_KEY = "doctrine-atlas:bible-gateway-translation";
const CHANGE_EVENT = "doctrine-atlas:bible-gateway-translation-change";

export function useBibleGatewayTranslation() {
  const translation = useSyncExternalStore(
    (onStoreChange) => {
    const syncPreference = (event: Event) => {
      const value =
        event instanceof StorageEvent
          ? event.newValue
          : (event as CustomEvent<string>).detail;

      if (isBibleGatewayTranslation(value)) {
          onStoreChange();
      }
    };

    window.addEventListener("storage", syncPreference);
    window.addEventListener(CHANGE_EVENT, syncPreference);

    return () => {
      window.removeEventListener("storage", syncPreference);
      window.removeEventListener(CHANGE_EVENT, syncPreference);
    };
    },
    () => {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return isBibleGatewayTranslation(stored)
        ? stored
        : DEFAULT_BIBLE_GATEWAY_TRANSLATION;
    },
    () => DEFAULT_BIBLE_GATEWAY_TRANSLATION,
  );

  const setTranslation = (value: BibleGatewayTranslation) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: value }));
  };

  return [translation, setTranslation] as const;
}

export function BibleGatewayTranslationPicker({
  translation,
  onChange,
  compact = false,
}: {
  translation: BibleGatewayTranslation;
  onChange: (translation: BibleGatewayTranslation) => void;
  compact?: boolean;
}) {
  return (
    <label
      className={`bible-translation-picker${compact ? " compact" : ""}`}
    >
      <span>Scripture translation</span>
      <select
        value={translation}
        onChange={(event) => {
          if (isBibleGatewayTranslation(event.target.value)) {
            onChange(event.target.value);
          }
        }}
        aria-label="Scripture translation"
      >
        {BIBLE_GATEWAY_TRANSLATIONS.map((option) => (
          <option value={option.id} key={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

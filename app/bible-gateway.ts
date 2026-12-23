export const BIBLE_GATEWAY_TRANSLATIONS = [
  { id: "NIV", label: "New International Version (NIV)" },
  { id: "KJV", label: "King James Version (KJV)" },
  { id: "AMP", label: "Amplified Bible (AMP)" },
] as const;

export type BibleGatewayTranslation =
  (typeof BIBLE_GATEWAY_TRANSLATIONS)[number]["id"];

export const DEFAULT_BIBLE_GATEWAY_TRANSLATION: BibleGatewayTranslation = "NIV";

export function isBibleGatewayTranslation(
  value: string | null,
): value is BibleGatewayTranslation {
  return BIBLE_GATEWAY_TRANSLATIONS.some(
    (translation) => translation.id === value,
  );
}

export function bibleGatewayPassageUrl(
  reference: string,
  translation: BibleGatewayTranslation = DEFAULT_BIBLE_GATEWAY_TRANSLATION,
) {
  const search = new URLSearchParams({
    search: reference,
    version: translation,
  });

  return `https://www.biblegateway.com/passage/?${search.toString()}`;
}

export function bibleGatewayConcordanceUrl(
  term: string,
  translation: BibleGatewayTranslation = DEFAULT_BIBLE_GATEWAY_TRANSLATION,
) {
  const search = new URLSearchParams({
    quicksearch: term,
    version: translation,
  });

  return `https://www.biblegateway.com/quicksearch/?${search.toString()}`;
}

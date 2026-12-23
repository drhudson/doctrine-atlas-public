export type ScripturePassage = {
  reference: string;
  translation: string;
  content: string;
  copyright?: string;
  attribution?: string;
  fumsToken?: string | string[];
};

export const MAX_CACHED_SCRIPTURE_PASSAGES = 48;

const successfulPassages = new Map<string, ScripturePassage>();
const inFlightPassages = new Map<string, Promise<ScripturePassage>>();

export function scripturePassageCacheKey(
  reference: string,
  translation: string,
): string {
  const normalizedReference = reference
    .replaceAll("â€“", "-")
    .replace(/[–—−]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
  const normalizedTranslation = translation.trim().toUpperCase();

  return `${normalizedTranslation}:${normalizedReference}`;
}

function rememberPassage(key: string, passage: ScripturePassage) {
  successfulPassages.delete(key);
  successfulPassages.set(key, passage);

  while (successfulPassages.size > MAX_CACHED_SCRIPTURE_PASSAGES) {
    const oldestKey = successfulPassages.keys().next().value;
    if (typeof oldestKey !== "string") break;
    successfulPassages.delete(oldestKey);
  }
}

function validPassage(value: unknown): value is ScripturePassage {
  if (!value || typeof value !== "object") return false;
  const passage = value as Partial<ScripturePassage>;

  return (
    typeof passage.content === "string" &&
    typeof passage.reference === "string" &&
    typeof passage.translation === "string"
  );
}

export function loadScripturePassage(
  reference: string,
  translation: string,
  loader: () => Promise<unknown>,
): Promise<ScripturePassage> {
  const key = scripturePassageCacheKey(reference, translation);
  const cached = successfulPassages.get(key);

  if (cached) {
    rememberPassage(key, cached);
    return Promise.resolve(cached);
  }

  const inFlight = inFlightPassages.get(key);
  if (inFlight) return inFlight;

  const request = loader()
    .then((passage) => {
      if (!validPassage(passage)) {
        throw new Error("Scripture provider returned an invalid response");
      }

      rememberPassage(key, passage);
      return passage;
    })
    .finally(() => {
      inFlightPassages.delete(key);
    });

  inFlightPassages.set(key, request);
  return request;
}

export function clearScripturePassageCacheForTests() {
  successfulPassages.clear();
  inFlightPassages.clear();
}

export function scripturePassageCacheSizeForTests() {
  return successfulPassages.size;
}

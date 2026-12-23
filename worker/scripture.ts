const BOOK_IDS: Record<string, string> = {
  genesis: "GEN",
  exodus: "EXO",
  leviticus: "LEV",
  numbers: "NUM",
  deuteronomy: "DEU",
  joshua: "JOS",
  judges: "JDG",
  ruth: "RUT",
  "1 samuel": "1SA",
  "2 samuel": "2SA",
  "1 kings": "1KI",
  "2 kings": "2KI",
  "1 chronicles": "1CH",
  "2 chronicles": "2CH",
  ezra: "EZR",
  nehemiah: "NEH",
  esther: "EST",
  job: "JOB",
  psalm: "PSA",
  psalms: "PSA",
  proverbs: "PRO",
  ecclesiastes: "ECC",
  "song of solomon": "SNG",
  "song of songs": "SNG",
  isaiah: "ISA",
  jeremiah: "JER",
  lamentations: "LAM",
  ezekiel: "EZK",
  daniel: "DAN",
  hosea: "HOS",
  joel: "JOL",
  amos: "AMO",
  obadiah: "OBA",
  jonah: "JON",
  micah: "MIC",
  nahum: "NAM",
  habakkuk: "HAB",
  zephaniah: "ZEP",
  haggai: "HAG",
  zechariah: "ZEC",
  malachi: "MAL",
  matthew: "MAT",
  mark: "MRK",
  luke: "LUK",
  john: "JHN",
  acts: "ACT",
  romans: "ROM",
  "1 corinthians": "1CO",
  "2 corinthians": "2CO",
  galatians: "GAL",
  ephesians: "EPH",
  philippians: "PHP",
  colossians: "COL",
  "1 thessalonians": "1TH",
  "2 thessalonians": "2TH",
  "1 timothy": "1TI",
  "2 timothy": "2TI",
  titus: "TIT",
  philemon: "PHM",
  hebrews: "HEB",
  james: "JAS",
  "1 peter": "1PE",
  "2 peter": "2PE",
  "1 john": "1JN",
  "2 john": "2JN",
  "3 john": "3JN",
  jude: "JUD",
  revelation: "REV",
};

type ScriptureQuery = {
  kind: "chapter" | "passage";
  id: string;
};

export type ApiBibleTranslation = {
  bibleId: string;
  label: string;
};

export function getApiBibleTranslation(
  requestedTranslation: string | null,
  defaults: {
    bibleId?: string;
    translationLabel?: string;
  } = {},
): ApiBibleTranslation {
  const translations: Record<string, ApiBibleTranslation> = {
    NIV: {
      bibleId: defaults.bibleId ?? "78a9f6124f344018-01",
      label:
        defaults.translationLabel ??
        "New International Version (NIV 2011)",
    },
    KJV: {
      bibleId: "a6aee10bb058511c-01",
      label: "King James Version (KJV)",
    },
    AMP: {
      bibleId: "a81b73293d3080c9-01",
      label: "Amplified Bible (AMP)",
    },
  };

  return (
    translations[requestedTranslation?.toUpperCase() ?? "NIV"] ??
    translations.NIV
  );
}

export function toApiBibleQueries(reference: string): ScriptureQuery[] | null {
  const normalized = reference
    .replaceAll("â€“", "-")
    .replace(/[–—−]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
  const match = normalized.match(
    /^((?:[123]\s)?[A-Za-z]+(?:\s+(?:of|the|[A-Za-z]+))*)\s+(\d+)(?::(.+))?$/,
  );

  if (!match) return null;

  const [, bookName, chapter, verseExpression] = match;
  const bookId = BOOK_IDS[bookName.toLowerCase()];
  if (!bookId) return null;

  if (!verseExpression) {
    return [{ kind: "chapter", id: `${bookId}.${chapter}` }];
  }

  const queries: Array<ScriptureQuery | null> = verseExpression
    .split(",")
    .map((part) => {
    const verseMatch = part.trim().match(/^(\d+)(?:\s*-\s*(?:(\d+):)?(\d+))?$/);
    if (!verseMatch) return null;

    const [, firstVerse, lastChapter, lastVerse] = verseMatch;
    const firstId = `${bookId}.${chapter}.${firstVerse}`;
    return {
      kind: "passage" as const,
      id: lastVerse
        ? `${firstId}-${bookId}.${lastChapter ?? chapter}.${lastVerse}`
        : firstId,
    };
    });

  return queries.every((query): query is ScriptureQuery => query !== null)
    ? queries
    : null;
}

type ApiBibleResponse = {
  data?: {
    content?: string;
    reference?: string;
    copyright?: string;
  };
  meta?: { fumsToken?: string };
};

export async function handleScriptureRequest(
  request: Request,
  config: {
    apiKey?: string;
    bibleId?: string;
    translationLabel?: string;
  },
) {
  if (request.method !== "GET") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405, headers: { Allow: "GET" } },
    );
  }

  if (!config.apiKey || !config.bibleId) {
    return Response.json(
      { error: "Inline Scripture is awaiting API.Bible configuration." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
  const apiKey = config.apiKey;
  const bibleId = config.bibleId;

  const requestUrl = new URL(request.url);
  const reference = requestUrl.searchParams.get("reference")?.trim();
  const queries = reference ? toApiBibleQueries(reference) : null;
  if (!reference || !queries?.length) {
    return Response.json(
      { error: "Enter a supported Scripture reference." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  let providerResponses: Response[];
  try {
    providerResponses = await Promise.all(
      queries.map((query) => {
        const providerUrl = new URL(
          `https://rest.api.bible/v1/bibles/${encodeURIComponent(bibleId)}/${query.kind === "chapter" ? "chapters" : "passages"}/${encodeURIComponent(query.id)}`,
        );
        providerUrl.searchParams.set("content-type", "text");
        providerUrl.searchParams.set("include-notes", "false");
        providerUrl.searchParams.set("include-titles", "false");
        providerUrl.searchParams.set("include-chapter-numbers", "false");
        providerUrl.searchParams.set("include-verse-numbers", "true");
        providerUrl.searchParams.set("fums-version", "3");
        return fetch(providerUrl, {
          headers: { Accept: "application/json", "api-key": apiKey },
        });
      }),
    );
  } catch {
    return Response.json(
      { error: "The Scripture provider could not be reached." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }

  const payloads = await Promise.all(
    providerResponses.map(
      async (response) =>
        ({
          response,
          payload: (await response
            .json()
            .catch(() => null)) as ApiBibleResponse | null,
        }),
    ),
  );
  const failed = payloads.find(
    ({ response, payload }) =>
      !response.ok || !payload?.data?.content || !payload.data.reference,
  );
  if (failed) {
    const status =
      failed.response.status === 404
        ? 404
        : failed.response.status === 429
          ? 429
          : 502;
    return Response.json(
      {
        error:
          status === 404
            ? "That passage is unavailable in the selected translation."
            : status === 429
              ? "The monthly Scripture lookup allowance has been reached."
              : "The Scripture provider could not return this passage.",
      },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  }

  const successfulPayloads = payloads.map(({ payload }) => payload!);
  const copyright = [
    ...new Set(
      successfulPayloads
        .map((payload) => payload.data?.copyright)
        .filter((value): value is string => Boolean(value)),
    ),
  ].join(" ");
  const fumsTokens = successfulPayloads
    .map((payload) => payload.meta?.fumsToken)
    .filter((value): value is string => Boolean(value));

  return Response.json(
    {
      reference: successfulPayloads
        .map((payload) => payload.data!.reference)
        .join("; "),
      translation:
        config.translationLabel ?? "Configured API.Bible translation",
      content: successfulPayloads
        .map((payload) => payload.data!.content)
        .join("\n\n"),
      copyright,
      attribution: "Scripture supplied by API.Bible",
      fumsToken: fumsTokens.length === 1 ? fumsTokens[0] : fumsTokens,
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

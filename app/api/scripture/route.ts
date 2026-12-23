import {
  getApiBibleTranslation,
  handleScriptureRequest,
} from "../../../worker/scripture";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const selectedTranslation = getApiBibleTranslation(
    url.searchParams.get("translation"),
    {
      bibleId: process.env.API_BIBLE_BIBLE_ID,
      translationLabel: process.env.API_BIBLE_TRANSLATION_LABEL,
    },
  );

  return handleScriptureRequest(request, {
    apiKey: process.env.API_BIBLE_KEY,
    bibleId: selectedTranslation.bibleId,
    translationLabel: selectedTranslation.label,
  });
}

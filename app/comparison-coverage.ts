import { researchProfiles } from "./denomination-research";
import type {
  ComparisonPosition,
  ComparisonSource,
  DoctrineKeyPoint,
} from "./doctrine-comparisons";

const relevantProfileTopics: Record<string, Set<string>> = {
  baptism: new Set(["baptismal-covenant", "baptism-grace", "sin-after-baptism", "water-baptism"]),
  communion: new Set(["communion", "communion-cup", "mass", "unworthy-communion"]),
  church: new Set(["apostolic-church", "church", "church-authority", "church-order", "discipline", "excommunication", "holy-orders", "ministry", "ordination", "polity"]),
  sacraments: new Set(["means-of-grace", "ordinances", "other-rites", "rites", "sacraments"]),
  "last-things": new Set(["antichrist", "death-resurrection", "eternal-life", "final-judgment", "last-judgment", "last-things", "millennium", "new-earth", "purgatory", "rapture", "resurrection-last-things", "second-coming"]),
  "christian-life": new Set(["christian-behavior", "family", "healing", "holiness", "marriage", "marriage-family", "marriage-sexuality", "miracles", "sanctification", "spiritual-gifts", "tongues"]),
};

function reviewedBoundarySources(
  profile: (typeof researchProfiles)[number],
  doctrineId: string,
): ComparisonSource[] {
  const relevantTopics = relevantProfileTopics[doctrineId] ?? new Set<string>();
  const relevantDoctrines = profile.doctrines.filter((doctrine) =>
    relevantTopics.has(doctrine.topicId),
  );
  const relevantSourceIds = new Set(
    relevantDoctrines.flatMap((doctrine) => doctrine.sourceIds),
  );
  const sourceLocator = new Map<string, string>();

  for (const doctrine of relevantDoctrines) {
    for (const sourceId of doctrine.sourceIds) {
      if (!sourceLocator.has(sourceId)) {
        sourceLocator.set(sourceId, doctrine.articleTitle ?? doctrine.title);
      }
    }
  }

  const selectedSources = profile.sources
    .filter((source) => relevantSourceIds.has(source.id))
    .slice(0, 2);
  const boundarySources =
    selectedSources.length > 0 ? selectedSources : profile.sources.slice(0, 1);

  return boundarySources.map((source) => ({
    title: source.title,
    publisher: source.publisher,
    url: source.url,
    locator:
      sourceLocator.get(source.id) ??
      `Profile source boundary · reviewed ${profile.reviewedAt}`,
  }));
}

export function addExplicitUnavailablePositions(
  comparison: DoctrineKeyPoint,
  supportedPositions: ComparisonPosition[],
): void {
  const existingIds = new Set(
    comparison.positions.map((position) => position.denominationId),
  );
  const supportedById = new Map(
    supportedPositions.map((position) => [
      position.denominationId,
      position,
    ]),
  );

  for (const profile of researchProfiles) {
    if (existingIds.has(profile.denominationId)) continue;

    const metadata = supportedById.get(profile.denominationId);
    if (!metadata) {
      throw new Error(
        `Comparison coverage metadata missing for supported denomination "${profile.denominationId}".`,
      );
    }

    comparison.positions.push({
      denominationId: profile.denominationId,
      denomination: metadata.denomination,
      family: metadata.family,
      availability: "unavailable",
      positionLabel: "Position unavailable from reviewed sources",
      summary: `The official sources currently reviewed for ${metadata.denomination} do not establish a sufficiently specific denomination-wide position on ${comparison.title.toLowerCase()}.`,
      answers: Object.fromEntries(
        comparison.questions.map((question) => [
          question.id,
          "The reviewed official profile does not establish a sufficiently specific denomination-wide answer to this question. No position is inferred.",
        ]),
      ),
      sources: reviewedBoundarySources(profile, comparison.doctrineId),
    });
  }
}

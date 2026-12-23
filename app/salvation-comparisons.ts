import { researchProfiles, type ResearchedDoctrine } from "./denomination-research";
import type {
  ComparisonPosition,
  DoctrineKeyPoint,
} from "./doctrine-comparisons";

const denominationMetadata: Record<
  string,
  Pick<ComparisonPosition, "denomination" | "family">
> = {
  "roman-catholic": { denomination: "Roman Catholic Church", family: "Catholic" },
  "eastern-orthodox": { denomination: "Orthodox Church in America", family: "Eastern Orthodox" },
  "episcopal-church": { denomination: "The Episcopal Church", family: "Anglican" },
  umc: { denomination: "The United Methodist Church", family: "Methodist" },
  pcusa: { denomination: "Presbyterian Church (USA)", family: "Reformed" },
  sbc: { denomination: "Southern Baptist Convention", family: "Baptist" },
  "assemblies-of-god": { denomination: "Assemblies of God", family: "Pentecostal" },
  elca: { denomination: "Evangelical Lutheran Church in America", family: "Lutheran" },
  lcms: { denomination: "Lutheran Church–Missouri Synod", family: "Lutheran" },
  pca: { denomination: "Presbyterian Church in America", family: "Reformed" },
  gmc: { denomination: "Global Methodist Church", family: "Methodist" },
  ame: { denomination: "African Methodist Episcopal Church", family: "Methodist" },
  "church-of-england": { denomination: "Church of England", family: "Anglican" },
  acna: { denomination: "Anglican Church in North America", family: "Anglican" },
  abcusa: { denomination: "American Baptist Churches USA", family: "Baptist" },
  "mennonite-usa": { denomination: "Mennonite Church USA", family: "Anabaptist" },
  cogic: { denomination: "Church of God in Christ", family: "Pentecostal" },
  "seventh-day-adventist": { denomination: "Seventh-day Adventist Church", family: "Adventist" },
  "coptic-orthodox": { denomination: "Coptic Orthodox Church", family: "Oriental Orthodox" },
  "armenian-apostolic": { denomination: "Armenian Apostolic Church", family: "Oriental Orthodox" },
};

const notAddressed = (subject: string) =>
  `${subject} is not specifically addressed in the cited bounded official source record.`;

function doctrineText(doctrines: ResearchedDoctrine[], subject: string) {
  return doctrines.length
    ? doctrines.map((doctrine) => doctrine.statement).join(" ")
    : notAddressed(subject);
}

function researchPositions({
  subject,
  select,
  answers,
}: {
  subject: string;
  select: (doctrine: ResearchedDoctrine) => boolean;
  answers: (doctrines: ResearchedDoctrine[]) => Record<string, string>;
}): ComparisonPosition[] {
  return researchProfiles.map((profile) => {
    const metadata = denominationMetadata[profile.denominationId];
    if (!metadata) {
      throw new Error(`Missing comparison metadata for ${profile.denominationId}.`);
    }

    const matched = profile.doctrines.filter(select);
    const evidence =
      matched.length > 0
        ? matched
        : profile.doctrines.filter((doctrine) => doctrine.topicId === "salvation").slice(0, 1);
    const sourceIds = new Set(evidence.flatMap((doctrine) => doctrine.sourceIds));
    const locators = new Map(
      evidence.flatMap((doctrine) =>
        doctrine.sourceIds.map((sourceId) => [
          sourceId,
          doctrine.articleTitle ?? doctrine.title,
        ]),
      ),
    );
    const sources = profile.sources
      .filter((source) => sourceIds.has(source.id))
      .map((source) => ({
        title: source.title,
        publisher: source.publisher,
        url: source.url,
        locator: locators.get(source.id) ?? `Official source boundary for ${subject}`,
      }));

    if (sources.length === 0 && profile.sources[0]) {
      sources.push({
        title: profile.sources[0].title,
        publisher: profile.sources[0].publisher,
        url: profile.sources[0].url,
        locator: `Official source boundary for ${subject}`,
      });
    }

    return {
      denominationId: profile.denominationId,
      ...metadata,
      positionLabel:
        matched.length > 0
          ? matched.map((doctrine) => doctrine.title).join(" · ")
          : "Not specifically addressed",
      summary:
        matched.length > 0
          ? doctrineText(matched, subject)
          : `The reviewed official source record does not specifically address ${subject}.`,
      answers: answers(matched),
      sources,
    };
  });
}

const electionTopics = new Set([
  "election",
  "purpose-grace",
  "predestination",
  "free-will",
]);

export const electionFreeWillComparison: DoctrineKeyPoint = {
  id: "election-free-will",
  doctrineId: "salvation",
  title: "Election & free will",
  question: "How do divine election and meaningful human response relate?",
  status: "draft",
  preparedAt: "July 28, 2026",
  commonGround:
    "The official sources that address this question place salvation in God’s grace and distinguish grace from human merit; many bounded profile sources do not define election or freedom directly.",
  centralDifference:
    "The supported records range from sovereign election that renews the will, through election conditioned by no foreseen merit, to prevenient grace that enables a genuinely resistible response; unsupported details are left explicitly unassigned.",
  questions: [
    { id: "election", label: "Divine election", prompt: "What does God’s election mean?" },
    { id: "response", label: "Human response", prompt: "What kind of response can a person make to grace?" },
    { id: "relation", label: "Their relation", prompt: "How are election, grace, and response held together?" },
  ],
  positions: researchPositions({
    subject: "the relation of election and free human response",
    select: (doctrine) => electionTopics.has(doctrine.topicId),
    answers: (doctrines) => {
      const election = doctrines.filter((doctrine) =>
        ["election", "purpose-grace", "predestination"].includes(doctrine.topicId),
      );
      const response = doctrines.filter((doctrine) => doctrine.topicId === "free-will");
      return {
        election: doctrineText(election, "A specific doctrine of divine election"),
        response: doctrineText(response, "The freedom or enablement of the human response to grace"),
        relation: doctrineText(doctrines, "How election and meaningful human response are related"),
      };
    },
  }),
  passages: [
    { reference: "Ephesians 1:3–14", category: "Election", studyPrompt: "What purposes and blessings are associated with election in Christ?" },
    { reference: "Romans 8:28–30", category: "Calling", studyPrompt: "How does Paul connect foreknowledge, calling, justification, and glory?" },
    { reference: "1 Timothy 2:1–6", category: "Invitation", studyPrompt: "How are God’s saving desire and Christ’s mediation described?" },
  ],
  terms: [
    { term: "Election", definition: "God’s gracious choosing in relation to salvation; traditions differ over its basis and scope." },
    { term: "Prevenient grace", definition: "Grace that precedes and enables a human response to God." },
    { term: "Effectual calling", definition: "Reformed language for the Spirit’s saving call that brings the elect to faith." },
  ],
  concordanceTerms: ["elect", "choose", "call", "will", "grace"],
};

export const assuranceComparison: DoctrineKeyPoint = {
  id: "assurance",
  doctrineId: "salvation",
  title: "Assurance",
  question: "How may a believer know that they belong to Christ?",
  status: "draft",
  preparedAt: "July 28, 2026",
  commonGround:
    "The source corpus consistently locates salvation in God’s grace through Christ, but only a small portion of the bounded official records directly defines personal assurance.",
  centralDifference:
    "Where directly addressed, assurance rests on God’s promises, the evidence of grace, and the Spirit’s witness while remaining capable of being shaken; other profiles are recorded without an inferred assurance doctrine.",
  questions: [
    { id: "basis", label: "Basis", prompt: "What grounds assurance?" },
    { id: "certainty", label: "Certainty", prompt: "What kind of confidence is described?" },
    { id: "struggle", label: "Doubt and struggle", prompt: "How are doubt and weakened assurance treated?" },
  ],
  positions: researchPositions({
    subject: "personal assurance of salvation",
    select: (doctrine) => doctrine.topicId === "assurance",
    answers: (doctrines) => {
      const text = doctrineText(doctrines, "A distinct doctrine of personal assurance");
      return {
        basis: text,
        certainty: text,
        struggle:
          doctrines.some((doctrine) => /shaken|reviv|weaken|doubt/i.test(doctrine.statement))
            ? text
            : notAddressed("The treatment of doubt or weakened assurance"),
      };
    },
  }),
  passages: [
    { reference: "Romans 8:14–39", category: "Spirit and promise", studyPrompt: "What grounds confidence in belonging to God?" },
    { reference: "1 John 5:9–13", category: "Knowledge", studyPrompt: "Why does John say he writes to believers?" },
    { reference: "2 Peter 1:3–11", category: "Confirmation", studyPrompt: "How do promise, calling, and practiced virtue relate?" },
  ],
  terms: [
    { term: "Assurance", definition: "Confidence that one belongs to Christ and shares in salvation." },
    { term: "Witness of the Spirit", definition: "The Spirit’s testimony that believers are God’s children." },
  ],
  concordanceTerms: ["assurance", "know", "confidence", "seal", "witness"],
};

export const sanctificationComparison: DoctrineKeyPoint = {
  id: "sanctification",
  doctrineId: "salvation",
  title: "Sanctification",
  question: "How does grace transform the believer after conversion?",
  status: "draft",
  preparedAt: "July 28, 2026",
  commonGround:
    "The cited sources that address sanctification attribute holy life and renewal to God’s grace and the Holy Spirit rather than to unaided moral effort.",
  centralDifference:
    "Some standards describe a progressive lifelong renewal, some also teach entire sanctification or perfect love, and several bounded sources discuss salvation without defining sanctification separately.",
  questions: [
    { id: "work", label: "God’s work", prompt: "What does God do in sanctification?" },
    { id: "growth", label: "Growth and obedience", prompt: "How does the believer participate in holy living?" },
    { id: "perfection", label: "Perfection", prompt: "Is a distinct perfection or entire sanctification taught?" },
  ],
  positions: researchPositions({
    subject: "sanctification after conversion",
    select: (doctrine) =>
      doctrine.topicId === "sanctification" ||
      (doctrine.topicId === "salvation" && /sanctif|holy life|renew/i.test(doctrine.statement)),
    answers: (doctrines) => {
      const text = doctrineText(doctrines, "A distinct account of sanctification");
      return {
        work: text,
        growth: text,
        perfection:
          doctrines.some((doctrine) => /entire sanctification|perfect love|perfection/i.test(doctrine.statement))
            ? text
            : notAddressed("A distinct doctrine of entire sanctification or perfection"),
      };
    },
  }),
  passages: [
    { reference: "Romans 6:1–14", category: "Union with Christ", studyPrompt: "How does union with Christ reshape life under sin?" },
    { reference: "1 Thessalonians 4:1–8", category: "Holiness", studyPrompt: "What does Paul call God’s will for believers?" },
    { reference: "Philippians 2:12–13", category: "Grace and action", studyPrompt: "How are divine action and human obedience related?" },
  ],
  terms: [
    { term: "Sanctification", definition: "God’s work of making believers holy and conforming them to Christ." },
    { term: "Entire sanctification", definition: "Wesleyan language for perfect love of God and neighbor given by grace." },
  ],
  concordanceTerms: ["sanctify", "holy", "renew", "fruit", "perfect"],
};

export const baptismSalvationComparison: DoctrineKeyPoint = {
  id: "baptism-and-salvation",
  doctrineId: "salvation",
  title: "Baptism & salvation",
  question: "What relationship does baptism have to regeneration and salvation?",
  status: "draft",
  preparedAt: "July 28, 2026",
  commonGround:
    "The cited sources identify water baptism as Christian initiation commanded by Christ and connect it with faith, discipleship, the church, or God’s saving work; the Armenian source boundary does not specifically address baptism.",
  centralDifference:
    "Some traditions call baptism a means or sacrament through which God grants regeneration, forgiveness, or new birth, while others describe it as the believer’s testimony and symbolic act following salvation.",
  questions: [
    { id: "effect", label: "Effect", prompt: "What does baptism confer, enact, or signify?" },
    { id: "subjects", label: "Recipients", prompt: "How does the account relate baptism to faith and its recipients?" },
    { id: "administration", label: "Administration", prompt: "Does the source specify how baptism is administered?" },
  ],
  positions: researchPositions({
    subject: "water baptism’s relation to regeneration and salvation",
    select: (doctrine) =>
      doctrine.topicId === "water-baptism" || doctrine.topicId === "baptism-grace",
    answers: (doctrines) => {
      const text = doctrineText(doctrines, "Water baptism’s relation to regeneration and salvation");
      return {
        effect: text,
        subjects:
          doctrines.some((doctrine) => /infant|believer|children|candidate|faith/i.test(doctrine.statement))
            ? text
            : notAddressed("The recipients of baptism and their relation to faith"),
        administration:
          doctrines.some((doctrine) => /immersion|pour|sprinkl|water|threefold|trine/i.test(doctrine.statement))
            ? text
            : notAddressed("The mode or administration of water baptism"),
      };
    },
  }),
  passages: [
    { reference: "Acts 2:37–41", category: "Repentance and baptism", studyPrompt: "How are repentance, baptism, forgiveness, and the Spirit connected?" },
    { reference: "Romans 6:1–11", category: "Union with Christ", studyPrompt: "What does baptism portray or enact in relation to Christ’s death and life?" },
    { reference: "1 Peter 3:18–22", category: "Salvation", studyPrompt: "What qualifications accompany Peter’s statement that baptism saves?" },
  ],
  terms: [
    { term: "Baptismal regeneration", definition: "The teaching that God grants or enacts new birth through baptism." },
    { term: "Ordinance", definition: "A practice commanded by Christ that some traditions distinguish from a grace-conferring sacrament." },
  ],
  concordanceTerms: ["baptize", "wash", "regeneration", "new birth", "water"],
};

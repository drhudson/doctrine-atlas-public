export type ClaimStatus =
  | "candidate"
  | "direct"
  | "synthesis"
  | "interpretation"
  | "approved"
  | "unanswered";

export type DoctrineTopic = {
  id: string;
  title: string;
  question: string;
  keywords: string[];
  profileTopicIds: string[];
};

export type UserDoctrineClaim = {
  topicId: string;
  title: string;
  question: string;
  statement: string;
  excerpt: string;
  status: ClaimStatus;
};

export const doctrineTopics: DoctrineTopic[] = [
  {
    id: "scripture-authority",
    title: "Scripture & authority",
    question: "What sources govern doctrine, and who interprets them?",
    keywords: ["bible", "scripture", "word of god", "authority", "inspired", "infallible", "tradition", "canon"],
    profileTopicIds: ["bible", "scripture", "authority", "canon", "tradition"],
  },
  {
    id: "salvation",
    title: "Salvation",
    question: "How do grace, faith, human response, holiness, and final salvation relate?",
    keywords: ["salvation", "saved", "new birth", "born again", "justification", "regeneration", "grace", "repentance", "sanctification"],
    profileTopicIds: ["salvation", "justification", "regeneration", "sanctification", "perseverance"],
  },
  {
    id: "baptism",
    title: "Baptism",
    question: "Who receives baptism, what does it accomplish, and how is it administered?",
    keywords: ["baptism", "baptized", "immersion", "infant baptism", "baptismal", "font"],
    profileTopicIds: ["water-baptism", "baptism", "baptismal-covenant", "baptism-grace"],
  },
  {
    id: "communion",
    title: "Communion",
    question: "How are Christ’s presence, the elements, the table, and the rite’s purpose understood?",
    keywords: ["communion", "eucharist", "lord’s supper", "body and blood", "bread and wine", "mass"],
    profileTopicIds: ["communion", "eucharist", "mass", "communion-cup", "unworthy-communion"],
  },
  {
    id: "church",
    title: "Church & ministry",
    question: "Where does church authority reside, and how are ministry and discipline ordered?",
    keywords: ["church", "ministry", "pastor", "elder", "bishop", "deacon", "ordination", "discipline", "membership"],
    profileTopicIds: ["church", "church-authority", "church-order", "government", "membership", "ministry", "ordination", "polity", "discipline"],
  },
  {
    id: "sacraments",
    title: "Sacraments & ordinances",
    question: "Which rites are recognized, and how do they relate to grace?",
    keywords: ["sacrament", "ordinance", "means of grace", "rite", "baptism", "communion", "eucharist"],
    profileTopicIds: ["ordinances", "sacraments", "rites", "other-rites", "means-of-grace"],
  },
  {
    id: "last-things",
    title: "Last things",
    question: "What is taught about death, Christ’s return, resurrection, judgment, and eternity?",
    keywords: ["second coming", "return of christ", "resurrection", "judgment", "heaven", "hell", "eternal life", "millennium", "rapture"],
    profileTopicIds: ["last-things", "second-coming", "death-resurrection", "final-judgment", "last-judgment", "millennium", "rapture", "eternal-life"],
  },
  {
    id: "christian-life",
    title: "Christian life",
    question: "How does grace shape holiness, worship, ethics, gifts, and life together?",
    keywords: ["holiness", "christian life", "spiritual gifts", "healing", "marriage", "family", "conduct", "stewardship", "prayer"],
    profileTopicIds: ["christian-behavior", "family", "healing", "holiness", "marriage", "marriage-family", "marriage-sexuality", "miracles", "sanctification", "spiritual-gifts", "tongues"],
  },
];

const normalize = (value: string) =>
  value.replace(/\s+/g, " ").replace(/<[^>]+>/g, " ").trim();

export function extractDoctrineClaims(sourceText: string): UserDoctrineClaim[] {
  const passages = sourceText
    .split(/\n\s*\n|(?<=[.!?])\s+(?=[A-Z])/)
    .map(normalize)
    .filter((passage) => passage.length >= 18);

  return doctrineTopics.map((topic) => {
    const candidates = passages
      .map((passage) => ({
        passage,
        score: topic.keywords.reduce(
          (total, keyword) =>
            total + (passage.toLowerCase().includes(keyword) ? 1 : 0),
          0,
        ),
      }))
      .filter((candidate) => candidate.score > 0)
      .sort(
        (left, right) =>
          right.score - left.score ||
          left.passage.length - right.passage.length,
      );

    const excerpt = candidates[0]?.passage ?? "";
    return {
      topicId: topic.id,
      title: topic.title,
      question: topic.question,
      statement: excerpt,
      excerpt,
      status: excerpt ? "candidate" : "unanswered",
    };
  });
}

export const claimStatusLabels: Record<ClaimStatus, string> = {
  candidate: "Candidate extraction",
  direct: "Direct claim",
  synthesis: "Editorial synthesis",
  interpretation: "Interpretation",
  approved: "User-approved doctrine",
  unanswered: "Unanswered",
};

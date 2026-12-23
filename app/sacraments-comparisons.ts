import type { ComparisonPosition, ComparisonSource, DoctrineKeyPoint } from "./doctrine-comparisons";

const source = {
  pca: { title: "Westminster Confession of Faith", publisher: "PCA Administrative Committee", url: "https://www.pcaac.org/bco/westminster-confession/", locator: "Chapter XXVII · Of the Sacraments" },
  sbc: { title: "Baptist Faith and Message 2000", publisher: "Southern Baptist Convention", url: "https://bfm.sbc.net/bfm2000/", locator: "Article VII · Baptism and the Lord’s Supper" },
  catholic: { title: "Catechism of the Catholic Church", publisher: "The Holy See", url: "https://www.vatican.va/content/catechism/en/part_two/section_one/chapter_one/article_2.html", locator: "Paragraphs 1113–1134 · The Paschal mystery in the Church’s sacraments" },
  umc: { title: "Articles of Religion of the Methodist Church", publisher: "The United Methodist Church", url: "https://www.umc.org/content/articles-of-religion", locator: "Article XVI · Of the Sacraments" },
} satisfies Record<string, ComparisonSource>;

const p = (denominationId: string, denomination: string, family: string, positionLabel: string, summary: string, definition: string, action: string, scope: string, sources: ComparisonSource[]): ComparisonPosition =>
  ({ denominationId, denomination, family, positionLabel, summary, answers: { definition, action, scope }, sources });

function make(id: string, title: string, question: string, difference: string, positions: ComparisonPosition[], terms: { term: string; definition: string }[]): DoctrineKeyPoint {
  return {
    id, doctrineId: "sacraments", title, question, status: "draft", preparedAt: "July 29, 2026",
    commonGround: "Each standard recognizes baptism and the Lord’s Supper as rites commanded by Christ for the Church.",
    centralDifference: difference,
    questions: [{ id: "definition", label: "Definition", prompt: "What makes a rite a sacrament or ordinance?" }, { id: "action", label: "Divine action", prompt: "How does God act through it?" }, { id: "scope", label: "Scope", prompt: "Which rites belong in the category?" }],
    positions,
    passages: [{ reference: "Matthew 28:18–20", category: "Baptism", studyPrompt: "What does Christ command the Church to do?" }, { reference: "1 Corinthians 11:23–26", category: "Supper", studyPrompt: "What did Paul receive and deliver?" }, { reference: "Acts 2:37–42", category: "Church", studyPrompt: "How do baptism and breaking bread enter the Church’s life?" }],
    terms, concordanceTerms: ["sacrament", "ordinance", "sign", "grace"],
  };
}

const positions = {
  number: [
    p("roman-catholic", "Roman Catholic Church", "Catholic", "Seven sacraments", "Christ instituted seven sacraments of the new covenant.", "A sacrament is an efficacious sign of grace entrusted to the Church.", "Christ acts through the sacramental celebration by the Holy Spirit.", "Baptism, Confirmation, Eucharist, Penance, Anointing of the Sick, Holy Orders, and Matrimony.", [source.catholic]),
    p("pca", "Presbyterian Church in America", "Reformed", "Two New Testament sacraments", "Only baptism and the Lord’s Supper were instituted by Christ as sacraments of the new covenant.", "A sacrament is a holy sign and seal of the covenant of grace instituted by God.", "The Spirit uses the sign to represent, seal, and apply Christ and his benefits to believers.", "Baptism and the Lord’s Supper.", [source.pca]),
    p("sbc", "Southern Baptist Convention", "Baptist", "Two ordinances", "Baptism and the Lord’s Supper are the two ordinances named in the confession.", "An ordinance is an act of obedience commanded by Christ for his churches.", "The rites testify, symbolize, memorialize, and proclaim rather than being defined as efficacious signs.", "Believer’s baptism and the Lord’s Supper.", [source.sbc]),
    p("umc", "The United Methodist Church", "Methodist", "Two sacraments ordained by Christ", "Baptism and the Lord’s Supper are the two sacraments ordained by Christ in the Gospel.", "Sacraments are signs of grace and of God’s goodwill toward believers.", "God works invisibly in believers through them, strengthening and confirming faith.", "Baptism and the Lord’s Supper; five commonly called sacraments are distinguished from these Gospel sacraments.", [source.umc]),
  ],
  grace: [
    p("roman-catholic", "Roman Catholic Church", "Catholic", "Efficacious signs that confer grace", "The sacraments signify and confer the grace they celebrate.", "Their efficacy rests on Christ’s saving work and promise.", "Christ acts in them; fruitful reception also calls for proper disposition.", "Sacramental grace configures and heals the faithful for worship and mission.", [source.catholic]),
    p("pca", "Presbyterian Church in America", "Reformed", "Signs and seals used by the Spirit", "Sacraments truly exhibit and confer grace to worthy receivers, not by power in the elements or minister.", "Their efficacy depends on the Spirit’s work and Christ’s institution and blessing.", "Faith receives what the signs signify; the benefit is not tied to the instant of administration.", "They distinguish, nourish, and bind the visible Church.", [source.pca]),
    p("umc", "The United Methodist Church", "Methodist", "Effectual signs that strengthen faith", "Sacraments are effectual signs of grace and God’s goodwill.", "God works invisibly through them to quicken, strengthen, and confirm faith.", "Worthiness and faith matter; the rite is not a mechanical guarantee.", "They serve the Church’s covenant life in baptism and the Supper.", [source.umc]),
    p("sbc", "Southern Baptist Convention", "Baptist", "Obedient signs and proclamation", "The ordinances symbolize the gospel and express the believer’s obedience.", "The article does not define the ordinances as instruments that confer saving grace.", "Believing participation witnesses to faith, remembrance, and hope.", "They identify and instruct the gathered church.", [source.sbc]),
  ],
  terminology: [
    p("roman-catholic", "Roman Catholic Church", "Catholic", "Sacrament", "The term emphasizes an efficacious ecclesial sign of Christ’s grace.", "A sacrament makes visible and communicates a grace rooted in the Paschal mystery.", "Christ is the principal actor through the Church’s liturgy.", "The term belongs to a sevenfold sacramental economy.", [source.catholic]),
    p("pca", "Presbyterian Church in America", "Reformed", "Sacrament as covenant sign and seal", "The term names God-appointed signs and seals without implying automatic efficacy.", "Sacraments represent Christ and confirm believers’ interest in him.", "Their efficacy is spiritual and received by faith.", "The category includes two new-covenant sacraments.", [source.pca]),
    p("sbc", "Southern Baptist Convention", "Baptist", "Ordinance", "The term stresses Christ’s command and the church’s obedient symbolic practice.", "The acts symbolize union with Christ and memorialize his death.", "The article does not call the elements means that confer grace.", "The category includes baptism and the Lord’s Supper.", [source.sbc]),
    p("umc", "The United Methodist Church", "Methodist", "Sacrament as effectual sign", "The term joins Christ’s institution, visible sign, and God’s inward work.", "God uses the signs to strengthen and confirm faith.", "Reception is spiritual and not merely ceremonial.", "Two Gospel sacraments are distinguished from other rites.", [source.umc]),
  ],
};

export const numberOfSacramentsComparison = make("number-of-sacraments", "Number of sacraments", "Which rites count as sacraments or ordinances, and why?", "Catholic teaching receives seven sacraments; the three Protestant standards give baptism and the Lord’s Supper a unique Gospel-instituted status, though they describe that status differently.", positions.number, [{ term: "Sacrament", definition: "A visible rite instituted by Christ that signifies grace; traditions differ over number and efficacy." }, { term: "Ordinance", definition: "A Christ-commanded church practice, often emphasizing obedience and symbolism." }]);
export const meansOfGraceComparison = make("means-of-grace", "Means of grace", "How does God act through visible signs and church practices?", "Catholic, Reformed, and Methodist standards describe real divine action through sacraments with different accounts of efficacy; the Baptist article emphasizes symbolic obedience and proclamation.", positions.grace, [{ term: "Means of grace", definition: "An appointed practice through which God gives, confirms, or applies grace." }, { term: "Ex opere operato", definition: "Catholic shorthand that sacramental efficacy rests on Christ’s work, not the minister’s merit." }]);
export const sacramentOrdinanceComparison = make("sacrament-or-ordinance", "Sacrament or ordinance", "What is implied by each tradition’s preferred terminology?", "“Sacrament” usually emphasizes divine promise and action through a visible sign, while “ordinance” emphasizes Christ’s command and obedient symbolic witness; the underlying beliefs, not the word alone, determine the difference.", positions.terminology, [{ term: "Sign", definition: "A visible action or element that points beyond itself." }, { term: "Seal", definition: "Reformed language for God’s confirmation of a covenant promise." }]);

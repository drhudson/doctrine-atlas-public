import {
  assuranceComparison,
  baptismSalvationComparison,
  electionFreeWillComparison,
  sanctificationComparison,
} from "./salvation-comparisons";
import {
  apostolicSuccessionComparison,
  churchDisciplineComparison,
  churchGovernanceComparison,
  ordinationComparison,
  papacyComparison,
} from "./church-ministry-comparisons";
import {
  communionEligibilityComparison,
  communionFrequencyComparison,
  communionPresenceComparison,
  communionSacrificeComparison,
} from "./communion-comparisons";
import {
  meansOfGraceComparison,
  numberOfSacramentsComparison,
  sacramentOrdinanceComparison,
} from "./sacraments-comparisons";
import {
  finalJudgmentComparison,
  intermediateStateComparison,
  millenniumComparison,
  raptureComparison,
} from "./last-things-comparisons";
import {
  divineHealingComparison,
  holinessComparison,
  marriageComparison,
  spiritualGiftsComparison,
} from "./christian-life-comparisons";
import { addExplicitUnavailablePositions } from "./comparison-coverage";

export type ComparisonSource = {
  title: string;
  publisher: string;
  url: string;
  locator: string;
};

export type ComparisonPosition = {
  denominationId: string;
  denomination: string;
  family: string;
  availability?: "documented" | "unavailable";
  positionLabel: string;
  summary: string;
  answers: Record<string, string>;
  sources: ComparisonSource[];
};

export type ComparisonQuestion = {
  id: string;
  label: string;
  prompt: string;
};

export type StudyPassage = {
  reference: string;
  category: string;
  studyPrompt: string;
};

export type StudyTerm = {
  term: string;
  definition: string;
};

export type DoctrineKeyPoint = {
  id: string;
  doctrineId: string;
  title: string;
  question: string;
  status: "reviewed" | "draft";
  preparedAt: string;
  commonGround: string;
  centralDifference: string;
  questions: ComparisonQuestion[];
  positions: ComparisonPosition[];
  passages: StudyPassage[];
  terms: StudyTerm[];
  concordanceTerms: string[];
};

export type ComparisonCatalogStatus =
  | "reviewed"
  | "draft"
  | "queued"
  | "planned";

export type ComparisonCatalogKeyPoint = {
  id: string;
  title: string;
  question: string;
  status: ComparisonCatalogStatus;
  comparison?: DoctrineKeyPoint;
};

export type ComparisonCatalogTopic = {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  keyPoints: ComparisonCatalogKeyPoint[];
};

export const eternalSecurityComparison: DoctrineKeyPoint = {
  id: "eternal-security",
  doctrineId: "salvation",
  title: "Eternal security",
  question: "Can a person who has received saving grace finally fall away?",
  status: "draft",
  preparedAt: "July 28, 2026",
  commonGround:
    "The cited sources ground salvation in God’s grace through Jesus Christ and call believers to continuing faith, repentance, and holiness, while several bounded sources do not directly answer whether a regenerate person can finally fall away.",
  centralDifference:
    "Some standards explicitly teach unfailing preservation, others state that a justified believer may depart from grace and be restored, and many of the available official summaries support only a narrower account of salvation without deciding final apostasy.",
  questions: [
    {
      id: "final-apostasy",
      label: "Final apostasy",
      prompt: "Can someone who has truly received saving grace finally fall away?",
    },
    {
      id: "assurance",
      label: "Ground of assurance",
      prompt: "Where should a believer look for assurance?",
    },
    {
      id: "serious-sin",
      label: "Serious post-conversion sin",
      prompt: "How does the tradition describe serious sin after conversion?",
    },
    {
      id: "restoration",
      label: "Restoration",
      prompt: "What hope is offered to someone who falls into serious sin?",
    },
  ],
  positions: [
    {
      denominationId: "pca",
      denomination: "Presbyterian Church in America",
      family: "Reformed",
      positionLabel: "Perseverance of the saints",
      summary:
        "Those effectually called and sanctified cannot totally or finally fall from grace; God preserves them and they persevere to the end.",
      answers: {
        "final-apostasy":
          "No. Those effectually called and sanctified may fall seriously for a time, but they cannot totally or finally fall away.",
        assurance:
          "God’s promises, the evidence of grace in the believer, and the Spirit’s witness. Assurance may be shaken without salvation being lost.",
        "serious-sin":
          "A believer may fall into grievous sin, incur God’s displeasure, wound the conscience, and lose comfort for a time.",
        restoration:
          "God continues to preserve the believer and renews repentance, faith, and assurance through the appointed means of grace.",
      },
      sources: [
        {
          title: "Westminster Confession of Faith",
          publisher: "PCA Administrative Committee",
          url: "https://www.pcaac.org/bco/westminster-confession/",
          locator: "Westminster Confession, chapters XVII–XVIII",
        },
      ],
    },
    {
      denominationId: "sbc",
      denomination: "Southern Baptist Convention",
      family: "Baptist",
      positionLabel: "Preservation and endurance",
      summary:
        "True believers endure to the end because God keeps them through faith unto salvation.",
      answers: {
        "final-apostasy":
          "No. Those accepted in Christ and sanctified by the Spirit will never fall away from the state of grace.",
        assurance:
          "God’s gracious purpose, Christ’s saving work, and the believer’s continuing faith. Endurance is evidence of genuine faith.",
        "serious-sin":
          "Believers may fall into sin through neglect and temptation, grieve the Spirit, damage their witness, and experience temporal judgment.",
        restoration:
          "God’s preserving power keeps true believers through faith, calling them back to repentance and faithful endurance.",
      },
      sources: [
        {
          title: "Baptist Faith and Message 2000",
          publisher: "Southern Baptist Convention",
          url: "https://bfm.sbc.net/bfm2000/",
          locator: "Article V · God’s Purpose of Grace",
        },
      ],
    },
    {
      denominationId: "umc",
      denomination: "The United Methodist Church",
      family: "Methodist",
      positionLabel: "Conditional continuance in grace",
      summary:
        "A justified believer may depart from grace and fall into sin; by God’s grace the person may repent, rise again, and be restored.",
      answers: {
        "final-apostasy":
          "Yes. United Methodist doctrinal standards allow that a person who has received grace may depart from it.",
        assurance:
          "Trust in Christ, the Spirit’s witness, and the present fruit of faith and holy love, joined to continued reliance on grace.",
        "serious-sin":
          "Sin after justification is real and serious, but not every such sin is unforgivable or the sin against the Holy Spirit.",
        restoration:
          "Repentance must not be denied to those who fall. By God’s grace they may rise again and amend their lives.",
      },
      sources: [
        {
          title: "The Articles of Religion of the Methodist Church",
          publisher: "The United Methodist Church",
          url: "https://www.umc.org/content/articles-of-religion",
          locator: "Article XII · Sin After Justification",
        },
        {
          title: "Confession of Faith",
          publisher: "The United Methodist Church",
          url: "https://www.umc.org/en/content/confession-of-faith",
          locator: "Articles IX–XI · Justification, good works, and sanctification",
        },
      ],
    },
    {
      denominationId: "roman-catholic",
      denomination: "Roman Catholic Church",
      family: "Catholic",
      positionLabel: "Grace can be forfeited and restored",
      summary:
        "Sanctifying grace may be lost through unrepented mortal sin; conversion and sacramental reconciliation restore communion with God.",
      answers: {
        "final-apostasy":
          "Yes. A baptized and justified person can forfeit sanctifying grace through mortal sin and can finally reject communion with God.",
        assurance:
          "Hope rests in God’s mercy, Christ’s grace, and the Spirit’s help. A person cannot rely on feelings alone to know with certainty that one is justified and saved.",
        "serious-sin":
          "Mortal sin destroys charity in the heart and results in the loss of sanctifying grace; venial sin wounds charity without breaking the covenant with God.",
        restoration:
          "Perfect contrition is ordered toward sacramental confession, and the sacrament of Penance restores the baptized to grace and ecclesial communion.",
      },
      sources: [
        {
          title: "Catechism of the Catholic Church",
          publisher: "The Holy See",
          url: "https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_one/article_8/iv_the_gravity_of_sin_mortal_and_venial_sin.html",
          locator: "Paragraphs 1854–1864 · Mortal and venial sin",
        },
        {
          title: "The Sacrament of Penance and Reconciliation",
          publisher: "The Holy See",
          url: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_two/article_4.html",
          locator: "Paragraphs 1422–1498",
        },
        {
          title: "Grace and Justification",
          publisher: "The Holy See",
          url: "https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_three/article_2.html",
          locator: "Paragraphs 1996–2005",
        },
      ],
    },
    {
      denominationId: "eastern-orthodox",
      denomination: "Orthodox Church in America",
      family: "Eastern Orthodox",
      positionLabel: "Continuing repentance and communion",
      summary: "The OCA sources describe salvation as restored communion and theosis and repentance as a continuing return to God, without directly defining final apostasy.",
      answers: {
        "final-apostasy": "Whether a person who has received saving grace can finally fall away is not specifically addressed in the cited sources.",
        assurance: "A distinct doctrine of personal certainty or assurance is not specifically addressed in the cited sources.",
        "serious-sin": "Sin distorts communion with God, and Christian life requires continuing repentance rather than treating conversion as the end of struggle.",
        restoration: "In sacramental confession the Christian returns to God, acknowledges sin, receives pastoral counsel, and is reconciled through Christ’s forgiveness.",
      },
      sources: [
        { title: "The Orthodox Faith, Volume I: Doctrine and Scripture", publisher: "Orthodox Church in America", url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine", locator: "Salvation in Christ" },
        { title: "The Sacraments", publisher: "Orthodox Church in America", url: "https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-sacraments/the-sacraments", locator: "Repentance and sacramental confession" },
      ],
    },
    {
      denominationId: "episcopal-church",
      denomination: "The Episcopal Church",
      family: "Anglican",
      positionLabel: "Source does not decide final apostasy",
      summary: "The Outline of the Faith describes reconciliation and new life through Christ, faith, baptism, worship, and discipleship but does not decide eternal-security questions.",
      answers: {
        "final-apostasy": "Final apostasy after receiving saving grace is not specifically addressed in the cited Outline of the Faith.",
        assurance: "A specific ground or degree of personal assurance is not specifically addressed in the cited section.",
        "serious-sin": "The source treats sin as the misuse of freedom that distorts relationship with God, others, and creation, but does not classify post-conversion sin for this question.",
        restoration: "Christ’s redemption reconciles humanity to God; a specific restoration process after serious post-conversion sin is not detailed in the cited section.",
      },
      sources: [
        { title: "The Book of Common Prayer", publisher: "The Episcopal Church", url: "https://www.episcopalchurch.org/wp-content/uploads/2023/06/book_of_common_prayer.pdf", locator: "Outline of the Faith · Sin and Redemption" },
      ],
    },
    {
      denominationId: "pcusa",
      denomination: "Presbyterian Church (USA)",
      family: "Reformed",
      positionLabel: "Confessional family not reduced to one formula",
      summary: "The cited PCUSA framework teaches salvation by grace and grateful discipleship but does not establish one denomination-wide answer to final apostasy from its confessional family.",
      answers: {
        "final-apostasy": "A single denomination-wide answer is not specifically established by the cited overview and multi-confessional framework.",
        assurance: "The sources ground salvation in God’s grace in Christ; a uniform formula for assurance is not specifically stated in the cited overview.",
        "serious-sin": "The sources describe continuing discipleship and grateful obedience but do not give a specific classification of serious post-conversion sin for this question.",
        restoration: "A specific restoration process after falling from grace is not established by the cited overview.",
      },
      sources: [
        { title: "Theology", publisher: "Presbyterian Church (U.S.A.)", url: "https://centernet.pcusa.org/what-we-believe/theology/", locator: "Justification, election, and gratitude" },
        { title: "Book of Confessions", publisher: "Presbyterian Church (U.S.A.)", url: "https://pcusa.org/confessions", locator: "The Church’s confessional family" },
      ],
    },
    {
      denominationId: "assemblies-of-god",
      denomination: "Assemblies of God",
      family: "Pentecostal",
      positionLabel: "Salvation and sanctification stated; final loss unaddressed",
      summary: "The Fundamental Truths describe salvation through repentance and faith and sanctification through daily yieldedness, but the cited articles do not directly decide final apostasy.",
      answers: {
        "final-apostasy": "Whether a regenerate believer can finally fall away is not specifically addressed in the cited Articles 5 and 9.",
        assurance: "The inward witness of the Spirit is named as evidence of salvation; the source does not define this as unconditional final security.",
        "serious-sin": "The sanctified life requires continuing separation from evil, dedication to God, and daily yieldedness to the Holy Spirit.",
        restoration: "A specific process for restoration after serious post-conversion sin is not addressed in the cited articles.",
      },
      sources: [
        { title: "Statement of Fundamental Truths", publisher: "Assemblies of God (USA)", url: "https://ag.org/-/media/AGORG/Beliefs/Fundamental-Truths/Statement-of-Fundamental-Truths.pdf", locator: "Articles 5 and 9 · Salvation and sanctification" },
      ],
    },
    {
      denominationId: "elca",
      denomination: "Evangelical Lutheran Church in America",
      family: "Lutheran",
      positionLabel: "Repentance and forgiveness after Baptism",
      summary: "The Augsburg Confession teaches that those who sin after Baptism may receive forgiveness whenever they repent, without resolving final apostasy in the cited articles.",
      answers: {
        "final-apostasy": "Whether a true believer can finally fall away is not specifically decided in the cited Augsburg Confession articles.",
        assurance: "Faith trusts Christ’s promise of forgiveness spoken in the gospel and absolution.",
        "serious-sin": "Sin after Baptism is real; repentance joins contrition with faith and bears the fruit of a changed life.",
        restoration: "Those who sin after Baptism may receive forgiveness whenever they repent, and absolution is received as God’s forgiving word.",
      },
      sources: [
        { title: "Confessing Our Faith Together: The Unaltered Augsburg Confession", publisher: "Evangelical Lutheran Church in America", url: "https://resources.elca.org/wp-content/uploads/Confessing_Our_Faith_Together.pdf", locator: "Articles XI–XII and XXV · Confession, repentance, and absolution" },
      ],
    },
    {
      denominationId: "lcms",
      denomination: "Lutheran Church–Missouri Synod",
      family: "Lutheran",
      positionLabel: "Faith preserved through the means of grace",
      summary: "The LCMS sources teach election by grace and that the Spirit creates and preserves faith through Word and Sacrament, while this bounded record does not infer a complete final-apostasy formula.",
      answers: {
        "final-apostasy": "A direct answer to whether every regenerate person must finally persevere is not specifically stated in the cited profile sources used here.",
        assurance: "Assurance rests in Christ’s gospel promise delivered through the Word, Baptism, and the Lord’s Supper rather than in human merit.",
        "serious-sin": "A specific classification of serious post-conversion sin is not addressed in the cited Brief Statement sections.",
        restoration: "The means of grace continually offer and give forgiveness and strengthen faith; a separate restoration sequence is not detailed in the cited sections.",
      },
      sources: [
        { title: "Brief Statement of LCMS Doctrinal Position", publisher: "The Lutheran Church—Missouri Synod", url: "https://www.lcms.org/about/beliefs/doctrine/brief-statement-of-lcms-doctrinal-position", locator: "Of Justification, the Means of Grace, and the Election of Grace" },
      ],
    },
    {
      denominationId: "gmc",
      denomination: "Global Methodist Church",
      family: "Methodist",
      positionLabel: "Grace may be departed from and restored",
      summary: "A justified person may fall into sin and depart from grace; God’s grace enables repentance, rising again, and restoration.",
      answers: {
        "final-apostasy": "The standard says a justified person may depart from grace and fall into sin; it does not separately define the conditions of final apostasy.",
        assurance: "The cited standards ground present salvation in Christ and faith but do not provide a separate comprehensive doctrine of assurance in this record.",
        "serious-sin": "Sin after justification is possible and serious, though not every such sin is unforgivable.",
        restoration: "By God’s grace those who fall may repent, rise again, and amend their lives.",
      },
      sources: [
        { title: "Book of Doctrines and Discipline", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/books-of-doctrines---discipline", locator: "Article XII · Sin After Justification" },
      ],
    },
    {
      denominationId: "ame",
      denomination: "African Methodist Episcopal Church",
      family: "Methodist",
      positionLabel: "Grace may be departed from and restored",
      summary: "The AME Articles state that a justified person may depart from grace and fall into sin and may receive grace to repent and rise again.",
      answers: {
        "final-apostasy": "The article permits departure from grace after receiving the Holy Spirit but does not separately define final apostasy.",
        assurance: "A distinct doctrine of personal assurance is not specifically addressed in the cited article.",
        "serious-sin": "Not every sin after justification is unforgivable, and believers remain capable of falling into sin.",
        restoration: "Those who fall may, by God’s grace, rise again and amend their lives; repentance is not to be denied to the truly repentant.",
      },
      sources: [
        { title: "Our Beliefs: Apostles’ Creed and Twenty-Five Articles of Religion", publisher: "African Methodist Episcopal Church", url: "https://www.ame-church.com/our-church/our-beliefs/", locator: "Article XII · Sin After Justification" },
      ],
    },
    {
      denominationId: "church-of-england",
      denomination: "Church of England",
      family: "Anglican",
      positionLabel: "Repentance after serious sin",
      summary: "Article XVI teaches that serious sin after Baptism is not invariably unforgivable and that those who fall may receive grace to repent and be restored.",
      answers: {
        "final-apostasy": "The article addresses falling into sin after Baptism but does not specifically decide whether a regenerate person can finally fall away.",
        assurance: "A distinct account of assurance is not specifically addressed in the cited article.",
        "serious-sin": "Serious sin after Baptism is possible, but not every such sin is the unforgivable sin against the Holy Spirit.",
        restoration: "God’s grant of repentance is not to be denied to those who fall after Baptism; by grace they may rise again and amend their lives.",
      },
      sources: [
        { title: "The Thirty-Nine Articles of Religion", publisher: "The Church of England", url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/articles-religion", locator: "Article XVI · Sin after Baptism" },
      ],
    },
    {
      denominationId: "acna",
      denomination: "Anglican Church in North America",
      family: "Anglican",
      positionLabel: "Catechism does not decide final apostasy",
      summary: "The catechism presents salvation, repentance, faith, and new life in the Spirit but the cited profile source does not directly settle final apostasy.",
      answers: {
        "final-apostasy": "Whether one who has received saving grace can finally fall away is not specifically addressed in the cited catechetical sections.",
        assurance: "The source directs trust to Christ’s atoning death, resurrection, promise, and the Spirit’s gift; it does not formulate unconditional final security in this record.",
        "serious-sin": "The catechism calls sinners to repentance and continuing obedience but does not provide a specific classification for this comparison.",
        restoration: "God forgives and reconciles sinners who repent and believe; a distinct post-conversion restoration formula is not detailed in the cited profile record.",
      },
      sources: [
        { title: "To Be a Christian: An Anglican Catechism", publisher: "Anglican Church in North America", url: "https://bcp2019.anglicanchurch.net/index.php/downloads-to-be-a-christian/", locator: "Part I · Humanity’s need and the Gospel" },
      ],
    },
    {
      denominationId: "abcusa",
      denomination: "American Baptist Churches USA",
      family: "Baptist",
      positionLabel: "Source does not decide eternal security",
      summary: "The identity statement presents forgiveness, reconciliation, and eternal life as gifts received through trust in Christ but does not decide whether salvation can finally be lost.",
      answers: {
        "final-apostasy": "Final apostasy or unconditional eternal security is not specifically addressed in the cited identity sources.",
        assurance: "The sources direct personal trust to Jesus Christ as Savior and Lord; they do not state a fuller doctrine of final assurance.",
        "serious-sin": "Serious post-conversion sin is not specifically classified in the cited identity statement.",
        restoration: "A specific restoration process after serious sin is not addressed in the cited sources.",
      },
      sources: [
        { title: "We Are American Baptists: Identity Statement", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/wp-content/uploads/2012/06/standing_rules07.pdf", locator: "A Redeemed People" },
        { title: "10 Facts You Should Know About American Baptists", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/10facts/", locator: "Salvation and personal faith" },
      ],
    },
    {
      denominationId: "mennonite-usa",
      denomination: "Mennonite Church USA",
      family: "Anabaptist",
      positionLabel: "Salvation expressed in continuing discipleship",
      summary: "The confession presents salvation as grace bringing repentance, faith, forgiveness, new life, and obedient discipleship without directly defining final apostasy.",
      answers: {
        "final-apostasy": "Whether a regenerate person can finally fall away is not specifically addressed in the cited Article 8 record.",
        assurance: "The source grounds hope in God’s grace and reconciliation through Christ; it does not provide a separate assurance formula here.",
        "serious-sin": "Sin brings bondage and death, while saved life is expressed in repentance and obedient discipleship; a post-conversion category is not separately defined.",
        restoration: "God’s grace brings repentance, forgiveness, reconciliation, and new life, but the cited article does not describe a distinct restoration process after apostasy.",
      },
      sources: [
        { title: "Confession of Faith in a Mennonite Perspective", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/who-are-mennonites/what-we-believe/confession-of-faith/", locator: "Articles 7–8 · Sin and Salvation" },
      ],
    },
    {
      denominationId: "cogic",
      denomination: "Church of God in Christ",
      family: "Pentecostal",
      positionLabel: "Salvation and holiness without a final-security formula",
      summary: "COGIC teaches conversion, justification, regeneration, sanctification, and holy living but the cited beliefs do not directly decide final apostasy.",
      answers: {
        "final-apostasy": "Eternal security or the possibility of final apostasy is not specifically addressed in the cited statements.",
        assurance: "A distinct ground or degree of personal assurance is not specifically addressed in the cited statements.",
        "serious-sin": "Believers are called to a holy and separated life through the indwelling Spirit; serious post-conversion sin is not separately classified here.",
        restoration: "Repentance and faith are central to cleansing from sin, but a specific restoration process for a fallen believer is not detailed in the cited statements.",
      },
      sources: [
        { title: "Statement of Faith", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/statement-of-faith/", locator: "Salvation and sanctification" },
        { title: "What We Believe", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/what-we-believe/", locator: "Salvation and the sanctifying work of the Spirit" },
      ],
    },
    {
      denominationId: "seventh-day-adventist",
      denomination: "Seventh-day Adventist Church",
      family: "Adventist",
      positionLabel: "Present assurance through abiding in Christ",
      summary: "Fundamental Belief 10 offers present assurance of salvation to those abiding in Christ but does not directly formulate unconditional final security.",
      answers: {
        "final-apostasy": "The cited belief does not specifically state that every regenerate person is unconditionally preserved or define final apostasy.",
        assurance: "Those abiding in Christ may have assurance of salvation now and in the judgment because of Christ and the Spirit’s saving work.",
        "serious-sin": "The Spirit delivers from the lordship of sin and renews believers into God’s image; the cited belief does not classify serious post-conversion sin.",
        restoration: "The Spirit awakens repentance and faith and renews believers, but a distinct restoration process after falling away is not specifically addressed.",
      },
      sources: [
        { title: "Fundamental Belief 10: The Experience of Salvation", publisher: "Seventh-day Adventist Church", url: "https://adventist.org/beliefs/official/experience-of-salvation", locator: "The Experience of Salvation" },
      ],
    },
    {
      denominationId: "coptic-orthodox",
      denomination: "Coptic Orthodox Church",
      family: "Oriental Orthodox",
      positionLabel: "Source does not decide final apostasy",
      summary: "The bounded Patriarchate source affirms baptismal regeneration, living faith with works, and eternal life but does not answer the detailed eternal-security questions.",
      answers: {
        "final-apostasy": "The possibility of final apostasy after regeneration is not specifically addressed in the cited faith outline.",
        assurance: "A specific doctrine of personal assurance is not addressed in the cited outline.",
        "serious-sin": "The source says living faith bears works but does not classify serious post-conversion sin.",
        restoration: "A process of restoration after serious sin is not specifically addressed in the cited outline.",
      },
      sources: [
        { title: "What Is the Coptic Orthodox Church?", publisher: "Coptic Orthodox Patriarchate", url: "https://copticorthodox.church/en/coptic-church/what-is-coc/", locator: "Baptismal grace, faith and works, and eternal life" },
      ],
    },
    {
      denominationId: "armenian-apostolic",
      denomination: "Armenian Apostolic Church",
      family: "Oriental Orthodox",
      positionLabel: "Source-bounded salvation account",
      summary: "The Mother See sources describe reconciliation, forgiveness, the Spirit’s grace, and the Church’s mission toward salvation without answering final-apostasy questions.",
      answers: {
        "final-apostasy": "Whether one who has received grace can finally fall away is not specifically addressed in the cited sources.",
        assurance: "A specific doctrine of personal assurance is not addressed in the cited sources.",
        "serious-sin": "Serious post-conversion sin is not specifically classified in the cited sources.",
        restoration: "The sources proclaim Christ’s reconciliation and forgiveness but do not describe a distinct restoration process after falling from grace.",
      },
      sources: [
        { title: "Armenian Apostolic Holy Church", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/Overview", locator: "The Church’s mission and salvation" },
        { title: "Divine Liturgy", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/holy-liturgy", locator: "Reconciliation, forgiveness, and the grace of the Holy Spirit" },
      ],
    },
  ],
  passages: [
    {
      reference: "John 10:27–29",
      category: "Preservation",
      studyPrompt: "What is promised about Christ’s sheep, and how is belonging to the flock identified?",
    },
    {
      reference: "Romans 8:28–39",
      category: "Preservation",
      studyPrompt: "Does Paul describe an unbreakable saving sequence, pastoral confidence, or both?",
    },
    {
      reference: "Philippians 1:6",
      category: "Preservation",
      studyPrompt: "Is the promise addressed to individuals, the congregation, or both?",
    },
    {
      reference: "Hebrews 6:4–12",
      category: "Warning",
      studyPrompt: "How should the experiences in verses 4–5 and the writer’s confidence in verse 9 be related?",
    },
    {
      reference: "Hebrews 10:26–39",
      category: "Warning",
      studyPrompt: "What kind of deliberate sin and shrinking back does the warning describe?",
    },
    {
      reference: "2 Peter 2:20–22",
      category: "Warning",
      studyPrompt: "What was escaped, and what does the return to corruption imply?",
    },
    {
      reference: "Luke 15:11–24",
      category: "Restoration",
      studyPrompt: "How do loss, repentance, the father’s initiative, and restoration relate?",
    },
    {
      reference: "James 5:19–20",
      category: "Restoration",
      studyPrompt: "What does bringing back a wandering believer accomplish?",
    },
  ],
  terms: [
    {
      term: "Eternal security",
      definition:
        "An umbrella term for the claim that a person who is truly saved will not finally be lost. Traditions differ over how this relates to perseverance and visible profession.",
    },
    {
      term: "Perseverance",
      definition:
        "Continuance in faith and holiness to the end. Reformed teaching joins the believer’s perseverance to God’s preserving action.",
    },
    {
      term: "Assurance",
      definition:
        "Confidence that one presently belongs to Christ and will receive final salvation. Its grounds and degree of certainty vary by tradition.",
    },
    {
      term: "Apostasy",
      definition:
        "A decisive repudiation or abandonment of professed Christian faith. Traditions disagree about whether a regenerate person can commit final apostasy.",
    },
    {
      term: "Mortal sin",
      definition:
        "In Catholic teaching, grave sin committed with full knowledge and deliberate consent that destroys charity and forfeits sanctifying grace.",
    },
  ],
  concordanceTerms: ["persevere", "endure", "fall away", "assurance", "apostasy"],
};

const scriptureSources = {
  pca: [{ title: "Westminster Confession of Faith", publisher: "PCA Administrative Committee", url: "https://www.pcaac.org/wp-content/uploads/2022/04/WCFScripureProofs2022.pdf", locator: "Chapter I · Of the Holy Scripture" }],
  sbc: [{ title: "Baptist Faith and Message 2000", publisher: "Southern Baptist Convention", url: "https://bfm.sbc.net/bfm2000/", locator: "Article I · The Scriptures" }],
  umc: [{ title: "Articles of Religion of the Methodist Church", publisher: "The United Methodist Church", url: "https://www.umc.org/content/articles-of-religion", locator: "Article V · Sufficiency of Holy Scripture" }, { title: "Theological Guidelines: Scripture", publisher: "The United Methodist Church", url: "https://www.umc.org/en/content/theological-guidelines-scripture", locator: "Book of Discipline 2020/2024 · Scripture" }],
  catholic: [{ title: "Dei Verbum", publisher: "The Holy See", url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_en.html", locator: "Paragraphs 9–10, 11–12, 21" }],
};

type ScriptureProfileMetadata = Pick<
  ComparisonPosition,
  "denominationId" | "denomination" | "family" | "sources"
>;

const baseScriptureProfiles: ScriptureProfileMetadata[] = [
  { denominationId: "pca", denomination: "Presbyterian Church in America", family: "Reformed", sources: scriptureSources.pca },
  { denominationId: "sbc", denomination: "Southern Baptist Convention", family: "Baptist", sources: scriptureSources.sbc },
  { denominationId: "umc", denomination: "The United Methodist Church", family: "Methodist", sources: scriptureSources.umc },
  { denominationId: "roman-catholic", denomination: "Roman Catholic Church", family: "Catholic", sources: scriptureSources.catholic },
];
function scripturePositions(
  profiles: ScriptureProfileMetadata[],
  labels: string[],
  summaries: string[],
  answers: Record<string, string>[],
): ComparisonPosition[] {
  if (
    profiles.length !== labels.length ||
    labels.length !== summaries.length ||
    labels.length !== answers.length
  ) {
    throw new Error("Scripture comparison position fields must have matching lengths.");
  }

  return profiles.map((profile, index) => ({
      ...profile,
      positionLabel: labels[index],
      summary: summaries[index],
      answers: answers[index],
    }));
}

const scriptureStudy: Pick<DoctrineKeyPoint, "passages" | "terms" | "concordanceTerms"> = {
  passages: [
    { reference: "2 Timothy 3:14–17", category: "Scripture", studyPrompt: "What claims does this passage make about Scripture’s origin and use?" },
    { reference: "2 Peter 1:16–21", category: "Scripture", studyPrompt: "How does the passage relate prophecy, human authors, and the Holy Spirit?" },
    { reference: "Acts 15:1–35", category: "Church", studyPrompt: "How do Scripture, apostolic testimony, and communal discernment interact?" },
    { reference: "Luke 24:25–35", category: "Interpretation", studyPrompt: "How does Jesus read the Scriptures in relation to himself?" },
    { reference: "1 Timothy 3:14–15", category: "Church", studyPrompt: "What role is assigned to the church in relation to truth?" },
    { reference: "Nehemiah 8:1–12", category: "Interpretation", studyPrompt: "What practices accompany public reading and understanding?" },
  ],
  terms: [
    { term: "Canon", definition: "The collection of writings a church receives as Holy Scripture." },
    { term: "Inspiration", definition: "The claim that Scripture is written under the action of the Holy Spirit; traditions explain its implications differently." },
    { term: "Tradition", definition: "Teaching, worship, and received practice handed down in the church; its doctrinal authority varies by tradition." },
    { term: "Magisterium", definition: "In Catholic usage, the living teaching office of bishops in communion with the Bishop of Rome." },
  ],
  concordanceTerms: ["scripture", "word of God", "tradition", "teach", "interpret"],
};

export const sourceOfAuthorityComparison: DoctrineKeyPoint = {
  id: "source-of-authority", doctrineId: "scripture-authority", title: "Source of authority", question: "How do Scripture, tradition, teaching offices, and confessions relate?", status: "draft", preparedAt: "July 28, 2026",
  commonGround: "Every cited source receives Scripture as authoritative in Christian faith and worship. The sources differ in how fully they address tradition, confessions, councils, and the church’s teaching ministry.",
  centralDifference: "The principal difference is whether Scripture is described as the sole or final norm, as primary within a wider pattern of communal discernment, or as belonging within apostolic Tradition and the Church’s received teaching life.",
  questions: [
    { id: "scripture-role", label: "Scripture’s role", prompt: "What authority does Scripture hold?" },
    { id: "tradition-role", label: "Tradition and confessions", prompt: "How are inherited teaching and confessions related to Scripture?" },
    { id: "teaching-role", label: "Teaching authority", prompt: "What authority is assigned to the church’s teachers?" },
  ],
  positions: [...scripturePositions(
    baseScriptureProfiles,
    ["Scripture as final rule", "Supreme standard", "Primary source and criterion", "One sacred deposit"],
    ["The Bible is the only infallible rule; the confession is a subordinate standard.", "Scripture is the supreme standard by which creeds and religious opinions are tried.", "Scripture is primary and the basic criterion, read with tradition, experience, and reason.", "Scripture and Tradition form one deposit, interpreted by the Church’s living teaching office."],
    [
      { "scripture-role": "The Bible is the only infallible rule of faith and practice.", "tradition-role": "The Westminster standards are subordinate summaries of Scripture.", "teaching-role": "Church councils may err; the Holy Spirit speaking in Scripture is the supreme judge." },
      { "scripture-role": "The Bible is the supreme standard for human conduct, creeds, and religious opinions.", "tradition-role": "The published statement calls creeds subject to Scripture; it does not make them a coequal source.", "teaching-role": "The Article I standard does not establish a binding teaching office alongside Scripture." },
      { "scripture-role": "Scripture is necessary and sufficient for salvation and the basic criterion for interpreting faith.", "tradition-role": "Tradition informs reading within the believing community, alongside experience and reason.", "teaching-role": "The cited guidelines describe communal reading and Spirit-guided inquiry, not a separate infallible office." },
      { "scripture-role": "Scripture is the inspired word of God and, with Tradition, the supreme rule of faith.", "tradition-role": "Sacred Tradition and Scripture flow from one divine wellspring and form one sacred deposit.", "teaching-role": "Authentic interpretation is entrusted to the living teaching office, which serves the word of God." },
    ],
  ), {
    denominationId: "eastern-orthodox",
    denomination: "Orthodox Church in America",
    family: "Eastern Orthodox",
    positionLabel: "Scripture within Holy Tradition",
    summary: "The Bible holds first place in Holy Tradition and is the main written source of divine doctrine; it is not isolated from the Church’s living Tradition.",
    answers: {
      "scripture-role": "The Bible is the main written source of divine doctrine and holds first place among the elements of Holy Tradition.",
      "tradition-role": "Holy Tradition is the Spirit-guided life of the Church; it is not limited to written documents, and its elements are organically linked.",
      "teaching-role": "The cited OCA exposition describes the Church’s living Tradition rather than a separate modern teaching-office formula.",
    },
    sources: [
      { title: "The Orthodox Faith: Tradition", publisher: "Orthodox Church in America", url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/sources-of-christian-doctrine/tradition", locator: "Sources of Christian Doctrine · Tradition" },
      { title: "The Orthodox Faith: Bible", publisher: "Orthodox Church in America", url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/sources-of-christian-doctrine/bible1", locator: "Sources of Christian Doctrine · Bible" },
    ],
  }, {
    denominationId: "episcopal-church",
    denomination: "The Episcopal Church",
    family: "Anglican",
    positionLabel: "Scripture in the Church’s living tradition",
    summary: "The Scriptures are the inspired Word of God and contain all things necessary to salvation; the Church receives and reads them in worship, creeds, and Anglican tradition.",
    answers: {
      "scripture-role": "The Holy Scriptures are the inspired Word of God and contain all things necessary to salvation.",
      "tradition-role": "The Apostles’ and Nicene Creeds state the Church’s basic faith, and Scripture is read through worship and the living tradition of Anglican Christianity.",
      "teaching-role": "The cited Outline of the Faith describes bishops as preserving the Church’s apostolic faith and unity; it does not claim that they are infallible.",
    },
    sources: [
      { title: "The Book of Common Prayer", publisher: "The Episcopal Church", url: "https://www.episcopalchurch.org/wp-content/uploads/2023/06/book_of_common_prayer.pdf", locator: "Outline of the Faith · The Holy Scriptures, the Creeds, and the Ministry" },
    ],
  }, {
    denominationId: "pcusa",
    denomination: "Presbyterian Church (USA)",
    family: "Reformed",
    positionLabel: "Scripture with subordinate confessions",
    summary: "Scripture is the authoritative witness to Jesus Christ and the rule of faith and life; the church’s confessions guide interpretation while remaining subordinate to Scripture.",
    answers: {
      "scripture-role": "Scripture is the authoritative witness to Jesus Christ and the rule of faith and life.",
      "tradition-role": "The Book of Confessions gathers historic witnesses that guide the church’s interpretation while remaining subordinate to Scripture.",
      "teaching-role": "The cited theology overview assigns the church a confessional and interpretive role; it does not identify an infallible teaching office.",
    },
    sources: [
      { title: "Theology", publisher: "Presbyterian Church (U.S.A.)", url: "https://centernet.pcusa.org/what-we-believe/theology/", locator: "The Church and its confessions" },
      { title: "Book of Confessions", publisher: "Presbyterian Church (U.S.A.)", url: "https://pcusa.org/confessions", locator: "Confessional standards and introductory materials" },
    ],
  }, {
    denominationId: "assemblies-of-god",
    denomination: "Assemblies of God",
    family: "Pentecostal",
    positionLabel: "Authoritative rule of faith and conduct",
    summary: "The Old and New Testaments are verbally inspired by God and provide the authoritative rule of faith and conduct.",
    answers: {
      "scripture-role": "The Scriptures are verbally inspired by God, reveal God’s will for salvation, and are the authoritative rule of faith and conduct.",
      "tradition-role": "The Statement of Fundamental Truths summarizes the fellowship’s doctrinal basis; the cited article does not assign tradition or confessions authority alongside Scripture.",
      "teaching-role": "A separate binding or infallible teaching office is not specifically addressed in the cited article.",
    },
    sources: [
      { title: "Statement of Fundamental Truths", publisher: "Assemblies of God (USA)", url: "https://ag.org/-/media/AGORG/Beliefs/Fundamental-Truths/Statement-of-Fundamental-Truths.pdf", locator: "Article 1 · The Scriptures Inspired" },
    ],
  }, {
    denominationId: "elca",
    denomination: "Evangelical Lutheran Church in America",
    family: "Lutheran",
    positionLabel: "Scripture as source and norm",
    summary: "The canonical Scriptures are the inspired Word of God and the authoritative source and norm of proclamation, faith, and life; creeds and Lutheran Confessions witness to the scriptural gospel.",
    answers: {
      "scripture-role": "The canonical Scriptures are the inspired Word of God and the authoritative source and norm of the church’s proclamation, faith, and life.",
      "tradition-role": "The ecumenical creeds and Lutheran Confessions are received as witnesses to the gospel disclosed in Scripture.",
      "teaching-role": "The Augsburg Confession assigns church authority to preaching the gospel, administering the sacraments, and guarding teaching; the cited sources do not identify an infallible teaching office.",
    },
    sources: [
      { title: "ELCA Constitutions, Bylaws, and Continuing Resolutions", publisher: "Evangelical Lutheran Church in America", url: "https://cdn.elca.org/cdn/wp-content/uploads/ELCAConstitutionsBylawsandContinuingResolutionsApr2026.pdf", locator: "Chapter 2 · Confession of Faith" },
      { title: "Sources of Authority According to the Lutheran Confessions", publisher: "Evangelical Lutheran Church in America", url: "https://learn.elca.org/jle/sources-of-authority-according-to-the-lutheran-confessions/", locator: "Scripture, creeds, and confessional writings" },
      { title: "Confessing Our Faith Together: The Unaltered Augsburg Confession", publisher: "Evangelical Lutheran Church in America", url: "https://resources.elca.org/wp-content/uploads/Confessing_Our_Faith_Together.pdf", locator: "Article XXVIII · Ecclesiastical Power" },
    ],
  }, {
    denominationId: "lcms",
    denomination: "Lutheran Church–Missouri Synod",
    family: "Lutheran",
    positionLabel: "Scripture as sole rule and norm",
    summary: "The Bible is God’s inspired, inerrant, and infallible Word and the sole rule and norm for doctrine; the Lutheran Confessions are authoritative because they faithfully expound Scripture.",
    answers: {
      "scripture-role": "The prophetic and apostolic Scriptures are the sole source, rule, and norm of Christian doctrine.",
      "tradition-role": "The Book of Concord is subscribed as a true exposition of Scripture, not as a second source alongside it.",
      "teaching-role": "Church teachers are bound to Scripture and the confessional exposition received by the Synod; a separate infallible teaching office is not affirmed.",
    },
    sources: [
      { title: "Statement of Scriptural and Confessional Principles", publisher: "The Lutheran Church—Missouri Synod", url: "https://www.lcms.org/about/beliefs/doctrine/statement-of-scriptural-and-confessional-principles", locator: "The Holy Scriptures and the Lutheran Confessions" },
      { title: "Brief Statement of LCMS Doctrinal Position", publisher: "The Lutheran Church—Missouri Synod", url: "https://www.lcms.org/about/beliefs/doctrine/brief-statement-of-lcms-doctrinal-position", locator: "Of the Holy Scriptures and the Symbols of the Lutheran Church" },
    ],
  }, {
    denominationId: "gmc",
    denomination: "Global Methodist Church",
    family: "Methodist",
    positionLabel: "Scripture as primary rule and authority",
    summary: "Holy Scripture is the primary rule and authority against which every other authority is measured; the church also receives historic creeds and classical Wesleyan standards.",
    answers: {
      "scripture-role": "Holy Scripture is the primary rule and authority for faith, morals, and service, and every other authority is measured against it.",
      "tradition-role": "The church receives the historic creeds, the Articles of Religion, the Confession of Faith, and other named Wesleyan standards.",
      "teaching-role": "The cited doctrinal standards govern the church’s teaching; they do not identify a separate infallible teaching office.",
    },
    sources: [
      { title: "Book of Doctrines and Discipline", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/books-of-doctrines---discipline", locator: "Doctrinal standards · Scripture, creeds, and Wesleyan witnesses" },
      { title: "Doctrinal Standards: The Articles of Religion and the Confession of Faith", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/doctrinal-standards-the-articles-of-religion-and-the-confession-of-faith", locator: "Articles V–VI and received doctrinal standards" },
    ],
  }, {
    denominationId: "ame",
    denomination: "African Methodist Episcopal Church",
    family: "Methodist",
    positionLabel: "Scriptural sufficiency",
    summary: "Holy Scripture contains all things necessary to salvation; nothing outside it may be required as an article of faith or as necessary for salvation.",
    answers: {
      "scripture-role": "Holy Scripture contains all things necessary to salvation, and required doctrine must be read in or proved from it.",
      "tradition-role": "The church publishes the Apostles’ Creed and Twenty-Five Articles of Religion; the cited source does not describe them as authorities equal to Scripture.",
      "teaching-role": "A distinct binding or infallible teaching office is not specifically addressed in the cited articles.",
    },
    sources: [
      { title: "Our Beliefs: Apostles’ Creed and Twenty-Five Articles of Religion", publisher: "African Methodist Episcopal Church", url: "https://www.ame-church.com/our-church/our-beliefs/", locator: "Articles V–VI · Scripture and the Old Testament" },
    ],
  }, {
    denominationId: "church-of-england",
    denomination: "Church of England",
    family: "Anglican",
    positionLabel: "Scriptural sufficiency with church authority",
    summary: "Scripture contains all things necessary to salvation; the Church receives the creeds and may order rites and decide controversies without teaching contrary to Scripture.",
    answers: {
      "scripture-role": "Holy Scripture contains all things necessary to salvation, and nothing else may be required as an article of faith or necessity of salvation.",
      "tradition-role": "The creeds are received because they may be proved from Scripture; traditions and ceremonies may vary and may be changed by lawful authority.",
      "teaching-role": "The Church may decree rites and decide controversies of faith, but it may not ordain anything contrary to Scripture; general councils may err.",
    },
    sources: [
      { title: "The Thirty-Nine Articles of Religion", publisher: "The Church of England", url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/articles-religion", locator: "Articles VI, VIII, XX, XXI, and XXXIV" },
    ],
  }, {
    denominationId: "acna",
    denomination: "Anglican Church in North America",
    family: "Anglican",
    positionLabel: "Scripture as final authority",
    summary: "The canonical Scriptures are the inspired Word of God, contain all things necessary for salvation, and are the final authority and unchangeable standard for Christian faith and life.",
    answers: {
      "scripture-role": "The canonical Scriptures are the inspired Word of God, contain all things necessary for salvation, and are the final authority and unchangeable standard.",
      "tradition-role": "ACNA receives the ecumenical creeds, the historic episcopate, the Thirty-Nine Articles, the 1662 Book of Common Prayer, and the Anglican Ordinal within its Fundamental Declarations.",
      "teaching-role": "Bishops, priests, and deacons serve the Church under Scripture and the received Anglican formularies; the cited declarations do not claim an infallible teaching office.",
    },
    sources: [
      { title: "Beliefs and Fundamental Declarations", publisher: "Anglican Church in North America", url: "https://anglicanchurch.net/about/", locator: "Fundamental Declarations of the Province" },
      { title: "Fundamental Declarations of the Province", publisher: "Anglican Church in North America", url: "https://bcp2019.anglicanchurch.net/wp-content/uploads/2021/02/tr1213Fundamental-Declarations-of-the-Province.pdf", locator: "Holy Scripture and received Anglican formularies" },
    ],
  }, {
    denominationId: "abcusa",
    denomination: "American Baptist Churches USA",
    family: "Baptist",
    positionLabel: "Final written authority",
    summary: "The Old and New Testaments are the divinely inspired Word of God and final written authority, read under the Spirit’s guidance in the community of faith without a universally binding human creed.",
    answers: {
      "scripture-role": "The Old and New Testaments are the divinely inspired Word of God, the final written authority, and trustworthy for faith and practice.",
      "tradition-role": "American Baptists decline to make a human confession or creed binding on every Christian.",
      "teaching-role": "Scripture is studied under the Holy Spirit’s guidance within the community of faith; the cited identity statement does not establish a universal binding teaching office.",
    },
    sources: [
      { title: "We Are American Baptists: Identity Statement", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/wp-content/uploads/2012/06/standing_rules07.pdf", locator: "Standing Rules addendum · A Biblical People" },
      { title: "10 Facts You Should Know About American Baptists", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/10facts/", locator: "Biblical authority, local churches, and freedom" },
    ],
  }, {
    denominationId: "mennonite-usa",
    denomination: "Mennonite Church USA",
    family: "Anabaptist",
    positionLabel: "Scripture discerned in community",
    summary: "The Bible is the essential book of the Church and the reliable standard for faith and life, interpreted under the Holy Spirit’s guidance with Jesus Christ at the center.",
    answers: {
      "scripture-role": "The Bible is the essential book of the Church and the fully reliable and trustworthy standard for Christian faith and life.",
      "tradition-role": "The Confession of Faith presents a shared Mennonite perspective; the cited article does not make tradition an authority alongside Scripture.",
      "teaching-role": "The community of faith discerns Scripture under the Holy Spirit’s guidance with Jesus Christ at the center; no separate infallible office is specified.",
    },
    sources: [
      { title: "Confession of Faith in a Mennonite Perspective", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/who-are-mennonites/what-we-believe/confession-of-faith/", locator: "Article 4 · Scripture" },
      { title: "Committed to the Scriptures", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/signposts-committed-to-the-scriptures-2/", locator: "Communal, Spirit-guided interpretation centered on Christ" },
    ],
  }, {
    denominationId: "cogic",
    denomination: "Church of God in Christ",
    family: "Pentecostal",
    positionLabel: "Sole authority in all matters",
    summary: "The Bible is the inspired and only infallible written Word of God and the sole authority in all matters.",
    answers: {
      "scripture-role": "The Bible is the inspired and only infallible written Word of God and the sole authority in all matters.",
      "tradition-role": "The cited beliefs state that no doctrine can be true or essential unless it is grounded in Scripture; they do not assign coequal authority to tradition or a confession.",
      "teaching-role": "A distinct binding or infallible teaching office is not specifically addressed in the cited statements.",
    },
    sources: [
      { title: "Statement of Faith", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/statement-of-faith/", locator: "The Bible" },
      { title: "What We Believe", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/what-we-believe/", locator: "The Bible and doctrinal authority" },
    ],
  }, {
    denominationId: "seventh-day-adventist",
    denomination: "Seventh-day Adventist Church",
    family: "Adventist",
    positionLabel: "Supreme and infallible revelation",
    summary: "The Old and New Testaments are the written Word of God and the supreme, authoritative, and infallible revelation of God’s will.",
    answers: {
      "scripture-role": "Scripture is the supreme, authoritative, and infallible revelation of God’s will and contains the knowledge necessary for salvation.",
      "tradition-role": "The 28 Fundamental Beliefs summarize the church’s teaching; Fundamental Belief 1 does not assign tradition or the statement authority alongside Scripture.",
      "teaching-role": "A distinct binding or infallible teaching office is not specifically addressed in the cited belief.",
    },
    sources: [
      { title: "The 28 Fundamental Beliefs", publisher: "Seventh-day Adventist Church", url: "https://adventist.org/en/beliefs", locator: "Fundamental Belief 1 · Holy Scriptures" },
    ],
  }, {
    denominationId: "coptic-orthodox",
    denomination: "Coptic Orthodox Church",
    family: "Oriental Orthodox",
    positionLabel: "Scripture and apostolic Tradition",
    summary: "The Old and New Testaments are inspired and inerrant Holy Scripture; Holy Tradition preserves the apostolic faith and is a source of the Church’s teaching.",
    answers: {
      "scripture-role": "The Old and New Testaments are inspired and inerrant Holy Scripture.",
      "tradition-role": "Holy Tradition is a source of the Church’s teaching, preserving the apostolic faith; the Church confesses the Nicene Creed and receives the first three ecumenical councils.",
      "teaching-role": "The cited overview refers to the Church’s apostolic hierarchy, but it does not specifically define the scope or infallibility of a teaching office.",
    },
    sources: [
      { title: "What Is the Coptic Orthodox Church?", publisher: "Coptic Orthodox Patriarchate", url: "https://copticorthodox.church/en/coptic-church/what-is-coc/", locator: "Holy Scripture, Holy Tradition, creed, councils, and apostolic identity" },
    ],
  }, {
    denominationId: "armenian-apostolic",
    denomination: "Armenian Apostolic Church",
    family: "Oriental Orthodox",
    positionLabel: "Source-bounded apostolic faith",
    summary: "The cited sources present Scripture in the Divine Liturgy, the creed, the first three ecumenical councils, and faith handed down through apostles and holy fathers without supplying a complete authority formula.",
    answers: {
      "scripture-role": "The Divine Liturgy proclaims the Old Testament, apostolic epistles, and Gospel as words through which God addresses the gathered Church.",
      "tradition-role": "The Church preserves the Orthodox faith handed down through the apostles and holy fathers and receives the faith of Nicaea, Constantinople, and Ephesus.",
      "teaching-role": "The Catholicos, bishops, priests, and deacons exercise ordered ministries, but the cited sources do not specifically define the scope or infallibility of doctrinal teaching authority.",
    },
    sources: [
      { title: "Armenian Apostolic Holy Church", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/Overview", locator: "Apostolic faith, ecumenical councils, and ordered ministry" },
      { title: "Divine Liturgy", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/holy-liturgy", locator: "Scripture readings and the creed in the Divine Liturgy" },
    ],
  }], ...scriptureStudy,
};

export const inspirationInerrancyComparison: DoctrineKeyPoint = {
  id: "inspiration-inerrancy", doctrineId: "scripture-authority", title: "Inspiration & truthfulness", question: "What does it mean to call Scripture inspired and truthful?", status: "draft", preparedAt: "July 28, 2026",
  commonGround: "Every cited source receives Scripture as authoritative or as a means through which God addresses the Church. Not every source uses a technical formula for inspiration, infallibility, or inerrancy.",
  centralDifference: "The sources range from explicit claims of comprehensive inerrancy or infallibility, through formulations centered on Scripture’s saving sufficiency and normative authority, to source-bounded records that do not specifically define Scripture’s truthfulness.",
  questions: [{ id: "inspiration", label: "Inspiration", prompt: "How does the standard describe Scripture’s origin?" }, { id: "truth", label: "Truthfulness", prompt: "What does it affirm about Scripture’s truth?" }, { id: "reading", label: "Reading responsibly", prompt: "What qualifications does it give for interpretation?" }],
  positions: [...scripturePositions(
    baseScriptureProfiles,
    ["God-breathed Word", "Totally true and trustworthy", "Spirit-received rule", "Inspired word in human words"],
    ["The confession calls Scripture the Word of God written and its authority wholly from God.", "The confession calls the Bible divinely inspired and totally true and trustworthy.", "UMC standards receive Scripture through the Holy Spirit as true rule and guide.", "Dei Verbum confesses divine inspiration, human authorship, and saving truth without error."],
    [
      { inspiration: "Scripture’s authority depends wholly upon God, its author, and the confession describes it as the Word of God written.", truth: "The confession speaks of Scripture’s infallible truth and divine authority.", reading: "The infallible rule of interpretation is Scripture itself, with clearer passages used to explain less clear ones." },
      { inspiration: "The Holy Bible was written by people divinely inspired and is God’s revelation.", truth: "All Scripture is totally true and trustworthy.", reading: "Scripture is the standard by which creeds and opinions are tried; Christ is its focus." },
      { inspiration: "Scripture is received through the Holy Spirit as true rule and guide.", truth: "The cited standards call Scripture necessary and sufficient for salvation but do not provide a comprehensive inerrancy formula.", reading: "Read it in the believing community, attending to context, scholarship, and the Holy Spirit." },
      { inspiration: "God acted in and through human authors under the Holy Spirit.", truth: "Scripture teaches faithfully and without error the truth God wished written for salvation.", reading: "Attend to literary forms, the unity of Scripture, living Tradition, and the judgment of the Church." },
    ],
  ), {
    denominationId: "eastern-orthodox",
    denomination: "Orthodox Church in America",
    family: "Eastern Orthodox",
    positionLabel: "Divine inspiration in human words",
    summary: "God inspired the Bible’s human authors by the Holy Spirit, so their genuinely human words together may be called the Word of God.",
    answers: {
      inspiration: "God inspired the Bible’s writing by the Holy Spirit; inspired people wrote words that remain truly their own human words.",
      truth: "The source calls the Bible God’s written self-revelation and the Word of God; it does not specifically state a comprehensive inerrancy formula.",
      reading: "Every part is interpreted in the Church in the light of Jesus Christ, the living Word, because the Scriptures lead to and are fulfilled in him.",
    },
    sources: [
      { title: "The Orthodox Faith: Bible", publisher: "Orthodox Church in America", url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/sources-of-christian-doctrine/bible1", locator: "Sources of Christian Doctrine · Bible" },
    ],
  }, {
    denominationId: "episcopal-church",
    denomination: "The Episcopal Church",
    family: "Anglican",
    positionLabel: "Inspired Word sufficient for salvation",
    summary: "The Book of Common Prayer calls the Holy Scriptures the inspired Word of God and says they contain all things necessary to salvation.",
    answers: {
      inspiration: "The Holy Scriptures are identified as the inspired Word of God.",
      truth: "The cited Outline of the Faith affirms Scripture’s saving sufficiency but does not specifically provide an inerrancy formula.",
      reading: "The source presents Scripture within the Church’s worship, creeds, and teaching life; it does not set out a detailed interpretive method in this section.",
    },
    sources: [
      { title: "The Book of Common Prayer", publisher: "The Episcopal Church", url: "https://www.episcopalchurch.org/wp-content/uploads/2023/06/book_of_common_prayer.pdf", locator: "Outline of the Faith · The Holy Scriptures" },
    ],
  }, {
    denominationId: "pcusa",
    denomination: "Presbyterian Church (USA)",
    family: "Reformed",
    positionLabel: "Authoritative witness to Jesus Christ",
    summary: "The cited PCUSA sources describe Scripture as the authoritative witness to Jesus Christ and the rule of faith and life without supplying one denomination-wide inerrancy formula.",
    answers: {
      inspiration: "The cited sources identify Scripture as the authoritative witness to Jesus Christ; a more specific account of inspiration is not established by this bounded record.",
      truth: "A comprehensive denomination-wide claim of inerrancy is not specifically addressed in the cited overview and confessional framework.",
      reading: "The church reads Scripture through a confessional family whose witnesses guide interpretation while remaining subordinate to Scripture.",
    },
    sources: [
      { title: "Theology", publisher: "Presbyterian Church (U.S.A.)", url: "https://centernet.pcusa.org/what-we-believe/theology/", locator: "Scripture and the Church’s confessions" },
      { title: "Book of Confessions", publisher: "Presbyterian Church (U.S.A.)", url: "https://pcusa.org/confessions", locator: "Confessional standards and introductory materials" },
    ],
  }, {
    denominationId: "assemblies-of-god",
    denomination: "Assemblies of God",
    family: "Pentecostal",
    positionLabel: "Verbally inspired and infallible",
    summary: "The Old and New Testaments are verbally inspired by God and are the infallible, authoritative rule of faith and conduct.",
    answers: {
      inspiration: "Both Testaments are verbally inspired by God and are God’s revelation to humanity.",
      truth: "The statement calls Scripture the infallible, authoritative rule of faith and conduct.",
      reading: "The statement calls the Bible the all-sufficient rule and says its own doctrinal wording is not inspired; it does not provide a fuller interpretive method in Article 1.",
    },
    sources: [
      { title: "Statement of Fundamental Truths", publisher: "Assemblies of God (USA)", url: "https://ag.org/-/media/AGORG/Beliefs/Fundamental-Truths/Statement-of-Fundamental-Truths.pdf", locator: "Preamble and Article 1 · The Scriptures Inspired" },
    ],
  }, {
    denominationId: "elca",
    denomination: "Evangelical Lutheran Church in America",
    family: "Lutheran",
    positionLabel: "Inspired source and norm",
    summary: "The canonical Scriptures are the inspired Word of God and the authoritative source and norm of the church’s proclamation, faith, and life.",
    answers: {
      inspiration: "The ELCA constitution identifies the canonical Scriptures as the inspired Word of God.",
      truth: "The cited constitutional standard affirms Scripture’s normative authority but does not state a comprehensive inerrancy formula.",
      reading: "The ecumenical creeds and Lutheran Confessions witness to the gospel disclosed in Scripture and guide the church’s confession.",
    },
    sources: [
      { title: "ELCA Constitutions, Bylaws, and Continuing Resolutions", publisher: "Evangelical Lutheran Church in America", url: "https://cdn.elca.org/cdn/wp-content/uploads/ELCAConstitutionsBylawsandContinuingResolutionsApr2026.pdf", locator: "Chapter 2 · Confession of Faith" },
      { title: "Sources of Authority According to the Lutheran Confessions", publisher: "Evangelical Lutheran Church in America", url: "https://learn.elca.org/jle/sources-of-authority-according-to-the-lutheran-confessions/", locator: "Scripture as source and norm" },
    ],
  }, {
    denominationId: "lcms",
    denomination: "Lutheran Church–Missouri Synod",
    family: "Lutheran",
    positionLabel: "Inspired and inerrant in every part",
    summary: "The LCMS receives Scripture as God’s inspired and inerrant Word, without errors or contradictions in its parts and words.",
    answers: {
      inspiration: "The Scriptures are the inspired Word of God, not merely authoritative because of antiquity, human authorship, or later church recognition.",
      truth: "Because Scripture is God’s Word, it contains no errors or contradictions and is in all its parts and words the infallible truth.",
      reading: "The statement centers interpretation in Christ and the gospel, recognizes literary and historical context, and rejects methods governed by naturalistic assumptions that override the canonical text.",
    },
    sources: [
      { title: "Statement of Scriptural and Confessional Principles", publisher: "The Lutheran Church—Missouri Synod", url: "https://www.lcms.org/about/beliefs/doctrine/statement-of-scriptural-and-confessional-principles", locator: "Holy Scripture · Authority, infallibility, unity, and historical interpretation" },
    ],
  }, {
    denominationId: "gmc",
    denomination: "Global Methodist Church",
    family: "Methodist",
    positionLabel: "Spirit-received true rule and guide",
    summary: "The Global Methodist standards receive Scripture through the Holy Spirit as the true rule and guide for faith and practice and as sufficient for salvation.",
    answers: {
      inspiration: "The cited standards receive Scripture through the Holy Spirit as the true rule and guide for faith and practice.",
      truth: "The Articles affirm Scripture’s saving sufficiency and governing authority but do not state a comprehensive inerrancy formula.",
      reading: "Scripture is the primary authority against which other authorities are measured and is read within the church’s received creeds and Wesleyan doctrinal standards.",
    },
    sources: [
      { title: "Book of Doctrines and Discipline", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/books-of-doctrines---discipline", locator: "Doctrinal standards · Holy Scripture" },
      { title: "Doctrinal Standards: The Articles of Religion and the Confession of Faith", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/doctrinal-standards-the-articles-of-religion-and-the-confession-of-faith", locator: "Articles V–VI · Scripture and the Old Testament" },
    ],
  }, {
    denominationId: "ame",
    denomination: "African Methodist Episcopal Church",
    family: "Methodist",
    positionLabel: "Scripture sufficient for salvation",
    summary: "The AME Articles receive Holy Scripture as containing all things necessary to salvation and bar requiring unscriptural teaching as necessary belief.",
    answers: {
      inspiration: "A specific mechanism or theory of inspiration is not specifically addressed in the cited Articles V–VI.",
      truth: "The Articles affirm Scripture’s saving sufficiency but do not state a comprehensive inerrancy formula.",
      reading: "Nothing may be required as an article of faith or as necessary to salvation unless it is read in Scripture or may be proved from it.",
    },
    sources: [
      { title: "Our Beliefs: Apostles’ Creed and Twenty-Five Articles of Religion", publisher: "African Methodist Episcopal Church", url: "https://www.ame-church.com/our-church/our-beliefs/", locator: "Articles V–VI · Scripture and the Old Testament" },
    ],
  }, {
    denominationId: "church-of-england",
    denomination: "Church of England",
    family: "Anglican",
    positionLabel: "Scripture sufficient for salvation",
    summary: "The Thirty-Nine Articles describe Scripture as containing all things necessary to salvation without supplying a separate technical inerrancy formula.",
    answers: {
      inspiration: "A specific account of inspiration’s mechanism is not specifically addressed in the cited Article VI.",
      truth: "Article VI affirms Scripture’s saving sufficiency; it does not state a comprehensive inerrancy formula.",
      reading: "Doctrine required for salvation must be read in Scripture or proved from it, and the creeds are received because their teaching may be proved by Scripture.",
    },
    sources: [
      { title: "The Thirty-Nine Articles of Religion", publisher: "The Church of England", url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/articles-religion", locator: "Articles VI and VIII · Scripture and the creeds" },
    ],
  }, {
    denominationId: "acna",
    denomination: "Anglican Church in North America",
    family: "Anglican",
    positionLabel: "Inspired and unchangeable standard",
    summary: "ACNA receives the canonical Scriptures as the inspired Word of God, sufficient for salvation, and the final authority and unchangeable standard for faith and life.",
    answers: {
      inspiration: "The canonical Scriptures of the Old and New Testaments are the inspired Word of God.",
      truth: "The Fundamental Declarations call Scripture the final authority and unchangeable standard; they do not separately define inerrancy in the cited declaration.",
      reading: "Scripture is received in continuity with the undivided Church’s creeds and the Anglican formularies named in the Fundamental Declarations.",
    },
    sources: [
      { title: "Fundamental Declarations of the Province", publisher: "Anglican Church in North America", url: "https://bcp2019.anglicanchurch.net/wp-content/uploads/2021/02/tr1213Fundamental-Declarations-of-the-Province.pdf", locator: "Holy Scripture and received Anglican formularies" },
      { title: "Beliefs and Fundamental Declarations", publisher: "Anglican Church in North America", url: "https://anglicanchurch.net/about/", locator: "Fundamental Declarations of the Province" },
    ],
  }, {
    denominationId: "abcusa",
    denomination: "American Baptist Churches USA",
    family: "Baptist",
    positionLabel: "Inspired and trustworthy written authority",
    summary: "The identity statement calls the Old and New Testaments the divinely inspired Word of God, trustworthy for faith and practice, and the final written authority.",
    answers: {
      inspiration: "The Old and New Testaments are identified as the divinely inspired Word of God.",
      truth: "The statement calls Scripture trustworthy for faith and practice; it does not add a comprehensive inerrancy formula.",
      reading: "American Baptists study Scripture under the Holy Spirit’s guidance within the community of faith.",
    },
    sources: [
      { title: "We Are American Baptists: Identity Statement", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/wp-content/uploads/2012/06/standing_rules07.pdf", locator: "Standing Rules addendum · A Biblical People" },
      { title: "10 Facts You Should Know About American Baptists", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/10facts/", locator: "Biblical authority and freedom" },
    ],
  }, {
    denominationId: "mennonite-usa",
    denomination: "Mennonite Church USA",
    family: "Anabaptist",
    positionLabel: "Inspired, reliable, and Christ-centered",
    summary: "The confession receives Scripture as inspired by God through the Holy Spirit and as the reliable and trustworthy standard for Christian faith and life.",
    answers: {
      inspiration: "The confession says all Scripture is inspired by God through the Holy Spirit for instruction in salvation and training in righteousness.",
      truth: "The Bible is the fully reliable and trustworthy standard for Christian faith and life.",
      reading: "The community interprets Scripture under the Holy Spirit’s guidance with Jesus Christ at the center and in conversation with other believers.",
    },
    sources: [
      { title: "Confession of Faith in a Mennonite Perspective", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/who-are-mennonites/what-we-believe/confession-of-faith/", locator: "Article 4 · Scripture" },
      { title: "Committed to the Scriptures", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/signposts-committed-to-the-scriptures-2/", locator: "Christ-centered communal interpretation" },
    ],
  }, {
    denominationId: "cogic",
    denomination: "Church of God in Christ",
    family: "Pentecostal",
    positionLabel: "Inspired and only infallible written Word",
    summary: "COGIC identifies the Bible as the inspired and only infallible written Word of God and the sole authority in all matters.",
    answers: {
      inspiration: "The Bible is the inspired written Word of God.",
      truth: "It is the only infallible written Word of God, and no doctrine can be true or essential unless grounded in Scripture.",
      reading: "A specific interpretive method is not specifically addressed in the cited statements.",
    },
    sources: [
      { title: "Statement of Faith", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/statement-of-faith/", locator: "The Bible" },
      { title: "What We Believe", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/what-we-believe/", locator: "The Bible and doctrinal authority" },
    ],
  }, {
    denominationId: "seventh-day-adventist",
    denomination: "Seventh-day Adventist Church",
    family: "Adventist",
    positionLabel: "Divinely inspired and infallible",
    summary: "The Old and New Testaments are the written Word of God, given by divine inspiration, and are the supreme, authoritative, and infallible revelation of God’s will.",
    answers: {
      inspiration: "Holy people spoke and wrote as moved by the Holy Spirit, and God committed through them the knowledge necessary for salvation.",
      truth: "Scripture is the supreme, authoritative, and infallible revelation of God’s will.",
      reading: "The belief identifies Scripture as the standard of character, test of experience, definitive revealer of doctrine, and trustworthy record of God’s acts in history.",
    },
    sources: [
      { title: "The 28 Fundamental Beliefs", publisher: "Seventh-day Adventist Church", url: "https://adventist.org/en/beliefs", locator: "Fundamental Belief 1 · Holy Scriptures" },
    ],
  }, {
    denominationId: "coptic-orthodox",
    denomination: "Coptic Orthodox Church",
    family: "Oriental Orthodox",
    positionLabel: "Inspired and inerrant Scripture",
    summary: "The Coptic Orthodox Patriarchate’s published faith outline calls the Old and New Testaments inspired and inerrant Holy Scripture.",
    answers: {
      inspiration: "The Old and New Testaments are identified as inspired Holy Scripture.",
      truth: "The source calls Holy Scripture inerrant but does not provide a more detailed definition in the cited outline.",
      reading: "A specific interpretive method is not specifically addressed in the cited faith outline.",
    },
    sources: [
      { title: "What Is the Coptic Orthodox Church?", publisher: "Coptic Orthodox Patriarchate", url: "https://copticorthodox.church/en/coptic-church/what-is-coc/", locator: "Articles of Our Faith · Holy Scripture" },
    ],
  }, {
    denominationId: "armenian-apostolic",
    denomination: "Armenian Apostolic Church",
    family: "Oriental Orthodox",
    positionLabel: "Source-bounded liturgical proclamation",
    summary: "The cited Mother See source presents the Old Testament, apostolic epistles, and Gospel as the Holy Book through which God speaks in the Divine Liturgy, without defining inspiration or inerrancy.",
    answers: {
      inspiration: "A specific account of inspiration is not specifically addressed in the cited source.",
      truth: "A specific infallibility or inerrancy claim is not specifically addressed in the cited source.",
      reading: "Scripture is proclaimed liturgically as the Holy Book: Old Testament readings, apostolic epistles, and the Gospel through which God speaks to the gathered Church.",
    },
    sources: [
      { title: "Divine Liturgy", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/holy-liturgy", locator: "Midday readings · Old Testament, apostolic epistles, and Gospel" },
    ],
  }], ...scriptureStudy,
};

export const canonComparison: DoctrineKeyPoint = {
  id: "canon", doctrineId: "scripture-authority", title: "The canon", question: "Which books belong to Scripture, and how is the canon known?", status: "draft", preparedAt: "July 28, 2026",
  commonGround: "The cited sources consistently refer to Old and New Testament Scripture, but they vary greatly in whether they enumerate books, discuss additional writings, or explain how the canon is recognized.",
  centralDifference: "Some standards enumerate a Protestant collection and reject or limit other writings, Catholic and Orthodox sources receive broader Old Testament collections, and many bounded sources name only the Old and New Testaments without supporting a more detailed canon claim.",
  questions: [{ id: "books", label: "Books received", prompt: "What collection does the standard receive as Scripture?" }, { id: "apocrypha", label: "Other writings", prompt: "How does it treat books outside that collection?" }, { id: "canon-known", label: "Canon recognized", prompt: "How is the canon’s authority or recognition described?" }],
  positions: [...scripturePositions(
    baseScriptureProfiles,
    ["Protestant canon", "Holy Bible named, not enumerated", "Thirty-nine and twenty-seven", "Catholic canon received in Tradition"],
    ["WCF I enumerates the Old and New Testament books received as Scripture.", "The BF&M calls the Holy Bible God’s revelation but Article I does not enumerate its books.", "UMC guidance identifies 39 Old Testament and 27 New Testament books as canonical.", "Dei Verbum receives the Old and New Testaments in their entirety as sacred and canonical."],
    [
      { books: "WCF I.2 lists the Old and New Testament books as Holy Scripture.", apocrypha: "WCF I.3 says the books commonly called Apocrypha are not inspired Scripture and have no authority in the church.", "canon-known": "The church is moved to esteem Scripture, but assurance of its truth rests on the Holy Spirit’s inward work." },
      { books: "Article I calls the Holy Bible God’s revelation and perfect treasure of divine instruction.", apocrypha: "The cited BF&M Article I does not give a specific treatment of books outside its stated Bible.", "canon-known": "The cited Article I does not set out a process for recognizing the canon." },
      { books: "The UMC guideline identifies 39 Old Testament and 27 New Testament books as canonical.", apocrypha: "The cited Article V names the canonical books; this record does not infer a fuller UMC position on other writings.", "canon-known": "The guideline says the Bible was formally acknowledged as canon by historic ecumenical councils." },
      { books: "Dei Verbum receives the Old and New Testaments, with all their parts, as sacred and canonical.", apocrypha: "This comparison does not label Catholic Old Testament books by the Protestant category ‘Apocrypha’; the cited constitution receives its canon as Scripture.", "canon-known": "Dei Verbum says the Church knows the full canon through sacred Tradition." },
    ],
  ), {
    denominationId: "eastern-orthodox",
    denomination: "Orthodox Church in America",
    family: "Eastern Orthodox",
    positionLabel: "Old and New Testaments with broader Old Testament",
    summary: "The OCA source describes Old and New Testament Scripture and numbers the books often called Apocrypha among the genuine books of the Old Testament.",
    answers: {
      books: "The source describes the Old Testament’s Law, history, wisdom, and prophetic books and the New Testament’s Gospels, Acts, apostolic letters, and Revelation.",
      apocrypha: "The Orthodox Church numbers the so-called apocryphal books among the genuine books of the Old Testament rather than placing them outside Scripture.",
      "canon-known": "The source presents this collection as the Bible received in the Orthodox Church and as the main written source of doctrine; it does not set out a separate canon-recognition process.",
    },
    sources: [
      { title: "The Orthodox Faith: Bible", publisher: "Orthodox Church in America", url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/sources-of-christian-doctrine/bible1", locator: "Sources of Christian Doctrine · Old and New Testaments" },
    ],
  }, {
    denominationId: "episcopal-church",
    denomination: "The Episcopal Church",
    family: "Anglican",
    positionLabel: "Old and New Testament books",
    summary: "The Book of Common Prayer’s Outline of the Faith identifies Holy Scripture as the books of the Old and New Testaments without enumerating the collection in that section.",
    answers: {
      books: "The cited Outline identifies the books of the Old and New Testaments as Holy Scripture but does not enumerate them.",
      apocrypha: "The treatment of other writings is not specifically addressed in the cited Outline of the Faith.",
      "canon-known": "A process for recognizing the canon is not specifically addressed in the cited Outline.",
    },
    sources: [
      { title: "The Book of Common Prayer", publisher: "The Episcopal Church", url: "https://www.episcopalchurch.org/wp-content/uploads/2023/06/book_of_common_prayer.pdf", locator: "Outline of the Faith · The Holy Scriptures" },
    ],
  }, {
    denominationId: "pcusa",
    denomination: "Presbyterian Church (USA)",
    family: "Reformed",
    positionLabel: "Canonical Old and New Testaments",
    summary: "The PCUSA constitutional and confessional framework receives the Scriptures of the Old and New Testaments as the authoritative witness to Jesus Christ without supplying one new denomination-wide book list.",
    answers: {
      books: "The cited framework receives the canonical Scriptures of the Old and New Testaments; this record does not infer a more detailed list beyond what the sources state.",
      apocrypha: "A single denomination-wide treatment of books outside that collection is not specifically established by the cited overview and confessional family.",
      "canon-known": "The church receives Scripture through its constitutional and confessional tradition; the cited overview does not set out a distinct canon-recognition process.",
    },
    sources: [
      { title: "Theology", publisher: "Presbyterian Church (U.S.A.)", url: "https://centernet.pcusa.org/what-we-believe/theology/", locator: "Scripture and the Church’s confessions" },
      { title: "Book of Confessions", publisher: "Presbyterian Church (U.S.A.)", url: "https://pcusa.org/confessions", locator: "Confessional standards and introductory materials" },
    ],
  }, {
    denominationId: "assemblies-of-god",
    denomination: "Assemblies of God",
    family: "Pentecostal",
    positionLabel: "Old and New Testaments named",
    summary: "The Statement of Fundamental Truths identifies both the Old and New Testaments as Scripture but does not enumerate their books.",
    answers: {
      books: "Article 1 identifies the Old and New Testaments as the inspired Scriptures without listing individual books.",
      apocrypha: "Books outside the stated Old and New Testaments are not specifically addressed in the cited article.",
      "canon-known": "A process for recognizing the canon is not specifically addressed in the cited statement.",
    },
    sources: [
      { title: "Statement of Fundamental Truths", publisher: "Assemblies of God (USA)", url: "https://ag.org/-/media/AGORG/Beliefs/Fundamental-Truths/Statement-of-Fundamental-Truths.pdf", locator: "Article 1 · The Scriptures Inspired" },
    ],
  }, {
    denominationId: "elca",
    denomination: "Evangelical Lutheran Church in America",
    family: "Lutheran",
    positionLabel: "Canonical Old and New Testaments",
    summary: "The ELCA constitution receives the canonical Scriptures of the Old and New Testaments as the inspired Word of God and authoritative source and norm.",
    answers: {
      books: "The constitutional confession names the canonical Scriptures of the Old and New Testaments but does not enumerate individual books in the cited section.",
      apocrypha: "A specific treatment of other writings is not provided in the cited constitutional section.",
      "canon-known": "The constitution receives the canon as the church’s authoritative source and norm; it does not describe a historical recognition process in the cited section.",
    },
    sources: [
      { title: "ELCA Constitutions, Bylaws, and Continuing Resolutions", publisher: "Evangelical Lutheran Church in America", url: "https://cdn.elca.org/cdn/wp-content/uploads/ELCAConstitutionsBylawsandContinuingResolutionsApr2026.pdf", locator: "Chapter 2 · Confession of Faith" },
    ],
  }, {
    denominationId: "lcms",
    denomination: "Lutheran Church–Missouri Synod",
    family: "Lutheran",
    positionLabel: "The canonical prophetic and apostolic Word",
    summary: "The LCMS statement identifies the canonical Word as the authoritative Word for the Church and refuses to place precanonical sources or extracanonical materials above it.",
    answers: {
      books: "The source receives the canonical prophetic and apostolic Scriptures as God’s authoritative Word but does not enumerate each book in the cited statement.",
      apocrypha: "Precanonical sources, forms, and traditions may aid study but are not the authoritative canonical Word; extracanonical sources may not be used to overturn the canonical text.",
      "canon-known": "The statement grounds authority in Scripture’s character as God’s inspired Word, not merely in antiquity, human authorship, or the Church’s declaration.",
    },
    sources: [
      { title: "Statement of Scriptural and Confessional Principles", publisher: "The Lutheran Church—Missouri Synod", url: "https://www.lcms.org/about/beliefs/doctrine/statement-of-scriptural-and-confessional-principles", locator: "Authority of Scripture and The Canonical Text of Scripture" },
    ],
  }, {
    denominationId: "gmc",
    denomination: "Global Methodist Church",
    family: "Methodist",
    positionLabel: "Canonical Old and New Testament books",
    summary: "The Global Methodist doctrinal standards receive the named canonical books of the Old Testament and all commonly received New Testament books.",
    answers: {
      books: "The Articles name the canonical Old Testament books and receive all the books of the New Testament as commonly received.",
      apocrypha: "The cited Global Methodist standards do not specifically describe the status or use of other writings.",
      "canon-known": "The Articles describe the canonical books as those whose authority was never in doubt in the Church; they do not provide a further historical process.",
    },
    sources: [
      { title: "Doctrinal Standards: The Articles of Religion and the Confession of Faith", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/doctrinal-standards-the-articles-of-religion-and-the-confession-of-faith", locator: "Article V · Sufficiency of the Holy Scriptures for Salvation" },
      { title: "Book of Doctrines and Discipline", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/books-of-doctrines---discipline", locator: "Doctrinal standards · Articles V–VI" },
    ],
  }, {
    denominationId: "ame",
    denomination: "African Methodist Episcopal Church",
    family: "Methodist",
    positionLabel: "Named Old Testament and received New Testament",
    summary: "The AME Articles name the canonical Old Testament books and receive all commonly received New Testament books as canonical.",
    answers: {
      books: "Article V lists the canonical Old Testament books and receives all New Testament books as commonly received.",
      apocrypha: "The cited AME article does not specifically discuss books outside its stated collection.",
      "canon-known": "The article describes the canonical books as those whose authority was never in doubt in the Church; it does not set out a further recognition process.",
    },
    sources: [
      { title: "Our Beliefs: Apostles’ Creed and Twenty-Five Articles of Religion", publisher: "African Methodist Episcopal Church", url: "https://www.ame-church.com/our-church/our-beliefs/", locator: "Article V · Sufficiency of the Holy Scriptures for Salvation" },
    ],
  }, {
    denominationId: "church-of-england",
    denomination: "Church of England",
    family: "Anglican",
    positionLabel: "Canonical books with other books for instruction",
    summary: "Article VI names the canonical books and distinguishes other books the Church reads for life and manners but not to establish doctrine.",
    answers: {
      books: "Article VI lists the canonical Old Testament books and receives all commonly received New Testament books.",
      apocrypha: "It lists other books that the Church reads for example of life and instruction of manners but does not use to establish doctrine.",
      "canon-known": "The article describes the canonical books as those whose authority was never in doubt in the Church; it does not give a fuller historical process.",
    },
    sources: [
      { title: "The Thirty-Nine Articles of Religion", publisher: "The Church of England", url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/articles-religion", locator: "Article VI · Sufficiency of the Holy Scriptures for Salvation" },
    ],
  }, {
    denominationId: "acna",
    denomination: "Anglican Church in North America",
    family: "Anglican",
    positionLabel: "Canonical Old and New Testaments",
    summary: "ACNA’s Fundamental Declarations confess the canonical books of the Old and New Testaments as the inspired Word of God without enumerating them in that declaration.",
    answers: {
      books: "The Fundamental Declarations receive the canonical books of the Old and New Testaments but do not list them individually.",
      apocrypha: "The status of other writings is not specifically addressed in the cited Fundamental Declarations.",
      "canon-known": "The declaration confesses the collection as canonical and receives the Thirty-Nine Articles, but it does not set out a canon-recognition process.",
    },
    sources: [
      { title: "Fundamental Declarations of the Province", publisher: "Anglican Church in North America", url: "https://bcp2019.anglicanchurch.net/wp-content/uploads/2021/02/tr1213Fundamental-Declarations-of-the-Province.pdf", locator: "Declaration 1 · Canonical books of the Old and New Testaments" },
    ],
  }, {
    denominationId: "abcusa",
    denomination: "American Baptist Churches USA",
    family: "Baptist",
    positionLabel: "Old and New Testaments named",
    summary: "The American Baptist identity statement names the Old and New Testaments as the divinely inspired Word of God and final written authority without enumerating books.",
    answers: {
      books: "The statement receives the Old and New Testaments but does not enumerate their individual books.",
      apocrypha: "Books outside the stated Old and New Testaments are not specifically addressed in the cited identity statement.",
      "canon-known": "A process for recognizing the canon is not specifically addressed in the cited sources.",
    },
    sources: [
      { title: "We Are American Baptists: Identity Statement", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/wp-content/uploads/2012/06/standing_rules07.pdf", locator: "Standing Rules addendum · A Biblical People" },
      { title: "10 Facts You Should Know About American Baptists", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/10facts/", locator: "Biblical authority and freedom" },
    ],
  }, {
    denominationId: "mennonite-usa",
    denomination: "Mennonite Church USA",
    family: "Anabaptist",
    positionLabel: "The Bible as the Church’s essential book",
    summary: "The confession receives the Bible as the essential book of the Church and trustworthy standard for faith and life without enumerating the canon in the cited article.",
    answers: {
      books: "The cited Article 4 receives the Bible as Scripture but does not enumerate its individual books in this record.",
      apocrypha: "A specific treatment of books outside the received Bible is not provided in the cited article.",
      "canon-known": "A historical process for recognizing the canon is not specifically addressed in the cited sources.",
    },
    sources: [
      { title: "Confession of Faith in a Mennonite Perspective", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/who-are-mennonites/what-we-believe/confession-of-faith/", locator: "Article 4 · Scripture" },
      { title: "Committed to the Scriptures", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/signposts-committed-to-the-scriptures-2/", locator: "The Bible as the essential book of the Church" },
    ],
  }, {
    denominationId: "cogic",
    denomination: "Church of God in Christ",
    family: "Pentecostal",
    positionLabel: "The Bible named, not enumerated",
    summary: "COGIC’s official statements identify the Bible as the inspired and only infallible written Word of God without listing its individual books.",
    answers: {
      books: "The cited statements receive the Bible as God’s written Word but do not enumerate the collection.",
      apocrypha: "Books outside the stated Bible are not specifically addressed in the cited statements.",
      "canon-known": "A process for recognizing the canon is not specifically addressed in the cited statements.",
    },
    sources: [
      { title: "Statement of Faith", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/statement-of-faith/", locator: "The Bible" },
      { title: "What We Believe", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/what-we-believe/", locator: "The Bible and doctrinal authority" },
    ],
  }, {
    denominationId: "seventh-day-adventist",
    denomination: "Seventh-day Adventist Church",
    family: "Adventist",
    positionLabel: "Old and New Testaments named",
    summary: "Fundamental Belief 1 receives the Old and New Testaments as the written Word of God without enumerating their books.",
    answers: {
      books: "The belief names the Old and New Testaments but does not list their individual books.",
      apocrypha: "Books outside the stated Old and New Testaments are not specifically addressed in Fundamental Belief 1.",
      "canon-known": "A process for recognizing the canon is not specifically addressed in the cited belief.",
    },
    sources: [
      { title: "The 28 Fundamental Beliefs", publisher: "Seventh-day Adventist Church", url: "https://adventist.org/en/beliefs", locator: "Fundamental Belief 1 · Holy Scriptures" },
    ],
  }, {
    denominationId: "coptic-orthodox",
    denomination: "Coptic Orthodox Church",
    family: "Oriental Orthodox",
    positionLabel: "Old and New Testaments named",
    summary: "The Coptic Orthodox Patriarchate’s faith outline identifies the Old and New Testaments as inspired and inerrant Holy Scripture without enumerating their books.",
    answers: {
      books: "The source receives the Old and New Testaments as Holy Scripture but does not list individual books.",
      apocrypha: "A specific treatment of other writings is not provided in the cited faith outline.",
      "canon-known": "A process for recognizing the canon is not specifically addressed in the cited faith outline.",
    },
    sources: [
      { title: "What Is the Coptic Orthodox Church?", publisher: "Coptic Orthodox Patriarchate", url: "https://copticorthodox.church/en/coptic-church/what-is-coc/", locator: "Articles of Our Faith · Holy Scripture" },
    ],
  }, {
    denominationId: "armenian-apostolic",
    denomination: "Armenian Apostolic Church",
    family: "Oriental Orthodox",
    positionLabel: "Canon not established by the bounded source",
    summary: "The cited Mother See source describes liturgical readings from the Old Testament, apostolic epistles, and Gospel but does not establish a complete canon list or recognition account.",
    answers: {
      books: "The source names Old Testament readings, apostolic epistles, and the Gospel in the Divine Liturgy; a complete collection is not specifically addressed.",
      apocrypha: "The status of other writings is not specifically addressed in the cited source.",
      "canon-known": "A process for recognizing the canon is not specifically addressed in the cited source.",
    },
    sources: [
      { title: "Divine Liturgy", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/holy-liturgy", locator: "Midday readings · Old Testament, apostolic epistles, and Gospel" },
    ],
  }], ...scriptureStudy,
};

export const interpretiveAuthorityComparison: DoctrineKeyPoint = {
  id: "interpretive-authority", doctrineId: "scripture-authority", title: "Interpretive authority", question: "Who may give a binding interpretation of Scripture?", status: "draft", preparedAt: "July 28, 2026",
  commonGround: "The cited sources place Scripture’s reading within the life of the Church or community of faith, though several bounded statements do not describe a formal process for resolving disputed interpretations.",
  centralDifference: "Some standards name Scripture as the sole or final norm while giving confessions and church teachers subordinate roles; Catholic teaching assigns authentic interpretation to the Magisterium, Orthodox sources locate reading within Holy Tradition, and several sources do not specifically identify a universal binding office.",
  questions: [{ id: "final-norm", label: "Final norm", prompt: "What is the final norm for interpretation?" }, { id: "church-role", label: "Church’s role", prompt: "What role does the church have in reading Scripture?" }, { id: "binding-office", label: "Binding office", prompt: "Does the cited standard identify a binding interpretive office?" }],
  positions: [...scripturePositions(
    baseScriptureProfiles,
    ["Scripture interprets Scripture", "Scripture judges opinions", "Communal, Spirit-guided reading", "Living teaching office"],
    ["WCF I makes Scripture itself the infallible rule of interpretation.", "The BF&M makes Scripture the supreme standard for religious opinions.", "UMC guidance describes communal reading informed by tradition and inquiry.", "Dei Verbum entrusts authentic interpretation to the Church’s living teaching office."],
    [
      { "final-norm": "The infallible rule of interpretation of Scripture is Scripture itself.", "church-role": "Synods and councils may help determine controversies but may err and are not the rule of faith.", "binding-office": "The cited confession does not identify an infallible church teaching office; it names the Holy Spirit speaking in Scripture as supreme judge." },
      { "final-norm": "Scripture is the supreme standard by which religious opinions are tried.", "church-role": "The cited Article I does not give a detailed adjudication procedure for disputed interpretations.", "binding-office": "No universal binding interpretive office is specified in the cited Article I." },
      { "final-norm": "Scripture is the basic criterion by which interpretations of faith are measured.", "church-role": "Scripture is read within the believing community, informed by tradition, scholarship, experience, and reason.", "binding-office": "The cited guidelines do not identify a universal binding interpretive office comparable to the Catholic Magisterium." },
      { "final-norm": "Scripture, read with sacred Tradition, belongs to the one deposit of the word of God.", "church-role": "The Church guards and interprets the word under the Holy Spirit.", "binding-office": "Authentic interpretation of the written or handed-on word is entrusted exclusively to the living teaching office of the Church." },
    ],
  ), {
    denominationId: "eastern-orthodox",
    denomination: "Orthodox Church in America",
    family: "Eastern Orthodox",
    positionLabel: "Scripture interpreted within Holy Tradition",
    summary: "The Bible holds first place in Holy Tradition and is interpreted in the Church’s Spirit-guided life, especially in the light of Jesus Christ.",
    answers: {
      "final-norm": "The cited source does not isolate a single authority from Holy Tradition; it gives the Bible first place as the main written source of divine doctrine.",
      "church-role": "The Church receives Scripture within Holy Tradition and interprets every part in the light of Christ, worship, councils, fathers, saints, and the whole life of the Church.",
      "binding-office": "The cited OCA exposition does not specifically identify a separate universal office or formulate its decisions as an infallible interpretive mechanism.",
    },
    sources: [
      { title: "The Orthodox Faith: Bible", publisher: "Orthodox Church in America", url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/sources-of-christian-doctrine/bible1", locator: "Sources of Christian Doctrine · Bible" },
      { title: "The Orthodox Faith: Tradition", publisher: "Orthodox Church in America", url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/sources-of-christian-doctrine/tradition", locator: "Sources of Christian Doctrine · Tradition" },
    ],
  }, {
    denominationId: "episcopal-church",
    denomination: "The Episcopal Church",
    family: "Anglican",
    positionLabel: "Scripture read in worship and tradition",
    summary: "The Book of Common Prayer receives Scripture as the inspired Word sufficient for salvation and places its reading within worship, creeds, and the Church’s ordered ministry.",
    answers: {
      "final-norm": "The cited Outline affirms Scripture’s saving sufficiency but does not give a detailed rule for adjudicating every disputed interpretation.",
      "church-role": "The Church reads Scripture through common prayer, the historic creeds, teaching, and the living tradition of Anglican Christianity.",
      "binding-office": "Bishops preserve apostolic faith and unity in the cited Outline, but it does not identify them as an infallible universal interpretive office.",
    },
    sources: [
      { title: "The Book of Common Prayer", publisher: "The Episcopal Church", url: "https://www.episcopalchurch.org/wp-content/uploads/2023/06/book_of_common_prayer.pdf", locator: "Outline of the Faith · The Holy Scriptures, the Creeds, and the Ministry" },
    ],
  }, {
    denominationId: "pcusa",
    denomination: "Presbyterian Church (USA)",
    family: "Reformed",
    positionLabel: "Scripture with confessional guidance",
    summary: "Scripture is the rule of faith and life, while the church’s confessions guide interpretation as subordinate, mutually illuminating witnesses.",
    answers: {
      "final-norm": "Scripture is the authoritative witness to Jesus Christ and the rule of faith and life.",
      "church-role": "The church interprets through its confessional family, whose witnesses guide and correct one another while remaining subordinate to Scripture.",
      "binding-office": "The cited theology and confessional sources do not identify a universal infallible interpretive office.",
    },
    sources: [
      { title: "Theology", publisher: "Presbyterian Church (U.S.A.)", url: "https://centernet.pcusa.org/what-we-believe/theology/", locator: "The Church and its confessions" },
      { title: "Book of Confessions", publisher: "Presbyterian Church (U.S.A.)", url: "https://pcusa.org/confessions", locator: "Confessional standards and introductory materials" },
    ],
  }, {
    denominationId: "assemblies-of-god",
    denomination: "Assemblies of God",
    family: "Pentecostal",
    positionLabel: "Scripture as authoritative rule",
    summary: "The Bible is the all-sufficient, infallible, and authoritative rule of faith and conduct; the fellowship’s statement is expressly not itself inspired.",
    answers: {
      "final-norm": "The Old and New Testament Scriptures are the infallible, authoritative rule of faith and conduct.",
      "church-role": "The Statement of Fundamental Truths provides a shared basis of fellowship while disclaiming inspiration for its own wording.",
      "binding-office": "A universal binding interpretive office is not specifically addressed in the cited statement.",
    },
    sources: [
      { title: "Statement of Fundamental Truths", publisher: "Assemblies of God (USA)", url: "https://ag.org/-/media/AGORG/Beliefs/Fundamental-Truths/Statement-of-Fundamental-Truths.pdf", locator: "Preamble and Article 1 · The Scriptures Inspired" },
    ],
  }, {
    denominationId: "elca",
    denomination: "Evangelical Lutheran Church in America",
    family: "Lutheran",
    positionLabel: "Scripture as source and norm",
    summary: "Scripture is the authoritative source and norm of proclamation, faith, and life, read with the ecumenical creeds and Lutheran Confessions as witnesses to the gospel.",
    answers: {
      "final-norm": "The canonical Scriptures are the authoritative source and norm of the church’s proclamation, faith, and life.",
      "church-role": "The church confesses and interprets through preaching, sacrament, the ecumenical creeds, and the Lutheran Confessions as witnesses to the scriptural gospel.",
      "binding-office": "The cited sources assign ecclesiastical authority to gospel ministry and guarding teaching but do not identify an infallible universal interpretive office.",
    },
    sources: [
      { title: "ELCA Constitutions, Bylaws, and Continuing Resolutions", publisher: "Evangelical Lutheran Church in America", url: "https://cdn.elca.org/cdn/wp-content/uploads/ELCAConstitutionsBylawsandContinuingResolutionsApr2026.pdf", locator: "Chapter 2 · Confession of Faith" },
      { title: "Confessing Our Faith Together: The Unaltered Augsburg Confession", publisher: "Evangelical Lutheran Church in America", url: "https://resources.elca.org/wp-content/uploads/Confessing_Our_Faith_Together.pdf", locator: "Article XXVIII · Ecclesiastical Power" },
    ],
  }, {
    denominationId: "lcms",
    denomination: "Lutheran Church–Missouri Synod",
    family: "Lutheran",
    positionLabel: "Scripture as sole rule and norm",
    summary: "The canonical Scripture is the sole rule and norm, with the Lutheran Confessions received as a true exposition that binds teachers because it agrees with Scripture.",
    answers: {
      "final-norm": "Holy Scripture is the only judge, rule, norm, and touchstone by which doctrine is evaluated.",
      "church-role": "Church teachers interpret the canonical text with Christ and the gospel at the center, attending to literary and historical context without allowing external assumptions to overrule Scripture.",
      "binding-office": "The Synod adopts doctrinal statements and requires confessional subscription, but the cited source grounds their authority in agreement with Scripture rather than an infallible office.",
    },
    sources: [
      { title: "Statement of Scriptural and Confessional Principles", publisher: "The Lutheran Church—Missouri Synod", url: "https://www.lcms.org/about/beliefs/doctrine/statement-of-scriptural-and-confessional-principles", locator: "Authority, interpretation, and confessional subscription" },
    ],
  }, {
    denominationId: "gmc",
    denomination: "Global Methodist Church",
    family: "Methodist",
    positionLabel: "Scripture measures every authority",
    summary: "Holy Scripture is the primary rule and authority against which every other authority is measured, read with the church’s creeds and Wesleyan standards.",
    answers: {
      "final-norm": "Scripture is the primary rule and authority for faith, morals, and service, and every other authority is measured against it.",
      "church-role": "The church receives historic creeds and Wesleyan doctrinal standards as guides within its scriptural confession.",
      "binding-office": "The cited doctrinal standards do not identify a separate infallible universal interpretive office.",
    },
    sources: [
      { title: "Book of Doctrines and Discipline", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/books-of-doctrines---discipline", locator: "Doctrinal standards · Scripture and received witnesses" },
      { title: "Doctrinal Standards: The Articles of Religion and the Confession of Faith", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/doctrinal-standards-the-articles-of-religion-and-the-confession-of-faith", locator: "Articles V–VI and received doctrinal standards" },
    ],
  }, {
    denominationId: "ame",
    denomination: "African Methodist Episcopal Church",
    family: "Methodist",
    positionLabel: "Required doctrine proved from Scripture",
    summary: "The AME Articles make Scripture sufficient for salvation and require necessary doctrine to be read in or proved from it.",
    answers: {
      "final-norm": "Nothing may be required as an article of faith or necessity of salvation unless it is read in Scripture or proved from it.",
      "church-role": "The cited Articles describe the visible Church as the congregation where God’s Word is preached and the sacraments administered.",
      "binding-office": "A universal binding interpretive office is not specifically addressed in the cited Articles.",
    },
    sources: [
      { title: "Our Beliefs: Apostles’ Creed and Twenty-Five Articles of Religion", publisher: "African Methodist Episcopal Church", url: "https://www.ame-church.com/our-church/our-beliefs/", locator: "Articles V and XIII · Scripture and the Church" },
    ],
  }, {
    denominationId: "church-of-england",
    denomination: "Church of England",
    family: "Anglican",
    positionLabel: "Church authority bounded by Scripture",
    summary: "The Church may decide controversies of faith and order rites, but it may not teach contrary to Scripture, and general councils may err.",
    answers: {
      "final-norm": "The Church may not ordain anything contrary to God’s written Word or require one passage to contradict another.",
      "church-role": "The Church has authority in controversies of faith and may decree rites and ceremonies within scriptural bounds.",
      "binding-office": "The Articles recognize lawful church and conciliar authority but state that general councils may err; they do not identify an infallible universal office.",
    },
    sources: [
      { title: "The Thirty-Nine Articles of Religion", publisher: "The Church of England", url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/articles-religion", locator: "Articles XX–XXI · Authority of the Church and General Councils" },
    ],
  }, {
    denominationId: "acna",
    denomination: "Anglican Church in North America",
    family: "Anglican",
    positionLabel: "Scripture as final authority",
    summary: "The canonical Scriptures are the final authority and unchangeable standard, received with the creeds, councils, episcopate, and Anglican formularies named in the Fundamental Declarations.",
    answers: {
      "final-norm": "The canonical Scriptures are the final authority and unchangeable standard for Christian faith and life.",
      "church-role": "The church receives the historic creeds, qualified conciliar teaching, episcopate, Book of Common Prayer, Ordinal, and Thirty-Nine Articles under Scripture.",
      "binding-office": "The cited declarations affirm episcopal and conciliar authority but do not identify an infallible universal interpretive office.",
    },
    sources: [
      { title: "Fundamental Declarations of the Province", publisher: "Anglican Church in North America", url: "https://bcp2019.anglicanchurch.net/wp-content/uploads/2021/02/tr1213Fundamental-Declarations-of-the-Province.pdf", locator: "Declarations 1 and 3–7" },
    ],
  }, {
    denominationId: "abcusa",
    denomination: "American Baptist Churches USA",
    family: "Baptist",
    positionLabel: "Final written authority in a free community",
    summary: "Scripture is the final written authority, studied under the Spirit in the community of faith without a binding human creed for every Christian.",
    answers: {
      "final-norm": "The Old and New Testaments are the final written authority and trustworthy for faith and practice.",
      "church-role": "American Baptists study Scripture under the Holy Spirit’s guidance within the community of faith while preserving soul freedom and local-church responsibility.",
      "binding-office": "The cited identity statement declines to make a human creed binding on every Christian and does not establish a universal interpretive office.",
    },
    sources: [
      { title: "We Are American Baptists: Identity Statement", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/wp-content/uploads/2012/06/standing_rules07.pdf", locator: "Standing Rules addendum · A Biblical People" },
      { title: "10 Facts You Should Know About American Baptists", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/10facts/", locator: "Biblical authority, soul freedom, and congregational life" },
    ],
  }, {
    denominationId: "mennonite-usa",
    denomination: "Mennonite Church USA",
    family: "Anabaptist",
    positionLabel: "Spirit-guided communal discernment",
    summary: "The Bible is the trustworthy standard for faith and life, interpreted by the community under the Holy Spirit with Jesus Christ at the center.",
    answers: {
      "final-norm": "The Bible is the fully reliable and trustworthy standard for Christian faith and life.",
      "church-role": "The community reads and discerns Scripture under the Holy Spirit’s guidance, centered on Jesus Christ and tested in faithful discipleship.",
      "binding-office": "A separate universal infallible interpretive office is not specified in the cited confession.",
    },
    sources: [
      { title: "Confession of Faith in a Mennonite Perspective", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/who-are-mennonites/what-we-believe/confession-of-faith/", locator: "Article 4 · Scripture" },
      { title: "Committed to the Scriptures", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/signposts-committed-to-the-scriptures-2/", locator: "Communal, Spirit-guided interpretation centered on Christ" },
    ],
  }, {
    denominationId: "cogic",
    denomination: "Church of God in Christ",
    family: "Pentecostal",
    positionLabel: "Scripture as sole authority",
    summary: "The Bible is the sole authority in all matters, and doctrine must be grounded in Scripture.",
    answers: {
      "final-norm": "The Bible is the inspired and only infallible written Word of God and the sole authority in all matters.",
      "church-role": "The Church serves as God’s agency for truth and spiritual blessing, but the cited statements do not set out a detailed communal interpretive process.",
      "binding-office": "A universal binding interpretive office is not specifically addressed in the cited statements.",
    },
    sources: [
      { title: "Statement of Faith", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/statement-of-faith/", locator: "The Bible" },
      { title: "What We Believe", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/what-we-believe/", locator: "The Bible and the Church" },
    ],
  }, {
    denominationId: "seventh-day-adventist",
    denomination: "Seventh-day Adventist Church",
    family: "Adventist",
    positionLabel: "Scripture as supreme standard",
    summary: "Scripture is the supreme, authoritative, and infallible revelation of God’s will and the standard by which teaching and experience are tested.",
    answers: {
      "final-norm": "Scripture is the supreme, authoritative, and infallible revelation and the definitive revealer of doctrine.",
      "church-role": "The Church teaches and tests character, experience, and doctrine by Scripture; Fundamental Belief 1 does not give a detailed adjudication process.",
      "binding-office": "A universal binding interpretive office is not specifically addressed in the cited belief.",
    },
    sources: [
      { title: "The 28 Fundamental Beliefs", publisher: "Seventh-day Adventist Church", url: "https://adventist.org/en/beliefs", locator: "Fundamental Belief 1 · Holy Scriptures" },
    ],
  }, {
    denominationId: "coptic-orthodox",
    denomination: "Coptic Orthodox Church",
    family: "Oriental Orthodox",
    positionLabel: "Scripture within apostolic Tradition",
    summary: "The source receives inspired Scripture, Holy Tradition, the Nicene Creed, the first three ecumenical councils, and an apostolic hierarchy without defining one isolated final norm.",
    answers: {
      "final-norm": "The cited outline presents Scripture and Holy Tradition as sources of the Church’s teaching rather than identifying Scripture alone as an isolated norm.",
      "church-role": "The Church preserves apostolic faith through Scripture, Tradition, creed, councils, worship, and hierarchy.",
      "binding-office": "The source names an apostolic hierarchy but does not specifically define the scope or infallibility of a universal interpretive office.",
    },
    sources: [
      { title: "What Is the Coptic Orthodox Church?", publisher: "Coptic Orthodox Patriarchate", url: "https://copticorthodox.church/en/coptic-church/what-is-coc/", locator: "Holy Scripture, Holy Tradition, creed, councils, and apostolic identity" },
    ],
  }, {
    denominationId: "armenian-apostolic",
    denomination: "Armenian Apostolic Church",
    family: "Oriental Orthodox",
    positionLabel: "Source-bounded apostolic and liturgical reading",
    summary: "The cited sources place Scripture, creed, apostolic faith, and ordered ministry together in the Church’s liturgical life but do not provide a complete interpretive-authority formula.",
    answers: {
      "final-norm": "A single final norm for disputed interpretation is not specifically defined in the cited Mother See sources.",
      "church-role": "The Divine Liturgy proclaims Scripture as God’s address, recites the creed, and situates reading within the apostolic faith handed down through the Church.",
      "binding-office": "The Catholicos, bishops, priests, and deacons exercise ordered ministries, but the cited sources do not define the scope or infallibility of doctrinal interpretation.",
    },
    sources: [
      { title: "Armenian Apostolic Holy Church", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/Overview", locator: "Apostolic faith and ordered ministry" },
      { title: "Divine Liturgy", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/holy-liturgy", locator: "Midday readings and confession of faith" },
    ],
  }], ...scriptureStudy,
};

export const justificationComparison: DoctrineKeyPoint = {
  id: "justification", doctrineId: "salvation", title: "Justification", question: "How is a sinner made or declared righteous before God?", status: "draft", preparedAt: "July 28, 2026",
  commonGround: "The cited sources attribute salvation, forgiveness, and right relation with God to divine grace through Jesus Christ rather than human achievement, though several bounded sources do not define justification as a distinct doctrinal act.",
  centralDifference: "Some standards describe justification chiefly as pardon and a forensic accounting of righteousness, others join forgiveness with inward renewal or sacramental incorporation, and several sources support only a broader account of salvation without a separate justification formula.",
  questions: [{ id: "meaning", label: "Justification", prompt: "How is justification described?" }, { id: "received", label: "Receiving grace", prompt: "How is this grace received?" }, { id: "fruit", label: "New life", prompt: "How are works and renewal related?" }],
  positions: [
    { denominationId: "pca", denomination: "Presbyterian Church in America", family: "Reformed", positionLabel: "Pardon and imputed righteousness", summary: "God freely pardons sin and accepts believers as righteous solely for Christ’s righteousness imputed and received by faith.", answers: { meaning: "Justification is God’s act of freely pardoning sin and accepting a person as righteous.", received: "It rests on Christ’s obedience and satisfaction, imputed and received by faith alone.", fruit: "Faith is never alone in the justified person, but works do not justify before God." }, sources: [{ title: "Westminster Confession of Faith", publisher: "PCA Administrative Committee", url: "https://www.pcaac.org/wp-content/uploads/2022/04/WCFScripureProofs2022.pdf", locator: "Chapter XI · Of Justification" }] },
    { denominationId: "sbc", denomination: "Southern Baptist Convention", family: "Baptist", positionLabel: "Gracious acquittal", summary: "Justification is God’s gracious and full acquittal of repentant believers through Christ.", answers: { meaning: "It is God’s gracious and full acquittal, on principles of his righteousness, of sinners who repent and believe.", received: "The statement connects it with repentance and faith in Jesus Christ.", fruit: "It brings the believer into peace and favor with God; sanctification is a distinct, continuing experience." }, sources: [{ title: "Baptist Faith and Message 2000", publisher: "Southern Baptist Convention", url: "https://bfm.sbc.net/bfm2000/", locator: "Article IV · Salvation" }] },
    { denominationId: "umc", denomination: "The United Methodist Church", family: "Methodist", positionLabel: "Accounted righteous by faith", summary: "God accounts believers righteous through faith in Christ, while good works follow as fruit of faith.", answers: { meaning: "People are accounted righteous before God only for the merit of Christ, by faith, not for their own works or deservings.", received: "Justifying faith is faith and trust in Christ’s merit, by which sinners are justified before God.", fruit: "Good works follow after justification and spring out necessarily from a true and lively faith." }, sources: [{ title: "Articles of Religion of the Methodist Church", publisher: "The United Methodist Church", url: "https://www.umc.org/content/articles-of-religion", locator: "Articles IX–X · Justification and good works" }] },
    { denominationId: "roman-catholic", denomination: "Roman Catholic Church", family: "Catholic", positionLabel: "Forgiveness and interior renewal", summary: "Justification is forgiveness of sins together with sanctification and renewal of the inner person, granted through baptismal faith and grace.", answers: { meaning: "Justification is not only remission of sins but also sanctification and renewal of the inner person.", received: "It is merited by Christ and granted through Baptism, the sacrament of faith; grace precedes and elicits free response.", fruit: "Sanctifying grace heals and renews; works done in grace are related to growth in grace and charity." }, sources: [{ title: "Catechism of the Catholic Church", publisher: "The Holy See", url: "https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_three/article_2.html", locator: "Paragraphs 1987–2029 · Grace and justification" }, { title: "The Grace of Baptism", publisher: "The Holy See", url: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_1/vii_the_grace_of_baptism.html", locator: "Paragraphs 1262–1274" }] },
    { denominationId: "eastern-orthodox", denomination: "Orthodox Church in America", family: "Eastern Orthodox", positionLabel: "Salvation as restored communion and theosis", summary: "The OCA source describes salvation as deliverance from sin and death, restored communion with God, and participation in divine life without isolating a separate forensic justification formula.", answers: { meaning: "A distinct definition of justification is not specifically provided in the cited source; salvation is described as reconciliation, restored communion, and theosis.", received: "Christ saves humanity through his saving work, and participation is by divine grace; the cited source does not give a separate reception formula for justification.", fruit: "Salvation culminates in union with God by grace and transformation into divine likeness." }, sources: [{ title: "The Symbol of Faith: Ascension", publisher: "Orthodox Church in America", url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/ascension", locator: "Salvation in Christ and participation in divine life" }] },
    { denominationId: "episcopal-church", denomination: "The Episcopal Church", family: "Anglican", positionLabel: "Reconciliation and new life in Christ", summary: "The Outline of the Faith describes Christ’s reconciliation of humanity to God and grace drawing people into new life through faith and baptism without separately defining justification.", answers: { meaning: "A distinct doctrinal definition of justification is not specifically given in the cited Outline; redemption is reconciliation and liberation from sin through Christ.", received: "Grace draws people into Christ’s new life through faith, Baptism, worship, and discipleship.", fruit: "The reconciled life is lived in the Church through worship, discipleship, and growth by the Holy Spirit." }, sources: [{ title: "The Book of Common Prayer", publisher: "The Episcopal Church", url: "https://www.episcopalchurch.org/wp-content/uploads/2023/06/book_of_common_prayer.pdf", locator: "Outline of the Faith · Sin and Redemption" }] },
    { denominationId: "pcusa", denomination: "Presbyterian Church (USA)", family: "Reformed", positionLabel: "Salvation by grace with grateful obedience", summary: "The cited PCUSA sources present salvation as God’s gracious gift in Christ, with the Spirit uniting believers to Christ and calling forth gratitude and service.", answers: { meaning: "The overview speaks of salvation by grace and includes justification within its confessional framework but does not impose one expanded formula from the full confessional family here.", received: "Salvation is God’s gift in Jesus Christ, not a human achievement; the Spirit unites believers to Christ.", fruit: "Obedience is grateful response rather than a means of earning salvation and takes shape in discipleship and service." }, sources: [{ title: "Theology", publisher: "Presbyterian Church (U.S.A.)", url: "https://centernet.pcusa.org/what-we-believe/theology/", locator: "Justification, election, and gratitude" }, { title: "Book of Confessions", publisher: "Presbyterian Church (U.S.A.)", url: "https://pcusa.org/confessions", locator: "The Church’s confessional family" }] },
    { denominationId: "assemblies-of-god", denomination: "Assemblies of God", family: "Pentecostal", positionLabel: "Justified by grace through faith", summary: "Repentance and faith in Christ bring regeneration and justification by grace, followed by a life of sanctification in the Holy Spirit.", answers: { meaning: "The saved person is regenerated and justified by grace through the work of the Holy Spirit.", received: "Salvation is received through repentance toward God and faith toward the Lord Jesus Christ.", fruit: "Sanctification is separation from evil and dedication to God through identification with Christ and daily yieldedness to the Spirit." }, sources: [{ title: "Statement of Fundamental Truths", publisher: "Assemblies of God (USA)", url: "https://ag.org/-/media/AGORG/Beliefs/Fundamental-Truths/Statement-of-Fundamental-Truths.pdf", locator: "Articles 5 and 9 · Salvation and sanctification" }] },
    { denominationId: "elca", denomination: "Evangelical Lutheran Church in America", family: "Lutheran", positionLabel: "Justified freely by faith", summary: "Sinners are justified freely for Christ’s sake through faith, not through their own merit or works, and faith bears good fruit in love of neighbor.", answers: { meaning: "People are justified freely for Christ’s sake when they believe they are received into favor and their sins are forgiven.", received: "Justification is received through faith that trusts God’s promise for Christ’s sake, apart from human merit.", fruit: "Good works necessarily follow faith and serve the neighbor but do not merit justification." }, sources: [{ title: "Confessing Our Faith Together: The Unaltered Augsburg Confession", publisher: "Evangelical Lutheran Church in America", url: "https://resources.elca.org/wp-content/uploads/Confessing_Our_Faith_Together.pdf", locator: "Articles IV, VI, and XX · Justification, new obedience, and good works" }] },
    { denominationId: "lcms", denomination: "Lutheran Church–Missouri Synod", family: "Lutheran", positionLabel: "Forensic justification by faith", summary: "God declares sinners righteous by grace for Christ’s sake through faith, apart from works, and the Spirit creates that faith through the gospel.", answers: { meaning: "Justification is God’s gracious declaration that sinners are forgiven and righteous for Christ’s sake.", received: "It is received through faith created by the Holy Spirit through the gospel and means of grace, apart from works of the law.", fruit: "The converted person subsequently wills and works under the Spirit, but those works do not cause justification." }, sources: [{ title: "Brief Statement of LCMS Doctrinal Position", publisher: "The Lutheran Church—Missouri Synod", url: "https://www.lcms.org/about/beliefs/doctrine/brief-statement-of-lcms-doctrinal-position", locator: "Of Conversion, Of Justification, and Of the Means of Grace" }] },
    { denominationId: "gmc", denomination: "Global Methodist Church", family: "Methodist", positionLabel: "Accounted righteous by faith", summary: "Sinners are accounted righteous only through Christ’s merit by faith, while prevenient grace enables response and sanctifying grace produces holy love.", answers: { meaning: "People are accounted righteous before God only for Christ’s merit, not their own works or deserving.", received: "God’s preceding grace enables repentance and faith, through which the believer is justified.", fruit: "Good works follow living faith, and sanctification cleanses and enables love of God and neighbor." }, sources: [{ title: "Book of Doctrines and Discipline", publisher: "The Global Methodist Church", url: "https://www.globalmethodist.org/books-of-doctrines---discipline", locator: "Articles VIII–X and Confession of Faith Article XI" }] },
    { denominationId: "ame", denomination: "African Methodist Episcopal Church", family: "Methodist", positionLabel: "Accounted righteous through Christ by faith", summary: "Sinners are accounted righteous only through Christ’s merit by faith, not by their own works, and good works follow living faith.", answers: { meaning: "People are accounted righteous before God only for the merit of Jesus Christ.", received: "Justification is by faith, enabled by God’s preceding and cooperating grace, not by natural strength.", fruit: "Good works follow justification and arise from true and living faith without earning righteousness." }, sources: [{ title: "Our Beliefs: Apostles’ Creed and Twenty-Five Articles of Religion", publisher: "African Methodist Episcopal Church", url: "https://www.ame-church.com/our-church/our-beliefs/", locator: "Articles VIII–X · Free will, justification, and good works" }] },
    { denominationId: "church-of-england", denomination: "Church of England", family: "Anglican", positionLabel: "Justified by faith through Christ’s merit", summary: "People are accounted righteous only for Christ’s merit through faith, not for their works, while good works follow justification.", answers: { meaning: "Sinners are accounted righteous before God only for the merit of Jesus Christ.", received: "Justification is by faith and not by human works or deserving; grace in Christ must precede the willing response.", fruit: "Good works follow justification and spring from true faith but cannot put away sin or endure God’s judgment." }, sources: [{ title: "The Thirty-Nine Articles of Religion", publisher: "The Church of England", url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/articles-religion", locator: "Articles X–XII · Grace, justification, and good works" }] },
    { denominationId: "acna", denomination: "Anglican Church in North America", family: "Anglican", positionLabel: "Forgiveness and reconciliation through Christ", summary: "The catechism presents God forgiving and reconciling sinners through Christ as they repent and believe, without reducing its account to one technical justification formula.", answers: { meaning: "A separate technical definition of justification is not specifically provided in the cited profile record; salvation includes forgiveness and reconciliation through Christ.", received: "Sinners repent and believe the gospel, receiving new life by the Holy Spirit.", fruit: "New life is expressed in communion with God, obedience, worship, and discipleship in the Church." }, sources: [{ title: "To Be a Christian: An Anglican Catechism", publisher: "Anglican Church in North America", url: "https://bcp2019.anglicanchurch.net/index.php/downloads-to-be-a-christian/", locator: "Part I · Humanity’s need and the Gospel" }] },
    { denominationId: "abcusa", denomination: "American Baptist Churches USA", family: "Baptist", positionLabel: "Grace received through personal trust", summary: "Forgiveness, reconciliation, and eternal life are gifts of grace received through personal trust in Jesus Christ, without a more technical justification definition in the identity statement.", answers: { meaning: "A distinct forensic or transformative definition of justification is not specifically supplied in the cited identity statement.", received: "God’s gifts of forgiveness, reconciliation, and eternal life are received through personal trust in Jesus Christ as Savior and Lord.", fruit: "The cited identity statement calls redeemed people to discipleship and mission but does not map works onto a technical justification formula." }, sources: [{ title: "We Are American Baptists: Identity Statement", publisher: "American Baptist Churches USA", url: "https://www.abc-usa.org/wp-content/uploads/2012/06/standing_rules07.pdf", locator: "A Redeemed People" }] },
    { denominationId: "mennonite-usa", denomination: "Mennonite Church USA", family: "Anabaptist", positionLabel: "Forgiveness and new life in discipleship", summary: "By grace the Spirit brings repentance, faith, forgiveness, reconciliation, and new life expressed in obedient discipleship.", answers: { meaning: "The cited confession describes salvation and reconciliation rather than defining justification as a separate forensic act.", received: "God’s grace through Christ brings repentance and faith by the Holy Spirit.", fruit: "Forgiveness and new life take form in obedient discipleship and participation in God’s reconciling work." }, sources: [{ title: "Confession of Faith in a Mennonite Perspective", publisher: "Mennonite Church USA", url: "https://www.mennoniteusa.org/who-are-mennonites/what-we-believe/confession-of-faith/", locator: "Article 8 · Salvation" }] },
    { denominationId: "cogic", denomination: "Church of God in Christ", family: "Pentecostal", positionLabel: "Justification within conversion and sanctification", summary: "Through repentance and faith in Christ’s blood, the Spirit brings conversion, justification, regeneration, and sanctification for holy living.", answers: { meaning: "Justification is named as part of the Holy Spirit’s saving work together with conversion and regeneration; the cited source does not provide a separate technical definition.", received: "Cleansing and salvation come through repentance and faith in the blood of Jesus Christ.", fruit: "The indwelling Spirit sanctifies believers and enables a holy and separated life." }, sources: [{ title: "Statement of Faith", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/statement-of-faith/", locator: "Salvation and sanctification" }, { title: "What We Believe", publisher: "Church of God in Christ", url: "https://www.cogic.org/about-us/what-we-believe/", locator: "Conversion, justification, regeneration, and sanctification" }] },
    { denominationId: "seventh-day-adventist", denomination: "Seventh-day Adventist Church", family: "Adventist", positionLabel: "Justified, adopted, and renewed by the Spirit", summary: "The Spirit leads sinners to repentance and faith, justifies and adopts them, and renews them into God’s image through Christ’s saving work.", answers: { meaning: "God justifies and adopts repentant believers through Christ, freeing them from sin’s condemnation and lordship.", received: "The Spirit awakens repentance and faith in Jesus Christ, whose life, death, and resurrection make salvation possible.", fruit: "The Spirit renews the mind, writes God’s law of love in the heart, and empowers holy life while the believer abides in Christ." }, sources: [{ title: "Fundamental Belief 10: The Experience of Salvation", publisher: "Seventh-day Adventist Church", url: "https://adventist.org/beliefs/official/experience-of-salvation", locator: "The Experience of Salvation" }] },
    { denominationId: "coptic-orthodox", denomination: "Coptic Orthodox Church", family: "Oriental Orthodox", positionLabel: "Baptismal forgiveness and living faith", summary: "The bounded source teaches regeneration and forgiveness in Baptism and insists that living faith bears works, without separately defining justification.", answers: { meaning: "A distinct definition of justification is not specifically addressed in the cited faith outline.", received: "Baptism brings regeneration, forgiveness of sins, and putting on Christ.", fruit: "Living faith bears works; the source states that faith without works is dead." }, sources: [{ title: "What Is the Coptic Orthodox Church?", publisher: "Coptic Orthodox Patriarchate", url: "https://copticorthodox.church/en/coptic-church/what-is-coc/", locator: "Baptismal grace and faith with works" }] },
    { denominationId: "armenian-apostolic", denomination: "Armenian Apostolic Church", family: "Oriental Orthodox", positionLabel: "Source-bounded reconciliation and grace", summary: "The Mother See sources describe Christ’s saving work as reconciliation, forgiveness, and the Spirit’s grace without supplying a distinct doctrine of justification.", answers: { meaning: "A separate forensic or transformative definition of justification is not specifically addressed in the cited sources.", received: "The sources proclaim Christ’s saving sacrifice, forgiveness, and the grace of the Holy Spirit within the Church’s gospel and sacramental life.", fruit: "The Church leads people toward salvation and steadfast faith and love; the cited sources do not define how works relate to a technical justification doctrine." }, sources: [{ title: "Armenian Apostolic Holy Church", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/Overview", locator: "The Church’s mission and salvation" }, { title: "Divine Liturgy", publisher: "Mother See of Holy Etchmiadzin", url: "https://www.armenianchurch.org/en/holy-liturgy", locator: "Reconciliation, forgiveness, and the grace of the Holy Spirit" }] },
  ],
  passages: [{ reference: "Romans 3:21–28", category: "Grace", studyPrompt: "How does Paul relate grace, faith, law, and justification?" }, { reference: "James 2:14–26", category: "Faith and works", studyPrompt: "How does James describe the relation between faith and works?" }, { reference: "Ephesians 2:1–10", category: "Grace", studyPrompt: "How are grace, faith, creation for good works, and boasting related?" }],
  terms: [{ term: "Justification", definition: "God’s saving work of putting sinners in right relation to himself; traditions explain its scope differently." }, { term: "Imputation", definition: "A Reformed term for crediting Christ’s righteousness to the believer." }, { term: "Sanctifying grace", definition: "Catholic language for God’s enduring gift of divine life that heals and sanctifies." }],
  concordanceTerms: ["justify", "righteousness", "faith", "grace"],
};

const baptismSources = {
  pca: { title: "Westminster Confession of Faith", publisher: "PCA Administrative Committee", url: "https://www.pcaac.org/bco/westminster-confession/", locator: "Chapter XXVIII · Of Baptism" },
  sbc: { title: "Baptist Faith and Message 2000", publisher: "Southern Baptist Convention", url: "https://bfm.sbc.net/bfm2000/", locator: "Article VII · Baptism and the Lord’s Supper" },
  catholic: { title: "Catechism of the Catholic Church", publisher: "The Holy See", url: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_1.html", locator: "Paragraphs 1213–1284 · The Sacrament of Baptism" },
  umc: { title: "Articles of Religion of the Methodist Church", publisher: "The United Methodist Church", url: "https://www.umc.org/content/articles-of-religion", locator: "Article XVII · Of Baptism" },
} satisfies Record<string, ComparisonSource>;

export const baptismSubjectsComparison: DoctrineKeyPoint = {
  id: "subjects-of-baptism", doctrineId: "baptism", title: "Infant or believer’s baptism", question: "Who should receive Christian baptism?", status: "draft", preparedAt: "July 29, 2026",
  commonGround: "Each cited standard treats Baptism as Christ’s churchly rite of initiation rather than a private religious preference.",
  centralDifference: "Baptist standards reserve Baptism for professing believers, while Catholic, Reformed, and Methodist standards include infants within distinct accounts of covenant, grace, and the Church.",
  questions: [{ id: "recipients", label: "Recipients", prompt: "Who may receive Baptism?" }, { id: "faith", label: "Faith", prompt: "How does the standard relate Baptism to faith?" }, { id: "church", label: "Church", prompt: "What churchly setting or responsibility is named?" }],
  positions: [
    { denominationId: "sbc", denomination: "Southern Baptist Convention", family: "Baptist", positionLabel: "Believers only", summary: "Baptism is for a person who has believed in Jesus Christ and is administered by immersion.", answers: { recipients: "A person who has believed in Jesus Christ as Savior and Lord.", faith: "It is the believer’s testimony of faith in the crucified, buried, and risen Savior.", church: "It is a church ordinance and prerequisite to church membership and the Lord’s Supper." }, sources: [baptismSources.sbc] },
    { denominationId: "pca", denomination: "Presbyterian Church in America", family: "Reformed", positionLabel: "Believers and covenant children", summary: "Baptism is administered to professing believers and to the infants of one or both believing parents.", answers: { recipients: "Professing believers and the infants of one or both believing parents.", faith: "It signifies ingrafting into Christ and is not tied to the moment of administration or dependent on the recipient’s response alone.", church: "It solemnly admits the person into the visible Church." }, sources: [baptismSources.pca] },
    { denominationId: "roman-catholic", denomination: "Roman Catholic Church", family: "Catholic", positionLabel: "Infants and adults", summary: "The Church baptizes infants and catechized adults, confessing Baptism as the sacrament of faith.", answers: { recipients: "Every person not yet baptized, including infants and adults, is capable of receiving Baptism.", faith: "The sacrament is called the sacrament of faith; for infants, the Church professes faith and undertakes formation.", church: "Baptism incorporates the person into Christ and his Church." }, sources: [baptismSources.catholic] },
    { denominationId: "umc", denomination: "The United Methodist Church", family: "Methodist", positionLabel: "Infants, children, and adults", summary: "Baptism is a sign of regeneration or new birth and the Church does not reject the baptism of young children.", answers: { recipients: "The article explicitly says that the baptism of young children is to be retained.", faith: "The cited article calls Baptism a sign of regeneration or new birth; it does not give a fuller account of personal profession here.", church: "The article treats Baptism as a sacrament of the Church." }, sources: [baptismSources.umc] },
  ],
  passages: [{ reference: "Acts 2:37–41", category: "Faith", studyPrompt: "How are repentance, faith, and Baptism related in this account?" }, { reference: "Acts 16:25–34", category: "Household", studyPrompt: "What is narrated about the household and faith?" }, { reference: "Colossians 2:11–12", category: "Covenant", studyPrompt: "How does Paul relate Baptism to union with Christ?" }], terms: [{ term: "Credobaptism", definition: "The practice of baptizing those who personally profess faith." }, { term: "Paedobaptism", definition: "The practice of baptizing infants or young children of Christian households." }], concordanceTerms: ["baptize", "faith", "children", "covenant"],
};

export const baptismModeComparison: DoctrineKeyPoint = {
  id: "mode-of-baptism", doctrineId: "baptism", title: "Mode of baptism", question: "Are immersion, pouring, and sprinkling equally valid?", status: "draft", preparedAt: "July 29, 2026",
  commonGround: "The standards identify Baptism with water and the Triune name, while treating its administration as an ecclesial act.", centralDifference: "Baptist teaching makes immersion integral to its definition; Reformed, Catholic, and Methodist sources do not make immersion the only valid mode.",
  questions: [{ id: "water", label: "Water", prompt: "What material act is required?" }, { id: "mode", label: "Mode", prompt: "Which modes are treated as valid or normative?" }, { id: "meaning", label: "Meaning", prompt: "How is the rite’s meaning related to its administration?" }],
  positions: [
    { denominationId: "sbc", denomination: "Southern Baptist Convention", family: "Baptist", positionLabel: "Immersion", summary: "The Baptist Faith and Message defines Christian baptism as immersion of a believer in water.", answers: { water: "Water is required for the ordinance.", mode: "Immersion is the stated mode.", meaning: "The act symbolizes the believer’s faith in the crucified, buried, and risen Savior and death to sin and resurrection to new life." }, sources: [baptismSources.sbc] },
    { denominationId: "pca", denomination: "Presbyterian Church in America", family: "Reformed", positionLabel: "Washing with water", summary: "The Westminster Confession requires washing with water in the Triune name and says dipping is not necessary.", answers: { water: "Baptism is rightly administered by washing with water.", mode: "Dipping is not necessary; baptism is rightly administered by pouring or sprinkling water.", meaning: "The sacrament signifies union with Christ, remission of sins, regeneration, and newness of life." }, sources: [baptismSources.pca] },
    { denominationId: "roman-catholic", denomination: "Roman Catholic Church", family: "Catholic", positionLabel: "Immersion or pouring", summary: "The Catechism describes immersion as the original and more expressive form while recognizing pouring water as valid administration.", answers: { water: "Natural water is used with the Trinitarian formula.", mode: "Immersion or pouring water three times over the candidate’s head are described as valid forms.", meaning: "The bath of water symbolizes burial and resurrection with Christ and communicates cleansing and new birth." }, sources: [baptismSources.catholic] },
    { denominationId: "umc", denomination: "The United Methodist Church", family: "Methodist", positionLabel: "Mode not specified by the Article", summary: "The cited Article identifies Baptism as a sacrament and sign of new birth but does not prescribe one mode.", answers: { water: "The Article names Baptism, without separately detailing the material administration.", mode: "A required mode is not specifically addressed in the cited Article.", meaning: "Baptism is called a sign of regeneration or new birth." }, sources: [baptismSources.umc] },
  ],
  passages: [{ reference: "Matthew 28:18–20", category: "Commission", studyPrompt: "What does Jesus command in making disciples?" }, { reference: "Romans 6:3–4", category: "Union", studyPrompt: "How does Paul use Baptism’s imagery?" }, { reference: "Acts 8:36–39", category: "Narrative", studyPrompt: "What details does this baptism narrative include?" }], terms: [{ term: "Immersion", definition: "Baptism by submersion in water." }, { term: "Affusion", definition: "Baptism by pouring water." }, { term: "Aspersion", definition: "Baptism by sprinkling water." }], concordanceTerms: ["water", "baptize", "buried", "name"],
};

export const rebaptismComparison: DoctrineKeyPoint = {
  id: "rebaptism", doctrineId: "baptism", title: "Rebaptism", question: "When, if ever, should a baptized person be baptized again?", status: "draft", preparedAt: "July 29, 2026",
  commonGround: "The cited standards treat Baptism as a solemn act of Christian initiation and do not commend repeated baptism as ordinary devotional practice.", centralDifference: "The difference follows each standard’s account of what makes an earlier Baptism Christian and valid, especially its relation to a personal profession of faith and Trinitarian administration.",
  questions: [{ id: "once", label: "Once", prompt: "Is Baptism ordinarily repeatable?" }, { id: "validity", label: "Validity", prompt: "What makes a prior baptism recognizable?" }, { id: "pastoral", label: "Pastoral practice", prompt: "What does the cited standard establish for pastoral cases?" }],
  positions: [
    { denominationId: "sbc", denomination: "Southern Baptist Convention", family: "Baptist", positionLabel: "Baptism follows personal faith", summary: "The statement defines Baptism as the immersion of a person who has believed in Christ and does not set out a general rebaptism policy.", answers: { once: "A general policy for repeating Baptism is not specifically stated.", validity: "The definition requires a believer’s personal faith and immersion.", pastoral: "Pastoral treatment of an earlier baptism outside that definition is not specifically addressed in the cited statement." }, sources: [baptismSources.sbc] },
    { denominationId: "pca", denomination: "Presbyterian Church in America", family: "Reformed", positionLabel: "Not to be administered more than once", summary: "The Westminster Confession expressly says Baptism is not to be administered to any person more than once.", answers: { once: "Baptism is not to be administered to any person more than once.", validity: "The confession defines Christian administration by water in the name of the Father, Son, and Holy Spirit.", pastoral: "The cited chapter does not provide a case-by-case procedure beyond its rule against repetition." }, sources: [baptismSources.pca] },
    { denominationId: "roman-catholic", denomination: "Roman Catholic Church", family: "Catholic", positionLabel: "Irreversible sacramental character", summary: "The Catechism teaches that Baptism imprints an indelible spiritual mark and cannot be repeated.", answers: { once: "Baptism cannot be repeated.", validity: "A valid Baptism uses water and the Trinitarian formula and is received by a person not previously baptized.", pastoral: "Doubt about a prior baptism is addressed in Catholic sacramental discipline; that procedure is not fully set out in the cited Catechism article." }, sources: [baptismSources.catholic] },
    { denominationId: "umc", denomination: "The United Methodist Church", family: "Methodist", positionLabel: "No repeat rule in the cited Article", summary: "The cited Article identifies Baptism as a sacrament and sign of new birth but does not state a rebaptism rule.", answers: { once: "Whether Baptism should be repeated is not specifically addressed in the cited Article.", validity: "The Article identifies Baptism as a sacrament and sign of regeneration or new birth.", pastoral: "A pastoral procedure for questions about a prior baptism is not established by this article alone." }, sources: [baptismSources.umc] },
  ],
  passages: [{ reference: "Ephesians 4:4–6", category: "Unity", studyPrompt: "How does Paul’s confession of one baptism function in the argument?" }, { reference: "Acts 19:1–7", category: "Narrative", studyPrompt: "What distinction is made in this baptism account?" }, { reference: "Hebrews 6:1–2", category: "Foundations", studyPrompt: "How are baptisms named among foundational teachings?" }], terms: [{ term: "Indelible character", definition: "Catholic language for the enduring sacramental mark of Baptism." }, { term: "Valid baptism", definition: "A baptism a church recognizes as Christian according to its own doctrinal standards." }], concordanceTerms: ["one baptism", "baptism", "water", "disciples"],
};

const comparisonsRequiringCompleteCoverage = [
  baptismSubjectsComparison,
  baptismModeComparison,
  baptismSalvationComparison,
  rebaptismComparison,
  communionPresenceComparison,
  communionSacrificeComparison,
  communionEligibilityComparison,
  communionFrequencyComparison,
  churchGovernanceComparison,
  apostolicSuccessionComparison,
  papacyComparison,
  ordinationComparison,
  churchDisciplineComparison,
  numberOfSacramentsComparison,
  meansOfGraceComparison,
  sacramentOrdinanceComparison,
  intermediateStateComparison,
  millenniumComparison,
  raptureComparison,
  finalJudgmentComparison,
  holinessComparison,
  spiritualGiftsComparison,
  divineHealingComparison,
  marriageComparison,
];

for (const comparison of comparisonsRequiringCompleteCoverage) {
  addExplicitUnavailablePositions(
    comparison,
    sourceOfAuthorityComparison.positions,
  );
}

export const comparisonCatalog: ComparisonCatalogTopic[] = [
  {
    id: "scripture-authority",
    number: "01",
    title: "Scripture & Authority",
    eyebrow: "Revelation",
    description:
      "How churches identify, receive, interpret, and apply authoritative revelation.",
    keyPoints: [
      {
        id: "source-of-authority",
        title: "Source of authority",
        question: sourceOfAuthorityComparison.question,
        status: sourceOfAuthorityComparison.status,
        comparison: sourceOfAuthorityComparison,
      },
      {
        id: "inspiration-inerrancy",
        title: "Inspiration & inerrancy",
        question: inspirationInerrancyComparison.question,
        status: inspirationInerrancyComparison.status,
        comparison: inspirationInerrancyComparison,
      },
      {
        id: "canon",
        title: "The canon",
        question: canonComparison.question,
        status: canonComparison.status,
        comparison: canonComparison,
      },
      {
        id: "interpretive-authority",
        title: "Interpretive authority",
        question: interpretiveAuthorityComparison.question,
        status: interpretiveAuthorityComparison.status,
        comparison: interpretiveAuthorityComparison,
      },
    ],
  },
  {
    id: "salvation",
    number: "02",
    title: "Salvation",
    eyebrow: "Soteriology",
    description:
      "How grace, faith, human response, holiness, assurance, and final salvation relate.",
    keyPoints: [
      {
        id: "justification",
        title: "Justification",
        question: justificationComparison.question,
        status: justificationComparison.status,
        comparison: justificationComparison,
      },
      {
        id: "election-free-will",
        title: "Election & free will",
        question: electionFreeWillComparison.question,
        status: electionFreeWillComparison.status,
        comparison: electionFreeWillComparison,
      },
      {
        id: "eternal-security",
        title: "Eternal security",
        question: eternalSecurityComparison.question,
        status: eternalSecurityComparison.status,
        comparison: eternalSecurityComparison,
      },
      {
        id: "assurance",
        title: "Assurance",
        question: assuranceComparison.question,
        status: assuranceComparison.status,
        comparison: assuranceComparison,
      },
      {
        id: "sanctification",
        title: "Sanctification",
        question: sanctificationComparison.question,
        status: sanctificationComparison.status,
        comparison: sanctificationComparison,
      },
      {
        id: "baptism-and-salvation",
        title: "Baptism & salvation",
        question: baptismSalvationComparison.question,
        status: baptismSalvationComparison.status,
        comparison: baptismSalvationComparison,
      },
    ],
  },
  {
    id: "baptism",
    number: "03",
    title: "Baptism",
    eyebrow: "Christian initiation",
    description:
      "Who receives baptism, what it accomplishes, and how it should be administered.",
    keyPoints: [
      {
        id: "subjects-of-baptism",
        title: "Infant or believer’s baptism",
        question: baptismSubjectsComparison.question,
        status: baptismSubjectsComparison.status,
        comparison: baptismSubjectsComparison,
      },
      {
        id: "mode-of-baptism",
        title: "Mode of baptism",
        question: baptismModeComparison.question,
        status: baptismModeComparison.status,
        comparison: baptismModeComparison,
      },
      {
        id: "baptismal-regeneration",
        title: "Baptismal regeneration",
        question: baptismSalvationComparison.question,
        status: baptismSalvationComparison.status,
        comparison: baptismSalvationComparison,
      },
      {
        id: "rebaptism",
        title: "Rebaptism",
        question: rebaptismComparison.question,
        status: rebaptismComparison.status,
        comparison: rebaptismComparison,
      },
    ],
  },
  {
    id: "communion",
    number: "04",
    title: "Communion",
    eyebrow: "The Lord’s Supper",
    description:
      "How churches understand Christ’s presence, the elements, the table, and the rite’s purpose.",
    keyPoints: [
      {
        id: "christs-presence",
        title: "Christ’s presence",
        question: communionPresenceComparison.question,
        status: communionPresenceComparison.status,
        comparison: communionPresenceComparison,
      },
      {
        id: "sacrifice-or-memorial",
        title: "Sacrifice or memorial",
        question: communionSacrificeComparison.question,
        status: communionSacrificeComparison.status,
        comparison: communionSacrificeComparison,
      },
      {
        id: "table-eligibility",
        title: "Who may receive",
        question: communionEligibilityComparison.question,
        status: communionEligibilityComparison.status,
        comparison: communionEligibilityComparison,
      },
      {
        id: "frequency",
        title: "Frequency",
        question: communionFrequencyComparison.question,
        status: communionFrequencyComparison.status,
        comparison: communionFrequencyComparison,
      },
    ],
  },
  {
    id: "church",
    number: "05",
    title: "Church & Ministry",
    eyebrow: "Ecclesiology",
    description:
      "Where church authority resides and how oversight, ministry, discipline, and unity are ordered.",
    keyPoints: [
      {
        id: "church-governance",
        title: "Governance & authority",
        question: churchGovernanceComparison.question,
        status: churchGovernanceComparison.status,
        comparison: churchGovernanceComparison,
      },
      {
        id: "apostolic-succession",
        title: "Apostolic succession",
        question: apostolicSuccessionComparison.question,
        status: apostolicSuccessionComparison.status,
        comparison: apostolicSuccessionComparison,
      },
      {
        id: "papacy",
        title: "The papacy",
        question: papacyComparison.question,
        status: papacyComparison.status,
        comparison: papacyComparison,
      },
      {
        id: "ordination",
        title: "Ordination",
        question: ordinationComparison.question,
        status: ordinationComparison.status,
        comparison: ordinationComparison,
      },
      {
        id: "church-discipline",
        title: "Church discipline",
        question: churchDisciplineComparison.question,
        status: churchDisciplineComparison.status,
        comparison: churchDisciplineComparison,
      },
    ],
  },
  {
    id: "sacraments",
    number: "06",
    title: "Sacraments & Ordinances",
    eyebrow: "Means and signs of grace",
    description:
      "How many rites Christ instituted and whether they convey, seal, or symbolize grace.",
    keyPoints: [
      {
        id: "number-of-sacraments",
        title: "Number of sacraments",
        question: numberOfSacramentsComparison.question,
        status: numberOfSacramentsComparison.status,
        comparison: numberOfSacramentsComparison,
      },
      {
        id: "means-of-grace",
        title: "Means of grace",
        question: meansOfGraceComparison.question,
        status: meansOfGraceComparison.status,
        comparison: meansOfGraceComparison,
      },
      {
        id: "sacrament-or-ordinance",
        title: "Sacrament or ordinance",
        question: sacramentOrdinanceComparison.question,
        status: sacramentOrdinanceComparison.status,
        comparison: sacramentOrdinanceComparison,
      },
    ],
  },
  {
    id: "last-things",
    number: "07",
    title: "Last Things",
    eyebrow: "Eschatology",
    description:
      "What churches teach about death, judgment, Christ’s return, resurrection, and the world to come.",
    keyPoints: [
      {
        id: "intermediate-state",
        title: "The intermediate state",
        question: intermediateStateComparison.question,
        status: intermediateStateComparison.status,
        comparison: intermediateStateComparison,
      },
      {
        id: "millennium",
        title: "The millennium",
        question: millenniumComparison.question,
        status: millenniumComparison.status,
        comparison: millenniumComparison,
      },
      {
        id: "rapture",
        title: "The rapture",
        question: raptureComparison.question,
        status: raptureComparison.status,
        comparison: raptureComparison,
      },
      {
        id: "final-judgment",
        title: "Final judgment",
        question: finalJudgmentComparison.question,
        status: finalJudgmentComparison.status,
        comparison: finalJudgmentComparison,
      },
    ],
  },
  {
    id: "christian-life",
    number: "08",
    title: "Christian Life",
    eyebrow: "Holiness & practice",
    description:
      "How grace shapes worship, ethics, spiritual gifts, vocation, and life together.",
    keyPoints: [
      {
        id: "holiness",
        title: "Holiness",
        question: holinessComparison.question,
        status: holinessComparison.status,
        comparison: holinessComparison,
      },
      {
        id: "spiritual-gifts",
        title: "Spiritual gifts",
        question: spiritualGiftsComparison.question,
        status: spiritualGiftsComparison.status,
        comparison: spiritualGiftsComparison,
      },
      {
        id: "divine-healing",
        title: "Divine healing",
        question: divineHealingComparison.question,
        status: divineHealingComparison.status,
        comparison: divineHealingComparison,
      },
      {
        id: "marriage",
        title: "Marriage",
        question: marriageComparison.question,
        status: marriageComparison.status,
        comparison: marriageComparison,
      },
    ],
  },
];

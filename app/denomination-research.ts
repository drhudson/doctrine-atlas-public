export type OfficialSource = {
  id: string;
  title: string;
  publisher: string;
  url: string;
};

export type ResearchedDoctrine = {
  topicId: string;
  title: string;
  articleTitle?: string;
  statement: string;
  sourceIds: string[];
};

export type ResearchProfile = {
  denominationId: string;
  reviewedAt: string;
  scopeNote: string;
  coverageLabel?: string;
  doctrines: ResearchedDoctrine[];
  sources: OfficialSource[];
};

export const researchProfiles: ResearchProfile[] = [
  {
    denominationId: "roman-catholic",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile follows the complete four-part structure of the Catechism of the Catholic Church: the profession of faith, the sacraments, life in Christ, and Christian prayer. It is a thematic editorial synthesis of the Church’s universal doctrinal reference, not a substitute for the Catechism.",
    coverageLabel: "topics spanning all four parts of the Catechism",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        articleTitle: "Part One · Revelation and faith",
        statement:
          "Sacred Scripture and Sacred Tradition form one sacred deposit of the Word of God. The Church’s teaching office authentically interprets that deposit, while remaining its servant rather than its master.",
        sourceIds: ["ccc", "ccc-revelation"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        articleTitle: "Part One · The Creed",
        statement:
          "The one God is Father, Son, and Holy Spirit: three distinct divine Persons who possess one undivided divine nature.",
        sourceIds: ["ccc", "ccc-trinity"],
      },
      {
        topicId: "creation",
        title: "Creation, providence & angels",
        articleTitle: "Part One · God the Creator",
        statement:
          "God freely created heaven and earth from nothing, sustains creation in being, and guides it through providence toward its fulfillment. Angels are spiritual creatures who serve God and the divine plan.",
        sourceIds: ["ccc", "ccc-creed"],
      },
      {
        topicId: "humanity",
        title: "Humanity, image & fall",
        articleTitle: "Part One · Humanity and original sin",
        statement:
          "Every human person is created in God’s image as a unity of body and soul and is made for communion with God. Humanity’s first sin wounded human nature and transmitted original sin, though human nature was not totally corrupted.",
        sourceIds: ["ccc", "ccc-creed"],
      },
      {
        topicId: "christ",
        title: "Jesus Christ",
        articleTitle: "Part One · The only Son of God",
        statement:
          "Jesus Christ is the eternal Son of God made man, one divine Person in two complete natures, divine and human. Conceived by the Holy Spirit and born of the Virgin Mary, he is true God and true man.",
        sourceIds: ["ccc", "ccc-creed"],
      },
      {
        topicId: "paschal-mystery",
        title: "Cross, resurrection & ascension",
        articleTitle: "Part One · The Paschal mystery",
        statement:
          "Christ freely offered himself for humanity’s sins, truly died and was buried, descended to the dead, rose bodily on the third day, and ascended to the Father. His Passover accomplishes redemption and opens new life.",
        sourceIds: ["ccc", "ccc-creed"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "Part One · I believe in the Holy Spirit",
        statement:
          "The Holy Spirit is Lord and giver of life, consubstantial with the Father and the Son. The Spirit inspired the Scriptures, prepared Christ’s mission, animates the Church, and sanctifies believers.",
        sourceIds: ["ccc", "ccc-creed"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Part One · One, holy, catholic and apostolic",
        statement:
          "The Church is the People of God, Body of Christ, and temple of the Holy Spirit. Christ founded one, holy, catholic, and apostolic Church, governed through the bishops in communion with the Bishop of Rome.",
        sourceIds: ["ccc", "ccc-church"],
      },
      {
        topicId: "mary-saints",
        title: "Mary & the communion of saints",
        articleTitle: "Part One · Communion in Christ",
        statement:
          "Mary is Mother of God and Mother of the Church, preserved from original sin and assumed into heavenly glory. The faithful on earth, the souls being purified, and the saints in heaven form one communion in Christ and may assist one another by prayer.",
        sourceIds: ["ccc", "ccc-church"],
      },
      {
        topicId: "salvation",
        title: "Salvation & justification",
        articleTitle: "Part Three · Grace and justification",
        statement:
          "Salvation is God’s grace in Jesus Christ. Justification forgives sin and makes the believer righteous through faith and baptism, beginning a life of sanctification sustained by grace, human cooperation, and growth in charity.",
        sourceIds: ["ccc", "ccc-grace"],
      },
      {
        topicId: "resurrection-last-things",
        title: "Resurrection, judgment & eternal life",
        articleTitle: "Part One · Life everlasting",
        statement:
          "At death each person receives a particular judgment. The faithful hope for heaven and the resurrection of the body; final purification prepares some for heaven, hell is definitive self-exclusion from God, and Christ will return for the last judgment and a renewed creation.",
        sourceIds: ["ccc", "ccc-last-things"],
      },
      {
        topicId: "liturgy",
        title: "Liturgy & sacramental economy",
        articleTitle: "Part Two · The celebration of the Christian mystery",
        statement:
          "In the Church’s liturgy, Christ’s Paschal mystery is made present and communicated by the Holy Spirit. The seven sacraments are efficacious signs of grace entrusted to the Church.",
        sourceIds: ["ccc", "ccc-sacraments"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        articleTitle: "Part Two · Sacraments of initiation",
        statement:
          "Baptism is the sacrament of new birth through water and the Spirit. It frees from sin, incorporates the baptized into Christ and the Church, and is administered to adults and infants.",
        sourceIds: ["ccc-baptism"],
      },
      {
        topicId: "confirmation",
        title: "Confirmation",
        articleTitle: "Part Two · Sacraments of initiation",
        statement:
          "Confirmation completes baptismal grace through a special outpouring of the Holy Spirit. It roots the baptized more deeply in divine sonship, strengthens their bond with the Church, and equips them for witness.",
        sourceIds: ["ccc", "ccc-sacraments"],
      },
      {
        topicId: "communion",
        title: "The Eucharist",
        articleTitle: "Part Two · Sacraments of initiation",
        statement:
          "The Eucharist is the sacramental memorial and sacrifice of Christ’s Passover and the source and summit of Christian life. Through consecration the bread and wine become Christ’s body and blood, in which he is truly, really, and substantially present.",
        sourceIds: ["ccc-eucharist"],
      },
      {
        topicId: "reconciliation",
        title: "Penance & reconciliation",
        articleTitle: "Part Two · Sacraments of healing",
        statement:
          "The sacrament of Penance reconciles baptized sinners with God and the Church. Contrition, confession, and satisfaction belong to the penitent’s conversion, while Christ grants absolution through the ministry of the priest.",
        sourceIds: ["ccc", "ccc-sacraments"],
      },
      {
        topicId: "anointing",
        title: "Anointing of the sick",
        articleTitle: "Part Two · Sacraments of healing",
        statement:
          "Anointing unites seriously ill or elderly Christians with Christ’s suffering, gives peace and courage, may bring forgiveness and bodily healing, and prepares the dying for their final journey.",
        sourceIds: ["ccc", "ccc-sacraments"],
      },
      {
        topicId: "holy-orders",
        title: "Holy Orders",
        articleTitle: "Part Two · Sacraments at the service of communion",
        statement:
          "Through Holy Orders the apostolic ministry entrusted by Christ continues in bishops, priests, and deacons. The sacrament configures its recipients to Christ for service to the Church in distinct degrees.",
        sourceIds: ["ccc", "ccc-sacraments"],
      },
      {
        topicId: "marriage",
        title: "Matrimony",
        articleTitle: "Part Two · Sacraments at the service of communion",
        statement:
          "Marriage is a covenant by which a baptized man and woman establish a lifelong partnership ordered to their good and to the generation and education of children. Between the baptized, Christ raises this covenant to a sacrament.",
        sourceIds: ["ccc", "ccc-marriage"],
      },
      {
        topicId: "moral-life",
        title: "Human dignity & moral action",
        articleTitle: "Part Three · Life in Christ",
        statement:
          "Human beings are called to beatitude and freely shape their lives through morally accountable acts. Conscience must be formed in truth, virtues dispose people toward the good, and sin wounds communion with God and neighbor.",
        sourceIds: ["ccc", "ccc-life"],
      },
      {
        topicId: "law-grace",
        title: "Law, grace & holiness",
        articleTitle: "Part Three · God’s salvation",
        statement:
          "Natural law and revealed law direct humanity toward the good, while the new law is the grace of the Holy Spirit expressed in love. Grace precedes and enables human response, merit rests on God’s initiative, and all Christians are called to holiness.",
        sourceIds: ["ccc", "ccc-grace"],
      },
      {
        topicId: "commandments",
        title: "The Ten Commandments",
        articleTitle: "Part Three · Love of God and neighbor",
        statement:
          "The Ten Commandments express humanity’s duties toward God and neighbor and are fulfilled in Christ’s command to love. Catholic moral teaching applies them to worship, family, life, sexuality, truth, property, justice, and desire.",
        sourceIds: ["ccc", "ccc-commandments"],
      },
      {
        topicId: "social-teaching",
        title: "Social life, justice & the common good",
        articleTitle: "Part Three · The human community",
        statement:
          "Social life must serve the dignity of the person, the common good, solidarity, and participation. Political authority is morally accountable, private property carries social obligations, and Christians owe special concern to the poor and vulnerable.",
        sourceIds: ["ccc", "ccc-life"],
      },
      {
        topicId: "prayer",
        title: "Christian prayer",
        articleTitle: "Part Four · Christian prayer",
        statement:
          "Prayer is the living relationship of God’s children with the Father, through the Son, in the Holy Spirit. The Church receives forms of blessing, petition, intercession, thanksgiving, and praise and learns persevering prayer from Scripture and the saints.",
        sourceIds: ["ccc", "ccc-prayer"],
      },
      {
        topicId: "lords-prayer",
        title: "The Lord’s Prayer",
        articleTitle: "Part Four · Our Father",
        statement:
          "The Our Father is the summary of the whole Gospel and the Church’s fundamental prayer. Its seven petitions order desire toward God’s glory, kingdom, and will and ask for daily bread, forgiveness, protection in temptation, and deliverance from evil.",
        sourceIds: ["ccc", "ccc-prayer"],
      },
    ],
    sources: [
      {
        id: "ccc",
        title: "Catechism of the Catholic Church",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en.html",
      },
      {
        id: "ccc-revelation",
        title: "The Transmission of Divine Revelation",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_2.html",
      },
      {
        id: "ccc-trinity",
        title: "The Revelation of God as Trinity",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_one/article_1/paragraph_2_the_father.html",
      },
      {
        id: "ccc-grace",
        title: "Grace and Justification",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_three/article_2.html",
      },
      {
        id: "ccc-baptism",
        title: "The Sacrament of Baptism",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_1/the_sacrament_of_baptism.html",
      },
      {
        id: "ccc-eucharist",
        title: "The Sacrament of the Eucharist",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3.html",
      },
      {
        id: "ccc-creed",
        title: "The Profession of Faith",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_one.html",
      },
      {
        id: "ccc-church",
        title: "I Believe in the Holy Catholic Church",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_three/article_9.html",
      },
      {
        id: "ccc-last-things",
        title: "I Believe in Life Everlasting",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_three/article_12.html",
      },
      {
        id: "ccc-sacraments",
        title: "The Celebration of the Christian Mystery",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_two.html",
      },
      {
        id: "ccc-marriage",
        title: "The Sacrament of Matrimony",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_three/article_7.html",
      },
      {
        id: "ccc-life",
        title: "Life in Christ",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_three.html",
      },
      {
        id: "ccc-commandments",
        title: "The Ten Commandments",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_three/section_two.html",
      },
      {
        id: "ccc-prayer",
        title: "Christian Prayer",
        publisher: "The Holy See",
        url: "https://www.vatican.va/content/catechism/en/part_four.html",
      },
    ],
  },
  {
    denominationId: "eastern-orthodox",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "Eastern Orthodoxy has no single worldwide administrative authority. This profile maps the full doctrinal, liturgical, and spiritual scope of The Orthodox Faith published by the Orthodox Church in America; it is an OCA-grounded presentation rather than a decree binding every autocephalous Orthodox church.",
    coverageLabel: "OCA catechetical topics across doctrine, worship, and spirituality",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "Holy Scripture is the central written part of Holy Tradition. Scripture is received within the Church’s living tradition, which also includes worship, councils, fathers, saints, and canon law.",
        articleTitle: "Volume I · Sources of Christian doctrine",
        sourceIds: ["oca-sources"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "There is one God and Father, eternally existing with his one divine Son and one Holy Spirit. The three divine Persons are distinct yet perfectly one in divine nature, action, knowledge, and will.",
        articleTitle: "Volume I · Doctrine and Scripture",
        sourceIds: ["oca-trinity"],
      },
      {
        topicId: "creation",
        title: "Creation & providence",
        articleTitle: "Volume I · God and creation",
        statement:
          "The one God freely creates everything visible and invisible from nothing, sustains it in being, and directs it toward communion with himself. Creation is good and reveals divine glory without being divine.",
        sourceIds: ["oca-overview", "oca-doctrine"],
      },
      {
        topicId: "humanity",
        title: "Humanity, image & sin",
        articleTitle: "Volume I · Humanity",
        statement:
          "Human beings are created in God’s image for growth into divine likeness, as embodied persons called to communion. Sin is a distortion of this vocation that brings corruption and death into human life.",
        sourceIds: ["oca-doctrine"],
      },
      {
        topicId: "christ",
        title: "Jesus Christ",
        articleTitle: "Volume I · The Symbol of Faith",
        statement:
          "Jesus Christ is the eternal Son and Word of God, truly divine and truly human in one Person. Born of the Virgin Mary, he reveals the Father and restores human nature through his incarnation.",
        sourceIds: ["oca-doctrine"],
      },
      {
        topicId: "pascha",
        title: "Cross, resurrection & ascension",
        articleTitle: "Volume I · The Symbol of Faith",
        statement:
          "Christ voluntarily defeats sin and death through his cross, descent to the dead, bodily resurrection, and ascension. Pascha is the center of Orthodox proclamation and worship.",
        sourceIds: ["oca-salvation", "oca-doctrine"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "Volume I · The Symbol of Faith",
        statement:
          "The Holy Spirit is the divine Person who proceeds from the Father, is worshiped with the Father and the Son, spoke through the prophets, gives life, and makes Christ present in the Church.",
        sourceIds: ["oca-doctrine"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Volume I · The Symbol of Faith",
        statement:
          "The Church is Christ’s one, holy, catholic, and apostolic Body, animated by the Holy Spirit. Its faith and life continue through Scripture, councils, bishops, worship, saints, and the whole people of God.",
        sourceIds: ["oca-sources", "oca-doctrine"],
      },
      {
        topicId: "salvation",
        title: "Salvation & theosis",
        statement:
          "Jesus Christ saves humanity from sin and death and restores communion with God. Salvation culminates in participation in divine life—union with God by grace, traditionally called theosis.",
        articleTitle: "Volume I · Salvation in Christ",
        sourceIds: ["oca-salvation"],
      },
      {
        topicId: "mary-saints-icons",
        title: "The Theotokos, saints & icons",
        articleTitle: "Volumes II and IV · Worship and communion",
        statement:
          "Mary is honored as Theotokos, the Mother of God, and the saints are venerated as persons transfigured by grace who intercede within the communion of the Church. Icons bear witness to the incarnation and receive relative veneration directed to those depicted.",
        sourceIds: ["oca-overview", "oca-worship"],
      },
      {
        topicId: "sacraments",
        title: "The sacramental life",
        articleTitle: "Volume II · Worship",
        statement:
          "The whole life of the Church is sacramental: material creation becomes a means of communion with God. Baptism, chrismation, Eucharist, confession, marriage, ordination, and anointing are principal mysteries within this life.",
        sourceIds: ["oca-sacraments", "oca-worship"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        statement:
          "Baptism is birth into the new and eternal life of God. The baptized dies and rises with Christ and is joined to the Church; chrismation ordinarily follows as the gift of the Holy Spirit.",
        articleTitle: "Volume II · The sacraments",
        sourceIds: ["oca-sacraments"],
      },
      {
        topicId: "chrismation",
        title: "Chrismation",
        articleTitle: "Volume II · The sacraments",
        statement:
          "Chrismation seals the baptized with the gift of the Holy Spirit and is ordinarily administered immediately after baptism, including to infants. It is personal participation in Pentecost and incorporation into the Church’s mission.",
        sourceIds: ["oca-sacraments", "oca-worship"],
      },
      {
        topicId: "communion",
        title: "Holy Eucharist",
        statement:
          "The Eucharist is the center of the Church’s life and communion with God. The consecrated gifts are received as Christ’s true Body and Blood, not as merely symbolic reminders.",
        articleTitle: "Volume II · The Divine Liturgy",
        sourceIds: ["oca-eucharist"],
      },
      {
        topicId: "repentance",
        title: "Repentance & confession",
        articleTitle: "Volume II · The sacraments",
        statement:
          "Repentance is a continuing return to God. In sacramental confession a Christian acknowledges sins before God in the presence of a priest, receives pastoral counsel, and is reconciled through Christ’s forgiveness.",
        sourceIds: ["oca-sacraments", "oca-worship"],
      },
      {
        topicId: "marriage",
        title: "Marriage",
        articleTitle: "Volume II · The sacraments",
        statement:
          "Christian marriage joins a man and woman in a lifelong communion blessed by Christ for mutual salvation, faithful love, and family life. Its crowning rite witnesses to self-giving participation in God’s kingdom.",
        sourceIds: ["oca-sacraments", "oca-worship"],
      },
      {
        topicId: "holy-orders",
        title: "Holy Orders",
        articleTitle: "Volume II · The sacraments",
        statement:
          "Bishops, priests, and deacons are ordained through prayer and the laying on of hands for distinct ministries within the apostolic order of the Church. Their ministry serves, rather than replaces, the vocation of the whole people of God.",
        sourceIds: ["oca-sacraments", "oca-worship"],
      },
      {
        topicId: "anointing",
        title: "Holy Unction",
        articleTitle: "Volume II · The sacraments",
        statement:
          "Holy Unction invokes God’s healing of soul and body through prayer and anointing with oil. It is offered for sickness and forgiveness and entrusts the suffering person to Christ’s merciful care.",
        sourceIds: ["oca-sacraments", "oca-worship"],
      },
      {
        topicId: "liturgy",
        title: "Divine Liturgy & worship",
        articleTitle: "Volume II · Worship",
        statement:
          "The Divine Liturgy is the Church’s central common act of worship, proclamation, thanksgiving, sacrifice, and communion. The daily, weekly, and annual cycles unite Scripture, prayer, fasting, feasts, and sacramental life.",
        sourceIds: ["oca-divine-liturgy", "oca-worship"],
      },
      {
        topicId: "spiritual-life",
        title: "Prayer, fasting & spiritual life",
        articleTitle: "Volume IV · Spirituality",
        statement:
          "Christian life is communion with God cultivated through prayer, fasting, almsgiving, repentance, watchfulness, and the virtues. Ascetic practice does not earn grace but trains the whole person to receive and embody divine life.",
        sourceIds: ["oca-spirituality"],
      },
      {
        topicId: "moral-life",
        title: "Commandments, virtues & love",
        articleTitle: "Volume IV · Spirituality",
        statement:
          "The commandments and beatitudes describe life in Christ, centered on love of God and neighbor. The Spirit heals the passions and forms humility, purity, mercy, patience, peace, and self-giving love.",
        sourceIds: ["oca-spirituality"],
      },
      {
        topicId: "last-things",
        title: "Resurrection & the life to come",
        articleTitle: "Volume I · The Symbol of Faith",
        statement:
          "Christ will come again in glory, the dead will rise, and all creation will be judged and renewed. Eternal life is communion with God’s love; the same divine presence is joy to those who love God and judgment to those who reject that love.",
        sourceIds: ["oca-doctrine"],
      },
    ],
    sources: [
      {
        id: "oca-sources",
        title: "Sources of Christian Doctrine",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine/sources-of-christian-doctrine",
      },
      {
        id: "oca-trinity",
        title: "The Holy Trinity",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine/the-holy-trinity",
      },
      {
        id: "oca-salvation",
        title: "The Symbol of Faith: Ascension",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/ascension",
      },
      {
        id: "oca-sacraments",
        title: "The Sacraments",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-sacraments/the-sacraments",
      },
      {
        id: "oca-eucharist",
        title: "Holy Eucharist",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-sacraments/holy-eucharist",
      },
      {
        id: "oca-overview",
        title: "The Orthodox Faith",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy",
      },
      {
        id: "oca-doctrine",
        title: "The Orthodox Faith, Volume I: Doctrine and Scripture",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine",
      },
      {
        id: "oca-worship",
        title: "The Orthodox Faith, Volume II: Worship",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy/the-orthodox-faith/worship",
      },
      {
        id: "oca-divine-liturgy",
        title: "The Divine Liturgy",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-divine-liturgy/the-divine-liturgy",
      },
      {
        id: "oca-spirituality",
        title: "The Orthodox Faith, Volume IV: Spirituality",
        publisher: "Orthodox Church in America",
        url: "https://www.oca.org/orthodoxy/the-orthodox-faith/spirituality",
      },
    ],
  },
  {
    denominationId: "episcopal-church",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile follows the full topical sequence of the authorized 1979 Book of Common Prayer’s Outline of the Faith, together with its creeds and sacramental rites. The Outline describes itself as a point of departure for teaching rather than a complete statement of every Episcopal belief and practice.",
    coverageLabel: "topics spanning the Book of Common Prayer’s Outline of the Faith",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "The Holy Scriptures are the inspired Word of God and contain all things necessary to salvation. The Church reads Scripture through worship, the historic creeds, and the living tradition of Anglican Christianity.",
        articleTitle: "The Holy Scriptures",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "The one God is Father, Son, and Holy Spirit. The Episcopal Church confesses the Apostles’ and Nicene Creeds as the historic statements of this Trinitarian faith.",
        articleTitle: "God the Father, Son, and Holy Spirit",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "human-nature",
        title: "Human nature",
        articleTitle: "The Human Nature",
        statement:
          "Human beings are created in God’s image, free to make choices, and made to love God, one another, and creation. From the beginning humanity has misused freedom and distorted its relationship with God, neighbor, and the world.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "covenant",
        title: "Covenant & the Old Testament",
        articleTitle: "The Old Covenant",
        statement:
          "A covenant is a relationship initiated by God and answered in faith. God formed Israel through covenant, law, and prophets to be a holy people and to prepare the way for the Messiah.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "commandments",
        title: "The Ten Commandments",
        articleTitle: "The Ten Commandments",
        statement:
          "The Decalogue teaches love and obedience toward God and respect, justice, honesty, and faithfulness toward neighbors. Because people cannot keep it perfectly, it also exposes sin and the need for redemption.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "salvation",
        title: "Salvation",
        statement:
          "Jesus Christ reconciles humanity to God through his incarnation, death, resurrection, and ascension. Grace draws people into this new life through faith, baptism, worship, and discipleship.",
        articleTitle: "Sin and Redemption",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "christ",
        title: "Jesus Christ",
        articleTitle: "God the Son",
        statement:
          "Jesus is the eternal Son of God made human, conceived by the Holy Spirit and born of the Virgin Mary. By his obedient life, cross, resurrection, and ascension he reveals God and restores humanity to union with God.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "God the Holy Spirit",
        statement:
          "The Holy Spirit is God at work in the world and Church, revealing Christ, guiding into truth, convicting of sin, giving gifts, and enabling growth into the likeness of Jesus.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "creeds",
        title: "The creeds",
        articleTitle: "The Creeds",
        statement:
          "The Apostles’ and Nicene Creeds state the Church’s basic Trinitarian faith. They confess God’s creating, redeeming, and sanctifying work and unite personal belief with the faith of the Church.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "church",
        title: "The Church & its mission",
        articleTitle: "The Church",
        statement:
          "The Church is the community of the new covenant and Christ’s Body, marked as one, holy, catholic, and apostolic. Its mission is to restore all people to unity with God and one another through prayer, worship, gospel proclamation, justice, peace, and love.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "ministry",
        title: "Ministry",
        articleTitle: "The Ministry",
        statement:
          "All baptized people represent Christ and share in the Church’s ministry. Bishops preserve apostolic unity, priests pastor and administer the sacraments, and deacons serve people in need and interpret the world’s needs to the Church.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "prayer-worship",
        title: "Prayer & worship",
        articleTitle: "Prayer and Worship",
        statement:
          "Prayer responds to God in thought and deed, with or without words, through adoration, praise, thanksgiving, penitence, oblation, intercession, and petition. Corporate worship joins the Church to God and one another in sacrament, Word, and common prayer.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "sacraments",
        title: "The sacraments",
        articleTitle: "The Sacraments",
        statement:
          "Sacraments are outward and visible signs of inward and spiritual grace, given by Christ as sure means by which grace is received. Baptism and Eucharist are the two great sacraments of the Gospel.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "water-baptism",
        title: "Holy Baptism",
        statement:
          "Holy Baptism is full initiation by water and the Holy Spirit into Christ’s Body, the Church. Adults and children are baptized in the name of the Father, Son, and Holy Spirit, and the bond established is indissoluble.",
        articleTitle: "Holy Baptism",
        sourceIds: ["tec-baptism", "tec-bcp"],
      },
      {
        topicId: "communion",
        title: "Holy Eucharist",
        statement:
          "The Holy Eucharist is the sacrament commanded by Christ as the continual remembrance of his life, death, and resurrection. Bread and wine become the sacramental means by which Christ’s Body and Blood are received by faith.",
        articleTitle: "The Holy Eucharist",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "other-rites",
        title: "Other sacramental rites",
        articleTitle: "Other Sacramental Rites",
        statement:
          "Confirmation, ordination, holy matrimony, reconciliation of a penitent, and unction are sacramental rites that convey grace in particular vocations and circumstances, though they are not necessary for every person in the same way as Baptism and Eucharist.",
        sourceIds: ["tec-bcp"],
      },
      {
        topicId: "baptismal-covenant",
        title: "Baptismal discipleship",
        articleTitle: "The Baptismal Covenant",
        statement:
          "Baptized Christians continue in apostolic teaching, fellowship, Eucharist, and prayer; resist evil and repent; proclaim the good news; seek Christ in every person; strive for justice and peace; and respect the dignity of every human being.",
        sourceIds: ["tec-baptism", "tec-bcp"],
      },
      {
        topicId: "last-things",
        title: "Christian hope",
        articleTitle: "The Christian Hope",
        statement:
          "Christians await Christ’s return, the resurrection of the dead, judgment, and everlasting life in God’s presence. This hope trusts that nothing, not even death, can separate God’s people from divine love.",
        sourceIds: ["tec-bcp"],
      },
    ],
    sources: [
      {
        id: "tec-bcp",
        title: "The Book of Common Prayer",
        publisher: "The Episcopal Church",
        url: "https://www.episcopalchurch.org/wp-content/uploads/2023/06/book_of_common_prayer.pdf",
      },
      {
        id: "tec-baptism",
        title: "Holy Baptism",
        publisher: "The Episcopal Church",
        url: "https://www.episcopalchurch.org/wp-content/uploads/2020/12/book_of_common_prayer-pages-297-314.pdf",
      },
    ],
  },
  {
    denominationId: "umc",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile covers all twenty-five Articles of Religion and adds the Confession of Faith’s distinctive Wesleyan teaching on sanctification. The Articles, Confession, Wesley’s Standard Sermons, and Explanatory Notes are protected United Methodist doctrinal standards; sacramental teaching remains distinguishable from local custom.",
    coverageLabel: "entries covering all 25 Articles of Religion plus sanctification",
    doctrines: [
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "There is one living and true God—Father, Son, and Holy Spirit. United Methodists affirm the Apostles’ Creed and Nicene Creed as historic expressions of this faith.",
        articleTitle: "Article I · Faith in the Holy Trinity",
        sourceIds: ["umc-articles", "umc-beliefs"],
      },
      {
        topicId: "christ",
        title: "The incarnate Son",
        articleTitle: "Article II · The Word, or Son of God",
        statement:
          "The eternal Son took complete human nature in the Virgin’s womb, uniting divine and human natures in one Person. He truly suffered, was crucified, died, and was buried to reconcile humanity to the Father.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "resurrection",
        title: "Christ’s resurrection",
        articleTitle: "Article III · The Resurrection of Christ",
        statement:
          "Christ truly rose bodily from death, ascended into heaven, and remains there until he returns to judge all people at the last day.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "Article IV · The Holy Ghost",
        statement:
          "The Holy Spirit proceeds from the Father and the Son, is one in substance, majesty, and glory with them, and is eternally true God.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "Holy Scripture contains all things necessary to salvation and is the primary rule and guide for Christian faith and practice. Scripture is read with the aid of tradition, reason, and Christian experience.",
        articleTitle: "Articles V–VI · Scripture and the Old Testament",
        sourceIds: ["umc-articles", "umc-scripture", "umc-beliefs"],
      },
      {
        topicId: "original-sin",
        title: "Original sin",
        articleTitle: "Article VII · Original or Birth Sin",
        statement:
          "Original sin is the corruption of human nature inherited from Adam, by which every person is inclined away from righteousness and toward evil.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "free-will",
        title: "Free will & prevenient grace",
        articleTitle: "Article VIII · Free Will",
        statement:
          "Fallen human beings cannot turn themselves toward saving faith or prepare themselves by natural strength. God’s grace in Christ goes before and enables the willing response and continued cooperation of faith.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "salvation",
        title: "Salvation & grace",
        statement:
          "Salvation is God’s gift in Jesus Christ and is received through faith. God’s grace works before conversion, justifies and pardons the repentant believer, and sanctifies the believer in a life of holy love.",
        articleTitle: "Article IX · Justification",
        sourceIds: ["umc-articles", "umc-confession", "umc-beliefs"],
      },
      {
        topicId: "good-works",
        title: "Good works",
        articleTitle: "Article X · Good Works",
        statement:
          "Good works follow justification and are the fruit and evidence of a living faith. They cannot remove sin or earn pardon, yet they please God in Christ.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "supererogation",
        title: "Works beyond duty",
        articleTitle: "Article XI · Works of Supererogation",
        statement:
          "Christians cannot claim to perform more than God requires, because even complete obedience remains a duty owed to God rather than surplus merit.",
        sourceIds: ["umc-articles"],
      },
      {
        topicId: "sin-after-justification",
        title: "Sin after justification",
        articleTitle: "Article XII · Sin After Justification",
        statement:
          "A justified person may fall into sin, but not every later sin is unforgivable. By God’s grace those who fall may repent, rise again, and be restored.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Article XIII · The Church",
        statement:
          "The visible Church is the congregation of faithful people in which the pure Word of God is preached and the sacraments are duly administered according to Christ’s institution.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "purgatory",
        title: "Purgatory and invocation",
        articleTitle: "Article XIV · Purgatory",
        statement:
          "United Methodist standards reject the Roman doctrines of purgatory, pardons, veneration and adoration of images and relics, and invocation of saints as teachings not grounded in Scripture.",
        sourceIds: ["umc-articles"],
      },
      {
        topicId: "worship-language",
        title: "Understandable worship",
        articleTitle: "Article XV · Speaking in the Congregation",
        statement:
          "Public prayer and administration of the sacraments should use language understood by the people.",
        sourceIds: ["umc-articles"],
      },
      {
        topicId: "sacraments",
        title: "The sacraments",
        articleTitle: "Article XVI · The Sacraments",
        statement:
          "Baptism and the Lord’s Supper are the two sacraments ordained by Christ. They are effective signs and means of grace to be received worthily in faith, not spectacles or objects of mere ceremonial handling.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        statement:
          "Baptism is a sacrament and means of grace that initiates a person into Christ’s Church. Infants, children, and adults may be baptized, and a valid Christian baptism is not repeated.",
        articleTitle: "Article XVII · Baptism",
        sourceIds: ["umc-articles", "umc-baptism"],
      },
      {
        topicId: "communion",
        title: "Holy Communion",
        statement:
          "Holy Communion is a sacrament and means of grace in which Christ is truly present by the Holy Spirit. Christ hosts the table, and all who love Christ or desire to love him are invited.",
        articleTitle: "Article XVIII · The Lord’s Supper",
        sourceIds: ["umc-articles", "umc-communion"],
      },
      {
        topicId: "communion-cup",
        title: "Both elements of Communion",
        articleTitle: "Article XIX · Both Kinds",
        statement:
          "Both bread and the cup are to be offered to laypeople in the Lord’s Supper.",
        sourceIds: ["umc-articles", "umc-communion"],
      },
      {
        topicId: "atonement",
        title: "Christ’s one sufficient offering",
        articleTitle: "Article XX · The One Oblation of Christ",
        statement:
          "Christ’s cross is the once-for-all, perfect redemption and satisfaction for all sin. The Communion rite does not repeat that sacrifice as an additional offering for the living or dead.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "clergy-marriage",
        title: "Marriage of ministers",
        articleTitle: "Article XXI · Marriage of Ministers",
        statement:
          "Christian ministers are not commanded to remain unmarried and may marry according to their discernment of faithful service.",
        sourceIds: ["umc-articles"],
      },
      {
        topicId: "rites",
        title: "Rites & ceremonies",
        articleTitle: "Article XXII · Rites and Ceremonies",
        statement:
          "Church rites need not be identical everywhere. Particular churches may adapt or change humanly instituted ceremonies so long as all is done for edification.",
        sourceIds: ["umc-articles"],
      },
      {
        topicId: "civil-government",
        title: "Civil government",
        articleTitle: "Article XXIII · Rulers of the United States",
        statement:
          "Civil rulers exercise authority through constitutional government and are not subject to foreign jurisdiction. United Methodist teaching also calls governments to human rights and Christians to responsible public witness.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "property",
        title: "Property & generosity",
        articleTitle: "Article XXIV · Christian Goods",
        statement:
          "Private possession is lawful, but Christians are obligated to give generously to people in need. Property is a trust under God and should serve human good and the Church’s mission.",
        sourceIds: ["umc-articles", "umc-confession"],
      },
      {
        topicId: "oaths",
        title: "Truthful oaths",
        articleTitle: "Article XXV · A Christian’s Oath",
        statement:
          "Vain and rash swearing is forbidden, but a Christian may take a lawful oath required by public authority when it is made in justice, judgment, and truth.",
        sourceIds: ["umc-articles"],
      },
      {
        topicId: "sanctification",
        title: "Sanctification & Christian perfection",
        articleTitle: "Confession of Faith · Article XI",
        statement:
          "Sanctification is God’s gracious work through Word and Spirit, cleansing and enabling holy love. Entire sanctification is perfect love of God and neighbor, received by faith gradually or instantaneously, while believers remain subject to human weakness and must continue watchfully in grace.",
        sourceIds: ["umc-confession", "umc-foundations"],
      },
    ],
    sources: [
      {
        id: "umc-scripture",
        title: "Theological Guidelines: Scripture",
        publisher: "The United Methodist Church",
        url: "https://www.umc.org/content/theological-guidelines-scripture",
      },
      {
        id: "umc-beliefs",
        title: "What It Means to Be United Methodist",
        publisher: "The United Methodist Church",
        url: "https://www.umc.org/en/content/what-we-believe-what-it-means-to-be-united-methodist",
      },
      {
        id: "umc-baptism",
        title: "By Water and the Spirit",
        publisher: "The United Methodist Church",
        url: "https://www.umc.org/en/content/by-water-and-the-spirit-a-united-methodist-understanding-of-baptism",
      },
      {
        id: "umc-communion",
        title: "This Holy Mystery",
        publisher: "The United Methodist Church",
        url: "https://www.umc.org/-/media/umc-media/2013/12/19/01/24/this-holy-mystery-communion.pdf",
      },
      {
        id: "umc-articles",
        title: "The Articles of Religion of the Methodist Church",
        publisher: "The United Methodist Church",
        url: "https://www.umc.org/content/articles-of-religion",
      },
      {
        id: "umc-confession",
        title: "Confession of Faith of the Evangelical United Brethren Church",
        publisher: "The United Methodist Church",
        url: "https://www.umc.org/en/content/confession-of-faith",
      },
      {
        id: "umc-foundations",
        title: "United Methodist Foundational Documents",
        publisher: "The United Methodist Church",
        url: "https://www.umc.org/en/content/foundational-documents",
      },
    ],
  },
  {
    denominationId: "pcusa",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to the Presbyterian Church (U.S.A.) and maps recurring theological themes across its constitutional Book of Confessions and current Book of Order. The confessions arose in different historical settings, mutually illuminate one another, and remain subordinate to Scripture rather than forming one flattened creed.",
    coverageLabel: "constitutional Reformed themes across confession, order, and worship",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "Scripture is the authoritative witness to Jesus Christ and the rule of faith and life. The church’s confessions guide interpretation while remaining subordinate to Scripture.",
        articleTitle: "The Church and its confessions",
        sourceIds: ["pcusa-theology", "pcusa-confessions"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "The one God is eternally Father, Son, and Holy Spirit. The church receives the ecumenical creeds and Reformed confessions as witnesses to this Trinitarian faith.",
        articleTitle: "The triune God",
        sourceIds: ["pcusa-confessions"],
      },
      {
        topicId: "creation-providence",
        title: "Creation & providence",
        articleTitle: "God’s sovereign grace",
        statement:
          "The triune God freely creates, sustains, and rules all things in wisdom and love. Creation is good, belongs to God, and is directed toward the reconciliation and renewal accomplished in Christ.",
        sourceIds: ["pcusa-confessions", "pcusa-theology"],
      },
      {
        topicId: "humanity-sin",
        title: "Humanity & sin",
        articleTitle: "Created and fallen humanity",
        statement:
          "Human beings are created in God’s image for covenant communion and responsible service. Sin alienates people from God and one another, corrupts personal and social life, and leaves humanity dependent on divine mercy.",
        sourceIds: ["pcusa-confessions"],
      },
      {
        topicId: "christ",
        title: "Jesus Christ",
        articleTitle: "The Word made flesh",
        statement:
          "Jesus Christ is the eternal Son of God made human, truly divine and truly human. Through his faithful life, atoning death, bodily resurrection, ascension, and promised return, God reconciles the world.",
        sourceIds: ["pcusa-confessions"],
      },
      {
        topicId: "salvation",
        title: "Salvation by grace",
        statement:
          "Salvation is God’s gracious gift in Jesus Christ, not a human achievement. The Holy Spirit unites believers to Christ and calls them into a life of gratitude, discipleship, and service.",
        articleTitle: "Justification, election, and gratitude",
        sourceIds: ["pcusa-theology", "pcusa-confessions"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "Life in the Spirit",
        statement:
          "The Holy Spirit gives faith, unites people to Christ, gathers and renews the Church, distributes gifts, comforts and challenges believers, and sends them into God’s mission.",
        sourceIds: ["pcusa-confessions"],
      },
      {
        topicId: "church",
        title: "The Church & mission",
        articleTitle: "The body of Christ",
        statement:
          "The Church is the one, holy, catholic, and apostolic body of Christ under his lordship. It is called to proclaim the gospel, administer the sacraments, nurture disciples, pursue reconciliation, and participate in God’s mission.",
        sourceIds: ["pcusa-confessions", "pcusa-order", "pcusa-identity"],
      },
      {
        topicId: "covenant-life",
        title: "Covenant life",
        articleTitle: "Grace and grateful obedience",
        statement:
          "God’s covenant grace creates a people whose obedience is grateful response rather than a means of earning salvation. Christian life includes prayer, worship, holiness, stewardship, service, and love of neighbor.",
        sourceIds: ["pcusa-confessions"],
      },
      {
        topicId: "worship",
        title: "Worship & the Word",
        articleTitle: "Directory for Worship",
        statement:
          "Christian worship gathers the covenant community around Scripture read and proclaimed, prayer, music, baptism, and the Lord’s Supper. Worship glorifies God and forms the Church for service in the world.",
        sourceIds: ["pcusa-order", "pcusa-worship"],
      },
      {
        topicId: "sacraments",
        title: "The sacraments",
        articleTitle: "Visible signs of grace",
        statement:
          "Baptism and the Lord’s Supper are the two sacraments instituted by Christ. Through material signs and the Holy Spirit, they proclaim God’s promise, connect the Church to Christ, create community, and summon grateful response.",
        sourceIds: ["pcusa-sacraments", "pcusa-order"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        statement:
          "Baptism is the sign and seal of God’s covenant of grace and incorporation into Christ and the Church. Both infants and adults are baptized with water in the triune name, and baptism is not repeated.",
        articleTitle: "Baptism",
        sourceIds: ["pcusa-baptism", "pcusa-order"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        statement:
          "The Lord’s Supper is a sacrament in which the Church receives the sustaining presence of Christ, remembers God’s covenant promise, and is nourished for faithful service.",
        articleTitle: "The Lord’s Supper",
        sourceIds: ["pcusa-sacraments", "pcusa-order"],
      },
      {
        topicId: "polity",
        title: "Presbyterian order",
        articleTitle: "Councils of the Church",
        statement:
          "Christ alone is head of the Church. Congregations, presbyteries, synods, and the General Assembly discern together through ordered councils led by teaching elders and ruling elders, with authority exercised constitutionally and collegially.",
        sourceIds: ["pcusa-order", "pcusa-identity"],
      },
      {
        topicId: "ministry",
        title: "The ministry of all believers",
        articleTitle: "Ordered ministries",
        statement:
          "Every Christian is called to ministry. The Church additionally orders deacons, ruling elders, and ministers of Word and Sacrament for service, governance, proclamation, pastoral care, and sacramental leadership.",
        sourceIds: ["pcusa-order", "pcusa-unique"],
      },
      {
        topicId: "conscience",
        title: "Freedom of conscience",
        articleTitle: "God alone is Lord of the conscience",
        statement:
          "God alone is Lord of the conscience. Church councils may guide faith and order under Scripture, but no human authority may bind conscience with teaching contrary to or beyond the Word of God.",
        sourceIds: ["pcusa-confessions", "pcusa-theology"],
      },
      {
        topicId: "justice-reconciliation",
        title: "Justice, reconciliation & public witness",
        articleTitle: "The Church in the world",
        statement:
          "The gospel calls the Church to confront racism, oppression, violence, poverty, and every form of dehumanization. Reconciliation in Christ joins proclamation to peacemaking, justice, care for creation, and solidarity with people who suffer.",
        sourceIds: ["pcusa-confessions", "pcusa-brief-statement"],
      },
      {
        topicId: "last-things",
        title: "Resurrection & hope",
        articleTitle: "The fulfillment of God’s reign",
        statement:
          "Christ will return, the dead will be raised, and God will judge and renew creation. Christian hope rests in God’s victory over sin and death and the promised communion of the redeemed with God.",
        sourceIds: ["pcusa-confessions", "pcusa-brief-statement"],
      },
    ],
    sources: [
      {
        id: "pcusa-theology",
        title: "Theology",
        publisher: "Presbyterian Church (U.S.A.)",
        url: "https://centernet.pcusa.org/what-we-believe/theology/",
      },
      {
        id: "pcusa-confessions",
        title: "Book of Confessions",
        publisher: "Presbyterian Church (U.S.A.)",
        url: "https://pcusa.org/confessions",
      },
      {
        id: "pcusa-baptism",
        title: "What Presbyterians Believe: The Sacrament of Baptism",
        publisher: "Presbyterian Church (U.S.A.)",
        url: "https://pcusa.org/news-storytelling/news/2016/1/21/what-presbyterians-believe-sacrament-baptism",
      },
      {
        id: "pcusa-sacraments",
        title: "Sacraments",
        publisher: "Presbyterian Church (U.S.A.)",
        url: "https://pcusa.org/about-pcusa/agencies-entities/life-witness/ministry-areas/theology-worship/worship/sacraments",
      },
      {
        id: "pcusa-order",
        title: "Book of Order, 2025–2027",
        publisher: "Presbyterian Church (U.S.A.)",
        url: "https://www.pcusa.org/sites/default/files/2025-08/2025_0724_Book_of_Order_Interactive_2025-2027.pdf",
      },
      {
        id: "pcusa-identity",
        title: "Who Are We as Presbyterians?",
        publisher: "Presbyterian Church (U.S.A.)",
        url: "https://centernet.pcusa.org/what-we-believe/who-are-we-as-presbyterians/",
      },
      {
        id: "pcusa-worship",
        title: "Theology and Worship",
        publisher: "Presbyterian Church (U.S.A.)",
        url: "https://centernet.pcusa.org/ministries/theology-and-worship/",
      },
      {
        id: "pcusa-unique",
        title: "What Makes Us Unique",
        publisher: "Presbyterian Church (U.S.A.)",
        url: "https://centernet.pcusa.org/what-we-believe/what-makes-us-unique/",
      },
      {
        id: "pcusa-brief-statement",
        title: "A Brief Statement of Faith",
        publisher: "Presbyterian Church (U.S.A.)",
        url: "https://pcusa.org/resource/brief-statement-faith",
      },
    ],
  },
  {
    denominationId: "sbc",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile covers the complete article structure of the Baptist Faith and Message 2000, including the 2023 amendment to Article VI. It is a consensus confession adopted by the Southern Baptist Convention and a guiding framework for cooperating churches, not a creed imposed on autonomous congregations or a statement binding every Baptist tradition.",
    coverageLabel: "entries covering all 18 confession articles",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        articleTitle: "I. The Scriptures",
        statement:
          "Scripture is divinely inspired, entirely trustworthy, centered on Christ, and the supreme standard for doctrine and conduct.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "god",
        title: "Doctrine of God",
        articleTitle: "II. God",
        statement:
          "The one living and true God is Creator, Redeemer, Preserver, and Ruler. Father, Son, and Holy Spirit are distinct in person without division of the divine nature.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "creation",
        title: "Humanity & sin",
        articleTitle: "III. Man",
        statement:
          "Human beings are created male and female in God’s image with equal dignity. Humanity fell through sin and can be restored to fellowship with God only by grace.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "salvation",
        title: "Salvation in Christ",
        articleTitle: "IV. Salvation",
        statement:
          "Salvation is freely offered in Christ and received through repentance and faith. It encompasses regeneration, justification, sanctification, and glorification.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "purpose-grace",
        title: "Election & perseverance",
        articleTitle: "V. God’s Purpose of Grace",
        statement:
          "Election is God’s gracious saving purpose and is consistent with human agency. True believers persevere to the end through God’s preserving power.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "government",
        title: "Church & governance",
        articleTitle: "VI. The Church",
        statement:
          "A church is an autonomous congregation of baptized believers governed by Christ through congregational processes. Its two scriptural offices are pastor, elder, or overseer and deacon; the pastoral office is limited to qualified men.",
        sourceIds: ["sbc-bfm", "sbc-governance"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        articleTitle: "VII. Baptism",
        statement:
          "Believer’s baptism by immersion symbolizes union with the crucified and risen Christ and precedes church membership and participation in the Lord’s Supper.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        articleTitle: "VII. The Lord’s Supper",
        statement:
          "The Lord’s Supper is a symbolic act of obedience that memorializes Christ’s death through bread and the fruit of the vine and anticipates his return.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "lords-day",
        title: "Worship & conscience",
        articleTitle: "VIII. The Lord’s Day",
        statement:
          "Sunday commemorates Christ’s resurrection and is observed through public and private worship under Christian conscience and Christ’s lordship.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "kingdom",
        title: "God’s reign",
        articleTitle: "IX. The Kingdom",
        statement:
          "God’s kingdom includes his sovereign rule and his saving reign among those who trust Christ; its final fulfillment awaits Christ’s return.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "last-things",
        title: "Resurrection & judgment",
        articleTitle: "X. Last Things",
        statement:
          "Christ will return visibly, the dead will rise, and all people will face righteous judgment. The redeemed dwell forever with the Lord, while the unrighteous face everlasting punishment.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "mission-prayer",
        title: "Witness & discipleship",
        articleTitle: "XI. Evangelism and Missions",
        statement:
          "Every Christian and church is charged to make disciples of all nations through gospel proclamation, personal witness, and a life consistent with that witness.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "education",
        title: "Christian learning",
        articleTitle: "XII. Education",
        statement:
          "Learning belongs to Christian discipleship. Christian education joins academic responsibility to Christ’s preeminence, Scripture’s authority, and the school’s mission.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "giving",
        title: "Stewardship & generosity",
        articleTitle: "XIII. Stewardship",
        statement:
          "Life and possessions are entrusted by God for his glory and others’ good. Christians should give cheerfully, regularly, proportionately, and generously.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "cooperation",
        title: "Voluntary association",
        articleTitle: "XIV. Cooperation",
        statement:
          "Churches may form voluntary, advisory associations for mission, education, and benevolence. These bodies have no authority over one another or autonomous churches.",
        sourceIds: ["sbc-bfm", "sbc-governance"],
      },
      {
        topicId: "sanctity-life",
        title: "Christian ethics & public life",
        articleTitle: "XV. The Christian and the Social Order",
        statement:
          "Christians should seek righteousness in personal and social life, oppose racism, greed, vice, and sexual immorality, care for vulnerable people, and defend human life from conception to natural death.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "peace-war",
        title: "Peacemaking",
        articleTitle: "XVI. Peace and War",
        statement:
          "Christians should pursue peace on righteous principles, work to end war, and apply Christ’s gospel and law of love to human affairs.",
        sourceIds: ["sbc-bfm"],
      },
      {
        topicId: "religious-liberty",
        title: "Conscience, church & state",
        articleTitle: "XVII. Religious Liberty",
        statement:
          "God alone is Lord of conscience. Church and state should remain separate, civil government should protect religious freedom, and the church should pursue its mission by spiritual means.",
        sourceIds: ["sbc-bfm", "sbc-preamble"],
      },
      {
        topicId: "marriage",
        title: "Marriage, family & children",
        articleTitle: "XVIII. The Family",
        statement:
          "Family is grounded in marriage, blood, or adoption. Marriage is a lifelong covenant between one man and one woman; spouses have equal worth and distinct responsibilities, and parents form children in biblical truth.",
        sourceIds: ["sbc-bfm"],
      },
    ],
    sources: [
      {
        id: "sbc-bfm",
        title: "Baptist Faith and Message 2000 (complete text, with 2023 Article VI amendment)",
        publisher: "Southern Baptist Convention",
        url: "https://bfm.sbc.net/bfm2000/",
      },
      {
        id: "sbc-preamble",
        title: "Report of the Baptist Faith and Message Study Committee",
        publisher: "Southern Baptist Convention",
        url: "https://bfm.sbc.net/preamble/",
      },
      {
        id: "sbc-governance",
        title: "SBC Governance",
        publisher: "Southern Baptist Convention",
        url: "https://www.sbc.net/about/what-we-do/sbc-governance/",
      },
    ],
  },
  {
    denominationId: "assemblies-of-god",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to the U.S. General Council of the Assemblies of God and covers all sixteen articles of its Statement of Fundamental Truths. Article 6 is split into baptism and Communion entries to preserve topic-level comparison; the cooperative fellowship structure leaves room for local expression within these shared doctrines.",
    coverageLabel: "entries covering all 16 Fundamental Truths",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "The Old and New Testaments are verbally inspired by God, reveal God’s will for salvation, and provide the authoritative rule of faith and conduct.",
        articleTitle: "1. The Scriptures Inspired",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "The one true God has revealed himself as the eternal Father, Son, and Holy Spirit, distinct in person while united in divine being and purpose.",
        articleTitle: "2. The One True God",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "christ",
        title: "The deity of Jesus Christ",
        articleTitle: "3. The Deity of the Lord Jesus Christ",
        statement:
          "Jesus Christ is the eternal Son of God, confessed through his virgin birth, sinless life, miracles, substitutionary death, bodily resurrection, and exaltation at God’s right hand.",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "humanity-fall",
        title: "Humanity & the fall",
        articleTitle: "4. The Fall of Man",
        statement:
          "Human beings were created good and upright but voluntarily transgressed, bringing physical and spiritual death—the separation from God—upon the human race.",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "salvation",
        title: "Salvation",
        statement:
          "Humanity’s only hope of redemption is through the blood of Jesus Christ. Salvation is received through repentance toward God and faith in Jesus Christ, bringing regeneration and justification by grace.",
        articleTitle: "5. The Salvation of Man",
        sourceIds: ["ag-fundamental-truths", "ag-core"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism in water",
        statement:
          "Baptism by immersion is commanded for all who repent and believe in Christ as Savior and Lord. It declares the believer’s death with Christ and resurrection to new life.",
        articleTitle: "6. The Ordinances of the Church · Baptism",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "communion",
        title: "Holy Communion",
        statement:
          "The Lord’s Supper uses bread and the fruit of the vine as a symbol of sharing in Christ, a memorial of his suffering and death, and a proclamation of his return.",
        articleTitle: "6. The Ordinances of the Church · Holy Communion",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "spirit-baptism",
        title: "Baptism in the Holy Spirit",
        articleTitle: "7. The Baptism in the Holy Spirit",
        statement:
          "All believers are entitled to and should earnestly seek the promise of the Father, the baptism in the Holy Spirit and fire. This experience is distinct from and subsequent to the new birth and empowers life, service, gifts, and witness.",
        sourceIds: ["ag-fundamental-truths", "ag-core"],
      },
      {
        topicId: "tongues",
        title: "Initial physical evidence",
        articleTitle: "8. The Initial Physical Evidence",
        statement:
          "The baptism of believers in the Holy Spirit is witnessed by the initial physical sign of speaking with other tongues as the Spirit gives utterance, essentially the same gift as tongues but differing in purpose and use.",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "sanctification",
        title: "Sanctification",
        articleTitle: "9. Sanctification",
        statement:
          "Sanctification is separation from evil and dedication to God, made possible through identification with Christ in his death and resurrection and daily yieldedness to the Holy Spirit.",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "church-mission",
        title: "The Church & its mission",
        articleTitle: "10. The Church and Its Mission",
        statement:
          "The Church is Christ’s body and God’s dwelling through the Spirit. Its mission is to evangelize the world, worship God, build a body of believers in the Son’s image, and demonstrate God’s love and compassion.",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "ministry",
        title: "Divinely called ministry",
        articleTitle: "11. The Ministry",
        statement:
          "A divinely called and scripturally ordained ministry leads the Church in evangelization, worship, spiritual formation, and ministries of love and compassion.",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "healing",
        title: "Divine healing",
        articleTitle: "12. Divine Healing",
        statement:
          "Divine healing is integral to the gospel, provided in the atonement, and the privilege of believers. The Church prays for healing while recognizing God’s sovereign action.",
        sourceIds: ["ag-fundamental-truths", "ag-core"],
      },
      {
        topicId: "rapture",
        title: "The blessed hope",
        articleTitle: "13. The Blessed Hope",
        statement:
          "The imminent resurrection of believers who have died and their translation together with living believers to meet the Lord is the Church’s blessed hope.",
        sourceIds: ["ag-fundamental-truths", "ag-core"],
      },
      {
        topicId: "millennium",
        title: "Christ’s millennial reign",
        articleTitle: "14. The Millennial Reign of Christ",
        statement:
          "Christ will visibly return with his saints, save national Israel, and reign on earth for one thousand years, bringing peace and the fulfillment of divine promises.",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "final-judgment",
        title: "Final judgment",
        articleTitle: "15. The Final Judgment",
        statement:
          "The wicked dead will be raised and judged according to their works. Those not found in the Book of Life face everlasting punishment in the lake of fire.",
        sourceIds: ["ag-fundamental-truths"],
      },
      {
        topicId: "new-creation",
        title: "New heavens & new earth",
        articleTitle: "16. The New Heavens and the New Earth",
        statement:
          "Believers await new heavens and a new earth in which righteousness dwells.",
        sourceIds: ["ag-fundamental-truths"],
      },
    ],
    sources: [
      {
        id: "ag-fundamental-truths",
        title: "Statement of Fundamental Truths",
        publisher: "Assemblies of God (USA)",
        url: "https://ag.org/-/media/AGORG/Beliefs/Fundamental-Truths/Statement-of-Fundamental-Truths.pdf",
      },
      {
        id: "ag-core",
        title: "Our Core Doctrines",
        publisher: "Assemblies of God (USA)",
        url: "https://ag.org/beliefs/our-core-doctrines",
      },
    ],
  },
  {
    denominationId: "elca",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to the Evangelical Lutheran Church in America. It covers all twenty-eight articles of the Unaltered Augsburg Confession accepted in the ELCA Constitution, adds the Constitution’s explicit Scripture-and-confessions authority statement, and preserves later ELCA clarifications where cited.",
    coverageLabel: "entries covering all 28 Augsburg Confession articles",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "The canonical Scriptures are the inspired Word of God and the authoritative source and norm of the church’s proclamation, faith, and life. The ecumenical creeds and Lutheran Confessions witness to the gospel disclosed in Scripture.",
        articleTitle: "ELCA Constitution · Chapter 2",
        sourceIds: ["elca-constitution", "elca-beliefs", "elca-authority"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "The one true God is Father, Son, and Holy Spirit: Creator and Preserver, Redeemer and Lord, Regenerator and Sanctifier. The ELCA receives the Apostles’, Nicene, and Athanasian Creeds.",
        articleTitle: "Article I · God",
        sourceIds: ["elca-constitution", "elca-beliefs"],
      },
      {
        topicId: "original-sin",
        title: "Original sin",
        articleTitle: "Article II · Original Sin",
        statement:
          "All people born in the natural way are born without fear and trust of God and with sinful desire. This condition is truly sin and brings condemnation apart from the new birth given through Baptism and the Holy Spirit.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "christ",
        title: "The Son of God",
        articleTitle: "Article III · The Son of God",
        statement:
          "The eternal Son assumed human nature in the Virgin Mary, so that one Christ is truly divine and human. He suffered, died, was buried, rose, ascended, reigns, and will return to judge and renew.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "salvation",
        title: "Salvation by grace",
        statement:
          "God saves sinners by grace alone through Jesus Christ, and this gift is received by faith rather than earned by human works. The Spirit frees the justified person for grateful love and service of the neighbor.",
        articleTitle: "Article IV · Justification",
        sourceIds: ["elca-augsburg", "elca-beliefs"],
      },
      {
        topicId: "ministry",
        title: "The ministry of Word & Sacrament",
        articleTitle: "Article V · The Ministry of the Church",
        statement:
          "God instituted the ministry of teaching the gospel and administering the sacraments so that the Holy Spirit may create justifying faith where and when God pleases.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "new-obedience",
        title: "New obedience",
        articleTitle: "Article VI · The New Obedience",
        statement:
          "Faith is bound to bear the good fruits God commands, not to earn justification but because renewed people serve the neighbor in grateful response to grace.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Article VII · The Church",
        statement:
          "The one holy Church endures as the assembly of saints in which the gospel is taught purely and the sacraments are administered rightly. Agreement in these is sufficient for true church unity; identical human traditions are not required.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "church-members",
        title: "Saints & sinners in the visible Church",
        articleTitle: "Article VIII · What the Church Is",
        statement:
          "The Church is properly the congregation of saints and true believers, although hypocrites and ungodly people remain mixed within its visible fellowship. The sacraments remain effective because of Christ’s institution rather than a minister’s personal righteousness.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "water-baptism",
        title: "Holy Baptism",
        statement:
          "In Baptism, God acts through water and the Word to join the baptized to Christ’s death and resurrection, grant new life, and incorporate the person into the Church. Infants, children, and adults are baptized.",
        articleTitle: "Article IX · Baptism",
        sourceIds: ["elca-augsburg", "elca-means"],
      },
      {
        topicId: "communion",
        title: "Holy Communion",
        statement:
          "Holy Communion is a means of grace in which the risen Christ is truly present, giving his body and blood with bread and wine for forgiveness, life, and the strengthening of faith.",
        articleTitle: "Article X · The Lord’s Supper",
        sourceIds: ["elca-augsburg", "elca-worship", "elca-means"],
      },
      {
        topicId: "confession",
        title: "Confession & absolution",
        articleTitle: "Article XI · Confession",
        statement:
          "Private absolution should be retained in the churches, though penitents need not enumerate every sin because complete accounting is impossible.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "repentance",
        title: "Repentance",
        articleTitle: "Article XII · Repentance",
        statement:
          "Those who sin after Baptism may receive forgiveness whenever they repent. Repentance joins contrition with faith that trusts the absolution and then bears the fruits of a changed life.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "sacraments",
        title: "The use of the sacraments",
        articleTitle: "Article XIII · The Use of the Sacraments",
        statement:
          "Sacraments are signs and testimonies of God’s gracious will, instituted to awaken and confirm faith. They are rightly used when received in faith that trusts the promises attached to them.",
        sourceIds: ["elca-augsburg", "elca-means"],
      },
      {
        topicId: "ordered-ministry",
        title: "Ordered public ministry",
        articleTitle: "Article XIV · Ecclesiastical Order",
        statement:
          "No one should teach publicly in the Church or administer the sacraments without a regular call.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "rites",
        title: "Church rites",
        articleTitle: "Article XV · Ecclesiastical Usages",
        statement:
          "Rites that can be observed without sin and that serve peace and good order may be retained, but consciences must not be burdened as though such human observances were necessary for salvation.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "civil-affairs",
        title: "Civil government & vocation",
        articleTitle: "Article XVI · Civil Affairs",
        statement:
          "Lawful civil institutions and vocations are gifts through which Christians may serve the neighbor. Christians may hold office, judge under law, own property, marry, and participate in public life while obeying God above human commands.",
        sourceIds: ["elca-augsburg", "elca-civic"],
      },
      {
        topicId: "last-things",
        title: "Christ’s return & judgment",
        articleTitle: "Article XVII · Christ’s Return to Judgment",
        statement:
          "Christ will visibly return, raise all the dead, give eternal life and joy to the faithful, and condemn persistent unbelief and evil. The confession rejects an earthly kingdom that displaces this final hope.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "free-will",
        title: "Free will",
        articleTitle: "Article XVIII · Free Will",
        statement:
          "Human beings have freedom in civil matters but cannot produce righteousness before God or spiritual life without the Holy Spirit, who creates faith through Word and Sacrament.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "cause-of-sin",
        title: "The cause of sin",
        articleTitle: "Article XIX · The Cause of Sin",
        statement:
          "God creates and preserves nature but is not the cause of sin. Sin arises from the will of the devil and fallen human beings turning away from God.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "faith-good-works",
        title: "Faith & good works",
        articleTitle: "Article XX · Faith and Good Works",
        statement:
          "Lutheran preaching commends the works God commands while denying that they merit grace. Faith receives reconciliation through Christ and then yields good works for the neighbor.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "saints",
        title: "The remembrance of saints",
        articleTitle: "Article XXI · The Cult of the Saints",
        statement:
          "The saints may be remembered so that believers imitate their faith and good works. Scripture directs Christians to invoke Christ as the sole mediator, reconciler, high priest, and intercessor.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "communion-cup",
        title: "Both elements of Communion",
        articleTitle: "Article XXII · Both Kinds in the Sacrament",
        statement:
          "Both the bread and the cup are given to the laity in the Lord’s Supper in accordance with Christ’s command and apostolic practice.",
        sourceIds: ["elca-augsburg", "elca-means"],
      },
      {
        topicId: "clergy-marriage",
        title: "Marriage of clergy",
        articleTitle: "Article XXIII · Marriage of Priests",
        statement:
          "Clergy may marry. Marriage is a divine ordinance, and compulsory celibacy cannot be imposed as a condition necessary for faithful ministry.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "mass",
        title: "The Mass",
        articleTitle: "Article XXIV · The Mass",
        statement:
          "The Eucharistic liturgy is retained and celebrated reverently to give the sacrament to those desiring it. It proclaims and distributes Christ’s once-for-all promise rather than repeating his sacrifice as a work earning grace.",
        sourceIds: ["elca-augsburg", "elca-worship"],
      },
      {
        topicId: "absolution",
        title: "Absolution & faith",
        articleTitle: "Article XXV · Confession",
        statement:
          "Absolution is God’s forgiving word and should be prized as a means of consolation. Faith trusts the promise spoken in Christ’s name without requiring an impossible enumeration of every sin.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "food-traditions",
        title: "Food and human traditions",
        articleTitle: "Article XXVI · Distinction of Foods",
        statement:
          "Human traditions about foods, fasts, and observances do not justify or make satisfaction for sin. Such disciplines may train the body, but Christian righteousness rests in faith in Christ.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "monastic-vows",
        title: "Monastic vows",
        articleTitle: "Article XXVII · Monastic Vows",
        statement:
          "Vows cannot merit justification or establish a supposedly higher state of Christian perfection. Every lawful vocation can be lived in faith and love, and promises contrary to the gospel do not bind conscience.",
        sourceIds: ["elca-augsburg"],
      },
      {
        topicId: "church-authority",
        title: "Ecclesiastical authority",
        articleTitle: "Article XXVIII · Ecclesiastical Power",
        statement:
          "The Church’s proper authority is exercised through preaching the gospel, forgiving and retaining sins, administering the sacraments, and guarding teaching. Civil government and ecclesiastical ministry have distinct callings and should not usurp one another.",
        sourceIds: ["elca-augsburg", "elca-civic"],
      },
    ],
    sources: [
      {
        id: "elca-beliefs",
        title: "What Lutherans Believe",
        publisher: "Evangelical Lutheran Church in America",
        url: "https://www.elca.org/about-the-elca/who-we-are/beliefs",
      },
      {
        id: "elca-authority",
        title: "Sources of Authority According to the Lutheran Confessions",
        publisher: "Evangelical Lutheran Church in America",
        url: "https://learn.elca.org/jle/sources-of-authority-according-to-the-lutheran-confessions/",
      },
      {
        id: "elca-means",
        title: "The Use of the Means of Grace",
        publisher: "Evangelical Lutheran Church in America",
        url: "https://download.elca.org/ELCA%20Resource%20Repository/The_Use_Of_The_Means_Of_Grace.pdf",
      },
      {
        id: "elca-worship",
        title: "What Worship Means in the ELCA",
        publisher: "Evangelical Lutheran Church in America",
        url: "https://www.elca.org/worship-with-us/about-worship",
      },
      {
        id: "elca-constitution",
        title: "ELCA Constitutions, Bylaws, and Continuing Resolutions, Chapter 2",
        publisher: "Evangelical Lutheran Church in America",
        url: "https://cdn.elca.org/cdn/wp-content/uploads/ELCAConstitutionsBylawsandContinuingResolutionsApr2026.pdf",
      },
      {
        id: "elca-augsburg",
        title: "Confessing Our Faith Together: The Unaltered Augsburg Confession",
        publisher: "Evangelical Lutheran Church in America",
        url: "https://resources.elca.org/wp-content/uploads/Confessing_Our_Faith_Together.pdf",
      },
      {
        id: "elca-civic",
        title: "Faith and Civic Life: Seeking the Wellbeing of All",
        publisher: "Evangelical Lutheran Church in America",
        url: "https://cdn.elca.org/cdn/wp-content/uploads/Faith_and_Civic_Life_Seeking_the_Wellbeing_of_All_Social_Statement.pdf",
      },
    ],
  },
  {
    denominationId: "lcms",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to The Lutheran Church—Missouri Synod and covers all nineteen topics in its synodically adopted 1932 Brief Statement. Baptism and the Lord’s Supper are retained as separate comparison entries within the Statement’s Means of Grace topic, with the 1973 Scriptural and Confessional Principles clarifying authority.",
    coverageLabel: "entries covering all 19 Brief Statement topics",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "The Bible is God’s verbally inspired, inerrant, and infallible Word and the sole rule and norm for Christian doctrine. The Lutheran Confessions are received because they faithfully set forth Scripture’s teaching.",
        articleTitle: "Of the Holy Scriptures",
        sourceIds: ["lcms-beliefs", "lcms-scripture"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "The one true God is Father, Son, and Holy Spirit: three distinct Persons of one divine essence, equal in power, eternity, and majesty.",
        articleTitle: "Of God",
        sourceIds: ["lcms-beliefs", "lcms-brief"],
      },
      {
        topicId: "creation",
        title: "Creation",
        articleTitle: "Of Creation",
        statement:
          "God created heaven and earth by the almighty power of his Word. The LCMS confesses the Genesis creation account as historical and rejects explanations that replace God’s direct creative action with unguided evolutionary development.",
        sourceIds: ["lcms-brief", "lcms-scripture"],
      },
      {
        topicId: "humanity-sin",
        title: "Humanity & sin",
        articleTitle: "Of Man and Sin",
        statement:
          "God created humanity in righteousness and holiness, but the historical fall of Adam and Eve brought sin and death. All people are conceived without true fear and trust of God and cannot restore themselves spiritually.",
        sourceIds: ["lcms-brief", "lcms-scripture"],
      },
      {
        topicId: "redemption",
        title: "Redemption",
        articleTitle: "Of Redemption",
        statement:
          "The eternal Son became truly human, fulfilled the law, suffered and died for every sinner, rose bodily, and reconciled the whole world to God. Christ’s work is complete and universal in scope.",
        sourceIds: ["lcms-brief", "lcms-scripture"],
      },
      {
        topicId: "faith",
        title: "Faith in Christ",
        articleTitle: "Of Faith in Christ",
        statement:
          "Saving faith is trust in the gospel promise that God forgives sins for Christ’s sake. Faith is not a meritorious work but receives the salvation Christ has already won.",
        sourceIds: ["lcms-brief"],
      },
      {
        topicId: "conversion",
        title: "Conversion",
        articleTitle: "Of Conversion",
        statement:
          "Conversion is entirely God’s gracious work through the means of grace. Fallen people do not cooperate in producing faith, though the converted person subsequently wills and works under the Holy Spirit.",
        sourceIds: ["lcms-brief"],
      },
      {
        topicId: "salvation",
        title: "Justification by faith",
        statement:
          "God justifies sinners by grace for Christ’s sake through faith, apart from works of the law. The Holy Spirit creates faith through the gospel and delivers Christ’s benefits through Word and Sacrament.",
        articleTitle: "Of Justification",
        sourceIds: ["lcms-beliefs", "lcms-brief"],
      },
      {
        topicId: "good-works",
        title: "Good works",
        articleTitle: "Of Good Works",
        statement:
          "Good works are necessary fruits of faith and are commanded by God, but they neither cause faith nor earn salvation. The gospel, not coercion, produces willing Christian service.",
        sourceIds: ["lcms-brief"],
      },
      {
        topicId: "means-of-grace",
        title: "The means of grace",
        articleTitle: "Of the Means of Grace",
        statement:
          "The gospel in the written and preached Word, Baptism, and the Lord’s Supper are the divinely appointed means through which God offers and gives forgiveness and through which the Spirit creates and preserves faith.",
        sourceIds: ["lcms-brief", "lcms-scripture"],
      },
      {
        topicId: "water-baptism",
        title: "Holy Baptism",
        statement:
          "Baptism is a means of grace through which God grants forgiveness, regeneration, the Holy Spirit, and salvation. It is administered to infants as well as adults.",
        articleTitle: "Of the Means of Grace · Baptism",
        sourceIds: ["lcms-brief", "lcms-faq"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        statement:
          "In the Lord’s Supper, Christ gives his true body and blood together with bread and wine for forgiveness and the strengthening of faith. The LCMS ordinarily practices close communion.",
        articleTitle: "Of the Means of Grace · The Sacrament of the Altar",
        sourceIds: ["lcms-brief", "lcms-faq"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Of the Church",
        statement:
          "The one holy Christian Church is the communion of all believers in Christ. Its presence is recognized where the gospel is preached and the sacraments are administered, though only God knows every member of this invisible communion.",
        sourceIds: ["lcms-brief"],
      },
      {
        topicId: "ministry",
        title: "The public ministry",
        articleTitle: "Of the Public Ministry",
        statement:
          "The public ministry is divinely instituted to preach the gospel and administer the sacraments on behalf of the Church. Those who hold this office must be rightly called.",
        sourceIds: ["lcms-brief"],
      },
      {
        topicId: "church-state",
        title: "Church & state",
        articleTitle: "Of Church and State",
        statement:
          "Church and civil government are distinct divine institutions. The Church acts through Word and Sacrament, while the state preserves outward order through law; neither should take over the other’s proper work.",
        sourceIds: ["lcms-brief"],
      },
      {
        topicId: "election",
        title: "Election of grace",
        articleTitle: "Of the Election of Grace",
        statement:
          "From eternity God graciously chose in Christ those who will be saved and brings them to faith through the gospel. Scripture teaches election to salvation, not a corresponding predestination to damnation.",
        sourceIds: ["lcms-brief", "lcms-faq"],
      },
      {
        topicId: "sunday",
        title: "Sunday",
        articleTitle: "Of Sunday",
        statement:
          "No particular day is divinely commanded for Christian worship under the new covenant, but the Church freely observes Sunday for orderly gathering around Word and Sacrament and in remembrance of Christ’s resurrection.",
        sourceIds: ["lcms-brief"],
      },
      {
        topicId: "millennium",
        title: "The millennium",
        articleTitle: "Of the Millennium",
        statement:
          "The LCMS rejects an earthly thousand-year kingdom of Christ before the final judgment and confesses that Christ’s present reign culminates in his visible return, resurrection, and judgment.",
        sourceIds: ["lcms-brief"],
      },
      {
        topicId: "antichrist",
        title: "The Antichrist",
        articleTitle: "Of the Antichrist",
        statement:
          "The Brief Statement retains the confessional judgment that the papal office’s claims to divine supremacy and conditions placed on salvation display the marks of the Antichrist, while distinguishing this doctrinal judgment from the faith of individual Roman Catholics.",
        sourceIds: ["lcms-brief", "lcms-faq"],
      },
      {
        topicId: "open-questions",
        title: "Open questions",
        articleTitle: "Of Open Questions",
        statement:
          "Questions Scripture neither answers nor requires for the analogy of faith remain open. No one may establish doctrine by speculation or demand agreement beyond what God’s Word teaches.",
        sourceIds: ["lcms-brief"],
      },
      {
        topicId: "confessions",
        title: "The Lutheran Confessions",
        articleTitle: "Of the Symbols of the Lutheran Church",
        statement:
          "The LCMS subscribes unconditionally to the prophetic and apostolic Scriptures and to the Book of Concord as a true and unadulterated exposition of the Word of God. The Confessions are authoritative because they agree with Scripture, not alongside it as a second source.",
        sourceIds: ["lcms-brief", "lcms-scripture", "lcms-doctrine"],
      },
    ],
    sources: [
      {
        id: "lcms-beliefs",
        title: "Belief and Practice",
        publisher: "The Lutheran Church—Missouri Synod",
        url: "https://www.lcms.org/about/beliefs",
      },
      {
        id: "lcms-scripture",
        title: "Statement of Scriptural and Confessional Principles",
        publisher: "The Lutheran Church—Missouri Synod",
        url: "https://www.lcms.org/about/beliefs/doctrine/statement-of-scriptural-and-confessional-principles",
      },
      {
        id: "lcms-brief",
        title: "Brief Statement of LCMS Doctrinal Position",
        publisher: "The Lutheran Church—Missouri Synod",
        url: "https://www.lcms.org/about/beliefs/doctrine/brief-statement-of-lcms-doctrinal-position",
      },
      {
        id: "lcms-faq",
        title: "Doctrine: Frequently Asked Questions",
        publisher: "The Lutheran Church—Missouri Synod",
        url: "https://www.lcms.org/about/beliefs/faqs/doctrine",
      },
      {
        id: "lcms-doctrine",
        title: "LCMS Doctrine and Adopted Statements",
        publisher: "The Lutheran Church—Missouri Synod",
        url: "https://www.lcms.org/about/beliefs/doctrine",
      },
    ],
  },
  {
    denominationId: "pca",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to the Presbyterian Church in America and covers all thirty-three chapters of its constitutionally subordinate Westminster Confession of Faith. The Larger and Shorter Catechisms remain part of the PCA doctrinal standards and provide fuller exposition.",
    coverageLabel: "entries covering all 33 Westminster Confession chapters",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "The Old and New Testaments are the inspired, inerrant Word of God and the only rule of faith and practice. The Westminster Confession and Catechisms summarize Scripture and remain subordinate to it.",
        articleTitle: "Chapter I · Holy Scripture",
        sourceIds: ["pca-beliefs", "pca-history"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "There is one living and true God in three Persons—Father, Son, and Holy Spirit—of one substance, power, and eternity.",
        articleTitle: "Chapter II · God and the Holy Trinity",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "decree",
        title: "God’s eternal decree",
        articleTitle: "Chapter III · God’s Eternal Decree",
        statement:
          "From eternity God freely and unchangeably ordained all that comes to pass without becoming the author of sin or violating creaturely agency. Election to life rests solely in God’s gracious purpose in Christ.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "creation",
        title: "Creation",
        articleTitle: "Chapter IV · Creation",
        statement:
          "The triune God created the world from nothing in six days, all very good, and made humanity male and female in his image with knowledge, righteousness, holiness, and dominion.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "providence",
        title: "Providence",
        articleTitle: "Chapter V · Providence",
        statement:
          "God preserves, directs, disposes, and governs every creature and event according to wise and holy providence, ordinarily through means, while remaining free to work above or against them.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "fall-sin",
        title: "The fall & sin",
        articleTitle: "Chapter VI · The Fall of Man, Sin, and Punishment",
        statement:
          "Adam and Eve fell by willful disobedience. Their guilt and corrupted nature pass to their natural descendants, producing actual sins and making every person subject to spiritual and physical death apart from Christ.",
        sourceIds: ["pca-beliefs", "pca-good-news"],
      },
      {
        topicId: "covenant",
        title: "God’s covenant",
        articleTitle: "Chapter VII · God’s Covenant with Man",
        statement:
          "God voluntarily relates to humanity by covenant. After the covenant of works was broken, God established the covenant of grace, freely offering sinners life and salvation through faith in Jesus Christ.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "mediator",
        title: "Christ the mediator",
        articleTitle: "Chapter VIII · Christ the Mediator",
        statement:
          "The eternal Son became truly human without sin to be prophet, priest, king, head, and Savior. By his obedience, sacrifice, resurrection, ascension, intercession, and return he certainly purchases and applies redemption to the elect.",
        sourceIds: ["pca-beliefs", "pca-good-news"],
      },
      {
        topicId: "free-will",
        title: "Free will",
        articleTitle: "Chapter IX · Free Will",
        statement:
          "Human choice is neither forced nor naturally determined, yet the fall removed the ability to choose spiritual good accompanying salvation. Grace renews the will, and glory will make it perfectly free for good.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "effectual-calling",
        title: "Effectual calling",
        articleTitle: "Chapter X · Effectual Calling",
        statement:
          "At the appointed time the Holy Spirit effectually calls those predestined to life, enlightening and renewing them so that they freely come to Christ by grace alone.",
        sourceIds: ["pca-beliefs", "pca-history"],
      },
      {
        topicId: "salvation",
        title: "Salvation by sovereign grace",
        statement:
          "God saves sinners according to his sovereign grace through the redeeming work of Christ. The Spirit effectually calls and renews, and the believer is justified by faith alone and preserved by God.",
        articleTitle: "Chapter XI · Justification",
        sourceIds: ["pca-about", "pca-good-news"],
      },
      {
        topicId: "adoption",
        title: "Adoption",
        articleTitle: "Chapter XII · Adoption",
        statement:
          "All who are justified are received as God’s children, given the Spirit of adoption, granted access to the Father, disciplined in love, and made heirs of everlasting salvation.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "sanctification",
        title: "Sanctification",
        articleTitle: "Chapter XIII · Sanctification",
        statement:
          "Those united to Christ are progressively sanctified throughout the whole person by Word and Spirit. Sin’s dominion is destroyed, though a lifelong conflict between flesh and Spirit remains.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "saving-faith",
        title: "Saving faith",
        articleTitle: "Chapter XIV · Saving Faith",
        statement:
          "The Spirit ordinarily creates and strengthens saving faith through the ministry of the Word, sacraments, and prayer. Faith receives Christ alone for justification, sanctification, and eternal life.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "repentance",
        title: "Repentance unto life",
        articleTitle: "Chapter XV · Repentance unto Life",
        statement:
          "Repentance is an evangelical grace in which sinners grieve and hate sin, turn from it to God, and pursue new obedience. No sin is too small to deserve condemnation or too great for true repentance to obtain pardon.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "good-works",
        title: "Good works",
        articleTitle: "Chapter XVI · Good Works",
        statement:
          "Good works are those God commands in Scripture. They are fruits and evidences of faith and gratitude but cannot merit pardon or eternal life.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "perseverance",
        title: "Perseverance of the saints",
        articleTitle: "Chapter XVII · Perseverance of the Saints",
        statement:
          "Those effectually called and sanctified cannot finally fall away but will persevere to the end because of God’s decree, Christ’s merit and intercession, and the abiding Spirit.",
        sourceIds: ["pca-beliefs", "pca-history"],
      },
      {
        topicId: "assurance",
        title: "Assurance of grace",
        articleTitle: "Chapter XVIII · Assurance of Grace and Salvation",
        statement:
          "Believers may attain a well-grounded assurance of salvation through God’s promises, the evidence of grace, and the Spirit’s witness, though assurance may be shaken and later revived.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "law",
        title: "The law of God",
        articleTitle: "Chapter XIX · The Law of God",
        statement:
          "The moral law permanently binds all people and directs believers in grateful obedience, while ceremonial laws are fulfilled and judicial laws have expired except for their general equity.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "liberty-conscience",
        title: "Christian liberty & conscience",
        articleTitle: "Chapter XX · Christian Liberty and Liberty of Conscience",
        statement:
          "Christ frees believers from guilt, condemnation, and bondage to human doctrines. God alone is Lord of the conscience, and liberty must serve holiness rather than excuse sin.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "worship-sabbath",
        title: "Worship & the Sabbath",
        articleTitle: "Chapter XXI · Religious Worship and the Sabbath Day",
        statement:
          "God alone determines acceptable worship and is worshiped through Christ. Prayer, Scripture, preaching, sacraments, oaths, and fasting belong to worship, and the first day is kept holy as the Christian Sabbath.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "oaths-vows",
        title: "Oaths & vows",
        articleTitle: "Chapter XXII · Lawful Oaths and Vows",
        statement:
          "A lawful oath solemnly calls God to witness truth and may be taken when imposed by legitimate authority. Vows are made only to God, voluntarily, truthfully, and for duties consistent with Scripture.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "civil-magistrate",
        title: "Civil government",
        articleTitle: "Chapter XXIII · The Civil Magistrate",
        statement:
          "God ordains civil authorities for public good, justice, and peace. Christians may hold office and must obey lawful commands while the state may not control the Church’s ministry.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "marriage",
        title: "Marriage & divorce",
        articleTitle: "Chapter XXIV · Marriage and Divorce",
        statement:
          "Marriage is a covenant between one man and one woman for mutual help, the increase of humankind and Church, and the prevention of sexual immorality. Scripture alone identifies legitimate grounds for divorce.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Chapter XXV · The Church",
        statement:
          "The catholic invisible Church consists of all the elect united to Christ. The visible Church includes those professing true religion and their children and is given ministry, Scriptures, and ordinances for gathering and perfecting the saints.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "communion-saints",
        title: "Communion of saints",
        articleTitle: "Chapter XXVI · Communion of Saints",
        statement:
          "Believers united to Christ share in his graces and in one another’s gifts and obligations. Their communion requires mutual service in spiritual and material need without erasing personal property.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "sacraments",
        title: "The sacraments",
        articleTitle: "Chapter XXVII · The Sacraments",
        statement:
          "Sacraments are holy signs and seals of the covenant of grace that represent Christ and his benefits, distinguish the Church, and bind believers to God’s service. The New Testament has Baptism and the Lord’s Supper.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        statement:
          "Baptism is a sacrament and covenant sign and seal of incorporation into the visible Church, regeneration, remission of sins, and belonging to God. It is administered to believers and their infant children.",
        articleTitle: "Chapter XXVIII · Baptism",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        statement:
          "The Lord’s Supper is a sacrament in which worthy receivers spiritually feed on Christ by faith. Bread and wine remain unchanged, while believers truly receive and apply the benefits of Christ’s death.",
        articleTitle: "Chapter XXIX · The Lord’s Supper",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "discipline",
        title: "Church discipline",
        articleTitle: "Chapter XXX · Church Censures",
        statement:
          "Christ entrusts church officers with spiritual discipline to reclaim offenders, deter sin, protect the Church’s purity and honor, and prevent divine judgment, using admonition, suspension, and excommunication as appropriate.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "councils",
        title: "Synods & councils",
        articleTitle: "Chapter XXXI · Synods and Councils",
        statement:
          "Church assemblies decide ministerially—not infallibly—questions of faith, conscience, worship, and government from Scripture. Their decisions should be received when consonant with God’s Word.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "death-resurrection",
        title: "Death & resurrection",
        articleTitle: "Chapter XXXII · The State after Death and Resurrection",
        statement:
          "At death bodies return to dust while souls immediately return to God. At the last day all the dead will be raised with their own bodies, transformed and reunited with their souls.",
        sourceIds: ["pca-beliefs"],
      },
      {
        topicId: "last-judgment",
        title: "The last judgment",
        articleTitle: "Chapter XXXIII · The Last Judgment",
        statement:
          "God has appointed a day when Christ will judge angels and humanity, revealing all and assigning the righteous to eternal life and the wicked to everlasting punishment.",
        sourceIds: ["pca-beliefs"],
      },
    ],
    sources: [
      {
        id: "pca-beliefs",
        title: "What We Believe",
        publisher: "Presbyterian Church in America",
        url: "https://pcanet.org/beliefs/",
      },
      {
        id: "pca-about",
        title: "About the PCA",
        publisher: "Presbyterian Church in America",
        url: "https://pcanet.org/about-the-pca/",
      },
      {
        id: "pca-history",
        title: "A Brief History of the PCA",
        publisher: "Presbyterian Church in America",
        url: "https://pcanet.org/history/",
      },
      {
        id: "pca-good-news",
        title: "The Good News",
        publisher: "Presbyterian Church in America",
        url: "https://pcanet.org/good-news/",
      },
    ],
  },
  {
    denominationId: "gmc",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile uses the Global Methodist Church’s final Book of Doctrines and Discipline effective January 1, 2025 and covers all twenty-five Articles of Religion, with the Confession of Faith supplying its fuller sanctification language. The denomination is developing a proposed combined standard, but that unfinished work is not treated as adopted doctrine.",
    coverageLabel: "entries covering all 25 current Articles of Religion",
    doctrines: [
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "There is one living and true God—Father, Son, and Holy Spirit—three Persons of one substance, power, and eternity. The church affirms the Apostles’ and Nicene Creeds and the Definition of Chalcedon.",
        articleTitle: "Article I · Faith in the Holy Trinity",
        sourceIds: ["gmc-doctrine"],
      },
      {
        topicId: "christ",
        title: "The incarnate Son",
        articleTitle: "Article II · The Word, or Son of God",
        statement:
          "The eternal Son took complete human nature in the Virgin’s womb, uniting divine and human natures in one Person. He truly suffered, was crucified, died, and was buried to reconcile humanity to the Father.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "resurrection",
        title: "Christ’s resurrection",
        articleTitle: "Article III · The Resurrection of Christ",
        statement:
          "Christ truly rose bodily, ascended into heaven, and remains there until he returns to judge all people at the last day.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "Article IV · The Holy Ghost",
        statement:
          "The Holy Spirit proceeds from the Father and the Son, is one in substance, majesty, and glory with them, and is eternally true God.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "Holy Scripture is the primary rule and authority for faith, morals, and service, against which every other authority is measured. The church also receives the historic creeds and classical Wesleyan doctrinal standards.",
        articleTitle: "Articles V–VI · Scripture and the Old Testament",
        sourceIds: ["gmc-book", "gmc-doctrine", "gmc-standards"],
      },
      {
        topicId: "original-sin",
        title: "Original sin",
        articleTitle: "Article VII · Original or Birth Sin",
        statement:
          "Original sin is the corruption of human nature inherited from Adam, by which every person is inclined away from righteousness and toward evil.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "free-will",
        title: "Free will & grace",
        articleTitle: "Article VIII · Free Will",
        statement:
          "Fallen people cannot turn themselves toward saving faith by natural strength. Grace in Christ goes before and enables a willing response and continued cooperation.",
        sourceIds: ["gmc-book", "gmc-formation"],
      },
      {
        topicId: "salvation",
        title: "The Wesleyan way of salvation",
        statement:
          "Salvation is God’s grace in Jesus Christ, working preveniently to awaken, justifying the repentant believer through faith, and sanctifying the believer toward holiness of heart and life.",
        articleTitle: "Article IX · Justification",
        sourceIds: ["gmc-book", "gmc-formation"],
      },
      {
        topicId: "good-works",
        title: "Good works",
        articleTitle: "Article X · Good Works",
        statement:
          "Good works follow justification as the fruit and evidence of living faith. They do not remove sin or earn pardon.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "supererogation",
        title: "Works beyond duty",
        articleTitle: "Article XI · Works of Supererogation",
        statement:
          "Christians cannot claim to perform more than God requires, because complete obedience remains a duty rather than surplus merit.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "sin-after-justification",
        title: "Sin after justification",
        articleTitle: "Article XII · Sin After Justification",
        statement:
          "A justified person may fall into sin, but by God’s grace those who fall may repent, rise again, and be restored.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Article XIII · The Church",
        statement:
          "The visible Church is the congregation of faithful people in which God’s Word is preached and the sacraments are duly administered according to Christ’s institution.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "purgatory",
        title: "Purgatory and invocation",
        articleTitle: "Article XIV · Purgatory",
        statement:
          "The standards reject purgatory, pardons, adoration of images and relics, and invocation of saints as teachings not grounded in Scripture.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "worship-language",
        title: "Understandable worship",
        articleTitle: "Article XV · Speaking in the Congregation",
        statement:
          "Public prayer and administration of the sacraments should use language understood by the people.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "sacraments",
        title: "The sacraments",
        articleTitle: "Article XVI · The Sacraments",
        statement:
          "Baptism and the Lord’s Supper are the two sacraments ordained by Christ, effective signs and means of grace to be received in faith.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        statement:
          "Baptism is a sacrament, sign of regeneration and new birth, and means through which God works invisibly in the believer. Both infants and professing believers are baptized, and Christian baptism is not repeated.",
        articleTitle: "Article XVII · Baptism",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        statement:
          "The Lord’s Supper is a sacrament of redemption through Christ’s death and a means by which believers receive grace and are spiritually nourished. The bread and cup are received in faithful participation rather than as a repeated sacrifice.",
        articleTitle: "Article XVIII · The Lord’s Supper",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "communion-cup",
        title: "Both elements of Communion",
        articleTitle: "Article XIX · Both Kinds",
        statement:
          "Both the bread and the cup are to be offered to laypeople in the Lord’s Supper.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "atonement",
        title: "Christ’s one sufficient offering",
        articleTitle: "Article XX · The One Oblation of Christ",
        statement:
          "Christ’s cross is the once-for-all, perfect redemption and satisfaction for sin; Communion does not repeat that sacrifice.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "clergy-marriage",
        title: "Marriage of ministers",
        articleTitle: "Article XXI · Marriage of Ministers",
        statement:
          "Christian ministers are not commanded to remain unmarried and may marry according to their discernment of faithful service.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "rites",
        title: "Rites & ceremonies",
        articleTitle: "Article XXII · Rites and Ceremonies",
        statement:
          "Church rites need not be identical everywhere; churches may adapt humanly instituted ceremonies for edification.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "civil-government",
        title: "Civil government",
        articleTitle: "Article XXIII · Rulers of the United States",
        statement:
          "Civil rulers exercise constitutional authority and Christians owe lawful civic responsibility while maintaining obedience to God.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "property",
        title: "Property & generosity",
        articleTitle: "Article XXIV · Christian Goods",
        statement:
          "Private possession is lawful, but Christians must give generously to people in need and use property as a trust under God.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "oaths",
        title: "Truthful oaths",
        articleTitle: "Article XXV · A Christian’s Oath",
        statement:
          "Vain and rash swearing is forbidden, but a lawful oath may be made before public authority in justice, judgment, and truth.",
        sourceIds: ["gmc-book"],
      },
      {
        topicId: "sanctification",
        title: "Sanctification & Christian perfection",
        articleTitle: "Confession of Faith · Article XI",
        statement:
          "Sanctification is God’s gracious work through Word and Spirit, cleansing and enabling holy love. Entire sanctification is perfect love of God and neighbor, received through faith while believers remain watchful against sin and spiritual pride.",
        sourceIds: ["gmc-book", "gmc-catechism"],
      },
    ],
    sources: [
      {
        id: "gmc-book",
        title: "Book of Doctrines and Discipline",
        publisher: "The Global Methodist Church",
        url: "https://www.globalmethodist.org/books-of-doctrines---discipline",
      },
      {
        id: "gmc-doctrine",
        title: "First Things First: Part One of the Book of Doctrines and Discipline",
        publisher: "The Global Methodist Church",
        url: "https://www.globalmethodist.org/first-things-first-part-one-of-the-transitional-book-of-doctrines-and-discipline/",
      },
      {
        id: "gmc-formation",
        title: "Our Formation",
        publisher: "The Global Methodist Church",
        url: "https://www.globalmethodist.org/launch-information",
      },
      {
        id: "gmc-standards",
        title: "Doctrinal Standards: The Articles of Religion and the Confession of Faith",
        publisher: "The Global Methodist Church",
        url: "https://www.globalmethodist.org/doctrinal-standards-the-articles-of-religion-and-the-confession-of-faith",
      },
      {
        id: "gmc-catechism",
        title: "Catechism for the Global Methodist Church",
        publisher: "The Global Methodist Church",
        url: "https://globalmethodist.org/wp-content/uploads/2022/08/Catechism.pdf",
      },
    ],
  },
  {
    denominationId: "ame",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to the African Methodist Episcopal Church and covers every one of its Twenty-Five Articles of Religion, together with the Apostles’ Creed displayed by the denomination as the basic foundation of its belief.",
    coverageLabel: "entries covering all 25 AME Articles of Religion",
    doctrines: [
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "There is one living and true God, and in the unity of the Godhead are three Persons of one substance, power, and eternity: Father, Son, and Holy Spirit.",
        articleTitle: "Article I · Faith in the Holy Trinity",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "christ",
        title: "The incarnate Son",
        articleTitle: "Article II · The Word, or Son of God",
        statement:
          "The eternal Son took complete human nature in the Virgin’s womb, uniting divine and human natures in one Christ, who suffered and died as the sacrifice for original guilt and actual sins.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "resurrection",
        title: "Christ’s resurrection",
        articleTitle: "Article III · The Resurrection of Christ",
        statement:
          "Christ truly rose bodily, ascended into heaven, and remains there until he returns to judge all people at the last day.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "Article IV · The Holy Ghost",
        statement:
          "The Holy Spirit proceeds from the Father and the Son and is one in substance, majesty, and glory with them, eternally true God.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "Holy Scripture contains all things necessary to salvation. Nothing not read in Scripture or proved from it may be required as an article of faith or as necessary for salvation.",
        articleTitle: "Articles V–VI · Scripture and the Old Testament",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "original-sin",
        title: "Original sin",
        articleTitle: "Article VII · Original or Birth Sin",
        statement:
          "Original sin is the corruption of every person’s nature inherited from Adam, inclining humanity away from righteousness and toward evil.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "free-will",
        title: "Free will & grace",
        articleTitle: "Article VIII · Free Will",
        statement:
          "Fallen people cannot turn toward saving faith by natural strength; God’s grace in Christ goes before and works with the willing response.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "salvation",
        title: "Justification & grace",
        statement:
          "Human beings cannot turn to God by natural strength alone and require God’s prevenient and cooperating grace. Sinners are accounted righteous only through the merit of Jesus Christ by faith, not by their works.",
        articleTitle: "Article IX · Justification",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "good-works",
        title: "Good works",
        articleTitle: "Article X · Good Works",
        statement:
          "Good works follow justification as fruits of living faith. They cannot remove sin or endure the severity of divine judgment apart from grace.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "supererogation",
        title: "Works beyond duty",
        articleTitle: "Article XI · Works of Supererogation",
        statement:
          "Christians cannot claim to do more than God requires, since complete obedience remains a duty owed to God.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "sin-after-justification",
        title: "Sin after justification",
        articleTitle: "Article XII · Sin After Justification",
        statement:
          "Not every sin committed after justification is unforgivable. Those who fall may receive grace to repent and be restored.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Article XIII · The Church",
        statement:
          "The visible Church is a congregation of faithful people in which God’s Word is preached and the sacraments are duly administered according to Christ’s institution.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "purgatory",
        title: "Purgatory and invocation",
        articleTitle: "Article XIV · Purgatory",
        statement:
          "The Articles reject purgatory, pardons, adoration of images and relics, and invocation of saints as teachings not grounded in Scripture.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "worship-language",
        title: "Understandable worship",
        articleTitle: "Article XV · Speaking in the Congregation",
        statement:
          "Public prayer and the administration of sacraments should be conducted in language understood by the people.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "sacraments",
        title: "The sacraments",
        articleTitle: "Article XVI · The Sacraments",
        statement:
          "Baptism and the Lord’s Supper are the two Gospel sacraments ordained by Christ and are effective signs of grace to be received rightly in faith.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        statement:
          "Baptism is a sacrament, sign of regeneration or new birth, and means of grace. The baptism of young children is retained in the Church.",
        articleTitle: "Article XVII · Baptism",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        statement:
          "The Lord’s Supper is a sacrament of Christian redemption through Christ’s death. The Body of Christ is received and eaten in a heavenly and spiritual manner through faith, and the cup is given to the laity.",
        articleTitle: "Article XVIII · The Lord’s Supper",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "communion-cup",
        title: "Both elements of Communion",
        articleTitle: "Article XIX · Both Kinds",
        statement:
          "Both bread and the cup are given to laypeople in the Lord’s Supper.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "atonement",
        title: "Christ’s one sufficient offering",
        articleTitle: "Article XX · The One Oblation of Christ",
        statement:
          "Christ’s once-for-all cross is the perfect redemption and satisfaction for sin; Communion does not repeat that sacrifice.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "clergy-marriage",
        title: "Marriage of ministers",
        articleTitle: "Article XXI · Marriage of Ministers",
        statement:
          "Christian ministers are not commanded to remain unmarried and may marry according to their discernment.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "rites",
        title: "Rites & ceremonies",
        articleTitle: "Article XXII · Rites and Ceremonies",
        statement:
          "Rites need not be identical everywhere; particular churches may adapt humanly instituted ceremonies for edification.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "civil-government",
        title: "Civil government & citizenship",
        articleTitle: "Article XXIII · Civil Government",
        statement:
          "AME members are called as citizens of sovereign nations to obey just laws, respect constitutional order, and support just government while preserving their first obedience to God.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "property",
        title: "Property & generosity",
        articleTitle: "Article XXIV · Christian Goods",
        statement:
          "Private possession is lawful, but Christians must give generously from what they possess to people who are poor.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "oaths",
        title: "Truthful oaths",
        articleTitle: "Article XXV · A Christian’s Oath",
        statement:
          "Vain and rash swearing is forbidden, but a lawful oath may be made before public authority in justice, judgment, and truth.",
        sourceIds: ["ame-beliefs"],
      },
      {
        topicId: "apostles-creed",
        title: "The Apostles’ Creed",
        articleTitle: "The historic creed",
        statement:
          "The AME Church confesses the Apostles’ Creed: the Father as Creator, Jesus Christ as the Spirit-conceived and virgin-born Son who died, rose, ascended, and will judge, and the Holy Spirit, universal Church, communion of saints, forgiveness, resurrection, and everlasting life.",
        sourceIds: ["ame-beliefs"],
      },
    ],
    sources: [
      {
        id: "ame-beliefs",
        title: "Our Beliefs: Apostles’ Creed and Twenty-Five Articles of Religion",
        publisher: "African Methodist Episcopal Church",
        url: "https://www.ame-church.com/our-church/our-beliefs/",
      },
      {
        id: "ame-foundations",
        title: "Spiritual Foundations of African Methodism",
        publisher: "African Methodist Episcopal Church",
        url: "https://www.ame-church.com/wp-content/uploads/2015/08/SPIRITUAL-FOUNDATIONS.pdf",
      },
    ],
  },
  {
    denominationId: "church-of-england",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to the Church of England and covers all Thirty-Nine Articles of Religion using the Church’s official text. The Articles are historical formularies read alongside the creeds, Book of Common Prayer, Ordinal, and current authorized liturgy.",
    coverageLabel: "entries covering all 39 Articles of Religion",
    doctrines: [
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "There is one living and true God in three Persons—Father, Son, and Holy Spirit—of one substance, power, and eternity. The Nicene Creed gives the Church’s central confession of this faith.",
        articleTitle: "Article I · Faith in the Holy Trinity",
        sourceIds: ["coe-beliefs", "coe-nicene"],
      },
      {
        topicId: "christ",
        title: "The incarnate Word",
        articleTitle: "Article II · The Word or Son of God",
        statement:
          "The eternal Son took complete human nature from the Virgin Mary, uniting divine and human natures in one Christ, who truly suffered, died, and became the sacrifice for original and actual sins.",
        sourceIds: ["coe-articles", "coe-nicene"],
      },
      {
        topicId: "descent",
        title: "Christ’s descent",
        articleTitle: "Article III · The Going Down of Christ into Hell",
        statement:
          "As Christ died and was buried for humanity, so the Articles confess that he descended to the dead.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "resurrection",
        title: "Resurrection & ascension",
        articleTitle: "Article IV · The Resurrection of Christ",
        statement:
          "Christ truly rose bodily, ascended into heaven, and reigns there until he returns to judge all people at the last day.",
        sourceIds: ["coe-articles", "coe-nicene"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "Article V · The Holy Ghost",
        statement:
          "The Holy Spirit proceeds from the Father and the Son and is one substance, majesty, and glory with them, eternally true God.",
        sourceIds: ["coe-articles", "coe-nicene"],
      },
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "Holy Scripture contains all things necessary to salvation. The Church receives the canonical Scriptures, the historic creeds, and its formularies as authoritative witnesses to the apostolic faith.",
        articleTitle: "Article VI · Sufficiency of the Holy Scriptures",
        sourceIds: ["coe-beliefs", "coe-articles"],
      },
      {
        topicId: "old-testament",
        title: "The Old Testament",
        articleTitle: "Article VII · The Old Testament",
        statement:
          "The Old and New Testaments reveal one saving purpose in Christ. Ceremonial and civil laws given to Israel do not bind Christians, while the moral commandments remain.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "creeds",
        title: "The creeds",
        articleTitle: "Article VIII · The Three Creeds",
        statement:
          "The Nicene and Apostles’ Creeds, together with the faith historically expressed by the Athanasian Creed, are received because their teaching can be proved from Scripture.",
        sourceIds: ["coe-articles", "coe-nicene"],
      },
      {
        topicId: "original-sin",
        title: "Original sin",
        articleTitle: "Article IX · Original or Birth Sin",
        statement:
          "Original sin is the inherited corruption of human nature, inclining every person away from God, and remains a disorder even in the regenerate.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "free-will",
        title: "Free will & grace",
        articleTitle: "Article X · Free Will",
        statement:
          "After the fall, people cannot turn themselves toward saving faith by natural strength; God’s grace in Christ must go before and work with the willing response.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "salvation",
        title: "Salvation in Christ",
        statement:
          "Jesus Christ, truly God and truly human, offered the sufficient sacrifice for human sin. Sinners are justified by faith through Christ’s merit rather than their own works.",
        articleTitle: "Article XI · Justification",
        sourceIds: ["coe-articles", "coe-nicene"],
      },
      {
        topicId: "good-works",
        title: "Good works",
        articleTitle: "Article XII · Good Works",
        statement:
          "Good works follow justification and spring from faith. They cannot put away sin or merit salvation but please God in Christ and show living faith.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "works-before-grace",
        title: "Works before justification",
        articleTitle: "Article XIII · Works before Justification",
        statement:
          "Works done before Christ’s grace and the Spirit’s inspiration do not merit grace or prepare a claim upon God because they do not arise from faith.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "supererogation",
        title: "Works beyond duty",
        articleTitle: "Article XIV · Works of Supererogation",
        statement:
          "No one can perform more than God requires, since even complete obedience remains a duty owed to God.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "christ-sinless",
        title: "Christ alone without sin",
        articleTitle: "Article XV · Christ Alone without Sin",
        statement:
          "Christ shared human nature yet was entirely without sin. All other people, including the baptized, still offend and need forgiveness.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "sin-after-baptism",
        title: "Sin after Baptism",
        articleTitle: "Article XVI · Sin after Baptism",
        statement:
          "Not every serious sin after Baptism is unforgivable. Those who fall may receive God’s grace to repent and be restored.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "predestination",
        title: "Predestination & election",
        articleTitle: "Article XVII · Predestination and Election",
        statement:
          "Predestination to life is God’s gracious purpose in Christ and comforts faithful believers, but speculation detached from God’s promises can become spiritually dangerous.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "christ-alone",
        title: "Salvation through Christ alone",
        articleTitle: "Article XVIII · Obtaining Salvation by Christ",
        statement:
          "The Articles reject the claim that people are saved by sincerely following any religion or moral law; Holy Scripture presents Jesus Christ as the name in which salvation is given.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "church",
        title: "The visible Church",
        articleTitle: "Article XIX · The Church",
        statement:
          "The visible Church is a congregation of faithful people in which God’s Word is preached and the sacraments are duly administered according to Christ’s ordinance.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "church-authority",
        title: "The Church’s authority",
        articleTitle: "Article XX · Authority of the Church",
        statement:
          "The Church may decree rites and exercise authority in controversies of faith but may not ordain anything contrary to Scripture or require it as necessary for salvation.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "councils",
        title: "General councils",
        articleTitle: "Article XXI · Authority of General Councils",
        statement:
          "General councils require lawful authority and may err; their decrees bind as necessary to salvation only when grounded in Scripture.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "purgatory",
        title: "Purgatory and invocation",
        articleTitle: "Article XXII · Purgatory",
        statement:
          "The Articles reject purgatory, pardons, adoration of images and relics, and invocation of saints as teachings without scriptural warrant.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "ministry-call",
        title: "Lawful ministry",
        articleTitle: "Article XXIII · Ministering in the Congregation",
        statement:
          "No one should preach publicly or administer the sacraments without being lawfully called and sent by those authorized by the Church.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "worship-language",
        title: "Understandable worship",
        articleTitle: "Article XXIV · Speaking in the Congregation",
        statement:
          "Public prayer and administration of the sacraments should use language understood by the people.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "sacraments",
        title: "The sacraments",
        articleTitle: "Article XXV · The Sacraments",
        statement:
          "Baptism and the Lord’s Supper are Gospel sacraments ordained by Christ and effective signs of grace received in faith. Five other sacramental rites do not have the same Gospel institution.",
        sourceIds: ["coe-articles", "coe-catechism"],
      },
      {
        topicId: "unworthy-ministers",
        title: "Unworthy ministers",
        articleTitle: "Article XXVI · Unworthiness of Ministers",
        statement:
          "The effect of Christ’s ordinance and promise does not depend on a minister’s moral worthiness, though ministers guilty of evil should be disciplined.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        statement:
          "Baptism is a sacrament, sign of regeneration or new birth, and means of grace by which a person is joined to Christ and the Church. The Church baptizes infants as well as professing believers.",
        articleTitle: "Article XXVII · Baptism",
        sourceIds: ["coe-catechism", "coe-initiation"],
      },
      {
        topicId: "communion",
        title: "Holy Communion",
        statement:
          "Holy Communion is a sacrament and means of grace instituted by Christ. Faithful communicants truly receive Christ spiritually; the rite proclaims his once-for-all sacrifice and nourishes the Church in grace.",
        articleTitle: "Article XXVIII · The Lord’s Supper",
        sourceIds: ["coe-articles", "coe-communion"],
      },
      {
        topicId: "unworthy-communion",
        title: "Unworthy reception",
        articleTitle: "Article XXIX · The Wicked and the Lord’s Supper",
        statement:
          "Those without living faith may receive the outward signs but do not spiritually partake of Christ; unworthy reception brings judgment rather than grace.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "communion-cup",
        title: "Both elements of Communion",
        articleTitle: "Article XXX · Both Kinds",
        statement:
          "Both bread and the cup are to be administered to laypeople in the Lord’s Supper.",
        sourceIds: ["coe-articles", "coe-communion"],
      },
      {
        topicId: "atonement",
        title: "Christ’s one sufficient offering",
        articleTitle: "Article XXXI · Christ’s One Oblation",
        statement:
          "Christ’s once-for-all cross is the perfect redemption and satisfaction for all sin; no repeated offering for the living or dead is required.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "clergy-marriage",
        title: "Marriage of clergy",
        articleTitle: "Article XXXII · Marriage of Priests",
        statement:
          "Bishops, priests, and deacons are not commanded to remain unmarried and may marry according to their discernment.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "excommunication",
        title: "Excommunication",
        articleTitle: "Article XXXIII · Excommunicate Persons",
        statement:
          "A person rightly cut off from the Church is to be treated as outside its communion until publicly reconciled through repentance by proper authority.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "traditions",
        title: "Church traditions",
        articleTitle: "Article XXXIV · Traditions of the Church",
        statement:
          "Traditions and ceremonies need not be identical everywhere and may be changed by lawful authority, but people should not privately and willfully disrupt rites that are not contrary to Scripture.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "homilies",
        title: "The Homilies",
        articleTitle: "Article XXXV · The Homilies",
        statement:
          "The historic Books of Homilies contain teaching judged useful and godly for their time and were appointed to be read in churches.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "ordination",
        title: "Consecration & ordination",
        articleTitle: "Article XXXVI · Consecration of Bishops and Ministers",
        statement:
          "The Church of England’s Ordinal provides lawful rites for the consecration of bishops and ordination of priests and deacons.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "civil-government",
        title: "Civil authority",
        articleTitle: "Article XXXVII · Civil Magistrates",
        statement:
          "Civil authorities govern all estates under law but do not administer Word or Sacraments. Christians may serve the state and bear arms in a just cause.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "property",
        title: "Property & generosity",
        articleTitle: "Article XXXVIII · Christian Goods",
        statement:
          "Private possession is lawful, but Christians must give generously from what they possess to people who are poor.",
        sourceIds: ["coe-articles"],
      },
      {
        topicId: "oaths",
        title: "Truthful oaths",
        articleTitle: "Article XXXIX · A Christian’s Oath",
        statement:
          "Vain and rash swearing is forbidden, but a lawful oath required by authority may be taken in justice, judgment, and truth.",
        sourceIds: ["coe-articles"],
      },
    ],
    sources: [
      {
        id: "coe-beliefs",
        title: "What We Believe",
        publisher: "The Church of England",
        url: "https://www.churchofengland.org/faith-life/what-we-believe",
      },
      {
        id: "coe-nicene",
        title: "The Nicene Creed",
        publisher: "The Church of England",
        url: "https://www.churchofengland.org/faith-life/what-we-believe/nicene-creed",
      },
      {
        id: "coe-articles",
        title: "The Thirty-Nine Articles of Religion",
        publisher: "The Church of England",
        url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/articles-religion",
      },
      {
        id: "coe-catechism",
        title: "The Book of Common Prayer Catechism",
        publisher: "The Church of England",
        url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/book-common-prayer/catechism",
      },
      {
        id: "coe-initiation",
        title: "Christian Initiation",
        publisher: "The Church of England",
        url: "https://www.churchofengland.org/prayer-and-worship/worship-texts-and-resources/common-worship/christian-initiation/rites",
      },
      {
        id: "coe-communion",
        title: "Holy Communion",
        publisher: "The Church of England",
        url: "https://www.churchofengland.org/holy-communion",
      },
    ],
  },
  {
    denominationId: "acna",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to the Anglican Church in North America and maps the full four-part teaching structure of To Be a Christian—Apostles’ Creed, Lord’s Prayer, Ten Commandments, and sacramental life—within ACNA’s Fundamental Declarations and 2019 Book of Common Prayer.",
    coverageLabel: "catechetical topics spanning creed, prayer, commandments, and sacraments",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "The canonical Scriptures are the inspired Word of God, contain all things necessary for salvation, and are the final authority and unchangeable standard for Christian faith and life.",
        articleTitle: "Fundamental Declarations · Holy Scripture",
        sourceIds: ["acna-about", "acna-declarations"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "The one God is eternally Father, Son, and Holy Spirit. ACNA receives the Apostles’, Nicene, and Athanasian Creeds as scripturally warranted declarations of the undivided Church’s faith.",
        articleTitle: "Part I · The Apostles’ Creed",
        sourceIds: ["acna-about", "acna-catechism"],
      },
      {
        topicId: "creation",
        title: "Creation & providence",
        articleTitle: "Part I · God the Father",
        statement:
          "God freely created and continually sustains everything visible and invisible. Human beings and the whole creation depend on divine providence and are called to receive creation with gratitude and stewardship.",
        sourceIds: ["acna-catechism"],
      },
      {
        topicId: "humanity-sin",
        title: "Humanity & sin",
        articleTitle: "Part I · Humanity’s need",
        statement:
          "Human beings are created in God’s image for communion and holy love, but sin corrupts every person and separates humanity from God. No one can rescue or restore themselves apart from grace.",
        sourceIds: ["acna-catechism"],
      },
      {
        topicId: "christ",
        title: "Jesus Christ",
        articleTitle: "Part I · God the Son",
        statement:
          "Jesus Christ is the eternal Son made human, conceived by the Holy Spirit and born of the Virgin Mary, fully divine and fully human in one Person.",
        sourceIds: ["acna-catechism", "acna-declarations"],
      },
      {
        topicId: "paschal-mystery",
        title: "Cross, resurrection & ascension",
        articleTitle: "Part I · Christ’s saving work",
        statement:
          "Christ bore sin through his once-for-all cross, truly died and was buried, descended to the dead, rose bodily, ascended, reigns, intercedes, and will return in glory.",
        sourceIds: ["acna-catechism"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "Part I · God the Holy Spirit",
        statement:
          "The Holy Spirit is the Lord and giver of life who inspired Scripture, convicts of sin, creates faith, unites believers to Christ, gives gifts, sanctifies, and empowers mission.",
        sourceIds: ["acna-catechism"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Part I · The holy catholic Church",
        statement:
          "The Church is Christ’s one, holy, catholic, and apostolic Body, gathered by Word and Sacrament under bishops, priests, and deacons for worship, formation, fellowship, and mission.",
        sourceIds: ["acna-catechism", "acna-declarations"],
      },
      {
        topicId: "salvation",
        title: "Salvation in Christ",
        statement:
          "Jesus Christ is the only way to the Father. Through his incarnation, atoning death, resurrection, and ascension, God forgives and reconciles sinners who repent and believe, giving new life by the Holy Spirit.",
        articleTitle: "Part I · The Gospel",
        sourceIds: ["acna-about", "acna-catechism"],
      },
      {
        topicId: "last-things",
        title: "Resurrection, judgment & eternal life",
        articleTitle: "Part I · Christian hope",
        statement:
          "Christ will return to judge the living and the dead, raise all people bodily, renew creation, and bring the faithful into everlasting communion with God.",
        sourceIds: ["acna-catechism"],
      },
      {
        topicId: "prayer",
        title: "Prayer & the Lord’s Prayer",
        articleTitle: "Part II · The Lord’s Prayer",
        statement:
          "Christian prayer is communion with the triune God through Christ in the Spirit. The Lord’s Prayer orders worship, dependence, forgiveness, spiritual struggle, and hope around the Father’s name, kingdom, and will.",
        sourceIds: ["acna-catechism", "acna-bcp"],
      },
      {
        topicId: "worship",
        title: "Common prayer & worship",
        articleTitle: "Part II · Worship in the Church",
        statement:
          "The Church gathers on the Lord’s Day and through the Christian year for Scripture, prayer, praise, preaching, confession, and sacrament. The Book of Common Prayer orders this shared worship while supporting daily personal devotion.",
        sourceIds: ["acna-catechism", "acna-bcp"],
      },
      {
        topicId: "moral-life",
        title: "The Ten Commandments",
        articleTitle: "Part III · The Ten Commandments",
        statement:
          "God’s moral law teaches love of God and neighbor, exposes sin, restrains evil, and guides redeemed life. Jesus fulfills and deepens the commandments through wholehearted love and holiness.",
        sourceIds: ["acna-catechism"],
      },
      {
        topicId: "marriage-sexuality",
        title: "Marriage & chastity",
        articleTitle: "Part III · Faithful relationships",
        statement:
          "Holy Matrimony joins one man and one woman in a lifelong covenant of faithful love, mutual help, and, when given, the procreation and nurture of children. All Christians are called to chastity appropriate to their state of life.",
        sourceIds: ["acna-catechism", "acna-bcp"],
      },
      {
        topicId: "sacraments",
        title: "The sacraments",
        articleTitle: "Part IV · The Sacraments",
        statement:
          "Sacraments are outward and visible signs of inward and spiritual grace. Baptism and the Lord’s Supper are the two dominical sacraments ordained by Christ and necessary to the ordinary life of discipleship.",
        sourceIds: ["acna-catechism", "acna-bcp"],
      },
      {
        topicId: "water-baptism",
        title: "Holy Baptism",
        statement:
          "Holy Baptism is the sacrament of new birth by water and the Holy Spirit, joining the baptized to Christ and his Church. Infants and adults are baptized with water in the triune name.",
        articleTitle: "Part IV · Holy Baptism",
        sourceIds: ["acna-about", "acna-bcp"],
      },
      {
        topicId: "communion",
        title: "Holy Communion",
        statement:
          "The Supper of the Lord is a sacrament ordained by Christ. In it the faithful remember and proclaim Christ’s sacrifice, receive the bread and wine, and truly participate in Christ’s Body and Blood by faith.",
        articleTitle: "Part IV · Holy Communion",
        sourceIds: ["acna-about", "acna-bcp"],
      },
      {
        topicId: "other-rites",
        title: "Other sacramental rites",
        articleTitle: "Part IV · Grace in the Church’s rites",
        statement:
          "Confirmation, absolution, ordination, matrimony, and anointing of the sick are sacramental rites through which God strengthens particular vocations and circumstances, while differing from Baptism and Eucharist in institution and necessity.",
        sourceIds: ["acna-catechism", "acna-bcp"],
      },
      {
        topicId: "ministry",
        title: "Holy Orders & lay ministry",
        articleTitle: "Part IV · Ministry",
        statement:
          "Every Christian is called to witness and service. Bishops guard unity and apostolic teaching, priests preach and administer the sacraments, and deacons embody servant ministry under the Church’s ordered authority.",
        sourceIds: ["acna-catechism", "acna-bcp"],
      },
      {
        topicId: "mission",
        title: "Mission & discipleship",
        articleTitle: "The Great Commission",
        statement:
          "The Church is sent to make disciples of all nations through gospel proclamation, Baptism, teaching, works of mercy and justice, and the holy lives of its members.",
        sourceIds: ["acna-about", "acna-catechism"],
      },
    ],
    sources: [
      {
        id: "acna-about",
        title: "Beliefs and Fundamental Declarations",
        publisher: "Anglican Church in North America",
        url: "https://anglicanchurch.net/about/",
      },
      {
        id: "acna-declarations",
        title: "Fundamental Declarations of the Province",
        publisher: "Anglican Church in North America",
        url: "https://bcp2019.anglicanchurch.net/wp-content/uploads/2021/02/tr1213Fundamental-Declarations-of-the-Province.pdf",
      },
      {
        id: "acna-bcp",
        title: "The Book of Common Prayer 2019",
        publisher: "Anglican Church in North America",
        url: "https://bcp2019.anglicanchurch.net/",
      },
      {
        id: "acna-catechism",
        title: "To Be a Christian: An Anglican Catechism",
        publisher: "Anglican Church in North America",
        url: "https://bcp2019.anglicanchurch.net/index.php/downloads-to-be-a-christian/",
      },
    ],
  },
  {
    denominationId: "abcusa",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile covers the full thematic breadth of We Are American Baptists and official ABCUSA distinctives. These documents describe a shared identity rather than a binding creed: autonomous congregations articulate their own doctrine, and ABCUSA policy statements do not obligate regions or churches.",
    coverageLabel: "representative identity and practice topics",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        articleTitle: "A Biblical People",
        statement:
          "The Old and New Testaments are the divinely inspired Word of God, the final written authority, and trustworthy for faith and practice. American Baptists study Scripture under the Holy Spirit’s guidance within the community of faith while declining to make a human confession or creed binding on every Christian.",
        sourceIds: ["abc-identity", "abc-facts"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        articleTitle: "The Triune God",
        statement:
          "The one true God is eternally Father, Son, and Holy Spirit. God is revealed supremely in the incarnate Son, Jesus Christ, and the Church worships the triune God of the Bible.",
        sourceIds: ["abc-identity"],
      },
      {
        topicId: "salvation",
        title: "Salvation in Christ",
        articleTitle: "A Redeemed People",
        statement:
          "Jesus Christ’s atoning death and resurrection are the gospel’s central message. Forgiveness, reconciliation with God, and eternal life are gifts of grace received through personal trust in Jesus Christ as Savior and Lord.",
        sourceIds: ["abc-identity", "abc-facts"],
      },
      {
        topicId: "sovereignty",
        title: "God’s sovereignty & Christ’s lordship",
        articleTitle: "A People Under God",
        statement:
          "God is sovereign over creation, and Jesus Christ is Lord of the Church and the world. Every loyalty, institution, and human authority therefore stands under Christ’s judgment and rule.",
        sourceIds: ["abc-identity"],
      },
      {
        topicId: "government",
        title: "The gathered church",
        articleTitle: "A Redeemed and Free People",
        statement:
          "The local church is a gathered community of believers under Christ. Each congregation is autonomous in doctrine, worship, and mission, while every believer has direct access to God and shares in the priesthood of Christ’s people.",
        sourceIds: ["abc-identity", "abc-facts"],
      },
      {
        topicId: "ministry",
        title: "Ministry & pastoral leadership",
        articleTitle: "An Interdependent People",
        statement:
          "All Christians are called and gifted for ministry. Ordained ministers are set apart for particular ministries of Word, worship, pastoral care, leadership, and mission, but ordination does not create a spiritually superior class.",
        sourceIds: ["abc-identity", "abc-ministry"],
      },
      {
        topicId: "water-baptism",
        title: "Believers’ baptism",
        articleTitle: "A Redeemed People",
        statement:
          "American Baptists practice the baptism of believers by immersion as a public confession of repentance and faith, union with Christ in his death and resurrection, and entrance into the fellowship and mission of the local church.",
        sourceIds: ["abc-identity", "abc-facts", "abc-baptism"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        articleTitle: "A Redeemed and Worshiping People",
        statement:
          "American Baptist congregations observe the Lord’s Supper as an ordinance of the gathered church and an act of communion with the risen Christ. Because congregations are autonomous, their invitations, frequency, and further explanations may vary.",
        sourceIds: ["abc-identity", "abc-facts"],
      },
      {
        topicId: "worship",
        title: "Worship & devotion",
        articleTitle: "A Worshiping People",
        statement:
          "The Church gathers regularly to praise God, hear the Word, pray, confess faith, celebrate the ordinances, and commune with the risen Christ. Corporate worship is joined to personal prayer and devotion.",
        sourceIds: ["abc-identity"],
      },
      {
        topicId: "mission-prayer",
        title: "Evangelism & mission",
        articleTitle: "A Mission People",
        statement:
          "Christ’s Great Commission calls every Christian and congregation to bear witness, invite people to salvation and discipleship, and serve through educational, social, health, and justice ministries. Prayer, giving, and cooperative global mission belong to this calling.",
        sourceIds: ["abc-identity", "abc-facts", "abc-evangelism", "abc-mission"],
      },
      {
        topicId: "cooperation",
        title: "Interdependence & Christian unity",
        articleTitle: "An Interdependent People",
        statement:
          "Autonomous congregations freely associate for mission, mutual support, and shared ministry. American Baptists seek the visible unity of Christ’s Church and cooperate with other Christians without surrendering local responsibility under Christ.",
        sourceIds: ["abc-identity", "abc-facts"],
      },
      {
        topicId: "public-witness",
        title: "Care, justice & creation",
        articleTitle: "A Caring People",
        statement:
          "Christian discipleship includes care for people who are needy, weak, or oppressed, pursuit of justice and human wholeness, and responsible stewardship of the earth and its creatures.",
        sourceIds: ["abc-identity", "abc-facts"],
      },
      {
        topicId: "religious-liberty",
        title: "Religious liberty",
        articleTitle: "A Contemporary and Free People",
        statement:
          "Faith must be free from governmental coercion. American Baptists defend liberty of conscience for every person, support institutional separation of church and state, and hold both church and state accountable to God.",
        sourceIds: ["abc-identity", "abc-facts"],
      },
      {
        topicId: "diversity",
        title: "Unity amid diversity",
        articleTitle: "An Inclusive People",
        statement:
          "The Church’s unity in Christ can embrace racial, cultural, and gender diversity as well as differences of conviction and theology. ABCUSA presents this diversity as a feature of its common life, not as evidence that every congregation holds identical positions.",
        sourceIds: ["abc-identity", "abc-facts"],
      },
      {
        topicId: "last-things",
        title: "Christian hope",
        articleTitle: "A People of Hope",
        statement:
          "American Baptist hope rests in God’s purpose to bring all things together in Christ. Creation will reach its fulfillment in God, Christ’s people will see him, and Jesus Christ will reign forever.",
        sourceIds: ["abc-identity"],
      },
    ],
    sources: [
      {
        id: "abc-identity",
        title: "We Are American Baptists: Identity Statement (Standing Rules addendum)",
        publisher: "American Baptist Churches USA",
        url: "https://www.abc-usa.org/wp-content/uploads/2012/06/standing_rules07.pdf",
      },
      {
        id: "abc-facts",
        title: "10 Facts You Should Know About American Baptists",
        publisher: "American Baptist Churches USA",
        url: "https://www.abc-usa.org/10facts/",
      },
      {
        id: "abc-policy-register",
        title: "Policy Statements and Resolutions",
        publisher: "American Baptist Churches USA",
        url: "https://www.abc-usa.org/policy-statements-and-resolutions/",
      },
      {
        id: "abc-baptism",
        title: "American Baptist Policy Statement on Believers’ Baptism",
        publisher: "American Baptist Churches USA",
        url: "https://www.abc-usa.org/wp-content/uploads/2019/02/baptism-of-believers-by-immersion.pdf",
      },
      {
        id: "abc-ministry",
        title: "American Baptist Policy Statement on Ordained Ministry",
        publisher: "American Baptist Churches USA",
        url: "https://www.abc-usa.org/wp-content/uploads/2019/02/ordain.pdf",
      },
      {
        id: "abc-evangelism",
        title: "Evangelism",
        publisher: "American Baptist Churches USA",
        url: "https://www.abc-usa.org/what-we-believe/evangelism/",
      },
      {
        id: "abc-mission",
        title: "Mission",
        publisher: "American Baptist Churches USA",
        url: "https://www.abc-usa.org/what-we-believe/mission/",
      },
    ],
  },
  {
    denominationId: "mennonite-usa",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to Mennonite Church USA and covers all twenty-four articles of its Confession of Faith in a Mennonite Perspective. The confession was adopted for teaching, nurture, and shared accountability rather than as an exhaustive creed imposed without congregational discernment.",
    coverageLabel: "entries covering all 24 confession articles",
    doctrines: [
      {
        topicId: "trinity",
        title: "The Triune God",
        statement:
          "The one true God is Father, Son, and Holy Spirit: Creator, Redeemer, and Sustainer. God’s triune life is known through Scripture and supremely through Jesus Christ.",
        articleTitle: "Article 1 · God",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "christ",
        title: "Jesus Christ",
        articleTitle: "Article 2 · Jesus Christ",
        statement:
          "Jesus Christ is the Word made flesh, truly divine and truly human. Through his life, teaching, cross, resurrection, and exaltation he reveals God, defeats evil, reconciles creation, and calls disciples to follow his way.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Spirit",
        articleTitle: "Article 3 · The Holy Spirit",
        statement:
          "The Holy Spirit is God’s presence and power, active in creation, Scripture, Christ, and the Church. The Spirit gives new birth, gifts, discernment, unity, holiness, and courage for witness.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "The Bible is the essential book of the Church and the fully reliable and trustworthy standard for Christian faith and life. The community reads Scripture under the Holy Spirit’s guidance with Jesus Christ at its center.",
        articleTitle: "Article 4 · Scripture",
        sourceIds: ["mcusa-confession", "mcusa-scripture"],
      },
      {
        topicId: "creation",
        title: "Creation & providence",
        articleTitle: "Article 5 · Creation and Divine Providence",
        statement:
          "God created and sustains all things in love and calls humanity to responsible care for the earth. Creation remains under God’s providence and moves toward renewal in Christ.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "humanity",
        title: "Humanity’s vocation",
        articleTitle: "Article 6 · The Creation and Calling of Human Beings",
        statement:
          "Human beings are created in God’s image as embodied, relational persons, male and female, entrusted with community, work, worship, and care of creation.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "sin",
        title: "Sin",
        articleTitle: "Article 7 · Sin",
        statement:
          "Humanity has rejected dependence on God, distorting relationships with God, self, others, and creation. Sin operates personally and through powers and systems, bringing bondage and death.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "salvation",
        title: "Salvation & discipleship",
        statement:
          "God offers salvation from sin and reconciliation through Jesus Christ. By grace, the Spirit brings repentance, faith, forgiveness, and new life expressed in obedient discipleship and participation in God’s reconciling work.",
        articleTitle: "Article 8 · Salvation",
        sourceIds: ["mcusa-confession", "mcusa-beliefs"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Article 9 · The Church of Jesus Christ",
        statement:
          "The Church is the community of believers who confess Jesus as Lord and live under the Spirit’s power. As Christ’s body it worships, discerns Scripture, practices mutual care, and embodies God’s reconciling purposes.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "mission",
        title: "Mission & witness",
        articleTitle: "Article 10 · The Church in Mission",
        statement:
          "The Church is sent to proclaim God’s reign, invite repentance and faith, make disciples, serve people in need, seek justice, and bear witness to reconciliation and peace.",
        sourceIds: ["mcusa-confession", "mcusa-beliefs"],
      },
      {
        topicId: "water-baptism",
        title: "Believers’ baptism",
        statement:
          "Water baptism is for persons who freely confess sin, repent, accept Jesus Christ as Savior and Lord, and commit themselves to his way within the Church. It signifies cleansing, forgiveness, and incorporation into Christ’s body.",
        articleTitle: "Article 11 · Baptism",
        sourceIds: ["mcusa-baptism"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        statement:
          "The Lord’s Supper is a sign in which the Church remembers Jesus’ new covenant and gives thanks for his sacrificial death. In sharing the bread and cup, believers renew their covenant with God and one another.",
        articleTitle: "Article 12 · The Lord’s Supper",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "foot-washing",
        title: "Foot washing",
        articleTitle: "Article 13 · Foot Washing",
        statement:
          "Washing one another’s feet follows Jesus’ example of servant love, cleansing, humility, and mutual service. Congregations may practice the sign in forms appropriate to their setting.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "discipline",
        title: "Discipline in the Church",
        articleTitle: "Article 14 · Discipline in the Church",
        statement:
          "Church discipline seeks restoration, healing, and faithful discipleship through mutual counsel, confession, forgiveness, and, when necessary, accountable exclusion carried out in love.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "ministry",
        title: "Ministry & leadership",
        articleTitle: "Article 15 · Ministry and Leadership",
        statement:
          "All believers receive gifts for ministry. The Church calls and equips accountable leaders to preach, teach, pastor, administer ordinances, guide discernment, and equip the whole body for service.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "church-order",
        title: "Church order & unity",
        articleTitle: "Article 16 · Church Order and Unity",
        statement:
          "The Church seeks visible unity through shared confession, worship, counsel, and mutual accountability. Congregations and conferences discern together under Christ without erasing local gifts and responsibility.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "discipleship",
        title: "Discipleship",
        articleTitle: "Article 17 · Discipleship and the Christian Life",
        statement:
          "Following Jesus means daily obedience, self-denial, holiness, love of enemies, truthfulness, service, and participation in the Church’s communal life.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "spirituality",
        title: "Christian spirituality",
        articleTitle: "Article 18 · Christian Spirituality",
        statement:
          "The Spirit forms believers through worship, Scripture, prayer, discernment, simplicity, mutual care, and participation in Christ’s suffering and hope.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "family",
        title: "Family, singleness & marriage",
        articleTitle: "Article 19 · Family, Singleness, and Marriage",
        statement:
          "Singleness and marriage are honored callings. Marriage is a lifelong covenant between one man and one woman, and households are called to fidelity, nurture, mutual service, hospitality, and care.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "truth-oaths",
        title: "Truthfulness & avoidance of oaths",
        articleTitle: "Article 20 · Truth and the Avoidance of Oaths",
        statement:
          "Disciples speak truth simply and consistently so that special oaths are unnecessary. Their yes and no should be trustworthy in church, society, and legal settings.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "stewardship",
        title: "Christian stewardship",
        articleTitle: "Article 21 · Christian Stewardship",
        statement:
          "Life, time, abilities, possessions, and creation belong to God. Christians practice generous sharing, simplicity, responsible work, care for creation, and economic justice.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "peace",
        title: "Peace, justice & nonresistance",
        articleTitle: "Article 22 · Peace, Justice, and Nonresistance",
        statement:
          "Jesus calls disciples to love enemies, reject vengeance and warfare, seek justice, make peace, and overcome evil through suffering love and nonviolent action.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "government-society",
        title: "Church, government & society",
        articleTitle: "Article 23 · The Church’s Relation to Government and Society",
        statement:
          "Government has a limited role in preserving order, but the Church’s first loyalty is to God’s reign. Christians pray for rulers, serve the common good, resist injustice, and refuse commands contrary to Christ.",
        sourceIds: ["mcusa-confession"],
      },
      {
        topicId: "last-things",
        title: "The reign of God",
        articleTitle: "Article 24 · The Reign of God",
        statement:
          "God’s reign has come near in Jesus and is embodied imperfectly by the Church. Christ will return, the dead will rise, evil will be judged, and creation will be renewed in God’s everlasting peace.",
        sourceIds: ["mcusa-confession"],
      },
    ],
    sources: [
      {
        id: "mcusa-confession",
        title: "Confession of Faith in a Mennonite Perspective",
        publisher: "Mennonite Church USA",
        url: "https://www.mennoniteusa.org/who-are-mennonites/what-we-believe/confession-of-faith/",
      },
      {
        id: "mcusa-scripture",
        title: "Committed to the Scriptures",
        publisher: "Mennonite Church USA",
        url: "https://www.mennoniteusa.org/signposts-committed-to-the-scriptures-2/",
      },
      {
        id: "mcusa-beliefs",
        title: "What We Believe",
        publisher: "Mennonite Church USA",
        url: "https://www.mennoniteusa.org/who-are-mennonites/what-we-believe/",
      },
      {
        id: "mcusa-baptism",
        title: "Confession of Faith, Article 11: Baptism",
        publisher: "Mennonite Church USA",
        url: "https://www.mennoniteusa.org/who-are-mennonites/what-we-believe/confession-of-faith/baptism/",
      },
    ],
  },
  {
    denominationId: "cogic",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile is specific to the Church of God in Christ and covers every section of the denomination’s official What We Believe explanation together with its concise Statement of Faith. The three ordinances are represented separately for study.",
    coverageLabel: "topics covering the complete official beliefs explanation",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        statement:
          "The Bible is the inspired and only infallible written Word of God. It is the sole authority in all matters, and no doctrine can be true or essential unless it is grounded in Scripture.",
        articleTitle: "The Bible",
        sourceIds: ["cogic-faith", "cogic-beliefs"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "There is one God eternally existing in three Persons: God the Father, God the Son, and God the Holy Spirit.",
        articleTitle: "The Triune God",
        sourceIds: ["cogic-faith"],
      },
      {
        topicId: "father-creation",
        title: "The Father & creation",
        articleTitle: "The Father",
        statement:
          "God the Father Almighty is author and creator of all things, revealed in the Old Testament and by Jesus as Father within the Godhead and as the heavenly Father of believers.",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "christ",
        title: "The Son",
        articleTitle: "The Son",
        statement:
          "Jesus Christ is the eternal Son and second Person of the Trinity, born of the Virgin Mary, who became the suffering servant to redeem sinners, reconcile them to the Father, and serve as the one mediator.",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "holy-spirit",
        title: "The Holy Ghost",
        articleTitle: "The Holy Ghost",
        statement:
          "The Holy Ghost is the third Person of the Trinity, equal in substance, power, and glory with Father and Son. He teaches, guides, equips, and empowers believers for holy service and witness.",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "spirit-baptism",
        title: "Baptism of the Holy Ghost",
        articleTitle: "The Baptism of the Holy Ghost",
        statement:
          "Baptism in the Holy Ghost is subsequent to conversion and sanctification, is not the means of salvation, and equips believers for service. Speaking in tongues accompanies the experience according to Christ’s sovereign will, together with the Spirit’s fruit.",
        sourceIds: ["cogic-beliefs", "cogic-faith"],
      },
      {
        topicId: "humanity",
        title: "Humanity",
        articleTitle: "Man",
        statement:
          "Human beings were created holy as body and soul but are now sinful by nature. They need new birth, cleansing by Christ’s blood, sanctification, and adoption into God’s family.",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "sin",
        title: "Sin & the fall",
        articleTitle: "Sin",
        statement:
          "Adam’s disobedience transmitted original sin and depravity to the human race. Sin is willful transgression and failure to conform to God’s will, requiring restoration through new birth.",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "salvation",
        title: "Salvation & sanctification",
        statement:
          "Cleansing from sin comes through repentance and faith in the blood of Jesus Christ. The Holy Spirit brings conversion, justification, regeneration, and sanctification, enabling the believer to live a holy life.",
        articleTitle: "Salvation and sanctification",
        sourceIds: ["cogic-faith", "cogic-beliefs"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "The Church",
        statement:
          "The Church is a spiritual unity under Christ its divine head, animated by one Spirit, confessing one faith and hope, and serving as God’s agency for truth and spiritual blessing.",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "second-coming",
        title: "Christ’s return & blessed hope",
        articleTitle: "The Second Coming of Christ",
        statement:
          "Christ will return personally, bodily, and visibly from heaven. The Church will be caught up to meet him, and this blessed hope calls believers to purity.",
        sourceIds: ["cogic-beliefs", "cogic-faith"],
      },
      {
        topicId: "healing",
        title: "Divine healing",
        articleTitle: "Divine Healing",
        statement:
          "COGIC believes and practices healing through faith in God, prayer by elders, laying on of hands, and anointing with oil. Christ’s redemptive work provides for bodily healing in answer to believing prayer.",
        sourceIds: ["cogic-beliefs", "cogic-faith"],
      },
      {
        topicId: "miracles",
        title: "Miracles",
        articleTitle: "Miracles",
        statement:
          "God continues to perform extraordinary works of divine power where the gospel is proclaimed, faith in Christ is exercised, and the Holy Ghost is active.",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "ordinances",
        title: "The ordinances",
        articleTitle: "The Ordinances of the Church",
        statement:
          "COGIC recognizes three ordinances instituted by Christ—Holy Communion, feet washing, and water baptism—in which covenant grace is represented and believers express faith and allegiance.",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "water-baptism",
        title: "Water baptism",
        statement:
          "Water baptism is an outward testimony that a person has been converted and accepted Christ as Savior. COGIC practices immersion in the name of the Father, Son, and Holy Spirit while denying that water alone saves.",
        articleTitle: "Water Baptism",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        statement:
          "The Lord’s Supper symbolizes Christ’s death on behalf of his people and the believer’s participation in the crucified Christ. By faith, the communicant enters a special spiritual union with the glorified Christ.",
        articleTitle: "The Lord’s Supper",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "feet-washing",
        title: "Feet washing",
        articleTitle: "Feet Washing",
        statement:
          "Feet washing is an ordinance following Christ’s example of humility, greatness through service, and love. Its frequency is left to the pastor’s discretion.",
        sourceIds: ["cogic-beliefs"],
      },
      {
        topicId: "holiness",
        title: "Holiness of life",
        articleTitle: "The Sanctifying Power of the Holy Spirit",
        statement:
          "The indwelling Holy Spirit sanctifies believers and enables a holy and separated life in the present world. Holiness is a defining emphasis of COGIC’s historic identity and discipleship.",
        sourceIds: ["cogic-faith", "cogic-history"],
      },
    ],
    sources: [
      {
        id: "cogic-faith",
        title: "Statement of Faith",
        publisher: "Church of God in Christ",
        url: "https://www.cogic.org/about-us/statement-of-faith/",
      },
      {
        id: "cogic-beliefs",
        title: "What We Believe",
        publisher: "Church of God in Christ",
        url: "https://www.cogic.org/about-us/what-we-believe/",
      },
      {
        id: "cogic-history",
        title: "Our History",
        publisher: "Church of God in Christ",
        url: "https://www.cogic.org/about-us/our-history/",
      },
    ],
  },
  {
    denominationId: "seventh-day-adventist",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile covers all 28 Fundamental Beliefs of the worldwide Seventh-day Adventist Church. The church identifies the Bible as its only creed and may revise these statements at a General Conference Session.",
    coverageLabel: "all 28 Fundamental Beliefs",
    doctrines: [
      {
        topicId: "bible",
        title: "Revelation & authority",
        articleTitle: "Fundamental Belief 1 · Holy Scriptures",
        statement:
          "The Old and New Testaments are the written Word of God, given by divine inspiration. Scripture is the supreme, authoritative, and infallible revelation of God’s will and contains the knowledge necessary for salvation.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "trinity",
        title: "The Trinity",
        articleTitle: "Fundamental Belief 2 · The Trinity",
        statement:
          "There is one God—Father, Son, and Holy Spirit—a unity of three coeternal Persons who are immortal, all-powerful, all-knowing, and ever present.",
        sourceIds: ["sda-beliefs", "sda-trinity"],
      },
      {
        topicId: "father",
        title: "God the Father",
        articleTitle: "Fundamental Belief 3 · The Father",
        statement:
          "The eternal Father is Creator, Source, Sustainer, and Sovereign of all creation. He is just and holy, merciful and gracious, and the qualities revealed in the Son and Holy Spirit are also his.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "son",
        title: "God the Son",
        articleTitle: "Fundamental Belief 4 · The Son",
        statement:
          "The eternal Son became incarnate in Jesus Christ. Through him all things were created, God’s character is revealed, salvation is accomplished, and the world is judged; he died, rose, ascended, and will return in glory.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "holy-spirit",
        title: "God the Holy Spirit",
        articleTitle: "Fundamental Belief 5 · The Holy Spirit",
        statement:
          "The eternal Spirit acted with Father and Son in creation, incarnation, and redemption. He inspired Scripture, filled Christ’s life, draws and renews people, gives spiritual gifts, and leads the Church into truth.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "creation",
        title: "Creation",
        articleTitle: "Fundamental Belief 6 · Creation",
        statement:
          "God revealed in Scripture the authentic and historical account of creation. In a recent six-day creation the Lord made the heavens, earth, and living things, then rested on the seventh day and established the Sabbath.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "humanity",
        title: "The nature of humanity",
        articleTitle: "Fundamental Belief 7 · The Nature of Humanity",
        statement:
          "Human beings were made in God’s image as an indivisible unity of body, mind, and spirit, with freedom and responsibility. Adam and Eve’s disobedience brought mortality and a fallen nature to their descendants.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "great-controversy",
        title: "The great controversy",
        articleTitle: "Fundamental Belief 8 · The Great Controversy",
        statement:
          "All humanity is involved in a cosmic conflict between Christ and Satan over God’s character, law, and sovereignty. Christ’s saving work will ultimately vindicate God’s love and bring the conflict to an end.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "atonement",
        title: "Christ’s life, death & resurrection",
        articleTitle:
          "Fundamental Belief 9 · The Life, Death, and Resurrection of Christ",
        statement:
          "Christ’s perfectly obedient life, suffering, death, and resurrection are God’s only provision for atoning for human sin. They justify those who accept the atonement by faith and assure the final triumph over evil.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "salvation",
        title: "The experience of salvation",
        articleTitle: "Fundamental Belief 10 · The Experience of Salvation",
        statement:
          "Salvation is God’s gift made possible by Jesus Christ’s life, atoning death, and resurrection. The Spirit leads sinners to repentance and faith, justifies and adopts them, and renews them into the image of God.",
        sourceIds: ["sda-beliefs", "sda-salvation"],
      },
      {
        topicId: "growing-in-christ",
        title: "Growing in Christ",
        articleTitle: "Fundamental Belief 11 · Growing in Christ",
        statement:
          "By his death Jesus triumphed over evil powers. Believers share that victory, receive peace and assurance, and grow through prayer, Scripture, worship, service, and witness while the Spirit transforms their lives.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "church",
        title: "The Church",
        articleTitle: "Fundamental Belief 12 · The Church",
        statement:
          "The Church is the community of believers who confess Jesus Christ as Lord and Savior. Called from the world, it joins in worship, fellowship, instruction, Communion, service, and worldwide gospel proclamation.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "remnant",
        title: "The remnant & its mission",
        articleTitle: "Fundamental Belief 13 · The Remnant and Its Mission",
        statement:
          "The universal Church includes all true believers, while in the last days a remnant is called to keep God’s commandments and faith in Jesus, announce judgment, proclaim salvation in Christ, and herald his return.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "church-unity",
        title: "Unity in Christ’s body",
        articleTitle: "Fundamental Belief 14 · Unity in the Body of Christ",
        statement:
          "The Church is one body with members from every nation, race, language, and people. Distinctions that divide humanity must not divide believers, who are equal in Christ and united by one Spirit.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "water-baptism",
        title: "Baptism",
        articleTitle: "Fundamental Belief 15 · Baptism",
        statement:
          "Baptism follows instruction, repentance, and a personal confession of faith in Jesus Christ. It is administered by immersion and signifies union with Christ, forgiveness of sins, reception of the Holy Spirit, and entry into the Church.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "communion",
        title: "The Lord’s Supper",
        articleTitle: "Fundamental Belief 16 · The Lord’s Supper",
        statement:
          "The Lord’s Supper uses emblems of Christ’s body and blood to proclaim his death and receive his strengthening presence. Preparation includes self-examination, repentance, confession, and foot washing; Communion is open to believing Christians.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "spiritual-gifts",
        title: "Spiritual gifts & ministries",
        articleTitle:
          "Fundamental Belief 17 · Spiritual Gifts and Ministries",
        statement:
          "God gives spiritual gifts to every Church member for ministry to the Church and humanity. The Spirit distributes gifts needed for faith, unity, knowledge, service, protection, and growth.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "prophecy",
        title: "The gift of prophecy",
        articleTitle: "Fundamental Belief 18 · The Gift of Prophecy",
        statement:
          "Prophecy is an identifying mark of the remnant Church and was manifested in Ellen G. White’s ministry. Her writings speak with prophetic authority while the Bible remains the standard by which all teaching and experience are tested.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "law",
        title: "The law of God",
        articleTitle: "Fundamental Belief 19 · The Law of God",
        statement:
          "The Ten Commandments express God’s love, will, and purposes for human conduct and remain binding. Obedience is the fruit of salvation rather than its means and demonstrates love for the Lord.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "sabbath",
        title: "The Sabbath",
        articleTitle: "Fundamental Belief 20 · The Sabbath",
        statement:
          "The seventh-day Sabbath is God’s perpetual memorial of creation and a day of rest, worship, and ministry. It is observed from sunset Friday to sunset Saturday as a sign of sanctification and allegiance.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "stewardship",
        title: "Stewardship",
        articleTitle: "Fundamental Belief 21 · Stewardship",
        statement:
          "Believers are God’s stewards, entrusted with time, abilities, possessions, the earth, and its resources. Faithful service includes returning tithes and giving offerings for gospel proclamation and human need.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "christian-behavior",
        title: "Christian behavior",
        articleTitle: "Fundamental Belief 22 · Christian Behavior",
        statement:
          "Christians are called to think, feel, and act in harmony with biblical principles, pursuing purity, health, modesty, and what is true and beautiful. This includes abstaining from unclean foods, intoxicants, tobacco, and harmful drugs.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "marriage-family",
        title: "Marriage & the family",
        articleTitle: "Fundamental Belief 23 · Marriage and the Family",
        statement:
          "Marriage was established in Eden and is a lifelong union between a man and a woman in loving companionship. Family relationships should reflect Christ, and parents are to raise children to love and obey the Lord.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "sanctuary",
        title: "Christ’s heavenly ministry",
        articleTitle:
          "Fundamental Belief 24 · Christ’s Ministry in the Heavenly Sanctuary",
        statement:
          "Christ ministers for believers in the heavenly sanctuary. In 1844 he entered the second and last phase of his atoning ministry, an investigative judgment that reveals who among the dead and living abide in him.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "second-coming",
        title: "The second coming",
        articleTitle: "Fundamental Belief 25 · The Second Coming of Christ",
        statement:
          "Christ’s return will be literal, personal, visible, and worldwide. The righteous dead will be raised, the righteous living glorified, and the unrighteous will die; its timing is not revealed.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "death-resurrection",
        title: "Death & resurrection",
        articleTitle: "Fundamental Belief 26 · Death and Resurrection",
        statement:
          "Death is an unconscious state for all people until resurrection. At Christ’s return the righteous dead and living are glorified; the unrighteous rise in a separate resurrection after the millennium.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "millennium",
        title: "The millennium & end of sin",
        articleTitle:
          "Fundamental Belief 27 · The Millennium and the End of Sin",
        statement:
          "During the thousand years between the two resurrections, Christ and the saints reign in heaven while the earth lies desolate. Afterward the Holy City descends, the wicked are raised and judged, and fire ends sin forever.",
        sourceIds: ["sda-beliefs"],
      },
      {
        topicId: "new-earth",
        title: "The new earth",
        articleTitle: "Fundamental Belief 28 · The New Earth",
        statement:
          "God will make the earth new as the eternal home of the redeemed. God will dwell with his people, suffering and death will pass away, the great controversy will end, and righteousness, joy, and love will endure forever.",
        sourceIds: ["sda-beliefs"],
      },
    ],
    sources: [
      {
        id: "sda-beliefs",
        title: "The 28 Fundamental Beliefs",
        publisher: "Seventh-day Adventist Church",
        url: "https://adventist.org/en/beliefs",
      },
      {
        id: "sda-trinity",
        title: "Fundamental Belief 2: The Trinity",
        publisher: "Seventh-day Adventist Church",
        url: "https://adventist.org/en/beliefs/official/trinity",
      },
      {
        id: "sda-salvation",
        title: "Fundamental Belief 10: The Experience of Salvation",
        publisher: "Seventh-day Adventist Church",
        url: "https://adventist.org/beliefs/official/experience-of-salvation",
      },
    ],
  },
  {
    denominationId: "coptic-orthodox",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This profile follows every item in the Coptic Orthodox Patriarchate’s official Articles of Our Faith. It presents that published outline as a study edition rather than expanding it with unofficial systematic theology.",
    coverageLabel: "all published Articles of Our Faith",
    doctrines: [
      {
        topicId: "trinity",
        title: "The Trinity",
        statement:
          "There is one God, confessed as the Holy Trinity.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "christ",
        title: "Jesus Christ",
        statement:
          "The Lord Jesus Christ is perfect in his divinity and perfect in his humanity.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "sacraments",
        title: "The seven sacraments",
        statement:
          "The Church recognizes seven sacraments: Baptism, Confirmation, Confession, Eucharist, Priesthood, Marriage, and Anointing of the Sick.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "bible",
        title: "Holy Scripture",
        statement:
          "The Old and New Testaments are inspired and inerrant Holy Scripture.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "creed-councils",
        title: "Creed & councils",
        statement:
          "The Church confesses the Nicene Creed and receives the ecumenical councils of Nicaea, Constantinople, and Ephesus.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "baptism-grace",
        title: "The effects of baptism",
        statement:
          "Baptism brings regeneration, forgiveness of sins, and putting on Christ.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "water-baptism",
        title: "Baptismal practice",
        statement:
          "In baptism believers are buried and raised with Christ. The Church baptizes by immersion and administers baptism to infants.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "communion",
        title: "The Eucharist",
        statement:
          "In the Eucharist the faithful receive the holy body and holy blood of the Lord Jesus Christ.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "chrismation",
        title: "Chrismation",
        statement:
          "The Holy Spirit is received through anointing with holy oil in the sacrament of Confirmation.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "saints",
        title: "Intercession",
        statement:
          "The Church receives the intercession of the Virgin Saint Mary, the angels, and the saints.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "marriage",
        title: "Marriage & divorce",
        statement:
          "Marriage is monogamous. Divorce may be permitted for adultery or apostasy, and polygamy is rejected.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "eternal-life",
        title: "Eternal life",
        statement:
          "The Church confesses eternal life.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "faith-works",
        title: "Faith & works",
        statement:
          "Living faith bears works; faith without works is dead.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "tradition",
        title: "Holy Tradition",
        statement:
          "Tradition is a source of the Church’s teaching and preserves the apostolic faith handed down through the generations.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "second-coming",
        title: "The second coming",
        statement:
          "The Lord Jesus Christ will come again.",
        sourceIds: ["coptic-faith"],
      },
      {
        topicId: "apostolic-church",
        title: "Apostolic identity",
        statement:
          "The Church of Alexandria traces its foundation to Saint Mark and preserves the apostolic Christian faith in its doctrine, worship, hierarchy, and monastic life.",
        sourceIds: ["coptic-faith"],
      },
    ],
    sources: [
      {
        id: "coptic-faith",
        title: "What Is the Coptic Orthodox Church?",
        publisher: "Coptic Orthodox Patriarchate",
        url: "https://copticorthodox.church/en/coptic-church/what-is-coc/",
      },
    ],
  },
  {
    denominationId: "armenian-apostolic",
    reviewedAt: "July 27, 2026",
    scopeNote:
      "This bounded profile synthesizes the Mother See of Holy Etchmiadzin’s official church overview and Divine Liturgy explanation. It represents the teachings those sources state directly and is not presented as a complete Armenian catechism.",
    coverageLabel: "source-bounded teachings from the Mother See",
    doctrines: [
      {
        topicId: "apostolic-faith",
        title: "Apostolic & Orthodox faith",
        statement:
          "The Armenian Church preserves the Orthodox faith handed down from Jesus Christ through the apostles and holy fathers. Saints Thaddeus and Bartholomew preached in Armenia and stand at the Church’s apostolic foundation.",
        sourceIds: ["armenian-overview"],
      },
      {
        topicId: "creed-councils",
        title: "Creed & councils",
        statement:
          "The Church receives the faith of Nicaea, Constantinople, and Ephesus. Its Divine Liturgy recites the Christian creed as a summary and confession of faith.",
        sourceIds: ["armenian-overview", "armenian-liturgy"],
      },
      {
        topicId: "trinity",
        title: "The Holy Trinity",
        statement:
          "The Divine Liturgy worships and blesses the Father, Son, and Holy Spirit, each Person and the three together.",
        sourceIds: ["armenian-liturgy"],
      },
      {
        topicId: "christ",
        title: "Jesus Christ",
        statement:
          "Jesus Christ is the one holy Lord and head of the Church. His saving sacrifice reconciles humanity to the Father and opens the way to heaven.",
        sourceIds: ["armenian-overview", "armenian-liturgy"],
      },
      {
        topicId: "church",
        title: "The Church",
        statement:
          "The Armenian Church is one, holy, apostolic, and Orthodox because Christ is its head, it is sanctified by him, it was founded through apostolic preaching, and it bears the true faith.",
        sourceIds: ["armenian-overview"],
      },
      {
        topicId: "bible",
        title: "Holy Scripture",
        statement:
          "The Divine Liturgy proclaims readings from the Old Testament, apostolic epistles, and Gospel, through which God addresses the gathered Church.",
        sourceIds: ["armenian-liturgy"],
      },
      {
        topicId: "salvation",
        title: "Salvation & grace",
        statement:
          "Christ’s saving work brings reconciliation, forgiveness, and the grace of the Holy Spirit. The Church’s mission is to preach the Gospel and lead people toward salvation.",
        sourceIds: ["armenian-overview", "armenian-liturgy"],
      },
      {
        topicId: "communion",
        title: "The Divine Liturgy & Eucharist",
        statement:
          "The Divine Liturgy is the Church’s central sacramental worship. In Holy Communion the faithful receive the true body and blood of Jesus Christ for life, hope, resurrection, atonement, and forgiveness.",
        sourceIds: ["armenian-liturgy"],
      },
      {
        topicId: "ministry",
        title: "Apostolic ministry",
        statement:
          "The Catholicos of All Armenians serves as spiritual leader under Christ. Bishops, priests, and deacons exercise ordered ministries; ordained priests celebrate the sacraments, offer the liturgy, and care for the faithful.",
        sourceIds: ["armenian-overview"],
      },
    ],
    sources: [
      {
        id: "armenian-overview",
        title: "Armenian Apostolic Holy Church",
        publisher: "Mother See of Holy Etchmiadzin",
        url: "https://www.armenianchurch.org/en/Overview",
      },
      {
        id: "armenian-liturgy",
        title: "Divine Liturgy",
        publisher: "Mother See of Holy Etchmiadzin",
        url: "https://www.armenianchurch.org/en/holy-liturgy",
      },
    ],
  },
];

export const researchProfilesById = new Map(
  researchProfiles.map((profile) => [profile.denominationId, profile]),
);

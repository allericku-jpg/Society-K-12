(function () {
  const DOUAY_PASSAGES = [
    "Genesis 1:1 (Douay-Rheims): In the beginning God created heaven and earth.",
    "Genesis 2:7 (Douay-Rheims): And the Lord God formed man of the slime of the earth: and breathed into his face the breath of life, and man became a living soul.",
    "Genesis 3:15 (Douay-Rheims): I will put enmities between thee and the woman, and thy seed and her seed: she shall crush thy head, and thou shalt lie in wait for her heel.",
    "Genesis 9:13 (Douay-Rheims): I will set my bow in the clouds, and it shall be the sign of a covenant between me and between the earth.",
    "Exodus 20:3 (Douay-Rheims): Thou shalt not have strange gods before me.",
    "Exodus 20:8 (Douay-Rheims): Remember that thou keep holy the sabbath day.",
    "Exodus 20:12 (Douay-Rheims): Honour thy father and thy mother, that thou mayest be long-lived upon the land which the Lord thy God will give thee.",
    "Psalm 22:1 (Douay-Rheims): The Lord ruleth me: and I shall want nothing.",
    "Proverbs 1:7 (Douay-Rheims): The fear of the Lord is the beginning of wisdom: fools despise wisdom and instruction.",
    "Proverbs 3:5 (Douay-Rheims): Have confidence in the Lord with all thy heart, and lean not upon thy own prudence.",
    "Isaias 7:14 (Douay-Rheims): Behold a virgin shall conceive, and bear a son, and his name shall be called Emmanuel.",
    "St. Matthew 5:8 (Douay-Rheims): Blessed are the clean of heart: for they shall see God.",
    "St. Matthew 6:33 (Douay-Rheims): Seek ye therefore first the kingdom of God, and his justice, and all these things shall be added unto you.",
    "St. Luke 1:28 (Douay-Rheims): Hail full of grace, the Lord is with thee: blessed art thou amongst women.",
    "St. Luke 2:11 (Douay-Rheims): This day, is born to you a Saviour, who is Christ the Lord, in the city of David.",
    "St. John 1:1 (Douay-Rheims): In the beginning was the Word, and the Word was with God, and the Word was God.",
    "St. John 1:14 (Douay-Rheims): And the Word was made flesh, and dwelt among us.",
    "St. John 14:6 (Douay-Rheims): Jesus saith to him: I am the way, and the truth, and the life."
  ];

  const CATECHISM_BANK = {
    lower: [
      "Q: Who made us? — A: God made us.",
      "Q: Why did God make us? — A: God made us to know Him, to love Him, and to serve Him in this world, and to be happy with Him for ever in heaven.",
      "Q: How shall we know what God has revealed? — A: We shall know what God has revealed from the Catholic Church, through the Pope and the bishops.",
      "Q: What is grace? — A: Grace is a supernatural gift of God bestowed on us through the merits of Jesus Christ for our salvation.",
      "Q: What are the three theological virtues? — A: Faith, hope, and charity."
    ],
    middle: [
      "Q: What is the Church? — A: The Church is the congregation of all baptized persons united in the same true faith, the same sacrifice, and the same sacraments, under the authority of the Roman Pontiff and the bishops in communion with him.",
      "Q: What is a Sacrament? — A: A Sacrament is an outward sign instituted by Christ to give grace.",
      "Q: What is the Holy Eucharist? — A: The Holy Eucharist is the Sacrament which contains the body and blood, soul and divinity, of our Lord Jesus Christ under the appearances of bread and wine.",
      "Q: Which are the four Last Things? — A: Death, Judgment, Heaven, and Hell.",
      "Q: What is mortal sin? — A: Mortal sin is a grievous offense against the law of God."
    ]
  };

  function buildEighteenWeeks(grade, courseId, courseName, isMiddle) {
    const bank = isMiddle ? CATECHISM_BANK.middle : CATECHISM_BANK.lower;
    const weeks = [];
    for (let w = 1; w <= 18; w++) {
      const quarter = w <= 9 ? "Quarter 1" : "Quarter 2";
      weeks.push({
        key: `${grade}-${courseId}-W${w}`,
        week: w,
        quarter,
        dueLabel: `${quarter}, Week ${w} — Friday 5:00 PM Due`,
        title: `Week ${w}: ${courseName} (${quarter})`,
        objective: `Complete Week ${w} instruction, daily practice, and end-of-week check for Grade ${grade}.`,
        douayReading: DOUAY_PASSAGES[(w - 1) % DOUAY_PASSAGES.length],
        catechismQ: bank[(w - 1) % bank.length]
      });
    }
    return weeks;
  }

  function makeGradeCourses(grade) {
    const isMiddle = ["6", "7", "8"].includes(grade);
    const histTopic =
      grade === "4" ? "Early American History" :
      grade === "5" ? "Ancient History" :
      grade === "6" ? "Medieval History" :
      grade === "7" ? "Modern World History (1400–1789)" :
      grade === "8" ? "United States History" :
      "Sacred & Biographical History";

    const sciTopic = isMiddle
      ? "Earth, Life & Physical Science"
      : "Nature Study & Creation Observation";

    const courses = [
      {
        id: `G${grade}-REL`,
        code: `G${grade}-REL`,
        name: isMiddle ? "Religion & Baltimore Catechism No. 2" : "Religion & Baltimore Catechism No. 1",
        instructor: "SSPX Catechetical Curriculum",
        summary: "Traditional pre-1962 catechism, prayers, and Sacred Scripture from the Douay-Rheims Bible.",
        douayReading: DOUAY_PASSAGES[0],
        catechismQ: (isMiddle ? CATECHISM_BANK.middle : CATECHISM_BANK.lower)[1]
      },
      {
        id: `G${grade}-ENG`,
        code: `G${grade}-ENG`,
        name: isMiddle ? "Grammar, Diagramming & Composition" : "Phonics, Penmanship, Dictation & Grammar",
        instructor: "St. Mary's Lower/Middle Language Track",
        summary: "Structured reading, handwriting/dictation, grammar rules, and written composition.",
        douayReading: DOUAY_PASSAGES[8],
        catechismQ: "Complete daily reading, dictation/grammar exercises, and end-of-week review."
      },
      {
        id: `G${grade}-HIST`,
        code: `G${grade}-HIST`,
        name: histTopic,
        instructor: "Chronological History Track",
        summary: "18-week chronological study across Quarters 1 and 2 with Douay-Rheims Scripture tie-ins.",
        douayReading: DOUAY_PASSAGES[3],
        catechismQ: "Review key persons, events, and Christian principles covered this week."
      },
      {
        id: `G${grade}-MATH`,
        code: `G${grade}-MATH`,
        name: isMiddle ? "Arithmetic Mastery & Pre-Algebra" : "Foundational Arithmetic",
        instructor: "Mathematics Track",
        summary: "Daily drills, core operations, and end-of-week problem set mastery.",
        douayReading: DOUAY_PASSAGES[12],
        catechismQ: "Show every step clearly and complete weekly mastery problems accurately."
      },
      {
        id: `G${grade}-SCI`,
        code: `G${grade}-SCI`,
        name: sciTopic,
        instructor: "Natural Science & Observation Track",
        summary: "Observing God's handiwork in creation across Autumn and Winter (Quarters 1–2).",
        douayReading: DOUAY_PASSAGES[1],
        catechismQ: "Record observations and explain how the lesson reflects divine order."
      }
    ];

    if (isMiddle) {
      courses.splice(2, 0, {
        id: `G${grade}-LAT`,
        code: `G${grade}-LAT`,
        name: "Foundational & Liturgical Latin",
        instructor: "Classical Languages Track",
        summary: "Vocabulary, noun declensions, verb forms, and traditional Catholic prayers.",
        douayReading: DOUAY_PASSAGES[15],
        catechismQ: "Practice weekly Latin vocabulary and pray the assigned liturgical phrase aloud."
      });
    }

    return courses.map((c) => ({
      ...c,
      modules18Weeks: buildEighteenWeeks(grade, c.id, c.name, isMiddle)
    }));
  }

  window.SMA_CURRICULUM_K8 = {
    "K": makeGradeCourses("K"),
    "1": makeGradeCourses("1"),
    "2": makeGradeCourses("2"),
    "3": makeGradeCourses("3"),
    "4": makeGradeCourses("4"),
    "5": makeGradeCourses("5"),
    "6": makeGradeCourses("6"),
    "7": makeGradeCourses("7"),
    "8": makeGradeCourses("8")
  };
})();

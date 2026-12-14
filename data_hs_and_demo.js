(function () {
  const HS_SCRIPTURE_REFS = [
    "Douay-Rheims Reading: Genesis 1–3 — Creation, Original Justice, and the Promise of the Redeemer",
    "Douay-Rheims Reading: Exodus 19–20 — The Covenant at Sinai and the Decalogue",
    "Douay-Rheims Reading: Isaias 7 & 53 — Messianic Prophecies of the Virgin Birth and Passion",
    "Douay-Rheims Reading: St. Matthew 5–7 — The Sermon on the Mount and Evangelical Perfection",
    "Douay-Rheims Reading: St. Matthew 16:13–19 — The Primacy of St. Peter and the Indefectibility of the Church",
    "Douay-Rheims Reading: St. John 1:1–18 — The Eternal Word Made Flesh",
    "Douay-Rheims Reading: St. John 6:48–70 — The Bread of Life Discourse and the Real Presence",
    "Douay-Rheims Reading: Acts of the Apostles 2 — Pentecost and the Birth of the Apostolic Church",
    "Douay-Rheims Reading: Romans 5–8 — Original Sin, Justification, and Life in Grace"
  ];

  const HS_COURSE_CATALOG = {
    "9": [
      { id: "HS9-REL", code: "REL-101", name: "Religion I: Dogma & the Apostles' Creed", instructor: "SSPX Theology Faculty", summary: "Systematic study of the twelve articles of the Creed, divine revelation, and traditional Catholic dogma.", prompt: "Outline the three marks of divine revelation and explain why faith requires both intellect and grace." },
      { id: "HS9-ENG", code: "ENG-101", name: "English I: Ancient & Classical Literature", instructor: "Humanities Dept.", summary: "Foundational Western epics, classical rhetoric, grammar mastery, and structured analytical essays.", prompt: "Draft a 5-paragraph analytical essay examining heroism and moral order in this week's classical reading." },
      { id: "HS9-HIST", code: "HIS-101", name: "History I: Ancient World (Creation to Rome)", instructor: "Historical Studies Dept.", summary: "Chronological study from Creation and the Patriarchs through Greece and the Sack of Rome.", prompt: "Compare the civic virtues of early Republican Rome with the moral teachings of Sacred Scripture." },
      { id: "HS9-LAT", code: "LAT-101", name: "Latin I: Foundations & Ecclesiastical Pronunciation", instructor: "Classical Languages Dept.", summary: "First through third declensions, four verb conjugations, and liturgical vocabulary.", prompt: "Decline the assigned first- and second-declension nouns and translate five liturgical sentences." },
      { id: "HS9-ALG1", code: "MAT-101", name: "Algebra I", instructor: "Mathematics Dept.", summary: "Linear equations, inequalities, polynomials, factoring, and word-problem modeling.", prompt: "Complete the 20-problem weekly set showing all algebraic steps without a calculator." },
      { id: "HS9-BIO", code: "SCI-101", name: "Biology", instructor: "Natural Sciences Dept.", summary: "Cellular order, taxonomy, botany, human anatomy, and teleology in living systems.", prompt: "Submit weekly lab observations illustrating order and design in cellular structure." }
    ],
    "10": [
      { id: "HS10-REL", code: "REL-201", name: "Religion II: Commandments, Grace & Virtue", instructor: "SSPX Theology Faculty", summary: "Moral theology foundations, the Ten Commandments, Precepts of the Church, and habitual grace.", prompt: "Distinguish between theological and cardinal virtues and summarize how sanctifying grace elevates the soul." },
      { id: "HS10-ENG", code: "ENG-201", name: "English II: Medieval & Renaissance Literature", instructor: "Humanities Dept.", summary: "Christian epic poetry, chivalric literature, Shakespearean drama, and persuasive rhetoric.", prompt: "Analyze how medieval Christendom shaped the themes of honor, penance, and providence in this week's text." },
      { id: "HS10-HIST", code: "HIS-201", name: "History II: Medieval Christendom", instructor: "Historical Studies Dept.", summary: "From the Church Fathers and Conversion of Europe through the Crusades and High Middle Ages.", prompt: "Summarize the role of Benedictine monasticism in preserving Western learning and agriculture." },
      { id: "HS10-LAT", code: "LAT-201", name: "Latin II: Syntax & Patristic Readings", instructor: "Classical Languages Dept.", summary: "Fourth/fifth declensions, subjunctive mood, participles, and Vulgate/Patristic prose.", prompt: "Identify all subjunctive clauses in the assigned Latin passage and render a literal English translation." },
      { id: "HS10-GEOM", code: "MAT-201", name: "Geometry", instructor: "Mathematics Dept.", summary: "Euclidean proofs, congruence, similarity, circles, area, and three-dimensional solids.", prompt: "Write complete two-column deductive proofs for the five assigned triangle congruence theorems." },
      { id: "HS10-PSCI", code: "SCI-201", name: "Physical Science / Intro Chem & Physics", instructor: "Natural Sciences Dept.", summary: "Matter, atomic structure, mechanics, energy conservation, and quantitative lab reporting.", prompt: "Calculate net force and acceleration across the five kinematics problems and submit lab notes." }
    ],
    "11": [
      { id: "HS11-REL", code: "REL-301", name: "Religion III: The Seven Sacraments & Sacred Liturgy", instructor: "SSPX Theology Faculty", summary: "Sacramental theology (matter, form, minister, effects) and the Traditional Roman Rite.", prompt: "Explain the distinction between sacraments of the dead and sacraments of the living with Scriptural support." },
      { id: "HS11-ENG", code: "ENG-301", name: "English III: British & European Literature", instructor: "Humanities Dept.", summary: "Major British poets, Catholic literary revival authors, and research-backed literary criticism.", prompt: "Evaluate how post-Reformation English authors wrestled with authority, conscience, and tradition." },
      { id: "HS11-HIST", code: "HIS-301", name: "History III: Early Modern Europe (1300–1688)", instructor: "Historical Studies Dept.", summary: "Avignon Papacy, Renaissance, Protestant Revolt, Council of Trent, and Catholic Counter-Reformation.", prompt: "Outline the doctrinal and disciplinary reforms enacted by the Council of Trent." },
      { id: "HS11-LAT", code: "LAT-301", name: "Latin III: Classical & Liturgical Oratory", instructor: "Classical Languages Dept.", summary: "Ciceronian prose, Roman hymns, and sight translation of ecclesiastical documents.", prompt: "Translate the assigned Roman Breviary hymn and annotate its meter and theological imagery." },
      { id: "HS11-ALG2", code: "MAT-301", name: "Algebra II", instructor: "Mathematics Dept.", summary: "Quadratic systems, complex numbers, rational/exponential functions, and logarithms.", prompt: "Solve the assigned logarithmic and quadratic systems and verify extraneous roots." },
      { id: "HS11-CHEM", code: "SCI-301", name: "Chemistry / State-of-Life Elective", instructor: "Natural Sciences & Practical Arts", summary: "Stoichiometry, chemical bonding, thermodynamics (or Boys Fine Arts / Girls Sewing I).", prompt: "Balance the ten redox reactions and compute theoretical vs. percent yield." }
    ],
    "12": [
      { id: "HS12-REL", code: "REL-401", name: "Religion IV: Apologetics & Catholic Social Kingship", instructor: "SSPX Theology Faculty", summary: "Defense of the Faith against modern errors, papal encyclicals, and Christ the King.", prompt: "Refute religious indifferentism using traditional Catholic apologetics and Douay-Rheims citations." },
      { id: "HS12-ENG", code: "ENG-401", name: "English IV: American & Modern Literature", instructor: "Humanities Dept.", summary: "American literary classics, senior thesis composition, and formal oral defense preparation.", prompt: "Submit your annotated bibliography and thesis outline for the Quarter 2 Senior Humanities Paper." },
      { id: "HS12-HIST", code: "HIS-401", name: "History IV: Modern World & U.S. Government", instructor: "Historical Studies Dept.", summary: "Enlightenment, French Revolution, modern ideologies, and U.S. Constitutional principles.", prompt: "Contrast the Catholic understanding of political authority with Enlightenment social-contract theory." },
      { id: "HS12-LAT", code: "LAT-401", name: "Latin IV: Virgil, Hymns & Church Documents", instructor: "Classical Languages Dept.", summary: "Selections from the Aeneid, Thomistic hymns, and traditional papal encyclicals in Latin.", prompt: "Translate 25 lines of assigned Latin verse and comment on classical vs. Christian themes." },
      { id: "HS12-CALC", code: "MAT-401", name: "Precalculus / Consumer Mathematics", instructor: "Mathematics Dept.", summary: "Trigonometry, analytic geometry, sequences (or Boys Personal Finance / Girls Culinary Arts).", prompt: "Complete the trigonometric identities proof set and unit-circle speed check." },
      { id: "HS12-PHYS", code: "SCI-401", name: "Physics / Catholic Social Principles", instructor: "Sciences & State-of-Life Dept.", summary: "Classical mechanics, electromagnetism, optics, and traditional vocational formation.", prompt: "Analyze projectile motion and conservation of momentum across the assigned lab scenarios." }
    ]
  };

  function buildEighteenWeeks(grade, course) {
    const weeks = [];
    for (let w = 1; w <= 18; w++) {
      const quarter = w <= 9 ? "Quarter 1" : "Quarter 2";
      weeks.push({
        key: `${grade}-${course.id}-W${w}`,
        week: w,
        quarter,
        dueLabel: `${quarter}, Week ${w} — Friday 5:00 PM Due`,
        title: `Week ${w}: ${course.name} (${quarter})`,
        objective: `Complete Week ${w} lectures, readings, and end-of-week graded assessment for ${course.code}.`,
        douayReading: HS_SCRIPTURE_REFS[(w - 1) % HS_SCRIPTURE_REFS.length],
        catechismQ: course.prompt
      });
    }
    return weeks;
  }

  window.SMA_CURRICULUM_HS = {};
  ["9", "10", "11", "12"].forEach((grade) => {
    window.SMA_CURRICULUM_HS[grade] = HS_COURSE_CATALOG[grade].map((course) => ({
      ...course,
      douayReading: HS_SCRIPTURE_REFS[Number(grade) % HS_SCRIPTURE_REFS.length],
      catechismQ: course.prompt,
      modules18Weeks: buildEighteenWeeks(grade, course)
    }));
  });
})();

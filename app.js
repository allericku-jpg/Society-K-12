(function () {
  const STORAGE_KEY = "sma_k12_full_prototype_v1";

  const LITURGICAL_WEEKS = {
    1: { season: "Late Summer / Q1 Start", feast: "St. Pius X & Temporal Cycle", antiphon: "Salve Regina" },
    2: { season: "Time After Pentecost (Q1)", feast: "Nativity of the Blessed Virgin Mary", antiphon: "Salve Regina" },
    3: { season: "Time After Pentecost (Q1)", feast: "Exaltation of the Holy Cross & Ember Days", antiphon: "Salve Regina" },
    4: { season: "Time After Pentecost (Q1)", feast: "St. Michael the Archangel", antiphon: "Salve Regina" },
    5: { season: "Time After Pentecost (Q1)", feast: "Our Lady of the Rosary", antiphon: "Salve Regina" },
    6: { season: "Time After Pentecost (Q1)", feast: "St. Teresa of Avila", antiphon: "Salve Regina" },
    7: { season: "Time After Pentecost (Q1)", feast: "Christ the King", antiphon: "Salve Regina" },
    8: { season: "Time After Pentecost (Q1)", feast: "All Saints' Day & All Souls'", antiphon: "Salve Regina" },
    9: { season: "End of Quarter 1", feast: "Dedication of the Lateran Basilica", antiphon: "Salve Regina" },
    10: { season: "Start of Quarter 2", feast: "St. Elizabeth of Hungary", antiphon: "Salve Regina" },
    11: { season: "Time After Pentecost (Q2)", feast: "St. Andrew the Apostle", antiphon: "Salve Regina" },
    12: { season: "Advent (Q2)", feast: "First Sunday of Advent & St. Francis Xavier", antiphon: "Alma Redemptoris Mater" },
    13: { season: "Advent (Q2)", feast: "Immaculate Conception of BVM", antiphon: "Alma Redemptoris Mater" },
    14: { season: "Advent (Q2)", feast: "Gaudete Sunday & Ember Days of Advent", antiphon: "Alma Redemptoris Mater" },
    15: { season: "Christmas Octave / Q2", feast: "Nativity of Our Lord Jesus Christ", antiphon: "Alma Redemptoris Mater" },
    16: { season: "Christmas Tide (Q2)", feast: "Octave Day of Christmas / Holy Name", antiphon: "Alma Redemptoris Mater" },
    17: { season: "Epiphany Tide (Q2)", feast: "Epiphany of Our Lord", antiphon: "Alma Redemptoris Mater" },
    18: { season: "Mid-Year / Q2 Exams", feast: "Baptism of Our Lord / Commemoration", antiphon: "Alma Redemptoris Mater" }
  };

  const DOUAY_REFS = [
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

  const GRADES = ["K", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

  const SAMPLE_SIBLINGS = [
    {
      id: "sib-1",
      name: "Thomas M.",
      grade: "11",
      track: "Honors",
      genderTrack: "Boys",
      region: "US",
      attendanceToday: true,
      examUnlocked: false,
      notes: "Latin III Roman Breviary hymn translation submitted; Algebra II set due Friday."
    },
    {
      id: "sib-2",
      name: "Therese M.",
      grade: "12",
      track: "Standard",
      genderTrack: "Girls",
      region: "US",
      attendanceToday: true,
      examUnlocked: true,
      notes: "Culinary Arts & Sewing II practical logs verified; Religion IV apologetics outline ready."
    },
    {
      id: "sib-3",
      name: "Joseph M.",
      grade: "6",
      track: "Standard",
      genderTrack: "Boys",
      region: "US",
      attendanceToday: true,
      examUnlocked: false,
      notes: "Baltimore Catechism No. 2 Lesson 7 memorized; Medieval History map due Friday."
    },
    {
      id: "sib-4",
      name: "Maria M.",
      grade: "2",
      track: "Standard",
      genderTrack: "Girls",
      region: "US",
      attendanceToday: false,
      examUnlocked: false,
      notes: "First Confession preparation prayers & daily phonics dictation scheduled."
    }
  ];

  const STATE_OF_LIFE_ELECTIVES = {
    "11": {
      Boys: [
        {
          id: "HS11-BOYS-FA1",
          code: "ART-301B",
          name: "Fine Arts I & Sacred Architecture (Boys)",
          instructor: "Practical & Fine Arts Dept.",
          summary: "Classical drafting, liturgical architecture, sacred music notation, and manual craftsmanship.",
          prompt: "Complete the geometric proportion drawing of a traditional cruciform parish nave."
        }
      ],
      Girls: [
        {
          id: "HS11-GIRLS-SEW1",
          code: "HOM-301G",
          name: "Sewing I & Domestic Arts (Girls)",
          instructor: "Home Economics & Practical Arts Dept.",
          summary: "Hand-stitching mastery, pattern reading, garment construction, and care of household linens.",
          prompt: "Submit seam-finish samples (French seam, flat-felled seam, blind hem) for weekly inspection."
        }
      ]
    },
    "12": {
      Boys: [
        {
          id: "HS12-BOYS-CSP",
          code: "SOC-401B",
          name: "Catholic Social Principles (Boys)",
          instructor: "SSPX Moral & Social Theology Dept.",
          summary: "Papal social encyclicals (Rerum Novarum, Quadragesimo Anno), subsidiarity, and duties of a Catholic father.",
          prompt: "Contrast Catholic subsidiarity and private property rights against both socialism and unbridled capitalism."
        },
        {
          id: "HS12-BOYS-FIN",
          code: "FIN-402B",
          name: "Personal Finance & Practical Stewardship (Boys)",
          instructor: "Practical Arts & Economics Dept.",
          summary: "Household budgeting, debt avoidance, honest bookkeeping, contracts, and family provision.",
          prompt: "Build a zero-based monthly family budget allocating tithe/alms, housing, savings, and essentials."
        }
      ],
      Girls: [
        {
          id: "HS12-GIRLS-CUL",
          code: "HOM-401G",
          name: "Culinary Arts & Household Management (Girls)",
          instructor: "Home Economics & Practical Arts Dept.",
          summary: "From-scratch baking, meal planning for large families, food preservation, and hospitality.",
          prompt: "Plan a seven-day liturgical-week family menu including Friday abstinence meals and submit cost breakdown."
        },
        {
          id: "HS12-GIRLS-SEW2",
          code: "HOM-402G",
          name: "Sewing II & Liturgical/Modest Garment Design (Girls)",
          instructor: "Home Economics & Practical Arts Dept.",
          summary: "Tailoring modest dresses, children's clothing, mending, and altar/chapel linen care.",
          prompt: "Complete the bodice fitting and lining assembly for your Quarter 2 garment project."
        }
      ]
    }
  };

  function getCatalogForGrade(grade, track, genderTrack, region) {
    const isIntl = region === "INTL";

    // Lower School (K-5)
    if (["K", "1", "2", "3", "4", "5"].includes(grade)) {
      const histName =
        grade === "4" ? (isIntl ? "Early Commonwealth & Missionary History" : "Early American History") :
        grade === "5" ? "Ancient History (Mesopotamia, Egypt & Greece)" :
        "Sacred & Biographical History (Saints & Heroes)";

      return [
        {
          id: `G${grade}-REL`,
          code: `G${grade}-REL`,
          name: "Religion & Baltimore Catechism No. 1",
          instructor: "SSPX Catechetical Track",
          summary: "Traditional pre-1962 prayers, sacramental preparation, and Douay-Rheims Bible history.",
          prompt: "Recite this week's assigned prayers and Baltimore Catechism No. 1 questions aloud with parent proctor."
        },
        {
          id: `G${grade}-ENG`,
          code: `G${grade}-ENG`,
          name: "Phonics, Cursive Penmanship, Dictation & Grammar",
          instructor: "St. Mary's Lower Language Track",
          summary: "Daily phonics drills, cursive formation, oral dictation, and foundational English grammar.",
          prompt: "Complete Monday–Thursday dictation sentences neatly in cursive and pass Friday's spelling/grammar check."
        },
        {
          id: `G${grade}-HIST`,
          code: `G${grade}-HIS`,
          name: histName,
          instructor: "Chronological Narrative Track",
          summary: "Narrative history ordered toward Christian civilization across Quarters 1 and 2.",
          prompt: "Narrate the week's historical story and complete the timeline map exercise."
        },
        {
          id: `G${grade}-MATH`,
          code: `G${grade}-MAT`,
          name: "Foundational Arithmetic",
          instructor: "Mathematics Track",
          summary: "Number sense, four operations, fractions, and daily mental arithmetic drills.",
          prompt: "Complete all daily arithmetic worksheets showing neat vertical alignment."
        },
        {
          id: `G${grade}-NAT`,
          code: `G${grade}-SCI`,
          name: "Nature Study & Kodály Music",
          instructor: "Creation Observation & Sacred Chant",
          summary: "Direct observation of plants, animals, weather, and traditional solfège / chant.",
          prompt: "Sketch one seasonal natural specimen in your field notebook and sing the weekly Marian antiphon."
        }
      ];
    }

    // Middle School (6-8)
    if (["6", "7", "8"].includes(grade)) {
      const histName =
        grade === "6" ? "Medieval History (Fall of Rome to Crusades)" :
        grade === "7" ? "Modern World History (1400–1789)" :
        (isIntl ? "Modern Constitutional & Commonwealth History" : "United States History (Founding to Civil War)");

      return [
        {
          id: `G${grade}-REL`,
          code: `G${grade}-REL`,
          name: "Religion & Baltimore Catechism No. 2",
          instructor: "SSPX Catechetical Track",
          summary: "Pre-1962 catechetical mastery, Douay-Rheims Gospel study, and Traditional Latin Mass liturgy.",
          prompt: "Write out the definitions of grace, sacrament, and the liturgical parts of the Mass covered this week."
        },
        {
          id: `G${grade}-ENG`,
          code: `G${grade}-ENG`,
          name: "Grammar, Diagramming & Composition",
          instructor: "Middle Humanities Track",
          summary: "Reed-Kellogg sentence diagramming, structured paragraphs, and classic literature.",
          prompt: "Diagram the five assigned complex sentences and submit a 3-paragraph composition."
        },
        {
          id: `G${grade}-LAT`,
          code: `G${grade}-LAT`,
          name: "Foundational & Liturgical Latin",
          instructor: "Classical Languages Track",
          summary: "Latin vocabulary, 1st–2nd declensions, present-tense verbs, and traditional prayers.",
          prompt: "Recite the assigned Latin prayer and decline this week's vocabulary nouns."
        },
        {
          id: `G${grade}-HIST`,
          code: `G${grade}-HIS`,
          name: histName,
          instructor: "Chronological History Track",
          summary: "Three-year middle school chronological cycle across Quarters 1 and 2.",
          prompt: "Identify key figures, dates, and Church councils on this week's historical study guide."
        },
        {
          id: `G${grade}-MATH`,
          code: `G${grade}-MAT`,
          name: "Arithmetic Mastery & Pre-Algebra",
          instructor: "Mathematics Track",
          summary: "Ratios, percents, integers, linear expressions, and multi-step word problems.",
          prompt: "Complete the 25-problem Friday review set without calculator assistance."
        },
        {
          id: `G${grade}-SCI`,
          code: `G${grade}-SCI`,
          name: "Earth, Life & Physical Science",
          instructor: "Natural Sciences Track",
          summary: "Structured observation of physical laws, taxonomy, and earth systems.",
          prompt: "Record hypotheses, observations, and conclusions in your weekly lab notebook."
        }
      ];
    }

    // High School (9-12)
    const hsBase = {
      "9": [
        { id: "HS9-REL", code: "REL-101", name: "Religion I: Dogma & the Apostles' Creed", instructor: "SSPX Theology Faculty", summary: "Systematic study of the twelve articles of the Creed, divine revelation, and traditional Catholic dogma.", prompt: "Outline the three marks of divine revelation and explain why faith requires both intellect and grace." },
        { id: "HS9-ENG", code: `ENG-101`, name: `English I: Ancient & Classical Literature (${track})`, instructor: "Humanities Dept.", summary: "Foundational Western epics, classical rhetoric, grammar mastery, and structured analytical essays.", prompt: "Draft a 5-paragraph analytical essay examining heroism and moral order in this week's classical reading." },
        { id: "HS9-HIST", code: `HIS-101`, name: `History I: Ancient World (${track})`, instructor: "Historical Studies Dept.", summary: "Chronological study from Creation and the Patriarchs through Greece and the Sack of Rome.", prompt: "Compare the civic virtues of early Republican Rome with the moral teachings of Sacred Scripture." },
        { id: "HS9-LAT", code: `LAT-101`, name: `Latin I: Foundations & Ecclesiastical Pronunciation (${track})`, instructor: "Classical Languages Dept.", summary: "First through third declensions, four verb conjugations, and liturgical vocabulary.", prompt: "Decline the assigned first- and second-declension nouns and translate five liturgical sentences." },
        { id: "HS9-MATH", code: `MAT-101`, name: `Algebra I (${track})`, instructor: "Mathematics Dept.", summary: "Linear equations, inequalities, polynomials, factoring, and word-problem modeling.", prompt: "Complete the 20-problem weekly set showing all algebraic steps without a calculator." },
        { id: "HS9-SCI", code: `SCI-101`, name: `Biology (${track})`, instructor: "Natural Sciences Dept.", summary: "Cellular order, taxonomy, botany, human anatomy, and teleology in living systems.", prompt: "Submit weekly lab observations illustrating order and design in cellular structure." }
      ],
      "10": [
        { id: "HS10-REL", code: "REL-201", name: "Religion II: Commandments, Grace & Virtue", instructor: "SSPX Theology Faculty", summary: "Moral theology foundations, the Ten Commandments, Precepts of the Church, and habitual grace.", prompt: "Distinguish between theological and cardinal virtues and summarize how sanctifying grace elevates the soul." },
        { id: "HS10-ENG", code: `ENG-201`, name: `English II: Medieval & Renaissance Literature (${track})`, instructor: "Humanities Dept.", summary: "Christian epic poetry, chivalric literature, Shakespearean drama, and persuasive rhetoric.", prompt: "Analyze how medieval Christendom shaped the themes of honor, penance, and providence in this week's text." },
        { id: "HS10-HIST", code: `HIS-201`, name: `History II: Medieval Christendom (${track})`, instructor: "Historical Studies Dept.", summary: "From the Church Fathers and Conversion of Europe through the Crusades and High Middle Ages.", prompt: "Summarize the role of Benedictine monasticism in preserving Western learning and agriculture." },
        { id: "HS10-LAT", code: `LAT-201`, name: `Latin II: Syntax & Patristic Readings (${track})`, instructor: "Classical Languages Dept.", summary: "Fourth/fifth declensions, subjunctive mood, participles, and Vulgate/Patristic prose.", prompt: "Identify all subjunctive clauses in the assigned Latin passage and render a literal English translation." },
        { id: "HS10-MATH", code: `MAT-201`, name: `Geometry (${track})`, instructor: "Mathematics Dept.", summary: "Euclidean proofs, congruence, similarity, circles, area, and three-dimensional solids.", prompt: "Write complete two-column deductive proofs for the five assigned triangle congruence theorems." },
        { id: "HS10-SCI", code: `SCI-201`, name: `Physical Science / Intro Chem & Physics (${track})`, instructor: "Natural Sciences Dept.", summary: "Matter, atomic structure, mechanics, energy conservation, and quantitative lab reporting.", prompt: "Calculate net force and acceleration across the five kinematics problems and submit lab notes." }
      ],
      "11": [
        { id: "HS11-REL", code: "REL-301", name: "Religion III: The Seven Sacraments & Sacred Liturgy", instructor: "SSPX Theology Faculty", summary: "Sacramental theology (matter, form, minister, effects) and the Traditional Roman Rite.", prompt: "Explain the distinction between sacraments of the dead and sacraments of the living with Scriptural support." },
        { id: "HS11-ENG", code: `ENG-301`, name: `English III: British & European Literature (${track})`, instructor: "Humanities Dept.", summary: "Major British poets, Catholic literary revival authors, and research-backed literary criticism.", prompt: "Evaluate how post-Reformation English authors wrestled with authority, conscience, and tradition." },
        { id: "HS11-HIST", code: `HIS-301`, name: `History III: Early Modern Europe 1300–1688 (${track})`, instructor: "Historical Studies Dept.", summary: "Avignon Papacy, Renaissance, Protestant Revolt, Council of Trent, and Catholic Counter-Reformation.", prompt: "Outline the doctrinal and disciplinary reforms enacted by the Council of Trent." },
        { id: "HS11-LAT", code: `LAT-301`, name: `Latin III: Classical & Liturgical Oratory (${track})`, instructor: "Classical Languages Dept.", summary: "Ciceronian prose, Roman hymns, and sight translation of ecclesiastical documents.", prompt: "Translate the assigned Roman Breviary hymn and annotate its meter and theological imagery." },
        { id: "HS11-MATH", code: `MAT-301`, name: `Algebra II (${track})`, instructor: "Mathematics Dept.", summary: "Quadratic systems, complex numbers, rational/exponential functions, and logarithms.", prompt: "Solve the assigned logarithmic and quadratic systems and verify extraneous roots." },
        { id: "HS11-SCI", code: `SCI-301`, name: `Chemistry (${track})`, instructor: "Natural Sciences Dept.", summary: "Stoichiometry, chemical bonding, gas laws, solutions, and quantitative laboratory analysis.", prompt: "Balance the ten redox reactions and compute theoretical vs. percent yield." }
      ],
      "12": [
        { id: "HS12-REL", code: "REL-401", name: "Religion IV: Apologetics & Catholic Social Kingship", instructor: "SSPX Theology Faculty", summary: "Defense of the Faith against modern errors, papal encyclicals, and Christ the King.", prompt: "Refute religious indifferentism using traditional Catholic apologetics and Douay-Rheims citations." },
        { id: "HS12-ENG", code: `ENG-401`, name: `English IV: American & Modern Literature (${track})`, instructor: "Humanities Dept.", summary: "Western literary classics, senior thesis composition, and formal oral defense preparation.", prompt: "Submit your annotated bibliography and thesis outline for the Quarter 2 Senior Humanities Paper." },
        { id: "HS12-HIST", code: `HIS-401`, name: isIntl ? `History IV: Modern World & Constitutional Civics (${track})` : `History IV: Modern World & U.S. Government (${track})`, instructor: "Historical Studies Dept.", summary: "Enlightenment, French Revolution, modern ideologies, and traditional constitutional principles.", prompt: "Contrast the Catholic understanding of political authority with Enlightenment social-contract theory." },
        { id: "HS12-LAT", code: `LAT-401`, name: `Latin IV: Virgil, Hymns & Church Documents (${track})`, instructor: "Classical Languages Dept.", summary: "Selections from the Aeneid, Thomistic hymns, and traditional papal encyclicals in Latin.", prompt: "Translate 25 lines of assigned Latin verse and comment on classical vs. Christian themes." },
        { id: "HS12-MATH", code: `MAT-401`, name: track === "Honors" ? "Honors Precalculus" : "Consumer & Applied Mathematics", instructor: "Mathematics Dept.", summary: "Trigonometry, analytic geometry, sequences, and practical quantitative reasoning.", prompt: "Complete the weekly analytical problem set and verify all solutions." },
        { id: "HS12-SCI", code: `SCI-401`, name: `Physics (${track})`, instructor: "Natural Sciences Dept.", summary: "Classical mechanics, electromagnetism, optics, and conservation laws.", prompt: "Analyze projectile motion and conservation of momentum across the assigned lab scenarios." }
      ]
    }[grade] || [];

    const electives = (STATE_OF_LIFE_ELECTIVES[grade] && STATE_OF_LIFE_ELECTIVES[grade][genderTrack]) || [];
    return [...hsBase, ...electives];
  }

  function buildWeeklyQuiz(course, week) {
    return [
      {
        q: `1. In ${course.name} (Week ${week}), all study is ordered toward which primary end of traditional Catholic education?`,
        options: [
          "To restore all things in Christ (Instaurare omnia in Christo) and form intellect and will in truth",
          "To follow self-paced modern secular benchmarks without fixed deadlines",
          "To treat religion as an optional extracurricular subject"
        ],
        answerIndex: 0
      },
      {
        q: `2. Which Sacred Scripture version and liturgical calendar govern all assignments in Week ${week}?`,
        options: [
          "Modern post-1970 translations and revised calendar",
          "The Douay-Rheims Bible and the 1962 Traditional Roman Liturgical Calendar",
          "Any abridged paraphrase selected by the student"
        ],
        answerIndex: 1
      },
      {
        q: `3. When must Week ${week} deliverables and end-of-week assessments be submitted in this cohort?`,
        options: [
          "Whenever the student chooses at the end of the year",
          "By Friday at 5:00 PM at the close of Week " + week,
          "Only during summer break"
        ],
        answerIndex: 1
      }
    ];
  }

  function buildEighteenWeeks(grade, course) {
    const weeks = [];
    for (let w = 1; w <= 18; w++) {
      const quarter = w <= 9 ? "Quarter 1" : "Quarter 2";
      const key = `${grade}-${course.id}-W${w}`;
      weeks.push({
        key,
        week: w,
        quarter,
        dueLabel: `${quarter}, Week ${w} — Friday 5:00 PM Due`,
        title: `Week ${w}: ${course.name} (${quarter})`,
        objective: `Master Week ${w} readings, daily Mon–Fri exercises, and the Friday graded check for ${course.code}.`,
        douayReading: DOUAY_REFS[(w - 1) % DOUAY_REFS.length],
        catechismQ: course.prompt,
        dailyPlan: [
          { day: "Monday", task: `Morning Prayers + Read ${DOUAY_REFS[(w - 1) % DOUAY_REFS.length].split("—")[0].trim()} & Week ${w} Lesson Intro` },
          { day: "Tuesday", task: `Core Drills & Memory Work (${course.code} Unit ${w} Part A)` },
          { day: "Wednesday", task: `Guided Practice & Written Exercise (${course.code} Unit ${w} Part B)` },
          { day: "Thursday", task: `Cumulative Review & Parent Proctor Check` },
          { day: "Friday", task: `End-of-Week Graded Quiz & Deliverable Submission (Due 5:00 PM)` }
        ],
        quiz: buildWeeklyQuiz(course, w)
      });
    }
    return weeks;
  }

  const defaultState = {
    grade: "11",
    track: "Honors",
    genderTrack: "Boys",
    region: "US",
    role: "student",
    page: "courses",
    selectedCourseId: null,
    selectedWeek: 4,
    simActiveWeek: 4,
    activeSiblingId: "sib-1",
    siblings: structuredClone(SAMPLE_SIBLINGS),
    completedModules: {},
    dailyChecks: {},
    quizScores: {},
    teacherQueue: [
      { id: "sub-1", student: "Thomas M. (Gr 11 Boys)", courseId: "HS11-LAT", course: "Latin III", module: "Week 3: Roman Breviary Hymn Translation", status: "Pending Review", score: null },
      { id: "sub-2", student: "Therese M. (Gr 12 Girls)", courseId: "HS12-GIRLS-CUL", course: "Culinary Arts", module: "Week 3: Friday Abstinence Menu & Budget", status: "Pending Review", score: null },
      { id: "sub-3", student: "Joseph M. (Gr 6 Boys)", courseId: "G6-REL", course: "Religion", module: "Week 3: Baltimore Catechism No. 2 Essay", status: "Pending Review", score: null }
    ],
    eligibilityRequests: [
      { family: "Keller Family (NM, USA)", nearestSchool: "St. Mary's Academy (680 mi)", chapel: "Local SSPX Mission Circuit", status: "Approved for Review" },
      { family: "Mercer Family (AB, Canada)", nearestSchool: "Nearest SSPX School (520 mi)", chapel: "Monthly Circuit Mass", status: "Approved for Review" }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        siblings: Array.isArray(parsed.siblings) && parsed.siblings.length ? parsed.siblings : structuredClone(SAMPLE_SIBLINGS)
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  let deferredInstallPrompt = null;

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function calculateCourseGrades(grade, course) {
    const q1Scores = [];
    const q2Scores = [];
    for (let w = 1; w <= 18; w++) {
      const key = `${grade}-${course.id}-W${w}`;
      if (typeof state.quizScores[key] === "number") {
        if (w <= 9) q1Scores.push(state.quizScores[key]);
        else q2Scores.push(state.quizScores[key]);
      }
    }
    // Check teacher graded entries matching this course
    state.teacherQueue.forEach((item) => {
      if (item.courseId === course.id && typeof item.score === "number") {
        q1Scores.push(item.score);
      }
    });

    const baseline = state.track === "Honors" ? 92 : 89;
    const q1Avg = q1Scores.length ? Math.round(q1Scores.reduce((a, b) => a + b, 0) / q1Scores.length) : baseline;
    const q2Avg = q2Scores.length ? Math.round(q2Scores.reduce((a, b) => a + b, 0) / q2Scores.length) : Math.min(100, baseline + 1);
    const liveCount = q1Scores.length + q2Scores.length;
    return { q1Avg, q2Avg, liveCount };
  }

  function renderRightRail(courses) {
    document.getElementById("activeWeekLabel").textContent = `Week ${state.simActiveWeek} of 18`;
    const dots = ["burgundy", "navy", "gold"];
    document.getElementById("weeklyTodoList").innerHTML = courses.slice(0, 4).map((c, idx) => {
      const key = `${state.grade}-${c.id}-W${state.simActiveWeek}`;
      const done = Boolean(state.completedModules[key]);
      return `
        <li>
          <span class="todo-dot ${dots[idx % dots.length]}"></span>
          <div>
            <strong>${c.name}</strong>
            <small>${done ? "Completed for Week " + state.simActiveWeek : "Due Friday, 5:00 PM • Week " + state.simActiveWeek}</small>
          </div>
        </li>
      `;
    }).join("");

    const avgAll = Math.round(
      courses.reduce((sum, c) => {
        const g = calculateCourseGrades(state.grade, c);
        return sum + (g.q1Avg + g.q2Avg) / 2;
      }, 0) / courses.length
    );
    const gpa = ((avgAll / 100) * 4 + (state.track === "Honors" ? 0.25 : 0)).toFixed(2);
    document.getElementById("sidebarGpaBox").innerHTML = `
      <div><strong>Half-Year Average:</strong> ${avgAll}%</div>
      <div><strong>Weighted Scale GPA:</strong> ${Math.min(4.25, Number(gpa)).toFixed(2)}</div>
      <div style="color:var(--muted);font-size:0.76rem;margin-top:0.25rem;">Updates live as end-of-week quizzes and teacher grades are recorded.</div>
    `;
  }

  function renderLiturgicalStrip() {
    const info = LITURGICAL_WEEKS[state.simActiveWeek] || LITURGICAL_WEEKS[4];
    const activeSib = state.siblings.find((s) => s.id === state.activeSiblingId);
    const genderBadge = ["11", "12"].includes(state.grade) ? ` &bull; ${state.genderTrack}` : "";

    document.getElementById("liturgicalStrip").innerHTML = `
      <div><strong>1962 Calendar:</strong> ${info.season} &mdash; <em>${info.feast}</em> (Antiphon: ${info.antiphon})</div>
      <div><strong>Student:</strong> ${activeSib ? activeSib.name : "Enrolled Student"} (Gr ${state.grade} ${state.track}${genderBadge} &bull; ${state.region}) &bull; <strong>Week ${state.simActiveWeek}/18</strong></div>
    `;

    const railWeek = document.getElementById("railWeekNum");
    if (railWeek) railWeek.textContent = String(state.simActiveWeek);
  }

  function syncTopControls() {
    document.getElementById("gradeSelect").value = state.grade;
    document.getElementById("trackSelect").value = state.track;
    document.getElementById("genderTrackSelect").value = state.genderTrack;
    document.getElementById("regionSelect").value = state.region;
    document.getElementById("roleSelect").value = state.role;

    const genderWrap = document.getElementById("genderTrackWrap");
    const showGender = ["11", "12"].includes(state.grade);
    genderWrap.style.opacity = showGender ? "1" : "0.65";
  }

  function renderPage() {
    syncTopControls();
    renderLiturgicalStrip();

    document.querySelectorAll(".rail-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === state.page);
    });

    const shortRoleLabels = { student: "Student", parent: "Parent", teacher: "Teacher", priest: "Priest" };
    const roleDeskLabelEl = document.querySelector("#roleDeskNavBtn .rail-label");
    if (roleDeskLabelEl) roleDeskLabelEl.textContent = shortRoleLabels[state.role] || "Desk";

    const courses = getCatalogForGrade(state.grade, state.track, state.genderTrack, state.region);
    renderRightRail(courses);

    if (!state.selectedCourseId || !courses.some((c) => c.id === state.selectedCourseId)) {
      state.selectedCourseId = courses[0].id;
    }
    const activeCourse = courses.find((c) => c.id === state.selectedCourseId) || courses[0];
    const main = document.getElementById("mainContent");

    if (state.page === "courses") {
      const electiveNote = ["11", "12"].includes(state.grade)
        ? ` &bull; <strong>${state.genderTrack}</strong> State-of-Life Courses`
        : "";

      main.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">My Classes — Grade ${state.grade} (${state.track})</h1>
            <div class="page-meta">Select any class to open its Monday–Friday daily lessons and end-of-week assessments across Quarters 1 &amp; 2${electiveNote}.</div>
          </div>
        </div>
        <div class="course-grid">
          ${courses.map((course) => {
            const mods = buildEighteenWeeks(state.grade, course);
            const doneCount = mods.filter((m) => state.completedModules[m.key]).length;
            const pct = Math.round((doneCount / 18) * 100);
            const gradeInfo = calculateCourseGrades(state.grade, course);
            return `
              <div class="card">
                <div class="course-code">${course.code} &bull; ${course.instructor}</div>
                <div class="course-name">${course.name}</div>
                <div class="course-desc">${course.summary}</div>
                <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;color:var(--muted);margin-bottom:0.75rem;">
                  <span>${doneCount} / 18 Weeks Done</span>
                  <span>Current Avg: <strong>${gradeInfo.q1Avg}%</strong></span>
                </div>
                <button class="btn btn-primary" data-open-course="${course.id}">Open Weekly Modules</button>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else if (state.page === "modules") {
      const mods = buildEighteenWeeks(state.grade, activeCourse);
      const currentMod = mods.find((m) => m.week === state.selectedWeek) || mods[0];
      const isLocked = currentMod.week > state.simActiveWeek;
      const isModDone = Boolean(state.completedModules[currentMod.key]);
      const existingQuizScore = state.quizScores[currentMod.key];

      main.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">${activeCourse.name} (${activeCourse.code})</h1>
            <div class="page-meta">18-Week Half-Year Syllabus (Quarters 1 &amp; 2) &bull; Mon–Fri Daily Schedule &amp; Friday Assessment</div>
          </div>
          <label class="control-chip">
            <span>Class</span>
            <select id="moduleCourseSelect">
              ${courses.map((c) => `<option value="${c.id}" ${c.id === activeCourse.id ? "selected" : ""}>${c.name}</option>`).join("")}
            </select>
          </label>
        </div>

        <div class="lesson-panel" style="margin-bottom:1.25rem;border-top:3px solid var(--gold);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <h2 style="font-size:1.1rem;color:var(--navy);">${currentMod.title}</h2>
            <span class="badge ${isLocked ? "badge-locked" : "badge-open"}">${currentMod.dueLabel}</span>
          </div>
          <p style="margin-top:0.5rem;font-size:0.9rem;">${currentMod.objective}</p>

          <div class="scripture-box">
            <strong>Sacred Scripture Assignment (Douay-Rheims):</strong><br/>
            ${currentMod.douayReading}
          </div>

          <p style="font-size:0.88rem;margin-bottom:0.5rem;">
            <strong>Catechism / Mastery Prompt:</strong> ${currentMod.catechismQ}
          </p>

          <div style="font-size:0.82rem;font-weight:700;color:var(--navy);margin-top:0.85rem;">Monday–Friday Daily Study Plan:</div>
          <div class="daily-grid">
            ${currentMod.dailyPlan.map((d, dIdx) => {
              const dKey = `${currentMod.key}-D${dIdx}`;
              const checked = Boolean(state.dailyChecks[dKey]);
              return `
                <div class="day-card">
                  <label>
                    <input type="checkbox" data-daily-key="${dKey}" ${checked ? "checked" : ""} ${isLocked ? "disabled" : ""} />
                    <span><strong>${d.day}:</strong> ${d.task}</span>
                  </label>
                </div>
              `;
            }).join("")}
          </div>

          ${isLocked
            ? `<p style="color:var(--burgundy);font-weight:600;font-size:0.88rem;">This module is cohort-locked until Week ${currentMod.week}. Adjust "Cohort Week" in the top bar to preview later weeks.</p>`
            : `
              <div class="quiz-box">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.65rem;">
                  <strong style="color:var(--navy);">End-of-Week Assessment (Updates Live Gradebook)</strong>
                  ${typeof existingQuizScore === "number" ? `<span class="badge badge-open">Last Score: ${existingQuizScore}%</span>` : `<span class="badge badge-due">Not Yet Submitted</span>`}
                </div>
                ${currentMod.quiz.map((item, qIdx) => `
                  <div class="quiz-q">
                    <div><strong>${item.q}</strong></div>
                    ${item.options.map((opt, oIdx) => `
                      <label class="quiz-opt">
                        <input type="radio" name="q_${currentMod.key}_${qIdx}" value="${oIdx}" />
                        <span>${opt}</span>
                      </label>
                    `).join("")}
                  </div>
                `).join("")}
                <div style="display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:0.75rem;">
                  <button class="btn btn-primary" id="submitQuizBtn" data-mod-key="${currentMod.key}">Submit Friday Quiz &amp; Record Grade</button>
                  <button class="btn btn-outline" id="toggleCompleteBtn" data-mod-key="${currentMod.key}">
                    ${isModDone ? "Mark Week Incomplete" : "Mark Week Complete"}
                  </button>
                </div>
              </div>
            `
          }
        </div>

        <div class="module-list">
          ${mods.map((m) => {
            const locked = m.week > state.simActiveWeek;
            const isSelected = m.week === currentMod.week;
            const done = Boolean(state.completedModules[m.key]);
            const qScore = state.quizScores[m.key];
            return `
              <div class="module-row ${locked ? "locked" : ""}" style="${isSelected ? "border-color:var(--burgundy);border-width:2px;" : ""}">
                <div>
                  <div style="font-weight:700;color:var(--navy);">${m.title}</div>
                  <div style="font-size:0.82rem;color:var(--muted);">${m.dueLabel} ${typeof qScore === "number" ? `• Quiz: ${qScore}%` : ""}</div>
                </div>
                <div style="display:flex;align-items:center;gap:0.5rem;">
                  ${locked
                    ? `<span class="badge badge-locked">Locked (Unlocks Week ${m.week})</span>`
                    : done
                      ? `<span class="badge badge-open">Completed</span>`
                      : `<span class="badge badge-due">Due End of Week</span>`
                  }
                  <button class="btn btn-outline" data-select-week="${m.week}">View Lesson</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else if (state.page === "grades") {
      const activeSib = state.siblings.find((s) => s.id === state.activeSiblingId);
      const rows = courses.map((c) => {
        const g = calculateCourseGrades(state.grade, c);
        return {
          code: c.code,
          course: c.name,
          q1: `${g.q1Avg}%`,
          q2: `${g.q2Avg}%`,
          credits: ["9", "10", "11", "12"].includes(state.grade) ? "0.50" : "N/A",
          status: g.liveCount > 0 ? `Live (${g.liveCount} graded)` : "Cohort Baseline"
        };
      });

      main.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">Grades &amp; Half-Year Transcript — ${activeSib ? activeSib.name : "Student"} (Grade ${state.grade} ${state.track})</h1>
            <div class="page-meta">Separate academic gradebook &amp; St. Mary's-standard credit record across Quarters 1 &amp; 2</div>
          </div>
          <button class="btn btn-outline no-print" onclick="window.print()">Print / Save Transcript PDF</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Subject</th>
              <th>Quarter 1</th>
              <th>Quarter 2</th>
              <th>Half-Year Credit</th>
              <th>Record Source</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r) => `
              <tr>
                <td><strong>${r.code}</strong></td>
                <td>${r.course}</td>
                <td>${r.q1}</td>
                <td>${r.q2}</td>
                <td>${r.credits}</td>
                <td><span class="badge badge-open">${r.status}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    } else if (state.page === "role-desk") {
      if (state.role === "parent") {
        main.innerHTML = `
          <div class="page-header">
            <div>
              <h1 class="page-title">Parent Proctor Desk — Family Roster</h1>
              <div class="page-meta">Switch between children to inspect their classes, verify daily attendance, and unlock closed-book proctored exams.</div>
            </div>
          </div>

          <div class="course-grid">
            ${state.siblings.map((sib, idx) => {
              const isCurrent = sib.id === state.activeSiblingId;
              return `
                <div class="card" style="${isCurrent ? "border:2px solid var(--navy);" : ""}">
                  <div class="course-code">Grade ${sib.grade} &bull; ${sib.track} &bull; ${sib.genderTrack}</div>
                  <div class="course-name">${sib.name} ${isCurrent ? "(Active)" : ""}</div>
                  <div class="course-desc">${sib.notes}</div>

                  <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.75rem;">
                    <span class="badge ${sib.attendanceToday ? "badge-open" : "badge-due"}">
                      ${sib.attendanceToday ? "Attendance Logged Today" : "Attendance Pending"}
                    </span>
                    <span class="badge ${sib.examUnlocked ? "badge-open" : "badge-locked"}">
                      ${sib.examUnlocked ? "Proctor PIN Unlocked" : "Exam Locked"}
                    </span>
                  </div>

                  <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
                    <button class="btn btn-primary" data-switch-sibling="${sib.id}">Open Student Classes</button>
                    <button class="btn btn-outline" data-toggle-attendance="${idx}">
                      ${sib.attendanceToday ? "Undo Attendance" : "Verify Attendance"}
                    </button>
                    <button class="btn btn-outline" data-toggle-exam="${idx}">
                      ${sib.examUnlocked ? "Lock Exam" : "Proctor Unlock"}
                    </button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `;
      } else if (state.role === "teacher") {
        main.innerHTML = `
          <div class="page-header">
            <h1 class="page-title">Teacher Grader Queue (Quarters 1–2)</h1>
            <div class="page-meta">Review submitted translations, practical arts projects, and weekly assessments (updates student transcript live)</div>
          </div>
          <table>
            <thead>
              <tr><th>Student</th><th>Course</th><th>Assignment</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              ${state.teacherQueue.map((item, i) => `
                <tr>
                  <td>${item.student}</td>
                  <td>${item.course}</td>
                  <td>${item.module}</td>
                  <td><span class="badge ${item.status === "Graded" ? "badge-open" : "badge-due"}">${item.status}${item.score ? ` (${item.score}%)` : ""}</span></td>
                  <td><button class="btn btn-primary" data-grade-idx="${i}">Record 96% Grade</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `;
      } else if (state.role === "priest") {
        main.innerHTML = `
          <div class="page-header">
            <h1 class="page-title">Priest / Academy Oversight Desk</h1>
            <div class="page-meta">Distance-eligibility review for isolated SSPX families worldwide &amp; doctrinal curriculum oversight</div>
          </div>
          <table>
            <thead>
              <tr><th>Applicant Family</th><th>Distance to SSPX School</th><th>Chapel / Priest Link</th><th>Status</th></tr>
            </thead>
            <tbody>
              ${state.eligibilityRequests.map((req) => `
                <tr>
                  <td><strong>${req.family}</strong></td>
                  <td>${req.nearestSchool}</td>
                  <td>${req.chapel}</td>
                  <td><span class="badge badge-open">${req.status}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `;
      } else {
        const activeSib = state.siblings.find((s) => s.id === state.activeSiblingId);
        main.innerHTML = `
          <div class="page-header">
            <h1 class="page-title">Student Study Summary — Week ${state.simActiveWeek}</h1>
            <div class="page-meta">Switch Role in the top bar to test Parent, Teacher, or Priest views.</div>
          </div>
          <div class="lesson-panel">
            <p>Active Profile: <strong>${activeSib ? activeSib.name : "Student"}</strong> &mdash; <strong>Grade ${state.grade} (${state.track} / ${state.genderTrack} / ${state.region})</strong>. Open <strong>Classes</strong> in the left rail to pick a subject and work through its weekly modules.</p>
          </div>
        `;
      }
    }

    bindDynamicEvents(activeCourse);
  }

  function bindDynamicEvents(activeCourse) {
    document.querySelectorAll("[data-open-course]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCourseId = btn.dataset.openCourse;
        state.page = "modules";
        saveState();
        renderPage();
      });
    });

    const modCourseSel = document.getElementById("moduleCourseSelect");
    if (modCourseSel) {
      modCourseSel.addEventListener("change", (e) => {
        state.selectedCourseId = e.target.value;
        saveState();
        renderPage();
      });
    }

    document.querySelectorAll("[data-select-week]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedWeek = Number(btn.dataset.selectWeek);
        saveState();
        renderPage();
      });
    });

    document.querySelectorAll("[data-daily-key]").forEach((chk) => {
      chk.addEventListener("change", () => {
        state.dailyChecks[chk.dataset.dailyKey] = chk.checked;
        saveState();
      });
    });

    const submitQuizBtn = document.getElementById("submitQuizBtn");
    if (submitQuizBtn) {
      submitQuizBtn.addEventListener("click", () => {
        const modKey = submitQuizBtn.dataset.modKey;
        const mods = buildEighteenWeeks(state.grade, activeCourse);
        const mod = mods.find((m) => m.key === modKey);
        if (!mod) return;

        let correct = 0;
        mod.quiz.forEach((qItem, idx) => {
          const picked = document.querySelector(`input[name="q_${modKey}_${idx}"]:checked`);
          if (picked && Number(picked.value) === qItem.answerIndex) correct++;
        });
        const pct = Math.round((correct / mod.quiz.length) * 100);
        state.quizScores[modKey] = pct;
        state.completedModules[modKey] = true;
        saveState();
        renderPage();
      });
    }

    const toggleCompleteBtn = document.getElementById("toggleCompleteBtn");
    if (toggleCompleteBtn) {
      toggleCompleteBtn.addEventListener("click", () => {
        const key = toggleCompleteBtn.dataset.modKey;
        state.completedModules[key] = !state.completedModules[key];
        saveState();
        renderPage();
      });
    }

    document.querySelectorAll("[data-switch-sibling]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sib = state.siblings.find((s) => s.id === btn.dataset.switchSibling);
        if (sib) {
          state.activeSiblingId = sib.id;
          state.grade = sib.grade;
          state.track = sib.track;
          state.genderTrack = sib.genderTrack;
          state.region = sib.region || "US";
          state.selectedCourseId = null;
          state.page = "courses";
          saveState();
          renderPage();
        }
      });
    });

    document.querySelectorAll("[data-toggle-attendance]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.toggleAttendance);
        if (state.siblings[idx]) {
          state.siblings[idx].attendanceToday = !state.siblings[idx].attendanceToday;
          saveState();
          renderPage();
        }
      });
    });

    document.querySelectorAll("[data-toggle-exam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.toggleExam);
        if (state.siblings[idx]) {
          state.siblings[idx].examUnlocked = !state.siblings[idx].examUnlocked;
          saveState();
          renderPage();
        }
      });
    });

    document.querySelectorAll("[data-grade-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.gradeIdx);
        if (state.teacherQueue[idx]) {
          state.teacherQueue[idx].status = "Graded";
          state.teacherQueue[idx].score = 96;
          saveState();
          renderPage();
        }
      });
    });
  }

  function initControls() {
    const gradeSelect = document.getElementById("gradeSelect");
    gradeSelect.innerHTML = GRADES.map((g) => `<option value="${g}">Grade ${g}</option>`).join("");
    gradeSelect.value = state.grade;
    gradeSelect.addEventListener("change", (e) => {
      state.grade = e.target.value;
      state.selectedCourseId = null;
      saveState();
      renderPage();
    });

    document.getElementById("trackSelect").addEventListener("change", (e) => {
      state.track = e.target.value;
      saveState();
      renderPage();
    });

    document.getElementById("genderTrackSelect").addEventListener("change", (e) => {
      state.genderTrack = e.target.value;
      state.selectedCourseId = null;
      saveState();
      renderPage();
    });

    document.getElementById("regionSelect").addEventListener("change", (e) => {
      state.region = e.target.value;
      state.selectedCourseId = null;
      saveState();
      renderPage();
    });

    document.getElementById("roleSelect").addEventListener("change", (e) => {
      state.role = e.target.value;
      saveState();
      renderPage();
    });

    const simWeekSelect = document.getElementById("simWeekSelect");
    simWeekSelect.innerHTML = Array.from({ length: 18 }, (_, i) => i + 1)
      .map((w) => `<option value="${w}">Week ${w} of 18</option>`)
      .join("");
    simWeekSelect.value = String(state.simActiveWeek);
    simWeekSelect.addEventListener("change", (e) => {
      state.simActiveWeek = Number(e.target.value);
      state.selectedWeek = Number(e.target.value);
      saveState();
      renderPage();
    });

    document.querySelectorAll(".rail-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.page = btn.dataset.page;
        document.getElementById("sidebarNav").classList.remove("open");
        saveState();
        renderPage();
      });
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("sidebarNav").classList.toggle("open");
    });

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      document.getElementById("installAppBtn").classList.remove("hidden");
    });

    document.getElementById("installAppBtn").addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById("installAppBtn").classList.add("hidden");
    });

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
  }

  initControls();
  renderPage();
})();

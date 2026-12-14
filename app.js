(function () {
  const STORAGE_KEY = "sma_k12_q1q2_state_v2";

  const LITURGICAL_WEEKS = {
    1: { season: "Late Summer / Q1 Start", feast: "St. Pius X (Sept 3) & Temporal Cycle", antiphon: "Salve Regina" },
    2: { season: "Time After Pentecost (Q1)", feast: "Nativity of the Blessed Virgin Mary (Sept 8)", antiphon: "Salve Regina" },
    3: { season: "Time After Pentecost (Q1)", feast: "Exaltation of the Holy Cross (Sept 14) & Ember Days", antiphon: "Salve Regina" },
    4: { season: "Time After Pentecost (Q1)", feast: "St. Michael the Archangel (Sept 29)", antiphon: "Salve Regina" },
    5: { season: "Time After Pentecost (Q1)", feast: "Our Lady of the Rosary (Oct 7)", antiphon: "Salve Regina" },
    6: { season: "Time After Pentecost (Q1)", feast: "St. Teresa of Avila (Oct 15)", antiphon: "Salve Regina" },
    7: { season: "Time After Pentecost (Q1)", feast: "Christ the King (Last Sunday of October)", antiphon: "Salve Regina" },
    8: { season: "Time After Pentecost (Q1)", feast: "All Saints' Day (Nov 1) & All Souls' (Nov 2)", antiphon: "Salve Regina" },
    9: { season: "End of Quarter 1", feast: "Dedication of the Lateran Basilica (Nov 9)", antiphon: "Salve Regina" },
    10: { season: "Start of Quarter 2", feast: "St. Elizabeth of Hungary (Nov 19)", antiphon: "Salve Regina" },
    11: { season: "Time After Pentecost (Q2)", feast: "St. Andrew the Apostle (Nov 30)", antiphon: "Salve Regina" },
    12: { season: "Advent (Q2)", feast: "First Sunday of Advent & St. Francis Xavier (Dec 3)", antiphon: "Alma Redemptoris Mater" },
    13: { season: "Advent (Q2)", feast: "Immaculate Conception of BVM (Dec 8)", antiphon: "Alma Redemptoris Mater" },
    14: { season: "Advent (Q2)", feast: "Gaudete Sunday & Ember Days of Advent", antiphon: "Alma Redemptoris Mater" },
    15: { season: "Christmas Octave / Q2", feast: "Nativity of Our Lord Jesus Christ (Dec 25)", antiphon: "Alma Redemptoris Mater" },
    16: { season: "Christmas Tide (Q2)", feast: "Octave Day of Christmas / Holy Name (Jan 1)", antiphon: "Alma Redemptoris Mater" },
    17: { season: "Epiphany Tide (Q2)", feast: "Epiphany of Our Lord (Jan 6)", antiphon: "Alma Redemptoris Mater" },
    18: { season: "Mid-Year / Q2 Exams", feast: "Baptism of Our Lord / Commemoration", antiphon: "Alma Redemptoris Mater" }
  };

  const GRADES = ["K", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

  const SAMPLE_SIBLINGS = [
    {
      id: "sib-1",
      name: "Thomas M.",
      grade: "11",
      track: "Honors",
      genderTrack: "Boys",
      attendanceToday: true,
      examUnlocked: false,
      notes: "Completed Latin III translation; Algebra II problem set due Friday."
    },
    {
      id: "sib-2",
      name: "Therese M.",
      grade: "12",
      track: "Standard",
      genderTrack: "Girls",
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
          douayReading: "Douay-Rheims Reading: Exodus 31:1–6 — Wisdom and skill given to Beseleel for the work of the sanctuary",
          catechismQ: "Complete the geometric proportion drawing of a traditional cruciform parish nave."
        }
      ],
      Girls: [
        {
          id: "HS11-GIRLS-SEW1",
          code: "HOM-301G",
          name: "Sewing I & Domestic Arts (Girls)",
          instructor: "Home Economics & Practical Arts Dept.",
          summary: "Hand-stitching mastery, pattern reading, garment construction, and care of household linens.",
          douayReading: "Douay-Rheims Reading: Proverbs 31:13–22 — The valiant woman seeking wool and flax and working with skilled hands",
          catechismQ: "Submit seam-finish samples (French seam, flat-felled seam, blind hem) for weekly inspection."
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
          douayReading: "Douay-Rheims Reading: 1 Timothy 5:8 — The duty of providing for one's household and family",
          catechismQ: "Contrast Catholic subsidiarity and private property rights against both socialism and unbridled capitalism."
        },
        {
          id: "HS12-BOYS-FIN",
          code: "FIN-402B",
          name: "Personal Finance & Practical Stewardship (Boys)",
          instructor: "Practical Arts & Economics Dept.",
          summary: "Household budgeting, debt avoidance, honest bookkeeping, contracts, and family provision.",
          douayReading: "Douay-Rheims Reading: St. Luke 14:28 — Counting the cost before building a tower",
          catechismQ: "Build a zero-based monthly family budget allocating tithe/alms, housing, savings, and essentials."
        }
      ],
      Girls: [
        {
          id: "HS12-GIRLS-CUL",
          code: "HOM-401G",
          name: "Culinary Arts & Household Management (Girls)",
          instructor: "Home Economics & Practical Arts Dept.",
          summary: "From-scratch baking, meal planning for large families, food preservation, and hospitality.",
          douayReading: "Douay-Rheims Reading: Proverbs 31:27 — Looking well to the paths of her house",
          catechismQ: "Plan a seven-day liturgical-week family menu including Friday abstinence meals and submit cost breakdown."
        },
        {
          id: "HS12-GIRLS-SEW2",
          code: "HOM-402G",
          name: "Sewing II & Liturgical/Modest Garment Design (Girls)",
          instructor: "Home Economics & Practical Arts Dept.",
          summary: "Tailoring modest dresses, children's clothing, mending, and altar/chapel linen care.",
          douayReading: "Douay-Rheims Reading: 1 Peter 3:3–4 — The incorruptibility of a quiet and meek spirit",
          catechismQ: "Complete the bodice fitting and lining assembly for your Quarter 2 garment project."
        }
      ]
    }
  };

  const defaultState = {
    grade: "11",
    track: "Honors",
    genderTrack: "Boys",
    role: "student",
    page: "courses",
    selectedCourseId: null,
    selectedWeek: 4,
    simActiveWeek: 4,
    activeSiblingId: "sib-1",
    siblings: structuredClone(SAMPLE_SIBLINGS),
    completedModules: {},
    teacherQueue: [
      { id: "sub-1", student: "Thomas M. (Gr 11 Boys)", course: "Latin III", module: "Week 3: Roman Breviary Hymn Translation", status: "Pending Review", score: null },
      { id: "sub-2", student: "Therese M. (Gr 12 Girls)", course: "Culinary Arts", module: "Week 3: Friday Abstinence Menu & Budget", status: "Pending Review", score: null },
      { id: "sub-3", student: "Joseph M. (Gr 6 Boys)", course: "Religion", module: "Week 3: Baltimore Catechism No. 2 Essay", status: "Pending Review", score: null }
    ],
    eligibilityRequests: [
      { family: "Keller Family (NM)", nearestSchool: "St. Mary's Academy (680 mi)", chapel: "Local SSPX Mission Circuit", status: "Approved for Review" },
      { family: "Mercer Family (MT)", nearestSchool: "St. Mary's Academy (940 mi)", chapel: "Monthly Circuit Mass", status: "Approved for Review" }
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

  function buildEighteenFallbackWeeks(grade, course) {
    const list = [];
    for (let w = 1; w <= 18; w++) {
      const quarter = w <= 9 ? "Quarter 1" : "Quarter 2";
      list.push({
        key: `${grade}-${course.id}-W${w}`,
        week: w,
        quarter,
        dueLabel: `${quarter}, Week ${w} — Friday 5:00 PM Due`,
        title: `Week ${w}: ${course.name} (${quarter})`,
        objective: `Complete Week ${w} readings, memory work, and end-of-week assessment for ${course.code}.`,
        douayReading: course.douayReading,
        catechismQ: course.catechismQ
      });
    }
    return list;
  }

  function getCoursesForGradeAndTrack(grade, track, genderTrack) {
    const externalK8 = window.SMA_CURRICULUM_K8 && window.SMA_CURRICULUM_K8[grade];
    const externalHS = window.SMA_CURRICULUM_HS && window.SMA_CURRICULUM_HS[grade];

    let courses = [];
    if (externalHS) {
      courses = structuredClone(externalHS);
    } else if (externalK8) {
      courses = structuredClone(externalK8);
    } else {
      const isHighSchool = ["9", "10", "11", "12"].includes(grade);
      const prefix = isHighSchool ? `HS${grade}` : `G${grade}`;
      courses = [
        {
          id: `${prefix}-REL`,
          code: `${prefix}-REL`,
          name: isHighSchool ? `Sacred Doctrine & Apologetics ${grade}` : `Religion & Baltimore Catechism`,
          instructor: "SSPX Catechist / Theology Track",
          summary: "Pre-1962 catechetical instruction and Sacred Scripture from the Douay-Rheims Bible.",
          douayReading: "Douay-Rheims Reading: Genesis 1:1–5 — Creation of Heaven and Earth",
          catechismQ: "Explain the purpose of man's creation according to the Baltimore Catechism."
        },
        {
          id: `${prefix}-ENG`,
          code: `${prefix}-ENG`,
          name: isHighSchool ? `Western Literature & Rhetoric (${track})` : `Phonics, Grammar & Composition`,
          instructor: "Classical Humanities Faculty",
          summary: "Structured composition, grammar mastery, dictation/rhetoric, and classic literature.",
          douayReading: "Douay-Rheims Reading: Proverbs 9:10 — The fear of the Lord is the beginning of wisdom",
          catechismQ: "Complete the weekly grammar/composition exercise prior to Friday deadline."
        },
        {
          id: `${prefix}-HIST`,
          code: `${prefix}-HIS`,
          name: isHighSchool ? `Chronological History & Christendom (${track})` : `Sacred & World History`,
          instructor: "Historical Studies Dept.",
          summary: "Chronological study of salvation history, nations, and the Church across Quarters 1–2.",
          douayReading: "Douay-Rheims Reading: Tobias 4:6 — Keeping God in mind all thy days",
          catechismQ: "Review key dates, rulers, and Church milestones for this week's assessment."
        },
        {
          id: `${prefix}-MATH`,
          code: `${prefix}-MAT`,
          name: isHighSchool ? `Mathematics (${track} Sequence)` : `Arithmetic & Problem Solving`,
          instructor: "Mathematics Faculty",
          summary: "Step-by-step mastery of problem sets, drills, and end-of-week cumulative checks.",
          douayReading: "Douay-Rheims Reading: Wisdom 11:21 — Ordering all things in measure, number, and weight",
          catechismQ: "Complete daily problem sets showing full intermediate steps."
        }
      ];
    }

    // Apply Boys vs. Girls State-of-Life Electives in Grades 11 and 12
    if (STATE_OF_LIFE_ELECTIVES[grade]) {
      const genderCourses = STATE_OF_LIFE_ELECTIVES[grade][genderTrack] || [];
      if (grade === "11") {
        // In Standard track (or alongside science), append the Boys/Girls elective
        courses = [...courses, ...structuredClone(genderCourses)];
      } else if (grade === "12") {
        // Replace generic final elective slots or append Boys/Girls state-of-life courses
        courses = [...courses, ...structuredClone(genderCourses)];
      }
    }

    return courses.map((c) => ({
      ...c,
      name: ["9", "10", "11", "12"].includes(grade) && !c.name.includes("(")
        ? `${c.name} (${track})`
        : c.name
    }));
  }

  function getWeeklyModules(course, grade) {
    if (Array.isArray(course.modules18Weeks) && course.modules18Weeks.length) {
      return course.modules18Weeks.map((m) => ({
        ...m,
        completed: Boolean(state.completedModules[m.key])
      }));
    }
    return buildEighteenFallbackWeeks(grade, course).map((m) => ({
      ...m,
      completed: Boolean(state.completedModules[m.key])
    }));
  }

  function renderLiturgicalStrip() {
    const info = LITURGICAL_WEEKS[state.simActiveWeek] || LITURGICAL_WEEKS[4];
    const activeSib = state.siblings.find((s) => s.id === state.activeSiblingId);
    const genderBadge = ["11", "12"].includes(state.grade) ? ` &bull; ${state.genderTrack} Elective Track` : "";

    document.getElementById("liturgicalStrip").innerHTML = `
      <div><strong>1962 Calendar:</strong> ${info.season} &mdash; <em>${info.feast}</em> (Antiphon: ${info.antiphon})</div>
      <div><strong>Student:</strong> ${activeSib ? activeSib.name : "Enrolled Student"} (Gr ${state.grade} ${state.track}${genderBadge}) &bull; <strong>Week ${state.simActiveWeek}/18</strong></div>
    `;
    document.getElementById("activeWeekLabel").textContent = `Week ${state.simActiveWeek} of 18`;
  }

  function syncTopControls() {
    const gradeEl = document.getElementById("gradeSelect");
    const trackEl = document.getElementById("trackSelect");
    const genderEl = document.getElementById("genderTrackSelect");
    const genderWrap = document.getElementById("genderTrackWrap");
    const roleEl = document.getElementById("roleSelect");

    if (gradeEl) gradeEl.value = state.grade;
    if (trackEl) trackEl.value = state.track;
    if (genderEl) genderEl.value = state.genderTrack;
    if (roleEl) roleEl.value = state.role;

    if (genderWrap) {
      const showGender = ["11", "12"].includes(state.grade);
      genderWrap.style.opacity = showGender ? "1" : "0.65";
      genderWrap.title = showGender
        ? "Toggles Boys vs. Girls state-of-life courses in Grades 11–12"
        : "Applies primarily to Grades 11–12 state-of-life electives";
    }
  }

  function renderPage() {
    syncTopControls();
    renderLiturgicalStrip();

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === state.page);
    });

    const roleNames = {
      student: "Student Desk",
      parent: "Parent Proctor Desk",
      teacher: "Teacher Grader Desk",
      priest: "Priest / Admin Oversight"
    };
    document.getElementById("roleDeskNavBtn").textContent = roleNames[state.role] || "Role Desk";

    const courses = getCoursesForGradeAndTrack(state.grade, state.track, state.genderTrack);
    if (!state.selectedCourseId || !courses.some((c) => c.id === state.selectedCourseId)) {
      state.selectedCourseId = courses[0].id;
    }
    const activeCourse = courses.find((c) => c.id === state.selectedCourseId) || courses[0];
    const main = document.getElementById("mainContent");

    if (state.page === "courses") {
      const electiveNote = ["11", "12"].includes(state.grade)
        ? ` &bull; Showing <strong>${state.genderTrack}</strong> State-of-Life Courses`
        : "";

      main.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">My Classes — Grade ${state.grade} (${state.track})</h1>
            <div class="page-meta">Select any class to view weekly modules due at the end of each week across Quarters 1 &amp; 2${electiveNote}.</div>
          </div>
        </div>
        <div class="course-grid">
          ${courses.map((course) => {
            const mods = getWeeklyModules(course, state.grade);
            const doneCount = mods.filter((m) => m.completed).length;
            const pct = Math.round((doneCount / 18) * 100);
            return `
              <div class="card">
                <div class="course-code">${course.code} &bull; ${course.instructor}</div>
                <div class="course-name">${course.name}</div>
                <div class="course-desc">${course.summary}</div>
                <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;color:var(--muted);margin-bottom:0.75rem;">
                  <span>${doneCount} / 18 Weeks Completed</span>
                  <span>${pct}%</span>
                </div>
                <button class="btn btn-primary" data-open-course="${course.id}">Open Weekly Modules</button>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else if (state.page === "modules") {
      const mods = getWeeklyModules(activeCourse, state.grade);
      const currentMod = mods.find((m) => m.week === state.selectedWeek) || mods[0];
      const isLocked = currentMod.week > state.simActiveWeek;

      main.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">${activeCourse.name} (${activeCourse.code})</h1>
            <div class="page-meta">18-Week Half-Year Syllabus (Quarters 1 &amp; 2) &bull; Modules due at the end of each week</div>
          </div>
          <label class="inline-select" style="color:var(--text);">
            <span>Class:</span>
            <select id="moduleCourseSelect">
              ${courses.map((c) => `<option value="${c.id}" ${c.id === activeCourse.id ? "selected" : ""}>${c.name}</option>`).join("")}
            </select>
          </label>
        </div>

        <div class="lesson-panel" style="margin-top:0;margin-bottom:1.25rem;border-top:3px solid var(--gold);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <h2 style="font-size:1.1rem;color:var(--navy);">${currentMod.title}</h2>
            <span class="badge ${isLocked ? "badge-locked" : "badge-open"}">${currentMod.dueLabel}</span>
          </div>
          <p style="margin-top:0.5rem;font-size:0.92rem;">${currentMod.objective}</p>

          <div class="scripture-box">
            <strong>Sacred Scripture Assignment (Douay-Rheims):</strong><br/>
            ${currentMod.douayReading || activeCourse.douayReading}
          </div>

          <p style="font-size:0.9rem;margin-bottom:0.85rem;">
            <strong>Catechism / Weekly Deliverable:</strong> ${currentMod.catechismQ || activeCourse.catechismQ}
          </p>

          ${isLocked
            ? `<p style="color:var(--warn);font-weight:600;font-size:0.88rem;">This module is cohort-locked until Week ${currentMod.week}. Adjust "Demo Simulated Week" in the sidebar to preview later weeks.</p>`
            : `<button class="btn btn-primary" id="toggleCompleteBtn" data-mod-key="${currentMod.key}">
                ${currentMod.completed ? "Mark Module Incomplete" : "Mark End-of-Week Module Complete"}
              </button>`
          }
        </div>

        <div class="module-list">
          ${mods.map((m) => {
            const locked = m.week > state.simActiveWeek;
            const isSelected = m.week === currentMod.week;
            return `
              <div class="module-row ${locked ? "locked" : ""}" style="${isSelected ? "border-color:var(--navy);border-width:2px;" : ""}">
                <div>
                  <div style="font-weight:700;color:var(--navy);">${m.title}</div>
                  <div style="font-size:0.82rem;color:var(--muted);">${m.dueLabel}</div>
                </div>
                <div style="display:flex;align-items:center;gap:0.5rem;">
                  ${locked
                    ? `<span class="badge badge-locked">Locked (Unlocks Week ${m.week})</span>`
                    : m.completed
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
      const sampleRows = courses.map((c, idx) => {
        const baseScore = state.track === "Honors" ? 91 : 88;
        const score = Math.min(99, baseScore + ((idx * 2) % 8));
        return {
          code: c.code,
          course: c.name,
          q1: `${score}%`,
          q2: `${Math.min(100, score + 1)}%`,
          credits: ["9", "10", "11", "12"].includes(state.grade) ? "0.50" : "N/A",
          status: "Verified"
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
              <th>Standing</th>
            </tr>
          </thead>
          <tbody>
            ${sampleRows.map((r) => `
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
            <div class="page-meta">Review submitted translations, practical arts projects, and weekly assessments</div>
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
                  <td><button class="btn btn-primary" data-grade-idx="${i}">Record 95% Grade</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `;
      } else if (state.role === "priest") {
        main.innerHTML = `
          <div class="page-header">
            <h1 class="page-title">Priest / Academy Oversight Desk</h1>
            <div class="page-meta">Distance-eligibility review for isolated SSPX families &amp; doctrinal curriculum oversight</div>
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
            <div class="page-meta">Switch Role in the top bar to test Parent Proctor, Teacher Grader, or Priest / Admin views.</div>
          </div>
          <div class="card">
            <p>Active Profile: <strong>${activeSib ? activeSib.name : "Student"}</strong> &mdash; <strong>Grade ${state.grade} (${state.track} / ${state.genderTrack})</strong>. Open <strong>My Classes</strong> to select a course and work through its weekly modules.</p>
          </div>
        `;
      }
    }

    bindDynamicEvents();
  }

  function bindDynamicEvents() {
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
          state.teacherQueue[idx].score = 95;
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

    const trackSelect = document.getElementById("trackSelect");
    trackSelect.value = state.track;
    trackSelect.addEventListener("change", (e) => {
      state.track = e.target.value;
      saveState();
      renderPage();
    });

    const genderSelect = document.getElementById("genderTrackSelect");
    if (genderSelect) {
      genderSelect.value = state.genderTrack;
      genderSelect.addEventListener("change", (e) => {
        state.genderTrack = e.target.value;
        state.selectedCourseId = null;
        saveState();
        renderPage();
      });
    }

    const roleSelect = document.getElementById("roleSelect");
    roleSelect.value = state.role;
    roleSelect.addEventListener("change", (e) => {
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

    document.querySelectorAll(".nav-item").forEach((btn) => {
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

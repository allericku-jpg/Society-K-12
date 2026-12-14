(function () {
  const STORAGE_KEY = "sma_k12_q1q2_state_v1";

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

  const defaultState = {
    grade: "9",
    track: "Standard",
    role: "student",
    page: "courses",
    selectedCourseId: null,
    selectedWeek: 4,
    simActiveWeek: 4,
    completedModules: {},
    quizScores: {
      "9-REL1-W1": 95,
      "9-LAT1-W1": 88,
      "9-ENG1-W2": 92
    },
    teacherQueue: [
      { id: "sub-1", student: "Thomas M. (Gr 9)", course: "Latin I", module: "Week 3: 1st Declension Translation", status: "Pending Review", score: null },
      { id: "sub-2", student: "Mary C. (Gr 6)", course: "Religion", module: "Week 3: Baltimore Catechism No. 2 Essay", status: "Pending Review", score: null }
    ],
    eligibilityRequests: [
      { family: "Keller Family (NM)", nearestSchool: "St. Mary's Academy (680 mi)", chapel: "Local SSPX Mission Circuit", status: "Approved for Review" }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  let deferredInstallPrompt = null;

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getCoursesForGradeAndTrack(grade, track) {
    const externalK8 = window.SMA_CURRICULUM_K8 && window.SMA_CURRICULUM_K8[grade];
    const externalHS = window.SMA_CURRICULUM_HS && window.SMA_CURRICULUM_HS[grade];
    if (externalHS) return externalHS;
    if (externalK8) return externalK8;

    const isHighSchool = ["9", "10", "11", "12"].includes(grade);
    const prefix = isHighSchool ? `HS${grade}` : `G${grade}`;

    const baseCourses = [
      {
        id: `${prefix}-REL`,
        code: `${prefix}-REL-101`,
        name: isHighSchool ? `Sacred Doctrine & Apologetics ${grade}` : `Religion & Baltimore Catechism`,
        instructor: "SSPX Catechist / Theology Track",
        summary: "Pre-1962 catechetical instruction and Sacred Scripture from the Douay-Rheims Bible.",
        douayReading: "Genesis 1:1–5 (Douay-Rheims): In the beginning God created heaven and earth. And the earth was void and empty, and darkness was upon the face of the deep.",
        catechismQ: "Why did God make you? — God made me to know Him, to love Him, and to serve Him in this world, and to be happy with Him for ever in heaven."
      },
      {
        id: `${prefix}-ENG`,
        code: `${prefix}-ENG-201`,
        name: isHighSchool ? `Western Literature & Rhetoric (${track})` : `Phonics, Grammar & Composition`,
        instructor: "Classical Humanities Faculty",
        summary: "Structured composition, grammar mastery, dictation/rhetoric, and classic literature.",
        douayReading: "Proverbs 9:10 (Douay-Rheims): The fear of the Lord is the beginning of wisdom: and the knowledge of the holy is prudence.",
        catechismQ: "Practice weekly composition outline and sentence diagramming before Friday submission."
      },
      {
        id: `${prefix}-HIST`,
        code: `${prefix}-HIS-301`,
        name: isHighSchool ? `Chronological History & Christendom (${track})` : `Sacred & World History`,
        instructor: "Historical Studies Dept.",
        summary: "Chronological study of salvation history, nations, and the Church across Quarters 1–2.",
        douayReading: "Tobias 4:6 (Douay-Rheims): All thy days have God in thy mind: and take heed thou never consent to sin, nor transgress the commandments of the Lord our God.",
        catechismQ: "Review key dates, rulers, and Church milestones for this week's Friday assessment."
      },
      {
        id: `${prefix}-MATH`,
        code: `${prefix}-MAT-110`,
        name: isHighSchool ? `Mathematics (${track} Sequence)` : `Arithmetic & Problem Solving`,
        instructor: "Mathematics Faculty",
        summary: "Step-by-step mastery of problem sets, drills, and end-of-week cumulative checks.",
        douayReading: "Wisdom 11:21 (Douay-Rheims): Thou hast ordered all things in measure, and number, and weight.",
        catechismQ: "Complete daily problem sets without calculator reliance unless specified."
      }
    ];

    if (["6", "7", "8", "9", "10", "11", "12"].includes(grade)) {
      baseCourses.splice(2, 0, {
        id: `${prefix}-LAT`,
        code: `${prefix}-LAT-105`,
        name: `Ecclesiastical & Classical Latin (${track})`,
        instructor: "Classical Languages Track",
        summary: "Declensions, conjugations, liturgical vocabulary, and translation exercises.",
        douayReading: "Psalm 110:10 (Douay-Rheims): Initium sapientiae timor Domini.",
        catechismQ: "Recite weekly Latin paradigm forms and translate assigned phrases."
      });
    }

    return baseCourses;
  }

  function getWeeklyModules(course, grade) {
    const modules = [];
    for (let w = 1; w <= 18; w++) {
      const quarter = w <= 9 ? "Quarter 1" : "Quarter 2";
      const dueLabel = `${quarter}, Week ${w} — Friday 5:00 PM Due`;
      const key = `${grade}-${course.id}-W${w}`;
      modules.push({
        key,
        week: w,
        quarter,
        dueLabel,
        title: `Week ${w}: ${course.name} — Module ${w}`,
        objective: `Complete Week ${w} readings, memory work, and end-of-week assessment for ${course.code}.`,
        completed: Boolean(state.completedModules[key])
      });
    }
    return modules;
  }

  function renderLiturgicalStrip() {
    const info = LITURGICAL_WEEKS[state.simActiveWeek] || LITURGICAL_WEEKS[4];
    document.getElementById("liturgicalStrip").innerHTML = `
      <div><strong>1962 Calendar Context:</strong> ${info.season} &mdash; <em>${info.feast}</em></div>
      <div><strong>Marian Antiphon:</strong> ${info.antiphon} &bull; <strong>Active Cohort Week:</strong> Week ${state.simActiveWeek} / 18</div>
    `;
    document.getElementById("activeWeekLabel").textContent = `Week ${state.simActiveWeek} of 18`;
  }

  function renderPage() {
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

    const courses = getCoursesForGradeAndTrack(state.grade, state.track);
    if (!state.selectedCourseId || !courses.some((c) => c.id === state.selectedCourseId)) {
      state.selectedCourseId = courses[0].id;
    }
    const activeCourse = courses.find((c) => c.id === state.selectedCourseId) || courses[0];

    const main = document.getElementById("mainContent");

    if (state.page === "courses") {
      main.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">My Classes — Grade ${state.grade} (${state.track})</h1>
            <div class="page-meta">Select any class to view weekly modules due at the end of each week across Quarters 1 &amp; 2.</div>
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

        <div class="module-list">
          ${mods.map((m) => {
            const locked = m.week > state.simActiveWeek;
            return `
              <div class="module-row ${locked ? "locked" : ""}">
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

        <div class="lesson-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <h2 style="font-size:1.1rem;color:var(--navy);">${currentMod.title}</h2>
            <span class="badge ${isLocked ? "badge-locked" : "badge-open"}">${currentMod.dueLabel}</span>
          </div>
          <p style="margin-top:0.5rem;font-size:0.92rem;">${currentMod.objective}</p>

          <div class="scripture-box">
            <strong>Sacred Scripture (Douay-Rheims):</strong><br/>
            ${activeCourse.douayReading}
          </div>

          <p style="font-size:0.9rem;margin-bottom:0.85rem;">
            <strong>Catechism / Mastery Prompt:</strong> ${activeCourse.catechismQ}
          </p>

          ${isLocked
            ? `<p style="color:var(--warn);font-weight:600;font-size:0.88rem;">This module is cohort-locked until Week ${currentMod.week}. Adjust "Demo Simulated Week" in the sidebar to preview later weeks.</p>`
            : `<button class="btn btn-primary" id="toggleCompleteBtn" data-mod-key="${currentMod.key}">
                ${currentMod.completed ? "Mark Module Incomplete" : "Mark End-of-Week Module Complete"}
              </button>`
          }
        </div>
      `;
    } else if (state.page === "grades") {
      const sampleRows = courses.map((c, idx) => {
        const score = 87 + ((idx * 3) % 11);
        return {
          code: c.code,
          course: c.name,
          q1: `${score}%`,
          q2: `${Math.min(100, score + 1)}%`,
          status: "Verified"
        };
      });

      main.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">Grades &amp; Half-Year Transcript — Grade ${state.grade} (${state.track})</h1>
            <div class="page-meta">Separate academic record view across Quarters 1 &amp; 2</div>
          </div>
          <button class="btn btn-outline no-print" onclick="window.print()">Print / Save Transcript PDF</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Subject</th>
              <th>Quarter 1</th>
              <th>Quarter 2 (In Progress)</th>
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
            <h1 class="page-title">Parent Proctor Desk</h1>
            <div class="page-meta">Verify daily attendance, proctor exams, and oversee multi-grade home study</div>
          </div>
          <div class="card">
            <p><strong>Home Proctor Controls:</strong> Confirm daily school attendance, unlock closed-book quarterly assessments, and review completed weekly modules without altering official teacher grades.</p>
          </div>
        `;
      } else if (state.role === "teacher") {
        main.innerHTML = `
          <div class="page-header">
            <h1 class="page-title">Teacher Grader Queue (Quarters 1–2)</h1>
            <div class="page-meta">Review submitted translations, compositions, and weekly assessments</div>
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
                  <td><button class="btn btn-primary" data-grade-idx="${i}">Record 94% Grade</button></td>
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
        main.innerHTML = `
          <div class="page-header">
            <h1 class="page-title">Student Study Summary — Week ${state.simActiveWeek}</h1>
            <div class="page-meta">Switch Role in the top bar to test Parent Proctor, Teacher Grader, or Priest / Admin views.</div>
          </div>
          <div class="card">
            <p>You are viewing as <strong>Student</strong> in <strong>Grade ${state.grade} (${state.track})</strong>. Open <strong>My Classes</strong> to pick a subject and view its weekly modules.</p>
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

    document.querySelectorAll("[data-grade-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.gradeIdx);
        if (state.teacherQueue[idx]) {
          state.teacherQueue[idx].status = "Graded";
          state.teacherQueue[idx].score = 94;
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

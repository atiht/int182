(function () {
  const STORAGE_KEY = "int182_exam_prep_state_v1";

  const defaultState = {
    theme: "dark",
    completedModules: [],
    bookmarks: [],
    mistakes: [],
    masteredCards: [],
    examHistory: [],
    seenMockIds: []
  };

  let state = loadState();
  let currentView = "dashboard";

  // Quiz state
  let quizSubMode = "practice"; // "practice" | "mock" | "mistakes"
  let quizLang = "th"; // "th" | "en" | "mix"
  let practiceFilter = "all";
  let practiceDifficulty = "all"; // "all" | "easy" | "medium" | "hard"
  let practiceShuffle = false;
  let practiceList = [];
  let practiceAnswers = {};

  // Mock exam state
  let mockDifficulty = "all"; // "all" | "hard"
  let mockExam = null;

  // Flashcards state
  let fcFilter = "all";
  let hideMasteredFc = false;
  let fcIndex = 0;
  let fcFlipped = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch (e) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getModules() {
    return (window.STUDY_MODULES || []).slice().sort((a, b) => a.order - b.order);
  }

  function getAllQuestions() {
    const th = (window.QUIZ_BANK || []).map((q) => (q.lang ? q : { ...q, lang: "th" }));
    const en = (window.QUIZ_BANK_EN || []).map((q) => (q.lang ? q : { ...q, lang: "en" }));
    return [...th, ...en];
  }

  function getQuizBank(lang = quizLang) {
    const th = (window.QUIZ_BANK || []).map((q) => (q.lang ? q : { ...q, lang: "th" }));
    const en = (window.QUIZ_BANK_EN || []).map((q) => (q.lang ? q : { ...q, lang: "en" }));
    if (lang === "en") return en;
    if (lang === "mix") return [...th, ...en];
    return th;
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } catch (e) {}
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hh = String(Math.floor(s / 3600)).padStart(2, "0");
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${hh}:${mm}:${ss}`;
  }

  function getViewTitle(view) {
    if (view === "dashboard") return "ภาพรวม";
    if (view === "quiz") return "ทำโจทย์";
    if (view === "calculators") return "คำนวณสูตร";
    if (view === "flashcards") return "Flashcards";
    if (view === "cheatsheet") return "โพย A4";
    if (view === "bookmarks") return "ที่ติดดาว";
    if (view.startsWith("module:")) {
      const mod = getModules().find((m) => m.id === view.split(":")[1]);
      return mod ? `${mod.code} · ${mod.title}` : "บทเรียน";
    }
    return "INT182";
  }

  function renderSidebar() {
    const modules = getModules();
    const navMain = document.getElementById("nav-main");
    const navChak = document.getElementById("nav-chakarida");
    const navPorn = document.getElementById("nav-pornchai");

    const mainItems = [
      { id: "dashboard", icon: "🏠", label: "ภาพรวม" },
      { id: "quiz", icon: "🎯", label: "ทำโจทย์", count: getAllQuestions().length },
      { id: "calculators", icon: "🧮", label: "คำนวณสูตร" },
      { id: "flashcards", icon: "🃏", label: "Flashcards", count: (window.FLASHCARDS || []).length },
      { id: "cheatsheet", icon: "🖨️", label: "โพย A4" },
      { id: "bookmarks", icon: "⭐", label: "ที่ติดดาว", count: state.bookmarks.length || null }
    ];

    navMain.innerHTML = mainItems
      .map(
        (item) => `
      <button class="nav-btn ${currentView === item.id ? "active" : ""}" data-nav="${item.id}">
        <span>${item.icon}</span>
        <span>${item.label}</span>
        ${item.count ? `<span class="nav-count">${item.count}</span>` : ""}
      </button>`
      )
      .join("");

    const renderModBtn = (m) => {
      const isDone = state.completedModules.includes(m.id);
      const isActive = currentView === `module:${m.id}`;
      return `
      <button class="nav-btn ${isActive ? "active" : ""}" data-nav="module:${m.id}" title="${m.title}">
        <span>${m.icon}</span>
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.title}</span>
        <span class="check-dot ${isDone ? "done" : ""}">${isDone ? "✓" : ""}</span>
      </button>`;
    };

    navChak.innerHTML = modules.filter((m) => m.instructor === "chakarida").map(renderModBtn).join("");
    navPorn.innerHTML = modules.filter((m) => m.instructor === "pornchai").map(renderModBtn).join("");

    const titleEl = document.getElementById("topbar-title");
    if (titleEl) titleEl.textContent = getViewTitle(currentView);

    const topStats = document.getElementById("topbar-stats");
    if (topStats) {
      const pct = modules.length ? Math.round((state.completedModules.length / modules.length) * 100) : 0;
      topStats.innerHTML = `
        <div class="progress-inline" title="ความคืบหน้าการอ่าน">
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span>${state.completedModules.length}/${modules.length}</span>
        </div>
        ${state.mistakes.length > 0 ? `<button class="pill amber" style="cursor:pointer;" id="top-mistakes-btn">ผิด ${state.mistakes.length}</button>` : ""}
      `;
      const mBtn = document.getElementById("top-mistakes-btn");
      if (mBtn) {
        mBtn.onclick = () => {
          quizSubMode = "mistakes";
          navigate("quiz");
        };
      }
    }

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.onclick = () => {
        document.getElementById("sidebar").classList.remove("open");
        navigate(btn.getAttribute("data-nav"));
      };
    });
  }

  function navigate(view) {
    currentView = view;
    renderSidebar();
    const wrap = document.getElementById("content-wrap");
    wrap.classList.toggle("reading-mode", view.startsWith("module:") || view === "bookmarks");
    window.scrollTo({ top: 0, behavior: "instant" });

    if (view === "dashboard") renderDashboard(wrap);
    else if (view.startsWith("module:")) renderModule(wrap, view.split(":")[1]);
    else if (view === "quiz") renderQuizView(wrap);
    else if (view === "calculators") renderCalculators(wrap);
    else if (view === "flashcards") renderFlashcards(wrap);
    else if (view === "cheatsheet") renderCheatSheet(wrap);
    else if (view === "bookmarks") renderBookmarks(wrap);

    renderMath(wrap);
  }

  /* ===================== 1. DASHBOARD ===================== */
  function renderDashboard(wrap) {
    const modules = getModules();
    const qBank = getAllQuestions();
    const lastExam = state.examHistory[state.examHistory.length - 1];

    wrap.innerHTML = `
      <div class="hero-minimal">
        <div>
          <h1>INT182 Final Prep</h1>
          <div class="hero-sub">60 ข้อปรนัย · 2 ชม. · อ.ชาคริดา 50 ข้อ + อ.พรชัย 10 ข้อ</div>
        </div>
        <div class="hero-actions">
          <button class="btn primary" id="hero-start-mock">🎯 จำลองสอบ 60 ข้อ</button>
          <button class="btn" id="hero-start-study">📖 เริ่มอ่าน</button>
          <button class="btn ghost" id="hero-open-cs">🖨️ โพย A4</button>
        </div>
      </div>

      <div class="stats-strip">
        <div class="stat-tile">
          <div class="stat-val">${state.completedModules.length}/${modules.length}</div>
          <div class="stat-lbl">อ่านจบ</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val">${qBank.length}</div>
          <div class="stat-lbl">ข้อสอบ</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val" style="color:${state.mistakes.length ? "var(--amber)" : "var(--teal)"};">${state.mistakes.length}</div>
          <div class="stat-lbl">ข้อที่ผิด</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val">${lastExam ? `${lastExam.score}/60` : "—"}</div>
          <div class="stat-lbl">สอบล่าสุด</div>
        </div>
      </div>

      <div class="rules-strip">
        <span class="rule-chip">📝 A4 1 แผ่น 2 หน้า (เก็บคืน)</span>
        <span class="rule-chip">🧮 เครื่องคิดเลข</span>
        <span class="rule-chip">📕 ดิคเล่ม (ห้ามจด)</span>
        <span class="rule-chip">✏️ 2B + ยางลบ</span>
      </div>

      <div class="section-label">บทเรียนทั้งหมด (${modules.length})</div>
      <div class="modules-grid">
        ${modules
          .map((m) => {
            const done = state.completedModules.includes(m.id);
            const qCount = qBank.filter((q) => q.moduleId === m.id).length;
            return `
            <div class="module-card" data-open-mod="${m.id}">
              <div class="module-card-top">
                <span class="pill ${m.instructor}">${m.code}</span>
                <span class="check-dot ${done ? "done" : ""}">${done ? "✓" : ""}</span>
              </div>
              <h3>${m.icon} ${m.title}</h3>
              <p>${m.subtitle}</p>
              <div class="module-card-foot">
                <span>${m.sections.length} หัวข้อ · ${qCount} โจทย์</span>
                <span>${m.instructor === "chakarida" ? "อ.ชาคริดา" : "อ.พรชัย"}</span>
              </div>
            </div>`;
          })
          .join("")}
      </div>
    `;

    document.getElementById("hero-start-mock").onclick = () => {
      quizSubMode = "mock";
      navigate("quiz");
    };
    document.getElementById("hero-start-study").onclick = () => {
      if (modules[0]) navigate(`module:${modules[0].id}`);
    };
    document.getElementById("hero-open-cs").onclick = () => navigate("cheatsheet");

    wrap.querySelectorAll("[data-open-mod]").forEach((card) => {
      card.onclick = () => navigate(`module:${card.getAttribute("data-open-mod")}`);
    });
  }

  /* ===================== 2. MODULE STUDY READER ===================== */
  function renderModule(wrap, modId) {
    const modules = getModules();
    const idx = modules.findIndex((m) => m.id === modId);
    const mod = modules[idx];
    if (!mod) {
      renderDashboard(wrap);
      return;
    }

    const isDone = state.completedModules.includes(mod.id);
    const prevMod = modules[idx - 1];
    const nextMod = modules[idx + 1];
    const qCount = getQuizBank().filter((q) => q.moduleId === mod.id).length;

    wrap.innerHTML = `
      <div class="reader-header">
        <div>
          <span class="pill ${mod.instructor}">${mod.code} · ${mod.instructor === "chakarida" ? "อ.ชาคริดา" : "อ.พรชัย"}</span>
          <h1>${mod.icon} ${mod.title}</h1>
        </div>
        <div class="reader-actions">
          <button class="btn sm ${isDone ? "success" : "ghost"}" id="toggle-mod-done">${isDone ? "✓ จบบท" : "☐ จบบท"}</button>
          <button class="btn sm primary" id="practice-this-mod">🎯 ทำโจทย์ (${qCount})</button>
        </div>
      </div>

      <details class="summary-details">
        <summary>
          <span>⚡ สรุปแก่นสำคัญ (${mod.summaryPoints.length} ข้อ)</span>
          <span style="color:var(--muted);font-size:0.78rem;">คลิกเปิด/ปิด</span>
        </summary>
        <ul>${mod.summaryPoints.map((pt) => `<li>${pt}</li>`).join("")}</ul>
      </details>

      <div class="toc-bar">
        ${mod.sections.map((sec) => `<a class="toc-chip" href="#${sec.id}">${sec.title}</a>`).join("")}
      </div>

      ${mod.sections
        .map((sec) => {
          const saved = state.bookmarks.includes(sec.id);
          return `
          <section class="study-section" id="${sec.id}">
            <div class="section-head">
              <h2>${sec.title}</h2>
              <button class="icon-btn ${saved ? "active" : ""}" data-bm="${sec.id}" title="${saved ? "เอาดาวออก" : "ติดดาวทวน"}">
                ${saved ? "★" : "☆"}
              </button>
            </div>
            <div class="section-body">${sec.html}</div>
          </section>`;
        })
        .join("")}

      <div class="reader-footer">
        ${prevMod ? `<button class="btn ghost sm" id="prev-mod-btn">← บทก่อนหน้า</button>` : `<div></div>`}
        <button class="btn primary sm" id="bottom-quiz-btn">🎯 ทำโจทย์บทนี้</button>
        ${nextMod ? `<button class="btn ghost sm" id="next-mod-btn">บทถัดไป →</button>` : `<div></div>`}
      </div>
    `;

    document.getElementById("toggle-mod-done").onclick = () => {
      if (state.completedModules.includes(mod.id)) {
        state.completedModules = state.completedModules.filter((x) => x !== mod.id);
      } else {
        state.completedModules.push(mod.id);
      }
      saveState();
      renderSidebar();
      renderModule(wrap, modId);
      renderMath(wrap);
    };

    const goPracticeMod = () => {
      quizSubMode = "practice";
      practiceFilter = mod.id;
      practiceList = [];
      practiceAnswers = {};
      navigate("quiz");
    };
    document.getElementById("practice-this-mod").onclick = goPracticeMod;
    document.getElementById("bottom-quiz-btn").onclick = goPracticeMod;
    if (prevMod) document.getElementById("prev-mod-btn").onclick = () => navigate(`module:${prevMod.id}`);
    if (nextMod) document.getElementById("next-mod-btn").onclick = () => navigate(`module:${nextMod.id}`);

    wrap.querySelectorAll("[data-bm]").forEach((btn) => {
      btn.onclick = () => {
        const sid = btn.getAttribute("data-bm");
        if (state.bookmarks.includes(sid)) {
          state.bookmarks = state.bookmarks.filter((x) => x !== sid);
        } else {
          state.bookmarks.push(sid);
        }
        saveState();
        renderSidebar();
        const isSaved = state.bookmarks.includes(sid);
        btn.classList.toggle("active", isSaved);
        btn.textContent = isSaved ? "★" : "☆";
      };
    });
  }

  /* ===================== 3. BOOKMARKS ===================== */
  function renderBookmarks(wrap) {
    const modules = getModules();
    const items = [];
    modules.forEach((m) => {
      m.sections.forEach((s) => {
        if (state.bookmarks.includes(s.id)) items.push({ mod: m, sec: s });
      });
    });

    wrap.innerHTML =
      items.length === 0
        ? `<div class="study-section" style="text-align:center;padding:44px 20px;color:var(--muted);">ยังไม่มีหัวข้อที่ติดดาว — กด ☆ มุมขวาของหัวข้อในบทเรียนเพื่อเก็บไว้ทวน</div>`
        : items
            .map(
              ({ mod, sec }) => `
            <section class="study-section">
              <div class="section-head">
                <div>
                  <span class="pill ${mod.instructor}" style="margin-bottom:6px;cursor:pointer;" data-jump-mod="${mod.id}">${mod.code} · ${mod.title}</span>
                  <h2>${sec.title}</h2>
                </div>
                <button class="icon-btn active" data-remove-bm="${sec.id}" title="เอาดาวออก">★</button>
              </div>
              <div class="section-body">${sec.html}</div>
            </section>`
            )
            .join("");

    wrap.querySelectorAll("[data-jump-mod]").forEach((el) => {
      el.onclick = () => navigate(`module:${el.getAttribute("data-jump-mod")}`);
    });
    wrap.querySelectorAll("[data-remove-bm]").forEach((btn) => {
      btn.onclick = () => {
        const sid = btn.getAttribute("data-remove-bm");
        state.bookmarks = state.bookmarks.filter((x) => x !== sid);
        saveState();
        navigate("bookmarks");
      };
    });
  }

  /* ===================== 4. QUIZ & MOCK EXAM ===================== */
  function buildPracticeList() {
    const bank = getQuizBank();
    let filtered = bank;
    if (practiceFilter === "chakarida") filtered = filtered.filter((q) => q.instructor === "chakarida");
    else if (practiceFilter === "pornchai") filtered = filtered.filter((q) => q.instructor === "pornchai");
    else if (practiceFilter !== "all") filtered = filtered.filter((q) => q.moduleId === practiceFilter);
    if (practiceDifficulty !== "all") {
      filtered = filtered.filter((q) => (q.difficulty || "medium") === practiceDifficulty);
    }
    practiceList = practiceShuffle ? shuffleArray(filtered) : filtered.slice();
  }

  function prioritizePool(pool, seenSet) {
    const diffRank = (q) => {
      if (mockDifficulty !== "hard") return 0;
      return q.difficulty === "hard" ? 0 : q.difficulty === "medium" ? 1 : 2;
    };
    const unseen = shuffleArray(pool.filter((q) => !seenSet.has(q.id))).sort((a, b) => diffRank(a) - diffRank(b));
    const seen = shuffleArray(pool.filter((q) => seenSet.has(q.id))).sort((a, b) => diffRank(a) - diffRank(b));
    return [...unseen, ...seen];
  }

  function startNewMockExam() {
    if (mockExam && mockExam.timerId) clearInterval(mockExam.timerId);
    const bank = getQuizBank();
    let seenSet = new Set(state.seenMockIds || []);
    const unseenInBank = bank.filter((q) => !seenSet.has(q.id)).length;
    if (unseenInBank === 0 && bank.length > 0) {
      // Reset seen tracking for this bank once all questions have been cycled
      const bankIds = new Set(bank.map((q) => q.id));
      state.seenMockIds = (state.seenMockIds || []).filter((id) => !bankIds.has(id));
      seenSet = new Set(state.seenMockIds);
    }

    const chakMods = ["m1", "m2", "m3", "m4", "m5", "m6"];
    let chakPicked = [];
    let chakRemainder = [];
    chakMods.forEach((mid) => {
      const pool = prioritizePool(bank.filter((q) => q.moduleId === mid), seenSet);
      chakPicked.push(...pool.slice(0, 8));
      chakRemainder.push(...pool.slice(8));
    });
    const remSorted = prioritizePool(chakRemainder, seenSet);
    chakPicked.push(...remSorted.slice(0, 50 - chakPicked.length));
    if (chakPicked.length < 50) {
      const ids = new Set(chakPicked.map((q) => q.id));
      const extra = prioritizePool(bank.filter((q) => q.instructor === "chakarida" && !ids.has(q.id)), seenSet);
      chakPicked.push(...extra.slice(0, 50 - chakPicked.length));
    }

    const m7Pool = prioritizePool(bank.filter((q) => q.moduleId === "m7"), seenSet);
    const m8Pool = prioritizePool(bank.filter((q) => q.moduleId === "m8"), seenSet);
    let pornPicked = [...m7Pool.slice(0, 5), ...m8Pool.slice(0, 5)];
    if (pornPicked.length < 10) {
      const ids = new Set(pornPicked.map((q) => q.id));
      const extra = prioritizePool(bank.filter((q) => q.instructor === "pornchai" && !ids.has(q.id)), seenSet);
      pornPicked.push(...extra.slice(0, 10 - pornPicked.length));
    }

    const questions = [...shuffleArray(chakPicked), ...shuffleArray(pornPicked)];
    const freshCount = questions.filter((q) => !seenSet.has(q.id)).length;
    questions.forEach((q) => seenSet.add(q.id));
    state.seenMockIds = Array.from(seenSet);
    saveState();

    mockExam = {
      questions,
      lang: quizLang,
      freshCount,
      answers: {},
      flags: {},
      remainingSec: 120 * 60,
      submitted: false,
      result: null,
      showOnlyWrong: false,
      timerId: setInterval(() => {
        if (!mockExam || mockExam.submitted) return;
        mockExam.remainingSec--;
        const tEl = document.getElementById("mock-timer-text");
        if (tEl) tEl.textContent = formatTime(mockExam.remainingSec);
        if (mockExam.remainingSec <= 0) submitMockExam();
      }, 1000)
    };
  }

  function submitMockExam() {
    if (!mockExam || mockExam.submitted) return;
    if (mockExam.timerId) clearInterval(mockExam.timerId);
    mockExam.submitted = true;

    let totalCorrect = 0, chakCorrect = 0, chakTotal = 0, pornCorrect = 0, pornTotal = 0;
    const byMod = {};

    mockExam.questions.forEach((q) => {
      if (!byMod[q.moduleId]) byMod[q.moduleId] = { correct: 0, total: 0 };
      byMod[q.moduleId].total++;
      if (q.instructor === "chakarida") chakTotal++;
      else pornTotal++;

      if (mockExam.answers[q.id] === q.answerIndex) {
        totalCorrect++;
        byMod[q.moduleId].correct++;
        if (q.instructor === "chakarida") chakCorrect++;
        else pornCorrect++;
      } else if (!state.mistakes.includes(q.id)) {
        state.mistakes.push(q.id);
      }
    });

    mockExam.result = { totalCorrect, total: mockExam.questions.length, chakCorrect, chakTotal, pornCorrect, pornTotal, byMod };
    state.examHistory.push({ date: new Date().toISOString(), score: totalCorrect, total: mockExam.questions.length });
    saveState();
    if (currentView === "quiz") {
      const wrap = document.getElementById("content-wrap");
      renderQuizView(wrap);
      renderMath(wrap);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderQuizView(wrap) {
    const modules = getModules();
    const modMap = Object.fromEntries(modules.map((m) => [m.id, m]));

    const tabsHtml = `
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <div class="seg-tabs">
          <button class="seg-tab ${quizSubMode === "practice" ? "active" : ""}" id="qmode-practice">ฝึกแยกบท</button>
          <button class="seg-tab ${quizSubMode === "mock" ? "active" : ""}" id="qmode-mock">สอบจำลอง 60 ข้อ</button>
          <button class="seg-tab ${quizSubMode === "mistakes" ? "active" : ""}" id="qmode-mistakes">ข้อที่ผิด (${state.mistakes.length})</button>
        </div>
        ${
          quizSubMode !== "mistakes"
            ? `<div class="seg-tabs" title="เลือกภาษาข้อสอบ">
                <button class="seg-tab ${quizLang === "th" ? "active" : ""}" id="qlang-th">🇹🇭 ไทย</button>
                <button class="seg-tab ${quizLang === "en" ? "active" : ""}" id="qlang-en">🇬🇧 ENG</button>
                <button class="seg-tab ${quizLang === "mix" ? "active" : ""}" id="qlang-mix">🔀 ผสม</button>
              </div>`
            : ""
        }
      </div>
    `;

    if (quizSubMode === "practice") {
      buildPracticeList();
      const curBank = getQuizBank();
      const chakLen = curBank.filter((q) => q.instructor === "chakarida").length;
      const pornLen = curBank.filter((q) => q.instructor === "pornchai").length;
      const answeredCount = practiceList.filter((q) => practiceAnswers[q.id] !== undefined).length;
      const correctCount = practiceList.filter((q) => practiceAnswers[q.id] === q.answerIndex).length;

      wrap.innerHTML = `
        <div class="toolbar-row">
          ${tabsHtml}
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select class="select-input" id="practice-filter-sel">
              <option value="all" ${practiceFilter === "all" ? "selected" : ""}>ทุกบท (${curBank.length})</option>
              <option value="chakarida" ${practiceFilter === "chakarida" ? "selected" : ""}>อ.ชาคริดา (${chakLen})</option>
              <option value="pornchai" ${practiceFilter === "pornchai" ? "selected" : ""}>อ.พรชัย (${pornLen})</option>
              ${modules.map((m) => `<option value="${m.id}" ${practiceFilter === m.id ? "selected" : ""}>${m.code}: ${m.title}</option>`).join("")}
            </select>
            <select class="select-input" id="practice-diff-sel" title="ระดับความยาก">
              <option value="all" ${practiceDifficulty === "all" ? "selected" : ""}>ทุกระดับ</option>
              <option value="easy" ${practiceDifficulty === "easy" ? "selected" : ""}>Easy</option>
              <option value="medium" ${practiceDifficulty === "medium" ? "selected" : ""}>Medium</option>
              <option value="hard" ${practiceDifficulty === "hard" ? "selected" : ""}>Hard</option>
            </select>
            <button class="btn sm ghost" id="practice-shuffle-btn" title="สุ่มลำดับ">🔀</button>
            <button class="btn sm ghost" id="practice-reset-btn" title="เริ่มใหม่">↺</button>
            <span class="pill pornchai">${correctCount}/${answeredCount}</span>
          </div>
        </div>

        ${
          practiceList.length === 0
            ? `<div class="study-section" style="text-align:center;padding:36px;color:var(--muted);">ไม่มีข้อสอบในตัวกรองนี้ ลองเลือก "ทุกระดับ"</div>`
            : practiceList
                .map((q, idx) => renderSingleQuestionCard(q, idx + 1, modMap[q.moduleId], practiceAnswers[q.id], practiceAnswers[q.id] !== undefined, false, false))
                .join("")
        }
      `;

      bindModeTabs();
      document.getElementById("practice-filter-sel").onchange = (e) => {
        practiceFilter = e.target.value;
        practiceAnswers = {};
        renderQuizView(wrap);
        renderMath(wrap);
      };
      document.getElementById("practice-diff-sel").onchange = (e) => {
        practiceDifficulty = e.target.value;
        practiceAnswers = {};
        renderQuizView(wrap);
        renderMath(wrap);
      };
      document.getElementById("practice-shuffle-btn").onclick = () => {
        practiceShuffle = true;
        practiceAnswers = {};
        renderQuizView(wrap);
        renderMath(wrap);
      };
      document.getElementById("practice-reset-btn").onclick = () => {
        practiceAnswers = {};
        renderQuizView(wrap);
        renderMath(wrap);
      };
      wrap.querySelectorAll("[data-q-choice]").forEach((btn) => {
        btn.onclick = () => {
          const qid = btn.getAttribute("data-qid");
          const cidx = Number(btn.getAttribute("data-q-choice"));
          if (practiceAnswers[qid] !== undefined) return;
          practiceAnswers[qid] = cidx;
          const qObj = practiceList.find((x) => x.id === qid);
          if (qObj && cidx !== qObj.answerIndex && !state.mistakes.includes(qid)) {
            state.mistakes.push(qid);
            saveState();
            renderSidebar();
          }
          renderQuizView(wrap);
          renderMath(wrap);
        };
      });
    } else if (quizSubMode === "mock") {
      if (!mockExam) {
        const langLabel = quizLang === "en" ? "🇬🇧 English Exam (72 ข้อในคลัง)" : quizLang === "mix" ? "🔀 ผสม TH+EN (168 ข้อในคลัง)" : "🇹🇭 ภาษาไทย (96 ข้อในคลัง)";
        wrap.innerHTML = `
          <div class="toolbar-row">${tabsHtml}</div>
          <div class="study-section" style="text-align:center;padding:40px 24px;">
            <h2 style="margin:0 0 12px;">จำลองสอบปลายภาค INT182</h2>
            <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
              <span class="pill">${langLabel}</span>
              <span class="pill chakarida">อ.ชาคริดา 50 ข้อ</span>
              <span class="pill pornchai">อ.พรชัย 10 ข้อ</span>
              <span class="pill amber">120 นาที</span>
            </div>
            <div style="display:flex;justify-content:center;gap:8px;align-items:center;margin-bottom:20px;flex-wrap:wrap;">
              <select class="select-input" id="mock-diff-sel">
                <option value="all" ${mockDifficulty === "all" ? "selected" : ""}>คละระดับความยาก (สุ่มข้อใหม่ก่อน)</option>
                <option value="hard" ${mockDifficulty === "hard" ? "selected" : ""}>เน้นปานกลาง–ยาก (Hard/Med ก่อน)</option>
              </select>
              <button class="btn primary" id="launch-mock-now">เริ่มสอบ 60 ข้อ</button>
            </div>
          </div>
        `;
        bindModeTabs();
        document.getElementById("mock-diff-sel").onchange = (e) => { mockDifficulty = e.target.value; };
        document.getElementById("launch-mock-now").onclick = () => {
          startNewMockExam();
          renderQuizView(wrap);
          renderMath(wrap);
        };
        return;
      }

      const answeredCount = Object.keys(mockExam.answers).length;
      const flagCount = Object.values(mockExam.flags).filter(Boolean).length;
      const questionsToRender =
        mockExam.submitted && mockExam.showOnlyWrong
          ? mockExam.questions.map((q, i) => ({ q, num: i + 1 })).filter(({ q }) => mockExam.answers[q.id] !== q.answerIndex)
          : mockExam.questions.map((q, i) => ({ q, num: i + 1 }));

      wrap.innerHTML = `
        <div class="toolbar-row">${tabsHtml}</div>
        <div class="exam-sticky-bar">
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <span class="timer-badge" id="mock-timer-text">${formatTime(mockExam.remainingSec)}</span>
            <span class="pill">${answeredCount}/${mockExam.questions.length}</span>
            <span class="pill">${mockExam.lang === "en" ? "🇬🇧 ENG" : mockExam.lang === "mix" ? "🔀 TH+EN" : "🇹🇭 TH"}</span>
            <span class="pill pornchai" title="จำนวนข้อที่ยังไม่เคยเจอในรอบก่อนหน้า">ข้อใหม่ ${mockExam.freshCount}/${mockExam.questions.length}</span>
            ${flagCount ? `<span class="pill amber">🚩 ${flagCount}</span>` : ""}
          </div>
          <div style="display:flex;gap:8px;">
            ${
              !mockExam.submitted
                ? `<button class="btn success sm" id="submit-mock-btn">ส่งคำตอบ</button>`
                : `<button class="btn ghost sm" id="toggle-wrong-only">${mockExam.showOnlyWrong ? "ดูทุกข้อ" : "เฉพาะข้อผิด"}</button>
                   <button class="btn primary sm" id="new-mock-btn">สุ่มชุดใหม่</button>`
            }
          </div>
        </div>

        ${
          mockExam.submitted && mockExam.result
            ? `
          <div class="study-section">
            <div class="stats-strip" style="margin-bottom:14px;">
              <div class="stat-tile"><div class="stat-val" style="color:var(--teal);">${mockExam.result.totalCorrect}/${mockExam.result.total}</div><div class="stat-lbl">รวม (${Math.round((mockExam.result.totalCorrect / mockExam.result.total) * 100)}%)</div></div>
              <div class="stat-tile"><div class="stat-val">${mockExam.result.chakCorrect}/${mockExam.result.chakTotal}</div><div class="stat-lbl">อ.ชาคริดา</div></div>
              <div class="stat-tile"><div class="stat-val">${mockExam.result.pornCorrect}/${mockExam.result.pornTotal}</div><div class="stat-lbl">อ.พรชัย</div></div>
              <div class="stat-tile"><div class="stat-val" style="color:var(--danger);">${mockExam.result.total - mockExam.result.totalCorrect}</div><div class="stat-lbl">ผิด</div></div>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>บท</th><th>คะแนน</th><th></th></tr></thead>
                <tbody>
                  ${modules
                    .map((m) => {
                      const st = mockExam.result.byMod[m.id] || { correct: 0, total: 0 };
                      const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
                      return `<tr>
                        <td>${m.icon} ${m.title}</td>
                        <td><strong>${st.correct}/${st.total}</strong> (${pct}%)</td>
                        <td style="text-align:right;">${pct >= 80 ? `<span style="color:var(--teal);">✓</span>` : `<button class="btn sm ghost" data-review-mod="${m.id}">ทวน →</button>`}</td>
                      </tr>`;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>`
            : ""
        }

        <div class="palette-grid">
          ${mockExam.questions
            .map((q, idx) => {
              const ans = mockExam.answers[q.id];
              const flagged = mockExam.flags[q.id];
              let cls = "";
              if (mockExam.submitted) cls = ans === q.answerIndex ? "correct" : "wrong";
              else {
                if (ans !== undefined) cls += " answered";
                if (flagged) cls += " flagged";
              }
              return `<button class="q-num-btn ${cls}" data-jump-q="mock-q-${idx + 1}">${idx + 1}</button>`;
            })
            .join("")}
        </div>

        ${questionsToRender
          .map(({ q, num }) =>
            renderSingleQuestionCard(q, num, modMap[q.moduleId], mockExam.answers[q.id], mockExam.submitted, true, Boolean(mockExam.flags[q.id]))
          )
          .join("")}
      `;

      bindModeTabs();
      wrap.querySelectorAll("[data-jump-q]").forEach((b) => {
        b.onclick = () => {
          const target = document.getElementById(b.getAttribute("data-jump-q"));
          if (target) target.scrollIntoView({ behavior: "smooth" });
        };
      });
      wrap.querySelectorAll("[data-review-mod]").forEach((b) => {
        b.onclick = () => navigate(`module:${b.getAttribute("data-review-mod")}`);
      });

      const subBtn = document.getElementById("submit-mock-btn");
      if (subBtn) {
        subBtn.onclick = () => {
          const unanswered = mockExam.questions.length - Object.keys(mockExam.answers).length;
          if (unanswered > 0 && !confirm(`ยังไม่ได้ตอบอีก ${unanswered} ข้อ ยืนยันส่งคำตอบ?`)) return;
          submitMockExam();
        };
      }
      const newBtn = document.getElementById("new-mock-btn");
      if (newBtn) {
        newBtn.onclick = () => {
          startNewMockExam();
          renderQuizView(wrap);
          renderMath(wrap);
        };
      }
      const wrongBtn = document.getElementById("toggle-wrong-only");
      if (wrongBtn) {
        wrongBtn.onclick = () => {
          mockExam.showOnlyWrong = !mockExam.showOnlyWrong;
          renderQuizView(wrap);
          renderMath(wrap);
        };
      }
      wrap.querySelectorAll("[data-q-choice]").forEach((btn) => {
        btn.onclick = () => {
          if (mockExam.submitted) return;
          mockExam.answers[btn.getAttribute("data-qid")] = Number(btn.getAttribute("data-q-choice"));
          renderQuizView(wrap);
          renderMath(wrap);
        };
      });
      wrap.querySelectorAll("[data-flag-q]").forEach((btn) => {
        btn.onclick = () => {
          const qid = btn.getAttribute("data-flag-q");
          mockExam.flags[qid] = !mockExam.flags[qid];
          renderQuizView(wrap);
          renderMath(wrap);
        };
      });
    } else if (quizSubMode === "mistakes") {
      const mistakeQs = getAllQuestions().filter((q) => state.mistakes.includes(q.id));
      wrap.innerHTML = `
        <div class="toolbar-row">
          ${tabsHtml}
          ${mistakeQs.length > 0 ? `<button class="btn sm ghost" id="clear-all-mistakes">ล้างทั้งหมด</button>` : ""}
        </div>
        ${
          mistakeQs.length === 0
            ? `<div class="study-section" style="text-align:center;padding:44px 20px;color:var(--teal);">✓ ไม่มีข้อค้างในรายการผิด</div>`
            : mistakeQs
                .map((q, idx) => {
                  const ans = practiceAnswers[`m_${q.id}`];
                  return `
                  <div>
                    ${renderSingleQuestionCard(q, idx + 1, modMap[q.moduleId], ans, ans !== undefined, false, false)}
                    ${
                      ans === q.answerIndex
                        ? `<div style="margin:-6px 0 16px;text-align:right;"><button class="btn sm success" data-resolve-mistake="${q.id}">✓ เอาออกจากรายการผิด</button></div>`
                        : ans !== undefined
                        ? `<div style="margin:-6px 0 16px;text-align:right;"><button class="btn sm ghost" data-retry-mistake="${q.id}">↺ ลองใหม่</button></div>`
                        : ""
                    }
                  </div>`;
                })
                .join("")
        }
      `;

      bindModeTabs();
      const clr = document.getElementById("clear-all-mistakes");
      if (clr) {
        clr.onclick = () => {
          state.mistakes = [];
          saveState();
          renderSidebar();
          renderQuizView(wrap);
        };
      }
      wrap.querySelectorAll("[data-q-choice]").forEach((btn) => {
        btn.onclick = () => {
          const qid = btn.getAttribute("data-qid");
          if (practiceAnswers[`m_${qid}`] !== undefined) return;
          practiceAnswers[`m_${qid}`] = Number(btn.getAttribute("data-q-choice"));
          renderQuizView(wrap);
          renderMath(wrap);
        };
      });
      wrap.querySelectorAll("[data-retry-mistake]").forEach((btn) => {
        btn.onclick = () => {
          delete practiceAnswers[`m_${btn.getAttribute("data-retry-mistake")}`];
          renderQuizView(wrap);
          renderMath(wrap);
        };
      });
      wrap.querySelectorAll("[data-resolve-mistake]").forEach((btn) => {
        btn.onclick = () => {
          const qid = btn.getAttribute("data-resolve-mistake");
          delete practiceAnswers[`m_${qid}`];
          state.mistakes = state.mistakes.filter((x) => x !== qid);
          saveState();
          renderSidebar();
          renderQuizView(wrap);
          renderMath(wrap);
        };
      });
    }

    function bindModeTabs() {
      document.getElementById("qmode-practice").onclick = () => {
        quizSubMode = "practice";
        renderQuizView(wrap);
        renderMath(wrap);
      };
      document.getElementById("qmode-mock").onclick = () => {
        quizSubMode = "mock";
        renderQuizView(wrap);
        renderMath(wrap);
      };
      document.getElementById("qmode-mistakes").onclick = () => {
        quizSubMode = "mistakes";
        renderQuizView(wrap);
        renderMath(wrap);
      };
      ["th", "en", "mix"].forEach((langKey) => {
        const el = document.getElementById(`qlang-${langKey}`);
        if (!el) return;
        el.onclick = () => {
          if (quizLang === langKey) return;
          quizLang = langKey;
          practiceAnswers = {};
          if (mockExam && mockExam.lang !== langKey) {
            if (mockExam.timerId) clearInterval(mockExam.timerId);
            mockExam = null;
          }
          renderQuizView(wrap);
          renderMath(wrap);
        };
      });
    }
  }

  function renderSingleQuestionCard(q, num, mod, selectedIdx, revealAnswer, isMock, isFlagged) {
    const letters = ["A", "B", "C", "D"];
    const isRight = selectedIdx === q.answerIndex;
    const diffLabel = q.difficulty === "hard" ? "Hard" : q.difficulty === "easy" ? "Easy" : "Med";
    const diffColor = q.difficulty === "hard" ? "var(--rose)" : q.difficulty === "easy" ? "var(--teal)" : "var(--amber)";
    return `
      <div class="q-card" id="${isMock ? `mock-q-${num}` : `q-${q.id}`}">
        <div class="q-meta">
          <div class="q-meta-left">
            <span class="pill ${q.instructor}">#${num}</span>
            <span>${mod ? mod.code : q.moduleId}</span>
            <span style="font-size:11px;font-weight:700;color:${diffColor};">${diffLabel}</span>
            ${q.lang === "en" ? `<span style="font-size:11px;font-weight:700;color:var(--accent);">EN</span>` : ""}
          </div>
          ${
            isMock && !revealAnswer
              ? `<button class="icon-btn ${isFlagged ? "active" : ""}" data-flag-q="${q.id}" title="ปักธง">${isFlagged ? "🚩" : "🏳️"}</button>`
              : ""
          }
        </div>
        <div class="q-text">${q.question}</div>
        <div class="choices-list">
          ${q.choices
            .map((ch, cIdx) => {
              let cls = "";
              if (revealAnswer) {
                if (cIdx === q.answerIndex) cls = "is-correct";
                else if (selectedIdx === cIdx) cls = "is-wrong";
              } else if (selectedIdx === cIdx) {
                cls = "selected";
              }
              return `
              <button class="choice-btn ${cls}" data-qid="${q.id}" data-q-choice="${cIdx}" ${revealAnswer && !isMock ? "disabled" : ""}>
                <span class="choice-letter">${letters[cIdx]}</span>
                <span style="flex:1;">${ch}</span>
              </button>`;
            })
            .join("")}
        </div>
        ${
          revealAnswer
            ? `<div class="explanation-box ${isRight ? "" : "is-wrong"}">
                <strong>${isRight ? "✓ ถูก" : `✕ ผิด · เฉลย ${letters[q.answerIndex]}`}</strong>
                <div style="margin-top:4px;">${q.explanation}</div>
              </div>`
            : ""
        }
      </div>
    `;
  }

  /* ===================== 5. CALCULATORS ===================== */
  function renderCalculators(wrap) {
    wrap.innerHTML = `
      <div class="calc-grid">
        <div class="calc-card">
          <h3>Confusion & Cost Matrix</h3>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
            <button class="btn sm ghost" id="preset-cm-lec7">Lec 7</button>
            <button class="btn sm ghost" id="preset-cm-m1">M1</button>
            <button class="btn sm ghost" id="preset-cm-m2">M2</button>
            <button class="btn sm ghost" id="preset-cm-cancer">Cancer</button>
          </div>
          <div class="cm-inputs">
            <div class="input-field"><label>TP (a)</label><input class="num-input" type="number" id="cm-tp" value="80"></div>
            <div class="input-field"><label>FN (b)</label><input class="num-input" type="number" id="cm-fn" value="40"></div>
            <div class="input-field"><label>FP (c)</label><input class="num-input" type="number" id="cm-fp" value="20"></div>
            <div class="input-field"><label>TN (d)</label><input class="num-input" type="number" id="cm-tn" value="60"></div>
          </div>
          <div class="cm-inputs">
            <div class="input-field"><label>C(+|+)</label><input class="num-input" type="number" id="c-tp" value="-1"></div>
            <div class="input-field"><label>C(-|+)</label><input class="num-input" type="number" id="c-fn" value="100"></div>
            <div class="input-field"><label>C(+|-)</label><input class="num-input" type="number" id="c-fp" value="1"></div>
            <div class="input-field"><label>C(-|-)</label><input class="num-input" type="number" id="c-tn" value="0"></div>
          </div>
          <div class="metric-results" id="cm-output"></div>
        </div>

        <div class="calc-card">
          <h3>Gini & Information Gain</h3>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
            <button class="btn sm ghost" id="preset-dt-house">House (Gini)</button>
            <button class="btn sm ghost" id="preset-dt-tennis">Tennis (IG)</button>
          </div>
          <div class="cm-inputs">
            <div class="input-field"><label>Parent +</label><input class="num-input" type="number" id="dt-p-pos" value="9"></div>
            <div class="input-field"><label>Parent -</label><input class="num-input" type="number" id="dt-p-neg" value="5"></div>
          </div>
          <div class="cm-inputs">
            <div class="input-field"><label>Child 1 (+, -)</label><input class="num-input" type="text" id="dt-c1" value="2, 3"></div>
            <div class="input-field"><label>Child 2 (+, -)</label><input class="num-input" type="text" id="dt-c2" value="4, 0"></div>
            <div class="input-field"><label>Child 3 (+, -)</label><input class="num-input" type="text" id="dt-c3" value="3, 2"></div>
          </div>
          <div id="dt-output" style="margin-top:10px;"></div>
        </div>

        <div class="calc-card">
          <h3>Activation, SSE & Epoch</h3>
          <div class="cm-inputs">
            <div class="input-field"><label>z</label><input class="num-input" type="number" step="0.1" id="nn-z" value="0.5"></div>
            <div class="input-field"><label>N, Batch</label><input class="num-input" type="text" id="nn-nb" value="55000, 100"></div>
          </div>
          <div class="input-field" style="margin-bottom:8px;">
            <label>Actual y</label>
            <input class="num-input" type="text" id="sse-y" value="64, 77, 67, 71">
          </div>
          <div class="input-field">
            <label>Pred ŷ</label>
            <input class="num-input" type="text" id="sse-yhat" value="67, 60, 60, 70">
          </div>
          <div class="metric-results" id="nn-output"></div>
        </div>
      </div>
    `;

    function updateCm() {
      const tp = Number(document.getElementById("cm-tp").value) || 0;
      const fn = Number(document.getElementById("cm-fn").value) || 0;
      const fp = Number(document.getElementById("cm-fp").value) || 0;
      const tn = Number(document.getElementById("cm-tn").value) || 0;
      const cost =
        tp * (Number(document.getElementById("c-tp").value) || 0) +
        fn * (Number(document.getElementById("c-fn").value) || 0) +
        fp * (Number(document.getElementById("c-fp").value) || 0) +
        tn * (Number(document.getElementById("c-tn").value) || 0);

      const n = tp + fn + fp + tn;
      const acc = n ? (tp + tn) / n : 0;
      const prec = tp + fp ? tp / (tp + fp) : 0;
      const rec = tp + fn ? tp / (tp + fn) : 0;
      const spec = tn + fp ? tn / (tn + fp) : 0;
      const f1 = prec + rec ? (2 * prec * rec) / (prec + rec) : 0;
      const f2 = 4 * prec + rec ? (5 * prec * rec) / (4 * prec + rec) : 0;

      const pct = (v) => `${(v * 100).toFixed(1)}%`;
      document.getElementById("cm-output").innerHTML = `
        <div class="metric-chip">Accuracy / Error<strong>${pct(acc)} / ${pct(1 - acc)}</strong></div>
        <div class="metric-chip">Precision<strong>${pct(prec)}</strong></div>
        <div class="metric-chip">Recall / TPR<strong>${pct(rec)}</strong></div>
        <div class="metric-chip">Specificity / TNR<strong>${pct(spec)}</strong></div>
        <div class="metric-chip">FPR / FNR<strong>${(1 - spec).toFixed(3)} / ${(1 - rec).toFixed(3)}</strong></div>
        <div class="metric-chip">F1 / F2<strong>${f1.toFixed(3)} / ${f2.toFixed(3)}</strong></div>
        <div class="metric-chip" style="grid-column:1/-1;">Total Cost (N=${n})<strong style="color:var(--amber);">${cost}</strong></div>
      `;
    }

    function gini(a, b) {
      const t = a + b;
      return t ? 1 - (a / t) ** 2 - (b / t) ** 2 : 0;
    }

    function entropy(a, b) {
      const t = a + b;
      if (!t) return 0;
      const p1 = a / t, p2 = b / t;
      return (p1 > 0 ? -p1 * Math.log2(p1) : 0) + (p2 > 0 ? -p2 * Math.log2(p2) : 0);
    }

    function parsePair(str) {
      const p = (str || "").split(",").map((s) => Number(s.trim()) || 0);
      return [p[0] || 0, p[1] || 0];
    }

    function updateDt() {
      const pPos = Number(document.getElementById("dt-p-pos").value) || 0;
      const pNeg = Number(document.getElementById("dt-p-neg").value) || 0;
      const pTot = pPos + pNeg;
      const pGini = gini(pPos, pNeg);
      const pEnt = entropy(pPos, pNeg);
      const children = ["dt-c1", "dt-c2", "dt-c3"].map((id) => parsePair(document.getElementById(id).value)).filter(([a, b]) => a + b > 0);

      let wGini = 0, wEnt = 0;
      children.forEach(([a, b]) => {
        if (pTot > 0) {
          wGini += ((a + b) / pTot) * gini(a, b);
          wEnt += ((a + b) / pTot) * entropy(a, b);
        }
      });

      document.getElementById("dt-output").innerHTML = `
        <div class="metric-results">
          <div class="metric-chip">Parent Gini<strong>${pGini.toFixed(4)}</strong></div>
          <div class="metric-chip">Parent Entropy<strong>${pEnt.toFixed(4)}</strong></div>
          <div class="metric-chip">Weighted Gini<strong>${wGini.toFixed(4)}</strong></div>
          <div class="metric-chip">Info Gain<strong style="color:var(--teal);">${(pEnt - wEnt).toFixed(4)}</strong></div>
        </div>
      `;
    }

    function updateNn() {
      const z = Number(document.getElementById("nn-z").value) || 0;
      const sig = 1 / (1 + Math.exp(-z));
      const [N, B] = parsePair(document.getElementById("nn-nb").value);
      const ys = document.getElementById("sse-y").value.split(",").map((v) => Number(v.trim())).filter((v) => !Number.isNaN(v));
      const yhats = document.getElementById("sse-yhat").value.split(",").map((v) => Number(v.trim())).filter((v) => !Number.isNaN(v));
      const len = Math.min(ys.length, yhats.length);
      let sse = 0;
      for (let i = 0; i < len; i++) sse += (ys[i] - yhats[i]) ** 2;

      document.getElementById("nn-output").innerHTML = `
        <div class="metric-chip">Sigmoid / Step<strong>${sig.toFixed(4)} / ${z >= 0 ? 1 : 0}</strong></div>
        <div class="metric-chip">Tanh / ReLU<strong>${Math.tanh(z).toFixed(3)} / ${Math.max(0, z).toFixed(2)}</strong></div>
        <div class="metric-chip">SSE / MSE<strong style="color:var(--amber);">${sse.toFixed(1)} / ${(len ? sse / len : 0).toFixed(1)}</strong></div>
        <div class="metric-chip">Iter/Epoch<strong>${B > 0 ? (N / B).toFixed(0) : "—"}</strong></div>
      `;
    }

    ["cm-tp", "cm-fn", "cm-fp", "cm-tn", "c-tp", "c-fn", "c-fp", "c-tn"].forEach((id) => (document.getElementById(id).oninput = updateCm));
    ["dt-p-pos", "dt-p-neg", "dt-c1", "dt-c2", "dt-c3"].forEach((id) => (document.getElementById(id).oninput = updateDt));
    ["nn-z", "nn-nb", "sse-y", "sse-yhat"].forEach((id) => (document.getElementById(id).oninput = updateNn));

    document.getElementById("preset-cm-lec7").onclick = () => { ["cm-tp", "cm-fn", "cm-fp", "cm-tn"].forEach((id, i) => (document.getElementById(id).value = [80, 40, 20, 60][i])); updateCm(); };
    document.getElementById("preset-cm-m1").onclick = () => { ["cm-tp", "cm-fn", "cm-fp", "cm-tn"].forEach((id, i) => (document.getElementById(id).value = [150, 40, 60, 250][i])); updateCm(); };
    document.getElementById("preset-cm-m2").onclick = () => { ["cm-tp", "cm-fn", "cm-fp", "cm-tn"].forEach((id, i) => (document.getElementById(id).value = [250, 45, 5, 200][i])); updateCm(); };
    document.getElementById("preset-cm-cancer").onclick = () => { ["cm-tp", "cm-fn", "cm-fp", "cm-tn"].forEach((id, i) => (document.getElementById(id).value = [90, 210, 140, 9560][i])); updateCm(); };
    document.getElementById("preset-dt-house").onclick = () => {
      document.getElementById("dt-p-pos").value = 5; document.getElementById("dt-p-neg").value = 5;
      document.getElementById("dt-c1").value = "4, 1"; document.getElementById("dt-c2").value = "1, 4"; document.getElementById("dt-c3").value = "0, 0";
      updateDt();
    };
    document.getElementById("preset-dt-tennis").onclick = () => {
      document.getElementById("dt-p-pos").value = 9; document.getElementById("dt-p-neg").value = 5;
      document.getElementById("dt-c1").value = "2, 3"; document.getElementById("dt-c2").value = "4, 0"; document.getElementById("dt-c3").value = "3, 2";
      updateDt();
    };

    updateCm();
    updateDt();
    updateNn();
  }

  /* ===================== 6. FLASHCARDS ===================== */
  function renderFlashcards(wrap) {
    const modules = getModules();
    const modMap = Object.fromEntries(modules.map((m) => [m.id, m]));
    let cards = (window.FLASHCARDS || []).filter((c) => fcFilter === "all" || c.moduleId === fcFilter);
    if (hideMasteredFc) cards = cards.filter((c) => !state.masteredCards.includes(c.id));
    if (fcIndex >= cards.length) fcIndex = 0;
    const card = cards[fcIndex];

    wrap.innerHTML = `
      <div class="toolbar-row">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <select class="select-input" id="fc-filter-sel">
            <option value="all" ${fcFilter === "all" ? "selected" : ""}>ทุกบท (${(window.FLASHCARDS || []).length})</option>
            ${modules.map((m) => `<option value="${m.id}" ${fcFilter === m.id ? "selected" : ""}>${m.code}: ${m.title}</option>`).join("")}
          </select>
          <button class="btn sm ${hideMasteredFc ? "primary" : "ghost"}" id="fc-toggle-mastered">ซ่อนที่จำได้</button>
        </div>
        <span class="pill pornchai">${state.masteredCards.length}/${(window.FLASHCARDS || []).length}</span>
      </div>

      ${
        !card
          ? `<div class="study-section" style="text-align:center;padding:44px;color:var(--teal);">✓ ครบทุกใบแล้ว</div>`
          : `
          <div class="flashcard-stage">
            <div class="flashcard ${fcFlipped ? "flipped" : ""}" id="active-flashcard">
              <div style="display:flex;gap:8px;align-items:center;">
                <span class="pill">${fcIndex + 1}/${cards.length}</span>
                <span class="pill ${fcFlipped ? "pornchai" : "chakarida"}">${fcFlipped ? "เฉลย" : modMap[card.moduleId] ? modMap[card.moduleId].code : ""}</span>
              </div>
              <div style="font-size:${fcFlipped ? "1rem" : "1.16rem"};font-weight:${fcFlipped ? "400" : "700"};margin:18px 0;">
                ${fcFlipped ? card.a : card.q}
              </div>
              <div style="font-size:0.75rem;color:var(--muted);">${fcFlipped ? "คลิกเพื่อดูคำถาม" : "คลิกเพื่อดูเฉลย"}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;">
              <button class="btn ghost sm" id="fc-prev">←</button>
              <button class="btn sm ${state.masteredCards.includes(card.id) ? "success" : "ghost"}" id="fc-master">
                ${state.masteredCards.includes(card.id) ? "✓ จำได้แล้ว" : "☐ จำได้แล้ว"}
              </button>
              <button class="btn primary sm" id="fc-next">→</button>
            </div>
          </div>`
      }
    `;

    document.getElementById("fc-filter-sel").onchange = (e) => {
      fcFilter = e.target.value; fcIndex = 0; fcFlipped = false;
      renderFlashcards(wrap); renderMath(wrap);
    };
    document.getElementById("fc-toggle-mastered").onclick = () => {
      hideMasteredFc = !hideMasteredFc; fcIndex = 0; fcFlipped = false;
      renderFlashcards(wrap); renderMath(wrap);
    };

    if (card) {
      document.getElementById("active-flashcard").onclick = () => { fcFlipped = !fcFlipped; renderFlashcards(wrap); renderMath(wrap); };
      document.getElementById("fc-prev").onclick = () => { fcIndex = (fcIndex - 1 + cards.length) % cards.length; fcFlipped = false; renderFlashcards(wrap); renderMath(wrap); };
      document.getElementById("fc-next").onclick = () => { fcIndex = (fcIndex + 1) % cards.length; fcFlipped = false; renderFlashcards(wrap); renderMath(wrap); };
      document.getElementById("fc-master").onclick = () => {
        if (state.masteredCards.includes(card.id)) state.masteredCards = state.masteredCards.filter((x) => x !== card.id);
        else state.masteredCards.push(card.id);
        saveState(); renderFlashcards(wrap); renderMath(wrap);
      };
    }
  }

  /* ===================== 7. CHEAT SHEET ===================== */
  function renderCheatSheet(wrap) {
    wrap.innerHTML = `
      <div class="toolbar-row no-print">
        <span class="pill">A4 · 2 หน้า (ฉบับสมบูรณ์)</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="btn primary sm" href="INT182_A4_Ultimate_CheatSheet.pdf" target="_blank" style="text-decoration:none;">📄 เปิด PDF พร้อมพิมพ์ (2 หน้าเป๊ะ)</a>
          <a class="btn ghost sm" href="INT182_A4_Ultimate_CheatSheet.html" target="_blank" style="text-decoration:none;">🖨️ เปิดหน้า HTML A4</a>
        </div>
      </div>
      <div style="border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;background:#fff;">
        <iframe src="INT182_A4_Ultimate_CheatSheet.html" style="width:100%;height:82vh;border:none;display:block;" title="INT182 Ultimate A4 Cheat Sheet"></iframe>
      </div>
    `;
  }

  /* ===================== 8. SEARCH MODAL ===================== */
  function setupSearchModal() {
    const backdrop = document.getElementById("search-modal-backdrop");
    const input = document.getElementById("global-search-input");
    const resultsEl = document.getElementById("global-search-results");

    function openSearch() {
      backdrop.classList.add("open");
      input.value = "";
      runSearch("");
      setTimeout(() => input.focus(), 30);
    }

    function closeSearch() {
      backdrop.classList.remove("open");
    }

    function stripHtml(html) {
      return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    }

    function runSearch(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        resultsEl.innerHTML = `<div style="padding:16px;color:var(--muted);text-align:center;font-size:0.85rem;">Precision · ROC · Minimax · Gini · Softmax · K-Means · Sankey</div>`;
        return;
      }
      const hits = [];
      getModules().forEach((m) => {
        m.sections.forEach((sec) => {
          const plain = `${m.title} ${sec.title} ${stripHtml(sec.html)}`;
          const idx = plain.toLowerCase().indexOf(q);
          if (idx !== -1) {
            hits.push({ mod: m, sec, snippet: plain.slice(Math.max(0, idx - 35), idx + 95) });
          }
        });
      });

      if (hits.length === 0) {
        resultsEl.innerHTML = `<div style="padding:16px;color:var(--muted);text-align:center;font-size:0.86rem;">ไม่พบ "${query}"</div>`;
        return;
      }

      resultsEl.innerHTML = hits
        .slice(0, 18)
        .map(
          (h) => `
          <div class="search-hit" data-hit-mod="${h.mod.id}" data-hit-sec="${h.sec.id}">
            <div style="font-size:0.78rem;color:var(--primary-hover);font-weight:600;">${h.mod.code} · ${h.sec.title}</div>
            <div style="font-size:0.82rem;color:var(--muted);">...${h.snippet}...</div>
          </div>`
        )
        .join("");

      resultsEl.querySelectorAll("[data-hit-mod]").forEach((el) => {
        el.onclick = () => {
          const mid = el.getAttribute("data-hit-mod");
          const sid = el.getAttribute("data-hit-sec");
          closeSearch();
          navigate(`module:${mid}`);
          setTimeout(() => {
            const target = document.getElementById(sid);
            if (target) target.scrollIntoView({ behavior: "smooth" });
          }, 80);
        };
      });
    }

    document.getElementById("open-search-btn").onclick = openSearch;
    document.getElementById("close-search-btn").onclick = closeSearch;
    backdrop.onclick = (e) => { if (e.target === backdrop) closeSearch(); };
    input.oninput = (e) => runSearch(e.target.value);

    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape") {
        closeSearch();
      }
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    document.getElementById("theme-toggle-btn").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    };
    document.getElementById("mobile-menu-btn").onclick = () => {
      document.getElementById("sidebar").classList.toggle("open");
    };
    setupSearchModal();
    navigate("dashboard");
  });

  window.addEventListener("load", () => {
    renderMath(document.getElementById("content-wrap"));
  });
})();

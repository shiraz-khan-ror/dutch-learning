// Exam preparation page (inburgeringsexamen A2) and the KNM quiz engine.
(function () {
  const App = (window.App = window.App || {});
  const esc = App.esc;
  const t = (k, v) => App.t(k, v);
  const icon = (name) => (App.icons && App.icons[name]) || "";
  const KNM_LENGTH = 10;
  const MOCK_LENGTH = 40;
  const MOCK_PER_THEME = 5;
  const MOCK_TIME = 45 * 60;
  const MOCK_TARGET = 26;

  // ---------- KNM data helpers ----------
  function bank() {
    return (window.EXAM_KNM && window.EXAM_KNM.questions) || [];
  }
  function themes() {
    return (window.EXAM_KNM && window.EXAM_KNM.themes) || [];
  }
  function theme(id) {
    return themes().find((x) => x.id === id) || null;
  }
  function themeName(th) {
    return App.isUr() ? App.ur(th.ur) : esc(th.en);
  }
  function themePlain(th) {
    return App.isUr() ? th.ur : th.en;
  }
  function meaning(q) {
    return App.isUr() ? App.ur(q.ur) : esc(q.en);
  }

  // Mastered = the last answer was correct. Older saved progress has no
  // `lastOk`, so fall back to "never answered wrong".
  function isMastered(q, prog) {
    const p = prog || App.store.knmProgress();
    const s = p[q.id];
    if (!s || !s.seen) return false;
    if (typeof s.lastOk === "boolean") return s.lastOk;
    return (s.correct || 0) >= s.seen;
  }
  function isWeak(q, prog) {
    const p = prog || App.store.knmProgress();
    const s = p[q.id];
    return !!s && s.seen > 0 && !isMastered(q, p);
  }

  function buildQuestions(themeId, rng) {
    const list = themeId ? bank().filter((q) => q.theme === themeId) : bank();
    const limit = themeId ? list.length : KNM_LENGTH;
    return App.store.shuffle(list, rng || Math.random).slice(0, limit);
  }

  function buildMock(rng) {
    const r = rng || Math.random;
    const picked = [];
    themes().forEach((th) => {
      const list = bank().filter((q) => q.theme === th.id);
      App.store.shuffle(list, r).slice(0, MOCK_PER_THEME).forEach((q) => picked.push(q));
    });
    return App.store.shuffle(picked, r);
  }

  function weakQuestions(rng) {
    const list = bank().filter((q) => isWeak(q));
    return App.store.shuffle(list, rng || Math.random);
  }

  function stats() {
    const b = bank();
    const prog = App.store.knmProgress();
    let seen = 0;
    let mastered = 0;
    let attempts = 0;
    let correct = 0;
    b.forEach((q) => {
      const s = prog[q.id];
      if (s && s.seen > 0) {
        seen++;
        attempts += s.seen;
        correct += s.correct || 0;
        if (isMastered(q, prog)) mastered++;
      }
    });
    return {
      seen,
      mastered,
      weak: seen - mastered,
      total: b.length,
      attempts,
      correct,
      pct: attempts ? Math.round((correct / attempts) * 100) : 0
    };
  }

  function themeStats(themeId) {
    const qs = bank().filter((q) => q.theme === themeId);
    const prog = App.store.knmProgress();
    const done = qs.filter((q) => prog[q.id] && prog[q.id].seen > 0).length;
    const mastered = qs.filter((q) => isMastered(q, prog)).length;
    return { done, total: qs.length, mastered, weak: done - mastered };
  }

  // ---------- exam skills & readiness ----------
  function clamp01(n) {
    return Math.max(0, Math.min(1, Number.isFinite(n) ? n : 0));
  }

  function skillCounts() {
    if (App.examSkills && typeof App.examSkills.counts === "function") return App.examSkills.counts();
    const d = window.EXAM_SKILLS || {};
    const lezen = Array.isArray(d.lezen) ? d.lezen : [];
    return {
      lezen: { texts: lezen.length, questions: lezen.reduce((n, tx) => n + ((tx.questions || []).length), 0), real: lezen.filter((tx) => tx.kind === "real").length },
      luisteren: { items: Array.isArray(d.luisteren) ? d.luisteren.length : 0 },
      spreken: { items: Array.isArray(d.spreken) ? d.spreken.length : 0 },
      schrijven: { items: Array.isArray(d.schrijven) ? d.schrijven.length : 0 }
    };
  }

  // ---------- exam-topic vocabulary ----------
  function vocabThemes() {
    const v = typeof window !== "undefined" ? window.EXAM_VOCAB : null;
    return v && Array.isArray(v.themes) ? v.themes : [];
  }

  function vocabTheme(id) {
    return vocabThemes().find((th) => th.id === id) || null;
  }

  let headwordIndexCache = null;
  function headwordIndex() {
    if (headwordIndexCache) return headwordIndexCache;
    const map = {};
    App.store.catalog().words.forEach((w) => {
      const key = String(w.nl || "").trim().toLowerCase();
      if (key && !map[key]) map[key] = w.id;
    });
    headwordIndexCache = map;
    return map;
  }

  function vocabWordIds(themeId) {
    const th = vocabTheme(themeId);
    if (!th || !Array.isArray(th.words)) return [];
    const idx = headwordIndex();
    const out = [];
    const seen = {};
    th.words.forEach((nl) => {
      const id = idx[String(nl).trim().toLowerCase()];
      if (id && !seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    });
    return out;
  }

  function vocabStats(themeId) {
    const words = vocabWordIds(themeId);
    const mastered = words.filter((id) => App.store.wordStatus(id) === "mastered").length;
    return {
      total: words.length,
      mastered: mastered,
      pct: words.length ? Math.round((mastered / words.length) * 100) : 0,
      words: words
    };
  }

  // Motivational practice indicator (not an official score). Weights:
  // A2 vocabulary 20%, KNM 25%, Lezen 15%, Luisteren 15%, Spreken 12.5%, Schrijven 12.5%.
  function readiness() {
    const a2 = App.store.levelStats ? App.store.levelStats("A2") : { total: 0, mastered: 0 };
    const wordVal = clamp01(a2.total ? a2.mastered / a2.total : 0);
    const ks = stats();
    const knmCoverage = clamp01(ks.total ? ks.seen / ks.total : 0);
    const knmAccuracy = clamp01(ks.attempts ? ks.correct / ks.attempts : 0);
    const knmVal = clamp01(0.6 * knmCoverage + 0.4 * knmAccuracy);
    const sp = App.store.skillProgress ? App.store.skillProgress() : {};
    const cnt = skillCounts();

    function mcqPart(skill, target) {
      const p = sp[skill] || {};
      const total = p.total || 0;
      const correct = p.correct || 0;
      const accuracy = total ? correct / total : 0;
      const coverage = target ? Math.min(1, total / target) : 0;
      return { value: clamp01(accuracy * coverage), total: total, correct: correct, accuracy: clamp01(accuracy), coverage: clamp01(coverage), target: target };
    }
    function selfPart(skill, target) {
      const p = sp[skill] || {};
      const done = p.items && typeof p.items === "object" ? Object.keys(p.items).length : 0;
      return { value: target ? Math.min(1, done / target) : 0, done: done, target: target };
    }

    const lezen = mcqPart("lezen", cnt.lezen.questions);
    const luisteren = mcqPart("luisteren", cnt.luisteren.items);
    const spreken = selfPart("spreken", cnt.spreken.items);
    const schrijven = selfPart("schrijven", cnt.schrijven.items);

    const components = [
      {
        key: "words", weight: 0.2, value: wordVal, labelKey: "readiness_words",
        detail: t("readiness_words_detail", { mastered: a2.mastered, total: a2.total })
      },
      {
        key: "knm", weight: 0.25, value: knmVal, labelKey: "readiness_knm",
        detail: t("readiness_knm_detail", { mastered: ks.mastered, seen: ks.seen, total: ks.total, pct: ks.pct })
      },
      {
        key: "lezen", weight: 0.15, value: lezen.value, labelKey: "readiness_lezen",
        detail: lezen.total ? t("readiness_mcq_detail", { correct: lezen.correct, total: lezen.total }) : t("readiness_not_practised")
      },
      {
        key: "luisteren", weight: 0.15, value: luisteren.value, labelKey: "readiness_luisteren",
        detail: luisteren.total ? t("readiness_mcq_detail", { correct: luisteren.correct, total: luisteren.total }) : t("readiness_not_practised")
      },
      {
        key: "spreken", weight: 0.125, value: spreken.value, labelKey: "readiness_spreken",
        detail: spreken.done ? t("readiness_spreken_detail", { done: spreken.done, total: spreken.target }) : t("readiness_not_practised")
      },
      {
        key: "schrijven", weight: 0.125, value: schrijven.value, labelKey: "readiness_schrijven",
        detail: schrijven.done ? t("readiness_schrijven_detail", { done: schrijven.done, total: schrijven.target }) : t("readiness_not_practised")
      }
    ];
    const score = Math.round(components.reduce((sum, c) => sum + c.weight * c.value, 0) * 100);
    const status = score >= 80 ? "high" : score >= 50 ? "mid" : "low";
    return {
      score: score,
      status: status,
      components: components,
      words: { mastered: a2.mastered, total: a2.total, value: wordVal },
      knm: { value: knmVal, coverage: knmCoverage, accuracy: knmAccuracy, mastered: ks.mastered, seen: ks.seen, total: ks.total, pct: ks.pct },
      lezen: lezen,
      luisteren: luisteren,
      spreken: spreken,
      schrijven: schrijven
    };
  }

  // ---------- page: exam prep (#/exam) ----------
  function linksHtml() {
    return '<div class="exam-links">' +
      '<a class="exam-link" href="https://www.inburgeren.nl" target="_blank" rel="noopener noreferrer">inburgeren.nl</a>' +
      '<a class="exam-link" href="https://www.ind.nl" target="_blank" rel="noopener noreferrer">ind.nl</a>' +
      "</div>";
  }

  function partCard(cls, emoji, titleKey, descKey, actionHtml) {
    return '<div class="exam-part">' +
      '<div class="exam-part-head"><span class="exam-part-ico ' + cls + '" aria-hidden="true">' + emoji + "</span><h3>" + t(titleKey) + "</h3></div>" +
      '<p class="muted small">' + t(descKey) + "</p>" +
      (actionHtml || "") +
      "</div>";
  }

  function practiseBtn(mode, labelKey) {
    return '<a class="btn ghost sm" href="#/practice?mode=' + mode + '&scope=level:A2">' + t(labelKey || "exam_practise_a2") + " " + icon("arrowRight") + "</a>";
  }

  function renderPage(opts) {
    const onStart = (opts && opts.onStartKnm) || function () {};
    const onSkill = (opts && opts.onSkill) || function () {};
    const onTopic = (opts && opts.onTopic) || function () {};
    const st = stats();
    const cnt = skillCounts();
    const rd = readiness();

    const hero = '<section class="exam-hero">' +
      '<span class="eyebrow">' + icon("exam") + " " + t("exam_eyebrow") + "</span>" +
      '<p class="exam-intro">' + t("exam_intro") + "</p>" +
      '<div class="exam-facts">' +
      '<span class="exam-fact">' + t("exam_fact_level") + "</span>" +
      '<span class="exam-fact">' + t("exam_fact_parts") + "</span>" +
      '<span class="exam-fact">' + t("exam_fact_cost") + "</span>" +
      "</div>" +
      '<p class="exam-disclaimer">' + t("exam_disclaimer") + "</p>" +
      (App.examDay ? '<button type="button" class="btn ghost sm exam-day-jump" data-examday-jump>🗓️ ' + t("examday_link") + " " + icon("arrowRight") + "</button>" : "") +
      linksHtml() +
      "</section>";

    const rdRows = rd.components.map((c) => {
      const v = Math.round(c.value * 100);
      const wp = Math.round(c.weight * 1000) / 10;
      return '<div class="readiness-row" data-component="' + c.key + '">' +
        '<div class="readiness-row-head">' +
        '<span class="readiness-row-label">' + t(c.labelKey) + "</span>" +
        '<span class="readiness-row-score"><b>' + v + '%</b> <span class="muted small">' + t("readiness_weight", { pct: wp }) + "</span></span>" +
        "</div>" +
        '<span class="bar"><span style="width:' + v + '%"></span></span>' +
        '<span class="muted small readiness-row-detail">' + c.detail + "</span>" +
        "</div>";
    }).join("");
    const ringColor = rd.status === "high" ? "var(--ok)" : "var(--accent)";
    const readinessSection = '<section class="card readiness-card" id="readiness">' +
      '<div class="readiness-main">' +
      '<div class="ring readiness-ring" style="background: conic-gradient(' + ringColor + " " + (rd.score * 3.6) + 'deg, var(--line) 0deg)"><div class="ring-inner"><b>' + rd.score + "%</b><span>" + t("readiness_score") + "</span></div></div>" +
      '<div class="readiness-copy">' +
      '<div class="readiness-title-row"><h2>' + t("readiness_title") + '</h2><span class="chip ' + (rd.status === "high" ? "soft" : "ghost") + ' readiness-status">' + t("readiness_status_" + rd.status) + "</span></div>" +
      '<p class="muted readiness-desc">' + t("readiness_desc_" + rd.status) + "</p>" +
      '<p class="muted small readiness-sub">' + t("readiness_sub") + "</p>" +
      "</div></div>" +
      '<div class="readiness-components-title knm-explain-label">' + t("readiness_components") + "</div>" +
      '<div class="readiness-components">' + rdRows + "</div>" +
      '<p class="muted small readiness-disclaimer">' + t("readiness_disclaimer") + "</p>" +
      "</section>";

    function skillActions(skill, mode, meta) {
      return '<p class="part-meta muted small">' + meta + "</p>" +
        '<div class="exam-part-actions">' +
        '<button type="button" class="btn primary sm" data-exam-skill="' + skill + '">' + icon("play") + " " + t("skill_" + skill + "_start") + "</button>" +
        practiseBtn(mode) +
        "</div>";
    }

    const parts = '<section class="section">' +
      '<div class="section-head"><h2>' + t("exam_parts_title") + "</h2></div>" +
      '<div class="exam-parts">' +
      partCard("lezen", "📖", "exam_lezen", "exam_lezen_desc",
        skillActions("lezen", "quiz", t("skill_lezen_meta", { texts: cnt.lezen.texts, questions: cnt.lezen.questions })) +
        (cnt.lezen.real ? '<button type="button" class="btn ghost sm exam-real-btn" data-exam-skill="lezen-real">📬 ' + t("skill_real_start", { n: cnt.lezen.real }) + "</button>" : "")) +
      partCard("luisteren", "🎧", "exam_luisteren", "exam_luisteren_desc",
        skillActions("luisteren", "listening", t("skill_luisteren_meta", { n: cnt.luisteren.items }))) +
      partCard("spreken", "🗣️", "exam_spreken", "exam_spreken_desc",
        skillActions("spreken", "flashcards", t("skill_spreken_meta", { n: cnt.spreken.items }))) +
      partCard("schrijven", "✍️", "exam_schrijven", "exam_schrijven_desc",
        skillActions("schrijven", "typing", t("skill_schrijven_meta", { n: cnt.schrijven.items }))) +
      partCard("knm", "🏛️", "exam_knm", "exam_knm_desc",
        '<button type="button" class="btn primary sm" data-exam-start="quiz">' + icon("play") + " " + t("exam_start_quiz") + "</button>") +
      partCard("extras", "📋", "exam_extras", "exam_extras_desc", "") +
      "</div></section>";

    const vocabCards = vocabThemes().map((th) => {
      const vs = vocabStats(th.id);
      const name = App.isUr() ? App.ur(th.ur) : esc(th.en);
      return '<article class="card vocab-topic" data-topic-card="' + esc(th.id) + '">' +
        '<div class="vocab-topic-head">' +
        '<span class="vocab-topic-emoji" aria-hidden="true">' + th.emoji + "</span>" +
        '<div class="vocab-topic-copy"><h3>' + name + "</h3>" +
        '<span class="muted small">' + t("words_count", { n: vs.total }) + " · " + t("mastered_of", { done: vs.mastered, total: vs.total }) + "</span></div>" +
        "</div>" +
        '<span class="bar vocab-topic-bar"><span style="width:' + vs.pct + '%"></span></span>' +
        '<div class="vocab-topic-actions">' +
        '<button type="button" class="btn primary sm" data-topic="' + esc(th.id) + '" data-topic-mode="quiz">' + icon("help") + " " + t("mode_quiz") + "</button>" +
        '<button type="button" class="btn soft sm" data-topic="' + esc(th.id) + '" data-topic-mode="flashcards">' + icon("cards") + " " + t("mode_flashcards") + "</button>" +
        "</div></article>";
    }).join("");
    const vocabSection = vocabCards
      ? '<section class="section" id="vocab">' +
        '<div class="section-head"><h2>' + t("exam_vocab_title") + '</h2><p class="muted">' + t("exam_vocab_sub") + "</p></div>" +
        '<div class="vocab-themes">' + vocabCards + "</div></section>"
      : "";

    const themeTiles = themes().map((th) => {
      const ts = themeStats(th.id);
      const p = ts.total ? Math.round((ts.done / ts.total) * 100) : 0;
      return '<button type="button" class="knm-theme" data-exam-start="' + esc(th.id) + '" aria-label="' + esc(t("exam_knm_theme_practise", { theme: themePlain(th) })) + '">' +
        '<span class="knm-theme-emoji" aria-hidden="true">' + th.emoji + "</span>" +
        '<span class="knm-theme-name">' + themeName(th) + "</span>" +
        '<span class="muted small knm-theme-meta">' + t("exam_knm_theme_meta", { mastered: ts.mastered, done: ts.done, total: ts.total }) + "</span>" +
        '<span class="bar knm-theme-bar"><span style="width:' + p + '%"></span></span>' +
        "</button>";
    }).join("");

    const knm = '<section class="section" id="knm">' +
      '<div class="section-head"><h2>' + t("exam_knm_title") + '</h2><p class="muted">' + t("exam_knm_sub") + "</p></div>" +
      '<div class="card knm-card">' +
      '<div class="knm-top">' +
      '<div class="knm-copy"><h3>' + t("exam_knm_quiz_title") + '</h3><p class="muted">' + t("exam_knm_quiz_desc") + "</p></div>" +
      '<button type="button" class="btn primary lg" data-exam-start="quiz">' + icon("play") + " " + t("exam_start_knm", { n: KNM_LENGTH }) + "</button>" +
      "</div>" +
      '<div class="knm-modes">' +
      '<div class="knm-mode">' +
      '<div><b>' + t("knm_mock_title") + "</b><p class=\"muted small\">" + t("knm_mock_desc") + "</p></div>" +
      '<button type="button" class="btn soft sm" data-exam-start="mock">' + icon("exam") + " " + t("exam_start_mock") + "</button>" +
      "</div>" +
      '<div class="knm-mode">' +
      '<div><b>' + t("knm_review_title") + '</b><p class="muted small">' + t("exam_knm_review_desc") + "</p></div>" +
      '<button type="button" class="btn ghost sm" data-exam-start="review">' + t("exam_start_review", { n: st.weak }) + "</button>" +
      "</div>" +
      "</div>" +
      '<div class="knm-progress">' +
      '<span class="bar"><span style="width:' + (st.total ? Math.round((st.seen / st.total) * 100) : 0) + '%"></span></span>' +
      '<span class="muted small">' + t("exam_knm_stats", { seen: st.seen, total: st.total, pct: st.pct }) + " · " + t("exam_knm_mastered_n", { n: st.mastered }) + "</span>" +
      "</div>" +
      '<h3 class="knm-themes-title">' + t("exam_knm_themes") + "</h3>" +
      '<div class="knm-themes">' + themeTiles + "</div>" +
      "</div></section>";

    const tips = '<section class="section">' +
      '<div class="section-head"><h2>' + t("exam_tips_title") + "</h2></div>" +
      '<div class="card exam-tips">' +
      '<ol class="exam-tip-list">' +
      [1, 2, 3, 4, 5].map((n) => "<li>" + t("exam_tip_" + n) + "</li>").join("") +
      "</ol>" +
      '<p class="muted small exam-official">' + t("exam_official") + "</p>" +
      linksHtml() +
      "</div></section>";

    const examDay = App.examDay ? App.examDay.sectionHtml(App.store) : "";
    const phrases = App.phrases ? App.phrases.sectionHtml() : "";
    const writing = App.writingKit ? App.writingKit.sectionHtml() : "";

    const html = '<div class="page exam-page">' +
      '<div class="page-head"><h1>' + t("exam_title") + '</h1><p class="muted">' + t("exam_sub") + "</p></div>" +
      hero + readinessSection + parts + phrases + writing + vocabSection + knm + examDay + tips +
      "</div>";

    function bind(root) {
      root.querySelectorAll("[data-exam-start]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-exam-start") || "";
          let cfg = {};
          if (id === "mock") cfg = { mode: "mock" };
          else if (id === "review") cfg = { mode: "review" };
          else if (id && id !== "quiz") cfg = { themeId: id };
          App.fx.click();
          onStart(cfg);
        });
      });
      root.querySelectorAll("[data-exam-skill]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const skill = btn.getAttribute("data-exam-skill") || "";
          App.fx.click();
          onSkill(skill);
        });
      });
      root.querySelectorAll("[data-topic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-topic") || "";
          const mode = btn.getAttribute("data-topic-mode") || "quiz";
          onTopic(id, mode);
        });
      });
      if (App.examDay) App.examDay.bind(root, App.store);
      if (App.writingKit) App.writingKit.bind(root);
    }

    return { html, bind };
  }

  // ---------- KNM quiz session ----------
  let root = null;
  let cbs = null;
  let S = null;
  let keyHandler = null;
  let timerId = null;
  let uidCounter = 0;

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function start(config, mount, callbacks) {
    root = mount;
    cbs = callbacks || {};
    const cfgIn = config || {};
    let mode = "quiz";
    if (cfgIn.mode === "mock") mode = "mock";
    else if (cfgIn.mode === "review") mode = "review";
    else if (cfgIn.themeId && theme(cfgIn.themeId)) mode = "theme";
    const themeId = mode === "theme" ? cfgIn.themeId : null;
    const rng = cfgIn.rng;
    let questions;
    if (mode === "mock") questions = buildMock(rng);
    else if (mode === "review") questions = weakQuestions(rng);
    else if (mode === "theme") questions = buildQuestions(themeId, rng);
    else questions = buildQuestions(null, rng);
    S = {
      uid: ++uidCounter,
      config: { mode: mode === "theme" ? undefined : mode, themeId, rng },
      mode,
      themeId,
      questions,
      index: 0,
      selected: null,
      correct: 0,
      answered: 0,
      skipped: 0,
      xp: 0,
      results: [],
      done: false,
      empty: mode === "review" && questions.length === 0,
      timeLimit: mode === "mock" ? MOCK_TIME : 0,
      timeLeft: mode === "mock" ? MOCK_TIME : 0,
      timedOut: false
    };
    bindKeys();
    if (S.timeLimit) startTimer();
    render();
    return S;
  }

  function startTimer() {
    stopTimer();
    if (typeof window.setInterval !== "function") return;
    timerId = window.setInterval(() => {
      if (!S || S.done) return;
      S.timeLeft -= 1;
      if (S.timeLeft <= 0) {
        S.timeLeft = 0;
        finish("time");
        return;
      }
      const el = root && root.querySelector ? root.querySelector(".knm-timer") : null;
      if (el) el.textContent = fmtTime(S.timeLeft);
    }, 1000);
  }

  function stopTimer() {
    if (timerId !== null && typeof window.clearInterval === "function") window.clearInterval(timerId);
    timerId = null;
  }

  function cleanup() {
    stopTimer();
    unbindKeys();
    App.speech.stop();
    S = null;
    root = null;
    cbs = null;
  }

  function requestExit() {
    if (!S) return;
    if (S.done || S.answered === 0) {
      exit();
      return;
    }
    if (window.confirm(t("session_leave"))) exit();
  }

  function exit() {
    stopTimer();
    const done = cbs && cbs.onExit;
    cleanup();
    if (done) done();
  }

  function headerHtml() {
    const pos = Math.min(S.index, S.questions.length);
    const total = S.questions.length;
    const pct = total ? Math.round((pos / total) * 100) : 0;
    const timer = S.timeLimit
      ? `<span class="session-count knm-timer" role="timer" title="${t("knm_time_left")}">${fmtTime(S.timeLeft)}</span>`
      : "";
    return `<header class="session-top">
      <button type="button" class="icon-btn" data-action="exit" aria-label="${t("close")}" title="${t("close")}">${icon("x")}</button>
      <div class="session-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
        <span class="bar"><span style="width:${pct}%"></span></span>
      </div>
      ${timer}
      <span class="session-count">${pos} / ${total}</span>
      <span class="session-xp" title="${t("result_xp")}">${icon("star")} ${S.xp}</span>
    </header>`;
  }

  function render() {
    if (!S || !root) return;
    if (S.done) return renderResults();
    if (S.empty) return renderEmpty();
    renderQuestion();
  }

  function renderEmpty() {
    root.innerHTML = `<div class="session" data-mode="knm">
      ${headerHtml()}
      <main class="session-body">
        <div class="result-card knm-empty">
          <div class="result-emoji">✨</div>
          <h2>${t("knm_review_title")}</h2>
          <p class="muted">${t("knm_review_empty")}</p>
          <div class="result-actions">
            <button type="button" class="btn primary lg" data-action="quiz-start">${icon("play")} ${t("exam_start_quiz")}</button>
            <button type="button" class="btn ghost lg" data-action="back-exam">${t("knm_back_exam")}</button>
          </div>
        </div>
      </main>
    </div>`;
    const exitBtn = root.querySelector("[data-action='exit']");
    if (exitBtn) exitBtn.addEventListener("click", () => exit());
    const back = root.querySelector("[data-action='back-exam']");
    if (back) back.addEventListener("click", () => exit());
    const quizStart = root.querySelector("[data-action='quiz-start']");
    if (quizStart) {
      quizStart.addEventListener("click", () => {
        App.fx.click();
        start({ mode: "quiz" }, root, cbs);
      });
    }
  }

  function renderQuestion() {
    const q = S.questions[S.index];
    if (!q) {
      finish();
      return;
    }
    const th = theme(q.theme);
    const answered = S.selected !== null;
    const correctIdx = q.options.findIndex((o) => o.correct);
    const chosen = answered ? q.options[S.selected] : null;
    const isCorrect = !!chosen && !!chosen.correct;
    const isUr = App.isUr();
    const modeChip = S.mode === "mock" ? "KNM · " + t("knm_mock_short") : S.mode === "review" ? "KNM · " + t("knm_review_short") : "KNM";

    const optionsHtml = q.options
      .map((o, i) => {
        let cls = "option knm-option";
        if (answered) {
          if (o.correct) cls += " correct";
          else if (i === S.selected) cls += " wrong";
          cls += " locked";
        }
        return `<button type="button" class="${cls}" data-action="option" data-index="${i}" ${answered ? "disabled" : ""}>
          <span class="opt-key">${i + 1}</span>
          <span class="knm-opt-text">
            <span class="knm-opt-nl nl" lang="nl" dir="ltr">${esc(o.nl)}</span>
            <span class="knm-opt-tr">${isUr ? App.ur(o.ur) : esc(o.en)}</span>
          </span>
          ${answered && o.correct ? `<span class="opt-mark">${icon("check")}</span>` : ""}
        </button>`;
      })
      .join("");

    let feedback = "";
    if (answered) {
      const co = q.options[correctIdx];
      feedback = `<div class="feedback ${isCorrect ? "ok" : "bad"}" role="status">
        <div class="fb-title">${isCorrect ? icon("check") + " " + t("correct") : icon("x") + " " + t("incorrect")}</div>
        ${!isCorrect ? `<div class="fb-correct">${t("correct_answer")}: <b class="nl" lang="nl" dir="ltr">${esc(co.nl)}</b></div>` : ""}
        <div class="knm-explain-label">${t("knm_explanation")}</div>
        <div class="example-box">
          <div class="ex-nl nl" lang="nl" dir="ltr">${esc(q.explain.nl)} <button type="button" class="audio-btn tiny" data-action="audio" data-text="${esc(q.explain.nl)}" aria-label="${t("play_audio")}">${icon("speaker")}</button></div>
          <div class="ex-en">${esc(q.explain.en)}</div>
          <div class="ex-ur">${App.ur(q.explain.ur)}</div>
        </div>
        <button type="button" class="btn primary lg" data-action="next">${t("continue")}</button>
      </div>`;
    }

    const skipBtn = S.mode === "mock" && !answered
      ? `<button type="button" class="btn ghost sm knm-skip" data-action="skip">${t("knm_skip")}</button>`
      : "";

    root.innerHTML = `<div class="session" data-mode="knm">
      ${headerHtml()}
      <main class="session-body">
        <div class="q-card knm-card">
          <div class="card-meta">
            ${th ? `<span class="chip soft">${th.emoji} ${themeName(th)}</span>` : ""}
            <span class="chip ghost">${esc(modeChip)}</span>
          </div>
          <p class="prompt-label">${t("knm_prompt")}</p>
          <div class="knm-q-head">
            <div class="knm-q-nl nl" lang="nl" dir="ltr">${esc(q.q)}</div>
            <button type="button" class="audio-btn small" data-action="audio" data-text="${esc(q.q)}" aria-label="${t("play_audio")}">${icon("speaker")}</button>
          </div>
          <div class="knm-q-tr">${meaning(q)}</div>
          <div class="options knm-options">${optionsHtml}</div>
          ${skipBtn}
          ${feedback}
        </div>
      </main>
    </div>`;
    bindQuestion();
  }

  function bindQuestion() {
    const exitBtn = root.querySelector("[data-action='exit']");
    if (exitBtn) exitBtn.addEventListener("click", requestExit);
    root.querySelectorAll("[data-action='audio']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        App.fx.click();
        App.speech.dutch(btn.dataset.text);
      });
    });
    root.querySelectorAll("[data-action='option']").forEach((btn) => {
      btn.addEventListener("click", () => selectOption(Number(btn.dataset.index)));
    });
    const skipBtn = root.querySelector("[data-action='skip']");
    if (skipBtn) skipBtn.addEventListener("click", skipQuestion);
    const nextBtn = root.querySelector("[data-action='next']");
    if (nextBtn) nextBtn.addEventListener("click", advance);
  }

  function selectOption(idx) {
    if (!S || S.selected !== null) return;
    const q = S.questions[S.index];
    const opt = q && q.options[idx];
    if (!opt) return;
    const ok = !!opt.correct;
    S.selected = idx;
    S.answered++;
    if (ok) {
      S.correct++;
      S.xp += 10;
      App.store.addXp(10);
      App.fx.correct();
    } else {
      App.fx.wrong();
    }
    S.results.push({ id: q.id, correct: ok });
    App.store.recordKnm(q.id, ok);
    render();
  }

  function skipQuestion() {
    if (!S || S.done || S.mode !== "mock" || S.selected !== null) return;
    const q = S.questions[S.index];
    if (!q) return;
    S.skipped++;
    S.results.push({ id: q.id, correct: false, skipped: true });
    App.store.recordKnm(q.id, false);
    App.fx.click();
    advance();
  }

  function advance() {
    if (!S) return;
    S.index++;
    S.selected = null;
    if (S.index >= S.questions.length) {
      finish();
      return;
    }
    render();
  }

  function finish(reason) {
    if (!S || S.done) return;
    S.done = true;
    S.timedOut = reason === "time";
    if (S.mode === "mock") {
      // Questions that were never reached count as skipped (and therefore wrong).
      for (let i = S.index; i < S.questions.length; i++) {
        const q = S.questions[i];
        S.skipped++;
        S.results.push({ id: q.id, correct: false, skipped: true });
        App.store.recordKnm(q.id, false);
      }
    }
    stopTimer();
    App.speech.stop();
    const th = S.themeId ? theme(S.themeId) : null;
    const scope = S.mode === "mock" ? "KNM mock exam" : S.mode === "review" ? "KNM review" : th ? "KNM · " + themePlain(th) : "KNM";
    const total = S.mode === "mock" ? S.questions.length : S.answered;
    App.store.logSession({ mode: "knm", scope, correct: S.correct, total, xp: S.xp });
    App.fx.win();
    render();
  }

  function reviewHtml() {
    const ids = Array.from(new Set(S.results.filter((r) => !r.correct).map((r) => r.id)));
    if (!ids.length) return `<p class="muted">${t("result_none")}</p>`;
    const byId = {};
    bank().forEach((q) => { byId[q.id] = q; });
    const skipped = {};
    S.results.forEach((r) => { if (r.skipped) skipped[r.id] = true; });
    const isUr = App.isUr();
    return '<div class="review-list knm-review-list">' + ids.map((id) => {
      const q = byId[id];
      if (!q) return "";
      const co = q.options.find((o) => o.correct) || { nl: "", en: "", ur: "" };
      return `<div class="review-item knm-review-item">
        <div class="knm-review-q nl" lang="nl" dir="ltr">${esc(q.q)}${skipped[id] ? ` <span class="chip ghost">${t("knm_skipped")}</span>` : ""}</div>
        <div class="knm-review-tr">${isUr ? App.ur(q.ur) : esc(q.en)}</div>
        <div class="knm-review-a"><span class="knm-review-label">${t("correct_answer")}</span> <b class="nl" lang="nl" dir="ltr">${esc(co.nl)}</b>
          <button type="button" class="audio-btn tiny" data-action="audio" data-text="${esc(co.nl)}" aria-label="${t("play_audio")}">${icon("speaker")}</button></div>
        <div class="knm-review-mean">${isUr ? App.ur(co.ur) : esc(co.en)}</div>
      </div>`;
    }).join("") + "</div>";
  }

  function renderResults() {
    const isMock = S.mode === "mock";
    const total = isMock ? S.questions.length : S.answered;
    const accuracy = total ? Math.round((S.correct / total) * 100) : 0;
    const passed = S.correct >= MOCK_TARGET;
    const msg = isMock
      ? (S.timedOut ? t("knm_mock_time_up") + " " : "") + (passed ? t("knm_mock_pass") : t("knm_mock_fail"))
      : accuracy >= 80 ? t("result_great") : accuracy >= 50 ? t("result_ok") : t("result_low");
    const emoji = isMock ? (passed ? "🏆" : "💪") : accuracy >= 80 ? "🎉" : accuracy >= 50 ? "💪" : "🌱";
    const title = isMock ? t("knm_mock_result_title") : t("knm_result_title");
    const mockLine = isMock
      ? `<div class="knm-mock-summary ${passed ? "pass" : "fail"}">
          <b>${t("knm_mock_score", { correct: S.correct, total: total, target: MOCK_TARGET })}</b>
          <span class="chip ${passed ? "soft" : "ghost"}">${passed ? t("knm_mock_badge_pass") : t("knm_mock_badge_fail")}</span>
        </div>`
      : "";
    const skippedLine = isMock && S.skipped
      ? `<div class="result-line"><span>${t("knm_skipped")}</span><b>${S.skipped}</b></div>`
      : "";
    root.innerHTML = `<div class="session" data-mode="knm">
      ${headerHtml()}
      <main class="session-body">
        <div class="result-card">
          <div class="result-emoji">${emoji}</div>
          <h2>${title}</h2>
          <p class="muted">${msg}</p>
          ${mockLine}
          <div class="result-stats">
            <div class="ring" style="background: conic-gradient(var(--ok) ${accuracy * 3.6}deg, var(--line) 0deg)">
              <div class="ring-inner"><b>${accuracy}%</b><span>${t("result_accuracy")}</span></div>
            </div>
            <div class="result-side">
              <div class="result-line"><span>${t("result_xp")}</span><b>+${S.xp} XP</b></div>
              <div class="result-line"><span>${t("correct")}</span><b>${S.correct} / ${total}</b></div>
              ${skippedLine}
            </div>
          </div>
          <h3>${t("knm_review")}</h3>
          ${reviewHtml()}
          <div class="result-actions">
            <button type="button" class="btn primary lg" data-action="again">${t("practice_again")}</button>
            <button type="button" class="btn ghost lg" data-action="back-exam">${t("knm_back_exam")}</button>
          </div>
        </div>
      </main>
    </div>`;

    root.querySelectorAll("[data-action='audio']").forEach((btn) => {
      btn.addEventListener("click", () => {
        App.fx.click();
        App.speech.dutch(btn.dataset.text);
      });
    });
    root.querySelectorAll("[data-action='exit'], [data-action='back-exam']").forEach((btn) => {
      btn.addEventListener("click", () => exit());
    });
    const again = root.querySelector("[data-action='again']");
    if (again) {
      again.addEventListener("click", () => {
        const cfg = S.config;
        start(cfg, root, cbs);
      });
    }
  }

  // ---------- keyboard ----------
  function bindKeys() {
    unbindKeys();
    keyHandler = (e) => {
      if (!S || !root || S.done || S.empty) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") {
        requestExit();
        return;
      }
      const q = S.questions[S.index];
      if (!q) return;
      if (S.selected === null) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < q.options.length) {
            e.preventDefault();
            selectOption(idx);
          }
        } else if (e.key === " ") {
          e.preventDefault();
          App.speech.dutch(q.q);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        advance();
      } else if (e.key === " ") {
        e.preventDefault();
        App.speech.dutch(q.q);
      }
    };
    document.addEventListener("keydown", keyHandler);
  }

  function unbindKeys() {
    if (keyHandler) {
      document.removeEventListener("keydown", keyHandler);
      keyHandler = null;
    }
  }

  App.exam = {
    renderPage,
    start,
    stop: cleanup,
    buildQuestions,
    buildMock,
    weakQuestions,
    stats,
    themeStats,
    readiness,
    vocabThemes,
    vocabTheme,
    vocabWordIds,
    vocabStats,
    bank,
    themes,
    KNM_LENGTH,
    MOCK_LENGTH,
    MOCK_PER_THEME,
    MOCK_TIME,
    MOCK_TARGET
  };
})();

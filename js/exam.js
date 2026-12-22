// Exam preparation page (inburgeringsexamen A2) and the KNM quiz engine.
(function () {
  const App = (window.App = window.App || {});
  const esc = App.esc;
  const t = (k, v) => App.t(k, v);
  const icon = (name) => (App.icons && App.icons[name]) || "";
  const KNM_LENGTH = 10;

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

  function buildQuestions(themeId, rng) {
    const list = themeId ? bank().filter((q) => q.theme === themeId) : bank();
    return App.store.shuffle(list, rng || Math.random).slice(0, KNM_LENGTH);
  }

  function stats() {
    const b = bank();
    const prog = App.store.knmProgress();
    let seen = 0;
    let attempts = 0;
    let correct = 0;
    b.forEach((q) => {
      const s = prog[q.id];
      if (s && s.seen > 0) {
        seen++;
        attempts += s.seen;
        correct += s.correct || 0;
      }
    });
    return { seen, total: b.length, attempts, correct, pct: attempts ? Math.round((correct / attempts) * 100) : 0 };
  }

  function themeStats(themeId) {
    const qs = bank().filter((q) => q.theme === themeId);
    const prog = App.store.knmProgress();
    const done = qs.filter((q) => prog[q.id] && prog[q.id].seen > 0).length;
    return { done, total: qs.length };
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
    const st = stats();

    const hero = '<section class="exam-hero">' +
      '<span class="eyebrow">' + icon("exam") + " " + t("exam_eyebrow") + "</span>" +
      '<p class="exam-intro">' + t("exam_intro") + "</p>" +
      '<div class="exam-facts">' +
      '<span class="exam-fact">' + t("exam_fact_level") + "</span>" +
      '<span class="exam-fact">' + t("exam_fact_parts") + "</span>" +
      '<span class="exam-fact">' + t("exam_fact_cost") + "</span>" +
      "</div>" +
      '<p class="exam-disclaimer">' + t("exam_disclaimer") + "</p>" +
      linksHtml() +
      "</section>";

    const parts = '<section class="section">' +
      '<div class="section-head"><h2>' + t("exam_parts_title") + "</h2></div>" +
      '<div class="exam-parts">' +
      partCard("lezen", "📖", "exam_lezen", "exam_lezen_desc", practiseBtn("quiz")) +
      partCard("luisteren", "🎧", "exam_luisteren", "exam_luisteren_desc", practiseBtn("listening")) +
      partCard("spreken", "🗣️", "exam_spreken", "exam_spreken_desc", practiseBtn("flashcards")) +
      partCard("schrijven", "✍️", "exam_schrijven", "exam_schrijven_desc", practiseBtn("typing")) +
      partCard("knm", "🏛️", "exam_knm", "exam_knm_desc",
        '<button type="button" class="btn primary sm" data-exam-start="">' + icon("play") + " " + t("exam_start_quiz") + "</button>") +
      partCard("extras", "📋", "exam_extras", "exam_extras_desc", "") +
      "</div></section>";

    const themeTiles = themes().map((th) => {
      const ts = themeStats(th.id);
      const p = ts.total ? Math.round((ts.done / ts.total) * 100) : 0;
      return '<button type="button" class="knm-theme" data-exam-start="' + esc(th.id) + '" aria-label="' + esc(t("exam_knm_theme_practise", { theme: themePlain(th) })) + '">' +
        '<span class="knm-theme-emoji" aria-hidden="true">' + th.emoji + "</span>" +
        '<span class="knm-theme-name">' + themeName(th) + "</span>" +
        '<span class="muted small knm-theme-meta">' + t("exam_knm_theme_practised", { done: ts.done, total: ts.total }) + "</span>" +
        '<span class="bar knm-theme-bar"><span style="width:' + p + '%"></span></span>' +
        "</button>";
    }).join("");

    const knm = '<section class="section" id="knm">' +
      '<div class="section-head"><h2>' + t("exam_knm_title") + '</h2><p class="muted">' + t("exam_knm_sub") + "</p></div>" +
      '<div class="card knm-card">' +
      '<div class="knm-top">' +
      '<div class="knm-copy"><h3>' + t("exam_knm_quiz_title") + '</h3><p class="muted">' + t("exam_knm_quiz_desc") + "</p></div>" +
      '<button type="button" class="btn primary lg" data-exam-start="">' + icon("play") + " " + t("exam_start_knm", { n: KNM_LENGTH }) + "</button>" +
      "</div>" +
      '<div class="knm-progress">' +
      '<span class="bar"><span style="width:' + (st.total ? Math.round((st.seen / st.total) * 100) : 0) + '%"></span></span>' +
      '<span class="muted small">' + t("exam_knm_stats", { seen: st.seen, total: st.total, pct: st.pct }) + "</span>" +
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

    const html = '<div class="page exam-page">' +
      '<div class="page-head"><h1>' + t("exam_title") + '</h1><p class="muted">' + t("exam_sub") + "</p></div>" +
      hero + parts + knm + tips +
      "</div>";

    function bind(root) {
      root.querySelectorAll("[data-exam-start]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-exam-start") || null;
          App.fx.click();
          onStart(id);
        });
      });
    }

    return { html, bind };
  }

  // ---------- KNM quiz session ----------
  let root = null;
  let cbs = null;
  let S = null;
  let keyHandler = null;
  let uidCounter = 0;

  function start(config, mount, callbacks) {
    root = mount;
    cbs = callbacks || {};
    const themeId = config && config.themeId && theme(config.themeId) ? config.themeId : null;
    S = {
      uid: ++uidCounter,
      config: { themeId },
      themeId,
      questions: buildQuestions(themeId, config && config.rng),
      index: 0,
      selected: null,
      correct: 0,
      answered: 0,
      xp: 0,
      results: [],
      done: false
    };
    bindKeys();
    render();
    return S;
  }

  function cleanup() {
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
    const done = cbs && cbs.onExit;
    cleanup();
    if (done) done();
  }

  function headerHtml() {
    const pos = Math.min(S.index, S.questions.length);
    const total = S.questions.length;
    const pct = total ? Math.round((pos / total) * 100) : 0;
    return `<header class="session-top">
      <button type="button" class="icon-btn" data-action="exit" aria-label="${t("close")}" title="${t("close")}">${icon("x")}</button>
      <div class="session-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
        <span class="bar"><span style="width:${pct}%"></span></span>
      </div>
      <span class="session-count">${pos} / ${total}</span>
      <span class="session-xp" title="${t("result_xp")}">${icon("star")} ${S.xp}</span>
    </header>`;
  }

  function render() {
    if (!S || !root) return;
    if (S.done) return renderResults();
    renderQuestion();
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

    root.innerHTML = `<div class="session" data-mode="knm">
      ${headerHtml()}
      <main class="session-body">
        <div class="q-card knm-card">
          <div class="card-meta">
            ${th ? `<span class="chip soft">${th.emoji} ${themeName(th)}</span>` : ""}
            <span class="chip ghost">KNM</span>
          </div>
          <p class="prompt-label">${t("knm_prompt")}</p>
          <div class="knm-q-head">
            <div class="knm-q-nl nl" lang="nl" dir="ltr">${esc(q.q)}</div>
            <button type="button" class="audio-btn small" data-action="audio" data-text="${esc(q.q)}" aria-label="${t("play_audio")}">${icon("speaker")}</button>
          </div>
          <div class="knm-q-tr">${meaning(q)}</div>
          <div class="options knm-options">${optionsHtml}</div>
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

  function finish() {
    if (!S || S.done) return;
    S.done = true;
    App.speech.stop();
    const th = S.themeId ? theme(S.themeId) : null;
    const scope = th ? "KNM · " + themePlain(th) : "KNM";
    App.store.logSession({ mode: "knm", scope, correct: S.correct, total: S.answered, xp: S.xp });
    App.fx.win();
    render();
  }

  function reviewHtml() {
    const ids = Array.from(new Set(S.results.filter((r) => !r.correct).map((r) => r.id)));
    if (!ids.length) return `<p class="muted">${t("result_none")}</p>`;
    const byId = {};
    bank().forEach((q) => { byId[q.id] = q; });
    const isUr = App.isUr();
    return '<div class="review-list knm-review-list">' + ids.map((id) => {
      const q = byId[id];
      if (!q) return "";
      const co = q.options.find((o) => o.correct) || { nl: "", en: "", ur: "" };
      return `<div class="review-item knm-review-item">
        <div class="knm-review-q nl" lang="nl" dir="ltr">${esc(q.q)}</div>
        <div class="knm-review-tr">${isUr ? App.ur(q.ur) : esc(q.en)}</div>
        <div class="knm-review-a"><span class="knm-review-label">${t("correct_answer")}</span> <b class="nl" lang="nl" dir="ltr">${esc(co.nl)}</b>
          <button type="button" class="audio-btn tiny" data-action="audio" data-text="${esc(co.nl)}" aria-label="${t("play_audio")}">${icon("speaker")}</button></div>
        <div class="knm-review-mean">${isUr ? App.ur(co.ur) : esc(co.en)}</div>
      </div>`;
    }).join("") + "</div>";
  }

  function renderResults() {
    const accuracy = S.answered ? Math.round((S.correct / S.answered) * 100) : 0;
    const msg = accuracy >= 80 ? t("result_great") : accuracy >= 50 ? t("result_ok") : t("result_low");
    root.innerHTML = `<div class="session" data-mode="knm">
      ${headerHtml()}
      <main class="session-body">
        <div class="result-card">
          <div class="result-emoji">${accuracy >= 80 ? "🎉" : accuracy >= 50 ? "💪" : "🌱"}</div>
          <h2>${t("knm_result_title")}</h2>
          <p class="muted">${msg}</p>
          <div class="result-stats">
            <div class="ring" style="background: conic-gradient(var(--ok) ${accuracy * 3.6}deg, var(--line) 0deg)">
              <div class="ring-inner"><b>${accuracy}%</b><span>${t("result_accuracy")}</span></div>
            </div>
            <div class="result-side">
              <div class="result-line"><span>${t("result_xp")}</span><b>+${S.xp} XP</b></div>
              <div class="result-line"><span>${t("correct")}</span><b>${S.correct} / ${S.answered}</b></div>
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
      if (!S || !root || S.done) return;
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
    stats,
    themeStats,
    bank,
    themes,
    KNM_LENGTH
  };
})();

// Word hacks page (#/hacks): English → Dutch suffix swaps, a de/het hack and an inline quiz.
(function () {
  const App = (window.App = window.App || {});
  const esc = App.esc;
  const t = (k, v) => App.t(k, v);
  const icon = (name) => (App.icons && App.icons[name]) || "";
  const QUIZ_LENGTH = 10;
  const XP_PER_CORRECT = 5;
  const NOUN_ENDINGS = ["tie", "sie", "iteit", "ie", "uur", "iek", "isme", "ist", "eur"];
  const ADJ_ENDINGS = ["isch", "eus", "lijk", "ief", "aal"];

  function patterns() {
    const d = typeof window !== "undefined" ? window.WORD_HACKS : null;
    return d && Array.isArray(d.patterns) ? d.patterns : [];
  }

  function exampleCount() {
    return patterns().reduce((n, p) => n + p.examples.length, 0);
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  // Examples whose Dutch form ends in the pattern's suffix can be quizzed.
  function quizPool() {
    const out = [];
    patterns().forEach((p) => {
      p.examples.forEach((ex) => {
        if (ex.nl.endsWith(p.suffix) && ex.nl.length > p.suffix.length) out.push({ pattern: p, ex: ex });
      });
    });
    return out;
  }

  // Wrong answers: the English word itself (when it differs) plus the stem with other Dutch endings.
  function distractors(pattern, ex, rng) {
    const stem = ex.nl.slice(0, ex.nl.length - pattern.suffix.length);
    const endings = pattern.kind === "adj" ? ADJ_ENDINGS : NOUN_ENDINGS;
    const english = ex.en.toLowerCase();
    const seen = {};
    seen[ex.nl] = true;
    const out = [];
    const add = (s) => {
      if (out.length < 3 && s && !seen[s]) {
        seen[s] = true;
        out.push(s);
      }
    };
    if (/^[a-z]+$/.test(english)) add(english);
    shuffle(endings.filter((e) => e !== pattern.suffix), rng).forEach((e) => add(stem + e));
    return out;
  }

  function buildQuiz(rng, length) {
    const r = rng || Math.random;
    const n = length || QUIZ_LENGTH;
    return shuffle(quizPool(), r).slice(0, n).map((item) => {
      const options = shuffle(
        [{ text: item.ex.nl, correct: true }].concat(distractors(item.pattern, item.ex, r).map((s) => ({ text: s, correct: false }))),
        r
      );
      return { en: item.ex.en, ur: item.ex.ur, nl: item.ex.nl, art: item.ex.art, pattern: item.pattern, options: options };
    });
  }

  // ---------- page ----------
  function kindChip(kind) {
    if (kind === "het") return '<span class="chip hack-kind het">' + t("hacks_kind_het") + "</span>";
    if (kind === "adj") return '<span class="chip hack-kind adj">' + t("hacks_kind_adj") + "</span>";
    return '<span class="chip hack-kind de">' + t("hacks_kind_de") + "</span>";
  }

  function audioBtn(text) {
    return '<button class="audio-btn tiny" type="button" data-audio="' + esc(text) + '" aria-label="' + t("play_audio") + '" title="' + t("play_audio") + '">' + icon("speaker") + "</button>";
  }

  function nlForm(ex) {
    return (ex.art ? '<span class="hack-art">' + esc(ex.art) + "</span> " : "") + esc(ex.nl);
  }

  function swapHtml(p) {
    return '<span class="hack-swap" dir="ltr"><b class="hack-en">' + esc(p.en) + '</b><span class="hack-arrow" aria-hidden="true">→</span><b class="hack-nl nl" lang="nl">' + esc(p.nl) + "</b></span>";
  }

  // Keep Latin endings like "-tie" left-to-right inside Urdu text so the dash stays in front.
  function isolateLatin(s) {
    return String(s).replace(/(^|[^\w-])(-[a-z]+)/g, (m, pre, suf) => pre + "\u2066" + suf + "\u2069");
  }

  function localized(obj) {
    if (!obj) return "";
    return App.isUr() ? App.ur(isolateLatin(obj.ur)) : esc(obj.en);
  }

  function tx(key) {
    return App.isUr() ? isolateLatin(t(key)) : t(key);
  }

  function patternCard(p) {
    const rows = p.examples.map((ex) =>
      '<li class="hack-ex">' +
      '<span class="hack-ex-pair" dir="ltr"><span class="hack-ex-en">' + esc(ex.en) + '</span><span class="hack-arrow" aria-hidden="true">→</span>' +
      '<b class="hack-ex-nl nl" lang="nl">' + nlForm(ex) + "</b></span>" +
      audioBtn((ex.art ? ex.art + " " : "") + ex.nl) +
      '<span class="hack-ex-ur">' + App.ur(ex.ur) + "</span>" +
      "</li>"
    ).join("");
    return '<article class="card hack-card" data-hack="' + esc(p.id) + '">' +
      '<div class="hack-head">' + swapHtml(p) + kindChip(p.kind) + "</div>" +
      '<p class="hack-rule">' + localized(p.rule) + "</p>" +
      '<ul class="hack-examples">' + rows + "</ul>" +
      (p.note ? '<p class="hack-note"><b>' + t("hacks_watch_out") + "</b> " + localized(p.note) + "</p>" : "") +
      "</article>";
  }

  function genderHtml() {
    const suffixChip = (s) => '<span class="chip hack-suffix nl" lang="nl" dir="ltr">' + esc(s) + "</span>";
    const de = patterns().filter((p) => p.kind === "de").map((p) => p.nl).concat(["-heid", "-ing"]);
    const het = patterns().filter((p) => p.kind === "het").map((p) => p.nl).concat(["-je"]);
    return '<section class="card hacks-gender" id="gender">' +
      "<h2>" + t("hacks_gender_title") + "</h2>" +
      '<p class="muted">' + t("hacks_gender_sub") + "</p>" +
      '<div class="hacks-gender-row"><span class="chip hack-kind de">de</span><div class="hacks-suffixes">' + de.map(suffixChip).join("") + "</div></div>" +
      '<p class="small hacks-gender-ex">' + t("hacks_gender_de_ex") + "</p>" +
      '<div class="hacks-gender-row"><span class="chip hack-kind het">het</span><div class="hacks-suffixes">' + het.map(suffixChip).join("") + "</div></div>" +
      '<p class="small hacks-gender-ex">' + tx("hacks_gender_het_ex") + "</p>" +
      '<p class="hack-note"><b>' + t("hacks_watch_out") + "</b> " + tx("hacks_gender_trap") + "</p>" +
      "</section>";
  }

  function renderPage() {
    const list = patterns();
    const intro = '<section class="card hacks-intro">' +
      "<h2>" + t("hacks_what_title") + "</h2>" +
      "<p>" + t("hacks_what_body") + "</p>" +
      '<div class="hacks-facts"><span class="chip soft">' + t("hacks_count", { patterns: list.length, words: exampleCount() }) + "</span>" +
      '<a class="chip ghost" href="#/hacks" data-hacks-jump="gender">' + t("hacks_gender_title") + "</a>" +
      '<a class="chip ghost" href="#/hacks" data-hacks-jump="hacks-quiz-card">' + t("hacks_quiz_title") + "</a></div>" +
      "</section>";
    const grid = '<section class="section"><div class="section-head"><h2>' + t("hacks_patterns_title") + "</h2></div>" +
      '<div class="hacks-grid">' + list.map(patternCard).join("") + "</div></section>";
    const quiz = '<section class="card hacks-quiz" id="hacks-quiz-card"><div id="hacks-quiz">' + quizStartHtml() + "</div></section>";
    const html = '<div class="page hacks-page">' +
      '<div class="page-head"><h1>' + t("hacks_title") + '</h1><p class="muted">' + t("hacks_sub") + "</p></div>" +
      intro + grid + genderHtml() + quiz +
      "</div>";

    function bind(root) {
      root.querySelectorAll("[data-hacks-jump]").forEach((a) => {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          const el = document.getElementById(a.getAttribute("data-hacks-jump"));
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
      const mount = root.querySelector("#hacks-quiz");
      if (mount) {
        Q = null;
        quizMount = mount;
        bindQuiz();
      }
    }

    return { html, bind };
  }

  // ---------- inline quiz ----------
  let Q = null;
  let quizMount = null;

  function quizStartHtml() {
    return "<h2>" + t("hacks_quiz_title") + "</h2>" +
      '<p class="muted">' + t("hacks_quiz_sub", { n: QUIZ_LENGTH }) + "</p>" +
      '<button type="button" class="btn primary" data-hq="start">' + icon("play") + " " + t("hacks_quiz_start") + "</button>";
  }

  function questionHtml() {
    const q = Q.items[Q.index];
    const answered = Q.selected !== null;
    const opts = q.options.map((o, i) => {
      let cls = "option";
      if (answered) {
        cls += " locked";
        if (o.correct) cls += " correct";
        else if (i === Q.selected) cls += " wrong";
      }
      return '<button type="button" class="' + cls + '" data-hq-opt="' + i + '"' + (answered ? " disabled" : "") + ">" +
        '<span class="opt-key">' + (i + 1) + '</span><span class="opt-text nl" lang="nl" dir="ltr">' + esc(o.text) + "</span></button>";
    }).join("");
    let feedback = "";
    if (answered) {
      const ok = q.options[Q.selected].correct;
      const last = Q.index === Q.items.length - 1;
      feedback = '<div class="feedback ' + (ok ? "ok" : "bad") + '" role="status">' +
        '<div class="fb-title">' + (ok ? icon("check") + " " + t("correct") : icon("x") + " " + t("incorrect")) + "</div>" +
        '<div class="fb-correct"><b class="nl" lang="nl" dir="ltr">' + nlForm(q) + "</b>" + audioBtn((q.art ? q.art + " " : "") + q.nl) +
        '<span class="muted small">' + swapHtml(q.pattern) + "</span></div>" +
        '<button type="button" class="btn primary" data-hq="next">' + (last ? t("hacks_quiz_finish") : t("next")) + "</button>" +
        "</div>";
    }
    return '<div class="hq-top"><span class="chip soft">' + t("hacks_quiz_n", { n: Q.index + 1, total: Q.items.length }) + "</span>" +
      '<span class="chip ghost">' + Q.correct + " / " + Q.items.length + "</span></div>" +
      '<p class="hq-prompt">' + t("hacks_quiz_q", { word: '<b dir="ltr">' + esc(q.en) + "</b>" }) + "</p>" +
      '<p class="hq-ur">' + App.ur(q.ur) + "</p>" +
      '<div class="options hq-options">' + opts + "</div>" + feedback;
  }

  function resultsHtml() {
    return "<h2>" + t("hacks_quiz_done_title") + "</h2>" +
      '<p class="hq-score">' + t("hacks_quiz_done", { correct: Q.correct, total: Q.items.length, xp: Q.xp }) + "</p>" +
      '<button type="button" class="btn primary" data-hq="again">' + t("practice_again") + "</button>";
  }

  function renderQuiz() {
    if (!quizMount) return;
    if (!Q) quizMount.innerHTML = quizStartHtml();
    else if (Q.done) quizMount.innerHTML = resultsHtml();
    else quizMount.innerHTML = questionHtml();
    bindQuiz();
  }

  function bindQuiz() {
    if (!quizMount) return;
    quizMount.querySelectorAll("[data-hq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute("data-hq");
        if (action === "start" || action === "again") start();
        else if (action === "next") next();
      });
    });
    quizMount.querySelectorAll("[data-hq-opt]").forEach((btn) => {
      btn.addEventListener("click", () => answer(Number(btn.getAttribute("data-hq-opt"))));
    });
  }

  function start(rng) {
    Q = { items: buildQuiz(rng), index: 0, selected: null, correct: 0, xp: 0, done: false };
    if (App.fx) App.fx.click();
    renderQuiz();
    return Q;
  }

  function answer(i) {
    if (!Q || Q.done || Q.selected !== null) return;
    const q = Q.items[Q.index];
    if (!q.options[i]) return;
    Q.selected = i;
    if (q.options[i].correct) {
      Q.correct += 1;
      Q.xp += XP_PER_CORRECT;
      App.store.addXp(XP_PER_CORRECT);
      if (App.fx) App.fx.correct();
    } else if (App.fx) {
      App.fx.wrong();
    }
    renderQuiz();
  }

  function next() {
    if (!Q || Q.done || Q.selected === null) return;
    if (Q.index < Q.items.length - 1) {
      Q.index += 1;
      Q.selected = null;
    } else {
      Q.done = true;
      App.store.logSession({ mode: "hacks", scope: t("hacks_title"), correct: Q.correct, total: Q.items.length, xp: Q.xp });
      if (App.fx) App.fx.win();
    }
    renderQuiz();
  }

  App.wordHacks = {
    renderPage,
    patterns,
    exampleCount,
    quizPool,
    distractors,
    buildQuiz,
    isolateLatin,
    quiz: {
      mount(el) { quizMount = el; Q = null; renderQuiz(); },
      start,
      answer,
      next,
      state: () => Q
    },
    QUIZ_LENGTH,
    XP_PER_CORRECT
  };
})();

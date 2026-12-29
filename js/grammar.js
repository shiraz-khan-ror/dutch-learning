/* Darwaza Dutch — grammar mini-lessons + drill (App.grammar). Section 3 of the Guide page (#g-grammar). */
(function () {
  "use strict";
  const App = (window.App = window.App || {});
  const DRILL_LENGTH = 10;
  const XP_PER_CORRECT = 5;

  function data() { return window.GRAMMAR || { lessons: [], drill: [] }; }
  function t(k, v) { return App.t(k, v); }
  function esc(s) { return App.esc(s); }
  function isUr() { return !!(App.isUr && App.isUr()); }
  function mean(o) { return isUr() ? o.ur : o.en; }
  function icon(name) { return (App.icons && App.icons[name]) || ""; }
  function nl(s) { return '<span class="nl" lang="nl" dir="ltr">' + esc(s) + "</span>"; }
  function audioBtn(text) {
    return '<button class="audio-btn tiny" type="button" data-audio="' + esc(text) + '" aria-label="' + t("play_audio") + '" title="' + t("play_audio") + '">' + icon("speaker") + "</button>";
  }
  function text(o) {
    return isUr() ? '<span dir="rtl">' + esc(App.isoLatin(o.ur)) + "</span>" : esc(o.en);
  }
  function tl(key) {
    return isUr() ? App.isoLatin(t(key)) : t(key);
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    const r = typeof rng === "function" ? rng : Math.random;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  // n random drill questions, options shuffled; options[0] in the data is the right one.
  function buildDrill(rng, n) {
    return shuffle(data().drill, rng).slice(0, n || DRILL_LENGTH).map((d) => ({
      id: d.id,
      lesson: d.lesson,
      q: d.q,
      explain: d.explain,
      options: shuffle(d.options.map((o, i) => ({ text: o, correct: i === 0 })), rng)
    }));
  }

  function lessonCard(l, i) {
    const rows = l.table.map((r) => "<tr><td>" + nl(r[0]) + "</td><td>" +
      (typeof r[1] === "string" ? nl(r[1]) + " " + audioBtn(r[1]) : '<span class="muted">' + text(r[1]) + "</span>") + "</td></tr>").join("");
    return '<article class="card gr-lesson" id="gr-' + l.id + '">' +
      '<h3><span class="gr-no">' + (i + 1) + "</span> " + nl(l.nl) + ' <span class="muted gr-sub">' + esc(mean(l.title)) + "</span></h3>" +
      '<p class="gr-intro">' + text(l.intro) + "</p>" +
      '<div class="gr-table-wrap"><table class="gr-table"><tbody>' + rows + "</tbody></table></div>" +
      '<ul class="gr-rules">' + l.rules.map((r) => "<li>" + text(r) + "</li>").join("") + "</ul>" +
      '<div class="gr-examples">' + l.examples.map((e) => '<div class="phrase-row">' +
        '<div class="phrase-audio">' + audioBtn(e.nl) + "</div>" +
        '<div class="phrase-text"><span class="phrase-nl" lang="nl" dir="ltr">' + esc(e.nl) + '</span><span class="muted small phrase-mean">' + esc(mean(e)) + "</span></div></div>").join("") +
      "</div></article>";
  }

  function genderCard() {
    return '<article class="card gr-lesson gr-gender">' +
      '<h3><span class="gr-no">' + (data().lessons.length + 1) + "</span> " + nl("de of het?") + ' <span class="muted gr-sub">' + t("gram_gender_title") + "</span></h3>" +
      '<p class="gr-intro">' + tl("gram_gender_text") + "</p>" +
      '<a class="btn ghost sm" href="#/hacks">' + icon("sparkles") + " " + t("gram_gender_link") + "</a></article>";
  }

  function sectionHtml() {
    return '<section class="g-section" id="g-grammar">' +
      '<div class="card g-intro"><span class="g-num">3</span><div><h2>' + t("gram_title") + "</h2><p>" + t("gram_intro") + "</p></div></div>" +
      '<div class="gr-lessons">' + data().lessons.map(lessonCard).join("") + genderCard() + "</div>" +
      '<section class="card g-quiz" id="g-gram-card"><div id="g-gram">' + startHtml() + "</div></section>" +
      "</section>";
  }

  // ---------- drill ----------
  let D = null;
  let mount = null;

  function startHtml() {
    return "<h2>" + t("gram_drill_title") + "</h2>" +
      '<p class="muted">' + t("gram_drill_sub", { n: DRILL_LENGTH }) + "</p>" +
      '<button type="button" class="btn primary" data-gd="start">' + icon("play") + " " + t("gram_drill_start") + "</button>";
  }

  function questionHtml() {
    const q = D.items[D.index];
    const answered = D.selected !== null;
    const opts = q.options.map((o, i) => {
      let cls = "option";
      if (answered) {
        cls += " locked";
        if (o.correct) cls += " correct";
        else if (i === D.selected) cls += " wrong";
      }
      return '<button type="button" class="' + cls + '" data-gd-opt="' + i + '"' + (answered ? " disabled" : "") + ">" +
        '<span class="opt-key">' + (i + 1) + '</span><span class="opt-text nl" lang="nl" dir="ltr">' + esc(o.text) + "</span></button>";
    }).join("");
    let feedback = "";
    if (answered) {
      const ok = q.options[D.selected].correct;
      const right = q.options.find((o) => o.correct).text;
      const last = D.index === D.items.length - 1;
      feedback = '<div class="feedback ' + (ok ? "ok" : "bad") + '" role="status">' +
        '<div class="fb-title">' + (ok ? icon("check") + " " + t("correct") : icon("x") + " " + t("incorrect")) + "</div>" +
        '<div class="fb-correct"><b class="nl" lang="nl" dir="ltr">' + esc(right) + "</b></div>" +
        '<p class="small gr-explain">' + text(q.explain) + "</p>" +
        '<button type="button" class="btn primary" data-gd="next">' + (last ? t("gram_drill_finish") : t("next")) + "</button></div>";
    }
    const lesson = data().lessons.find((l) => l.id === q.lesson);
    return '<div class="hq-top"><span class="chip soft">' + t("gram_drill_n", { n: D.index + 1, total: D.items.length }) + "</span>" +
      (lesson ? '<span class="chip ghost">' + esc(mean(lesson.title)) + "</span>" : "") +
      '<span class="chip ghost">' + D.correct + " / " + D.items.length + "</span></div>" +
      '<p class="hq-prompt gr-q nl" lang="nl" dir="ltr">' + esc(q.q) + "</p>" +
      '<div class="options hq-options">' + opts + "</div>" + feedback;
  }

  function resultsHtml() {
    return "<h2>" + t("gram_drill_done_title") + "</h2>" +
      '<p class="hq-score">' + t("gram_drill_done", { correct: D.correct, total: D.items.length, xp: D.xp }) + "</p>" +
      '<button type="button" class="btn primary" data-gd="again">' + t("practice_again") + "</button>";
  }

  function render() {
    if (!mount) return;
    mount.innerHTML = !D ? startHtml() : D.done ? resultsHtml() : questionHtml();
    bindDrill();
  }

  function bindDrill() {
    if (!mount) return;
    mount.querySelectorAll("[data-gd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const a = btn.getAttribute("data-gd");
        if (a === "start" || a === "again") start();
        else if (a === "next") next();
      });
    });
    mount.querySelectorAll("[data-gd-opt]").forEach((btn) => {
      btn.addEventListener("click", () => answer(Number(btn.getAttribute("data-gd-opt"))));
    });
  }

  function start(rng) {
    D = { items: buildDrill(rng), index: 0, selected: null, correct: 0, xp: 0, done: false };
    if (App.fx) App.fx.click();
    render();
    return D;
  }

  function answer(i) {
    if (!D || D.done || D.selected !== null) return;
    const q = D.items[D.index];
    if (!q.options[i]) return;
    D.selected = i;
    if (q.options[i].correct) {
      D.correct += 1;
      D.xp += XP_PER_CORRECT;
      App.store.addXp(XP_PER_CORRECT);
      if (App.fx) App.fx.correct();
    } else if (App.fx) {
      App.fx.wrong();
    }
    render();
  }

  function next() {
    if (!D || D.done || D.selected === null) return;
    if (D.index < D.items.length - 1) {
      D.index += 1;
      D.selected = null;
    } else {
      D.done = true;
      App.store.logSession({ mode: "grammar", scope: t("gram_title"), correct: D.correct, total: D.items.length, xp: D.xp });
      if (App.fx) App.fx.win();
    }
    render();
  }

  function bind(root) {
    const m = root.querySelector("#g-gram");
    if (m) { D = null; mount = m; bindDrill(); }
  }

  App.grammar = {
    DRILL_LENGTH, XP_PER_CORRECT, buildDrill, sectionHtml, bind,
    drill: { mount(el) { mount = el; D = null; render(); }, start, answer, next, state: () => D }
  };
})();

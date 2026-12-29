// Guide page (#/guide): pronunciation (uitspraak) with a minimal-pairs listening quiz,
// and sentence building (zinsbouw) with the sentence train, an inversion demo and a slot builder.
(function () {
  const App = (window.App = window.App || {});
  const esc = App.esc;
  const t = (k, v) => App.t(k, v);
  const icon = (name) => (App.icons && App.icons[name]) || "";
  const PAIRS_LENGTH = 10;
  const BUILD_LENGTH = 8;
  const XP_PAIR = 3;
  const XP_BUILD = 6;

  function data() {
    const d = typeof window !== "undefined" ? window.GUIDE : null;
    return d || { vowels: [], lengths: [], consonants: [], pairs: [], rules: [], builder: [] };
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

  function localized(obj) {
    if (!obj) return "";
    return App.isUr() ? App.ur(obj.ur) : esc(obj.en);
  }

  function audioBtn(text) {
    return '<button class="audio-btn tiny" type="button" data-audio="' + esc(text) + '" aria-label="' + t("play_audio") + '" title="' + t("play_audio") + '">' + icon("speaker") + "</button>";
  }

  function meaning(w) {
    return '<span class="g-mean"><span class="g-mean-en" dir="ltr">' + esc(w.en) + "</span>" + App.ur(w.ur) + "</span>";
  }

  function levelChip(level) {
    return '<span class="chip level-' + esc(String(level).slice(0, 2)) + '">' + esc(level) + "</span>";
  }

  // Highlight the spelled letters inside a word: h[ui]s, bl[au]w.
  function markSpelling(word, spell) {
    const variants = String(spell).split(" / ");
    for (const v of variants) {
      const at = word.indexOf(v);
      if (at >= 0) return esc(word.slice(0, at)) + "<mark>" + esc(v) + "</mark>" + esc(word.slice(at + v.length));
    }
    return esc(word);
  }

  // ---------- section 1: pronunciation ----------
  function soundCard(s) {
    const rows = s.examples.map((w) =>
      '<li class="g-word"><b class="g-word-nl nl" lang="nl" dir="ltr">' + markSpelling(w.nl, s.spell) + "</b>" + audioBtn(w.nl) + meaning(w) + "</li>"
    ).join("");
    return '<article class="card g-sound" data-sound="' + esc(s.id) + '">' +
      '<div class="g-sound-head"><b class="g-spell nl" lang="nl" dir="ltr">' + esc(s.spell) + "</b></div>" +
      '<p class="g-tip">' + localized(s.tip) + "</p>" +
      '<ul class="g-words">' + rows + "</ul></article>";
  }

  function lengthCard() {
    const word = (w, cls) => '<div class="g-len-word ' + cls + '"><b class="nl" lang="nl" dir="ltr">' + esc(w.nl) + "</b>" + audioBtn(w.nl) + meaning(w) + "</div>";
    const rows = data().lengths.map((p) => '<li class="g-len-row">' + word(p.short, "short") + word(p.long, "long") + "</li>").join("");
    return '<article class="card g-length" id="g-length">' +
      "<h3>" + t("guide_length_title") + "</h3>" +
      '<p class="muted">' + t("guide_length_sub") + "</p>" +
      '<div class="g-len-rules">' +
      '<div class="g-len-rule short"><b>' + t("guide_short") + "</b><p>" + t("guide_short_rule") + "</p></div>" +
      '<div class="g-len-rule long"><b>' + t("guide_long") + "</b><p>" + t("guide_long_rule") + "</p></div></div>" +
      '<div class="g-len-head"><span>' + t("guide_short") + "</span><span>" + t("guide_long") + "</span></div>" +
      '<ul class="g-len-list">' + rows + "</ul>" +
      '<p class="hack-note">' + t("guide_length_tip") + "</p>" +
      "</article>";
  }

  function soundsSection() {
    const d = data();
    return '<section class="g-section" id="g-sounds">' +
      '<div class="card g-intro"><span class="g-num">1</span><div><h2>' + t("guide_sounds_title") + "</h2><p>" + t("guide_sounds_intro") + "</p></div></div>" +
      '<div class="section-head"><h3>' + t("guide_vowels_title") + '</h3><p class="muted">' + t("guide_vowels_sub") + "</p></div>" +
      '<div class="g-grid">' + d.vowels.map(soundCard).join("") + "</div>" +
      lengthCard() +
      '<div class="section-head"><h3>' + t("guide_cons_title") + '</h3><p class="muted">' + t("guide_cons_sub") + "</p></div>" +
      '<div class="g-grid">' + d.consonants.map(soundCard).join("") + "</div>" +
      '<section class="card g-quiz" id="g-pairs-card"><div id="g-pairs">' + pairsStartHtml(false) + "</div></section>" +
      "</section>";
  }

  // ---------- section 2: sentences ----------
  function car(text, role, n, extra) {
    return '<span class="g-car role-' + esc(role) + (role === "verb" ? " locked" : "") + '"' + (extra || "") + ">" +
      '<span class="g-car-n">' + (n ? esc(n) : "") + "</span>" +
      '<span class="g-car-t nl" lang="nl">' + esc(text) + "</span>" +
      '<span class="g-car-r">' + t("guide_role_" + role) + "</span></span>";
  }

  function trainHtml(slots) {
    return '<div class="g-train" dir="ltr">' + slots.map((s) => car(s[0], s[1], s[2])).join("") + "</div>";
  }

  function formulaHtml(roles) {
    return '<div class="g-formula" dir="ltr"><span class="g-formula-label" dir="auto">' + t("guide_formula") + "</span>" +
      roles.map((r) => '<span class="g-fchip role-' + esc(r) + '">' + t("guide_role_" + r) + "</span>").join('<span class="g-plus">+</span>') +
      "</div>";
  }

  const DEMO = {
    cars: {
      ik: { role: "subj", std: "Ik", inv: "ik" },
      werk: { role: "verb", std: "werk", inv: "werk" },
      vandaag: { role: "time", std: "vandaag", inv: "Vandaag" },
      thuis: { role: "place", std: "thuis.", inv: "thuis." }
    },
    order: { std: ["ik", "werk", "vandaag", "thuis"], inv: ["vandaag", "werk", "ik", "thuis"] }
  };

  function demoHtml() {
    const cars = DEMO.order.std.map((id, i) => car(DEMO.cars[id].std, DEMO.cars[id].role, i + 1, ' data-car="' + id + '"')).join("");
    return '<div class="g-demo" data-g-demo="std">' +
      '<p class="g-demo-title"><b>' + t("guide_demo_title") + "</b> " + t("guide_demo_sub") + "</p>" +
      '<div class="g-train g-demo-train" dir="ltr">' + cars + "</div>" +
      '<button type="button" class="btn soft sm" data-g-demo-toggle>' + t("guide_demo_inv") + "</button>" +
      "</div>";
  }

  function exampleHtml(ex) {
    const sentence = ex.slots.map((s) => s[0]).join(" ");
    return '<div class="g-example">' + trainHtml(ex.slots) +
      '<div class="g-ex-meta">' + audioBtn(sentence) +
      '<span class="g-ex-text"><span class="g-ex-en" dir="ltr">' + esc(ex.en) + "</span>" +
      (ex.lit ? '<span class="g-ex-lit">' + t("guide_literal") + ' <span dir="ltr">' + esc(ex.lit) + "</span></span>" : "") +
      App.ur(ex.ur) + "</span></div></div>";
  }

  function ruleCard(r) {
    return '<article class="card g-rule" id="g-rule-' + esc(r.id) + '">' +
      '<div class="g-rule-head">' + levelChip(r.level) + '<span class="g-rule-nl nl" lang="nl">' + esc(r.nl) + "</span></div>" +
      "<h3>" + localized(r.title) + "</h3>" +
      '<p class="g-rule-body">' + localized(r.body) + "</p>" +
      formulaHtml(r.formula) +
      r.examples.map(exampleHtml).join("") +
      (r.demo ? demoHtml() : "") +
      (r.note ? '<p class="hack-note">' + localized(r.note) + "</p>" : "") +
      "</article>";
  }

  function sentencesSection() {
    return '<section class="g-section" id="g-sentences">' +
      '<div class="card g-intro"><span class="g-num">2</span><div><h2>' + t("guide_sent_title") + "</h2><p>" + t("guide_sent_intro") + "</p></div></div>" +
      '<div class="g-rules">' + data().rules.map(ruleCard).join("") + "</div>" +
      '<section class="card g-quiz" id="g-build-card"><div id="g-build">' + buildStartHtml() + "</div></section>" +
      "</section>";
  }

  function renderPage() {
    const jumps = [["g-sounds", "guide_jump_sounds"], ["g-pairs-card", "guide_jump_pairs"], ["g-sentences", "guide_jump_sentences"], ["g-build-card", "guide_jump_builder"], ["g-grammar", "guide_jump_grammar"]];
    const html = '<div class="page guide-page">' +
      '<div class="page-head"><h1>' + t("guide_title") + '</h1><p class="muted">' + t("guide_sub") + "</p>" +
      '<div class="hacks-facts g-jumps">' + jumps.map((j) => '<a class="chip ghost" href="#/guide" data-guide-jump="' + j[0] + '">' + t(j[1]) + "</a>").join("") + "</div></div>" +
      soundsSection() + sentencesSection() + (App.grammar ? App.grammar.sectionHtml() : "") +
      "</div>";

    function bind(root) {
      root.querySelectorAll("[data-guide-jump]").forEach((a) => {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          const el = document.getElementById(a.getAttribute("data-guide-jump"));
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
      root.querySelectorAll("[data-g-demo-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => toggleDemo(btn.closest(".g-demo"), btn));
      });
      const pm = root.querySelector("#g-pairs");
      if (pm) { P = null; pairsMount = pm; bindPairs(); }
      const bm = root.querySelector("#g-build");
      if (bm) { B = null; buildMount = bm; bindBuild(); }
      if (App.grammar) App.grammar.bind(root);
    }

    return { html, bind };
  }

  // Move the cars with a FLIP animation: the verb stays in slot 2, time jumps to 1, the subject slides to 3.
  function toggleDemo(box, btn) {
    if (!box) return;
    const state = box.getAttribute("data-g-demo") === "std" ? "inv" : "std";
    const train = box.querySelector(".g-demo-train");
    const cars = Array.prototype.slice.call(train.children);
    const first = new Map(cars.map((c) => [c, c.getBoundingClientRect()]));
    DEMO.order[state].forEach((id, i) => {
      const c = train.querySelector('[data-car="' + id + '"]');
      c.querySelector(".g-car-n").textContent = String(i + 1);
      c.querySelector(".g-car-t").textContent = DEMO.cars[id][state];
      train.appendChild(c);
    });
    box.setAttribute("data-g-demo", state);
    btn.textContent = t(state === "std" ? "guide_demo_inv" : "guide_demo_std");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    cars.forEach((c) => {
      const a = first.get(c);
      const b = c.getBoundingClientRect();
      const dx = a.left - b.left;
      const dy = a.top - b.top;
      if (!dx && !dy) return;
      c.style.transition = "none";
      c.style.transform = "translate(" + dx + "px," + dy + "px)";
      requestAnimationFrame(() => requestAnimationFrame(() => {
        c.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1)";
        c.style.transform = "";
      }));
    });
    if (App.fx) App.fx.click();
  }

  // ---------- minimal pairs quiz ----------
  let P = null;
  let pairsMount = null;

  function hasVoice() {
    return !!(App.speech && typeof App.speech.hasDutch === "function" && App.speech.hasDutch());
  }

  function buildPairs(rng, length) {
    const r = rng || Math.random;
    return shuffle(data().pairs, r).slice(0, length || PAIRS_LENGTH).map((p) => ({ sound: p.sound, words: p.words, target: r() < 0.5 ? 0 : 1 }));
  }

  function pairsStartHtml(noVoice) {
    return "<h3>" + t("guide_pairs_title") + "</h3>" +
      '<p class="muted">' + t("guide_pairs_sub", { n: PAIRS_LENGTH }) + "</p>" +
      (noVoice ? '<p class="notice">' + t("guide_pairs_novoice") + "</p>" : "") +
      '<button type="button" class="btn primary" data-gp="start">' + icon("headphones") + " " + t("guide_pairs_start") + "</button>";
  }

  function pairsQuestionHtml() {
    const q = P.items[P.index];
    const answered = P.selected !== null;
    const opts = q.words.map((w, i) => {
      let cls = "option";
      if (answered) {
        cls += " locked";
        if (i === q.target) cls += " correct";
        else if (i === P.selected) cls += " wrong";
      }
      return '<button type="button" class="' + cls + '" data-gp-opt="' + i + '"' + (answered ? " disabled" : "") + ">" +
        '<span class="opt-key">' + (i + 1) + '</span><span class="opt-text"><b class="nl" lang="nl" dir="ltr">' + esc(w.nl) + "</b> " + meaning(w) + "</span></button>";
    }).join("");
    let feedback = "";
    if (answered) {
      const ok = P.selected === q.target;
      const last = P.index === P.items.length - 1;
      feedback = '<div class="feedback ' + (ok ? "ok" : "bad") + '" role="status">' +
        '<div class="fb-title">' + (ok ? icon("check") + " " + t("correct") : icon("x") + " " + t("incorrect")) + "</div>" +
        '<div class="fb-correct">' + t("guide_pairs_heard", { word: '<b class="nl" lang="nl" dir="ltr">' + esc(q.words[q.target].nl) + "</b>" }) +
        ' <span class="chip soft" dir="ltr">' + esc(q.sound) + "</span>" +
        '<span class="g-pair-audio">' + q.words.map((w) => '<span class="nl" lang="nl" dir="ltr">' + esc(w.nl) + "</span>" + audioBtn(w.nl)).join("") + "</span></div>" +
        '<button type="button" class="btn primary" data-gp="next">' + (last ? t("guide_finish") : t("next")) + "</button></div>";
    }
    return '<div class="hq-top"><span class="chip soft">' + t("guide_round_n", { n: P.index + 1, total: P.items.length }) + "</span>" +
      '<span class="chip ghost">' + P.correct + " / " + P.items.length + "</span></div>" +
      '<p class="hq-prompt">' + t("guide_pairs_q") + "</p>" +
      '<div class="g-listen"><button type="button" class="btn soft" data-gp="play">' + icon("speaker") + " " + t("guide_pairs_play") + "</button>" +
      '<button type="button" class="btn ghost sm" data-gp="slow">' + t("guide_pairs_slow") + "</button></div>" +
      '<div class="options">' + opts + "</div>" + feedback;
  }

  function doneHtml(score) {
    return "<h3>" + t("guide_done_title") + "</h3>" +
      '<p class="hq-score">' + t("guide_done", score) + "</p>";
  }

  function renderPairs() {
    if (!pairsMount) return;
    if (!P) pairsMount.innerHTML = pairsStartHtml(false);
    else if (P.done) pairsMount.innerHTML = doneHtml({ correct: P.correct, total: P.items.length, xp: P.xp }) + '<button type="button" class="btn primary" data-gp="start">' + t("practice_again") + "</button>";
    else pairsMount.innerHTML = pairsQuestionHtml();
    bindPairs();
  }

  function bindPairs() {
    if (!pairsMount) return;
    pairsMount.querySelectorAll("[data-gp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const a = btn.getAttribute("data-gp");
        if (a === "start") startPairs();
        else if (a === "play") playTarget(false);
        else if (a === "slow") playTarget(true);
        else if (a === "next") nextPair();
      });
    });
    pairsMount.querySelectorAll("[data-gp-opt]").forEach((btn) => {
      btn.addEventListener("click", () => answerPair(Number(btn.getAttribute("data-gp-opt"))));
    });
  }

  function playTarget(slow) {
    if (!P || P.done || !App.speech) return;
    const q = P.items[P.index];
    App.speech.dutch(q.words[q.target].nl, slow);
  }

  function startPairs(rng) {
    if (!hasVoice()) {
      P = null;
      if (pairsMount) {
        pairsMount.innerHTML = pairsStartHtml(true);
        bindPairs();
      }
      return null;
    }
    P = { items: buildPairs(rng), index: 0, selected: null, correct: 0, xp: 0, done: false };
    if (App.fx) App.fx.click();
    renderPairs();
    playTarget(false);
    return P;
  }

  function answerPair(i) {
    if (!P || P.done || P.selected !== null) return;
    const q = P.items[P.index];
    if (!q.words[i]) return;
    P.selected = i;
    if (i === q.target) {
      P.correct += 1;
      P.xp += XP_PAIR;
      App.store.addXp(XP_PAIR);
      if (App.fx) App.fx.correct();
    } else if (App.fx) {
      App.fx.wrong();
    }
    renderPairs();
  }

  function nextPair() {
    if (!P || P.done || P.selected === null) return;
    if (P.index < P.items.length - 1) {
      P.index += 1;
      P.selected = null;
      renderPairs();
      playTarget(false);
      return;
    }
    P.done = true;
    App.store.logSession({ mode: "pairs", scope: t("guide_title"), correct: P.correct, total: P.items.length, xp: P.xp });
    if (App.fx) App.fx.win();
    renderPairs();
  }

  // ---------- sentence builder ----------
  let B = null;
  let buildMount = null;

  function norm(s) {
    return String(s).toLowerCase().replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim();
  }

  function isCorrectOrder(item, order) {
    const built = norm(order.map((i) => item.chunks[i]).join(" "));
    return [item.chunks.join(" ")].concat(item.alt || []).some((a) => norm(a) === built);
  }

  function buildBuilder(rng, length) {
    const r = rng || Math.random;
    const all = data().builder;
    const picked = shuffle(all.map((_, i) => i), r).slice(0, length || BUILD_LENGTH).sort((a, b) => a - b);
    return picked.map((i) => {
      const item = all[i];
      let pool = item.chunks.map((_, j) => j);
      for (let tries = 0; tries < 12 && isCorrectOrder(item, pool); tries++) pool = shuffle(pool, r);
      return { item, pool, placed: [], result: null };
    });
  }

  function sentenceText(item, order) {
    let s = order.map((i) => item.chunks[i]).join(" ");
    s = s.charAt(0).toUpperCase() + s.slice(1);
    return /[.!?]$/.test(s) ? s : s + ".";
  }

  function sentenceHtml(item, order) {
    const parts = order.map((i, k) => {
      let text = item.chunks[i];
      if (k === 0) text = text.charAt(0).toUpperCase() + text.slice(1);
      return item.verbs.indexOf(i) >= 0 ? '<b class="g-verb">' + esc(text) + "</b>" : esc(text);
    });
    const s = parts.join(" ");
    return '<span class="g-answer-text nl" lang="nl" dir="ltr">' + s + (/[.!?]$/.test(item.chunks[order[order.length - 1]]) ? "" : ".") + "</span>";
  }

  function buildStartHtml() {
    return "<h3>" + t("guide_build_title") + "</h3>" +
      '<p class="muted">' + t("guide_build_sub", { n: BUILD_LENGTH }) + "</p>" +
      '<button type="button" class="btn primary" data-gb="start">' + icon("play") + " " + t("guide_build_start") + "</button>";
  }

  function buildQuestionHtml() {
    const q = B.items[B.index];
    const item = q.item;
    const locked = q.result !== null;
    const slots = item.chunks.map((_, s) => {
      const ci = q.placed[s];
      const verbSlot = item.lock && s === 1;
      const cls = "g-slot" + (verbSlot ? " verb-slot" : "");
      if (ci !== undefined) {
        return '<button type="button" class="' + cls + ' filled" data-gb-remove="' + s + '"' + (locked ? " disabled" : "") + ">" +
          '<span class="g-slot-n">' + (s + 1) + '</span><span class="nl" lang="nl">' + esc(item.chunks[ci]) + "</span></button>";
      }
      return '<span class="' + cls + ' empty"><span class="g-slot-n">' + (s + 1) + "</span>" +
        (verbSlot ? '<span class="g-slot-hint">' + t("guide_build_slot2") + "</span>" : "") + "</span>";
    }).join("");
    const pool = q.pool.filter((ci) => q.placed.indexOf(ci) < 0)
      .map((ci) => '<button type="button" class="g-chunk nl" lang="nl" data-gb-add="' + ci + '">' + esc(item.chunks[ci]) + "</button>").join("");
    let bottom;
    if (!locked) {
      bottom = '<div class="g-build-actions">' +
        '<button type="button" class="btn ghost sm" data-gb="clear"' + (q.placed.length ? "" : " disabled") + ">" + t("guide_build_clear") + "</button>" +
        '<button type="button" class="btn primary" data-gb="check"' + (q.placed.length === item.chunks.length ? "" : " disabled") + ">" + t("check") + "</button></div>";
    } else {
      const order = q.result ? q.placed : item.chunks.map((_, i) => i);
      const last = B.index === B.items.length - 1;
      bottom = '<div class="feedback ' + (q.result ? "ok" : "bad") + '" role="status">' +
        '<div class="fb-title">' + (q.result ? icon("check") + " " + t("correct") : icon("x") + " " + t("incorrect")) + "</div>" +
        '<div class="fb-correct g-answer">' + sentenceHtml(item, order) + audioBtn(sentenceText(item, order)) + "</div>" +
        '<p class="small muted">' + t("guide_rule_" + item.rule) + "</p>" +
        '<button type="button" class="btn primary" data-gb="next">' + (last ? t("guide_finish") : t("next")) + "</button></div>";
    }
    return '<div class="hq-top"><span class="g-top-left"><span class="chip soft">' + t("guide_round_n", { n: B.index + 1, total: B.items.length }) + "</span>" +
      levelChip(item.level) + '</span><span class="chip ghost">' + B.correct + " / " + B.items.length + "</span></div>" +
      '<p class="hq-prompt">' + t("guide_build_q") + "</p>" +
      '<p class="g-build-mean"><span dir="ltr">' + esc(item.en) + "</span>" + App.ur(item.ur) + "</p>" +
      '<div class="g-slots" dir="ltr">' + slots + "</div>" +
      (locked ? "" : '<div class="g-pool" dir="ltr">' + pool + "</div>") +
      bottom;
  }

  function renderBuild() {
    if (!buildMount) return;
    if (!B) buildMount.innerHTML = buildStartHtml();
    else if (B.done) buildMount.innerHTML = doneHtml({ correct: B.correct, total: B.items.length, xp: B.xp }) + '<button type="button" class="btn primary" data-gb="start">' + t("practice_again") + "</button>";
    else buildMount.innerHTML = buildQuestionHtml();
    bindBuild();
  }

  function bindBuild() {
    if (!buildMount) return;
    buildMount.querySelectorAll("[data-gb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const a = btn.getAttribute("data-gb");
        if (a === "start") startBuild();
        else if (a === "clear") clearBuild();
        else if (a === "check") checkBuild();
        else if (a === "next") nextBuild();
      });
    });
    buildMount.querySelectorAll("[data-gb-add]").forEach((btn) => {
      btn.addEventListener("click", () => addChunk(Number(btn.getAttribute("data-gb-add"))));
    });
    buildMount.querySelectorAll("[data-gb-remove]").forEach((btn) => {
      btn.addEventListener("click", () => removeSlot(Number(btn.getAttribute("data-gb-remove"))));
    });
  }

  function current() {
    return B && !B.done ? B.items[B.index] : null;
  }

  function startBuild(rng) {
    B = { items: buildBuilder(rng), index: 0, correct: 0, xp: 0, done: false };
    if (App.fx) App.fx.click();
    renderBuild();
    return B;
  }

  function addChunk(ci) {
    const q = current();
    if (!q || q.result !== null || q.placed.indexOf(ci) >= 0 || !q.item.chunks[ci]) return;
    q.placed.push(ci);
    renderBuild();
  }

  function removeSlot(s) {
    const q = current();
    if (!q || q.result !== null || s < 0 || s >= q.placed.length) return;
    q.placed.splice(s, 1);
    renderBuild();
  }

  function clearBuild() {
    const q = current();
    if (!q || q.result !== null) return;
    q.placed = [];
    renderBuild();
  }

  function checkBuild() {
    const q = current();
    if (!q || q.result !== null || q.placed.length !== q.item.chunks.length) return;
    q.result = isCorrectOrder(q.item, q.placed);
    if (q.result) {
      B.correct += 1;
      B.xp += XP_BUILD;
      App.store.addXp(XP_BUILD);
      if (App.fx) App.fx.correct();
    } else if (App.fx) {
      App.fx.wrong();
    }
    renderBuild();
  }

  function nextBuild() {
    const q = current();
    if (!q || q.result === null) return;
    if (B.index < B.items.length - 1) {
      B.index += 1;
    } else {
      B.done = true;
      App.store.logSession({ mode: "builder", scope: t("guide_title"), correct: B.correct, total: B.items.length, xp: B.xp });
      if (App.fx) App.fx.win();
    }
    renderBuild();
  }

  App.guide = {
    renderPage,
    data,
    markSpelling,
    buildPairs,
    buildBuilder,
    isCorrectOrder,
    sentenceText,
    pairs: {
      mount(el) { pairsMount = el; P = null; renderPairs(); },
      start: startPairs,
      answer: answerPair,
      next: nextPair,
      play: playTarget,
      state: () => P
    },
    builder: {
      mount(el) { buildMount = el; B = null; renderBuild(); },
      start: startBuild,
      add: addChunk,
      remove: removeSlot,
      clear: clearBuild,
      check: checkBuild,
      next: nextBuild,
      state: () => B
    },
    PAIRS_LENGTH,
    BUILD_LENGTH,
    XP_PAIR,
    XP_BUILD
  };
})();

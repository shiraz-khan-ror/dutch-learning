#!/usr/bin/env node
// Offline tests for the exam prep page, KNM bank, store progress and quiz engine.
// Run: node test/exam.test.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const dir = path.join(__dirname, "..", "js");

function makeEnv(saved, opts) {
  const storage = new Map();
  if (saved) storage.set("taalmaatje.v1", JSON.stringify(saved));
  const docHandlers = {};
  const sandbox = {
    console,
    document: {
      addEventListener: (type, fn) => { docHandlers[type] = fn; },
      removeEventListener: (type, fn) => { if (docHandlers[type] === fn) delete docHandlers[type]; }
    },
    window: {
      confirm: () => true,
      localStorage: {
        getItem: (k) => (storage.has(k) ? storage.get(k) : null),
        setItem: (k, v) => storage.set(k, String(v)),
        removeItem: (k) => storage.delete(k)
      }
    }
  };
  sandbox.window.window = sandbox.window;
  vm.createContext(sandbox);
  const files = ["data-a0.js", "data-a1.js", "data-a2.js", "data-b1.js", "i18n.js", "store.js", "questions.js", "exam-knm.js", "exam.js"];
  for (const file of files) {
    vm.runInContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox, { filename: file });
  }
  const App = sandbox.window.App;
  App.speech = { stop() {}, dutch() {}, hasDutch: () => true };
  App.fx = { click() {}, correct() {}, wrong() {}, win() {} };
  App.icons = { exam: "E", arrowRight: "R", play: "P", star: "S", x: "X", check: "C", speaker: "A" };
  return Object.assign(App, { __win: sandbox.window, __doc: docHandlers });
}

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("  ok  " + name);
  } catch (err) {
    console.error("FAIL  " + name);
    console.error(err && err.stack ? err.stack : err);
    process.exitCode = 1;
  }
}

function makeFakeRoot() {
  const root = {
    innerHTML: "",
    clicks: {},
    querySelector(sel) {
      const m = /\[data-action='([a-z-]+)'\]/.exec(sel);
      if (!m) return null;
      const action = m[1];
      if (!root.innerHTML.includes('data-action="' + action + '"')) return null;
      return { addEventListener: (ev, fn) => { root.clicks[action] = fn; } };
    },
    querySelectorAll(sel) {
      if (sel.includes("option")) {
        const out = [];
        const re = /data-action="option" data-index="(\d+)"/g;
        let m;
        while ((m = re.exec(root.innerHTML))) {
          const idx = m[1];
          out.push({
            dataset: { index: idx },
            addEventListener: (ev, fn) => { root.clicks["option:" + idx] = fn; }
          });
        }
        return out;
      }
      if (sel.includes("exit") && sel.includes("back-exam")) {
        const out = [];
        ["exit", "back-exam"].forEach((action) => {
          if (root.innerHTML.includes('data-action="' + action + '"')) {
            out.push({ addEventListener: (ev, fn) => { root.clicks[action] = fn; } });
          }
        });
        return out;
      }
      return [];
    }
  };
  return root;
}

console.log("KNM bank");

test("KNM bank has 8 themes and 96 valid questions (12 per theme)", () => {
  const { exam, __win } = makeEnv();
  const data = __win.EXAM_KNM;
  assert.strictEqual(data.themes.length, 8);
  assert.strictEqual(exam.themes().length, 8);
  assert.strictEqual(exam.bank().length, 96);
  const themeIds = new Set(data.themes.map((th) => th.id));
  assert.strictEqual(themeIds.size, 8);
  for (const th of data.themes) {
    assert.ok(th.emoji && th.en && th.ur, "theme text " + th.id);
  }
  const ids = new Set();
  const per = {};
  for (const q of data.questions) {
    assert.ok(!ids.has(q.id), "duplicate id " + q.id);
    ids.add(q.id);
    assert.ok(themeIds.has(q.theme), "unknown theme " + q.theme);
    per[q.theme] = (per[q.theme] || 0) + 1;
    assert.ok(q.q && q.en && q.ur, "question text " + q.id);
    assert.ok(q.explain && q.explain.nl && q.explain.en && q.explain.ur, "explain " + q.id);
    assert.strictEqual(q.options.length, 4, "options " + q.id);
    assert.strictEqual(q.options.filter((o) => o.correct).length, 1, "one correct " + q.id);
    for (const o of q.options) {
      assert.ok(o.nl && o.en && o.ur, "option text " + q.id);
    }
  }
  for (const id of themeIds) assert.strictEqual(per[id], 12, "12 questions for " + id);
});

console.log("KNM question selection");

test("buildQuestions returns 10 unique mixed questions, all theme questions per theme and is deterministic", () => {
  const { exam } = makeEnv();
  const a = exam.buildQuestions(null, seeded(42));
  assert.strictEqual(a.length, 10);
  assert.strictEqual(new Set(a.map((q) => q.id)).size, 10);
  const b = exam.buildQuestions(null, seeded(42));
  assert.deepStrictEqual(a.map((q) => q.id), b.map((q) => q.id));

  for (const th of exam.themes()) {
    const qs = exam.buildQuestions(th.id, seeded(9));
    assert.strictEqual(qs.length, 12, "theme " + th.id);
    assert.ok(qs.every((q) => q.theme === th.id));
    assert.strictEqual(new Set(qs.map((q) => q.id)).size, 12);
  }
  assert.strictEqual(exam.bank().length, 96, "bank is not mutated");
});

test("buildMock returns 40 unique questions, 5 per theme, deterministic and shuffled", () => {
  const { exam } = makeEnv();
  const mock = exam.buildMock(seeded(7));
  assert.strictEqual(mock.length, 40);
  assert.strictEqual(new Set(mock.map((q) => q.id)).size, 40);
  const per = {};
  mock.forEach((q) => { per[q.theme] = (per[q.theme] || 0) + 1; });
  for (const th of exam.themes()) assert.strictEqual(per[th.id], 5, "5 mock questions for " + th.id);
  const again = exam.buildMock(seeded(7));
  assert.deepStrictEqual(mock.map((q) => q.id), again.map((q) => q.id));
  const other = exam.buildMock(seeded(8));
  assert.notDeepStrictEqual(mock.map((q) => q.id), other.map((q) => q.id));
});

console.log("KNM progress in store");

test("knm progress records answers, computes stats and theme breakdown", () => {
  const { store, exam } = makeEnv();
  let st = exam.stats();
  assert.deepStrictEqual(JSON.parse(JSON.stringify(st)), { seen: 0, mastered: 0, weak: 0, total: 96, attempts: 0, correct: 0, pct: 0 });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(exam.themeStats("werk"))), { done: 0, total: 12, mastered: 0, weak: 0 });

  store.recordKnm("knm-werk-1", true);
  store.recordKnm("knm-werk-2", false);
  store.recordKnm("knm-werk-2", true);
  store.recordKnm("knm-werk-3", true);
  store.recordKnm("knm-werk-3", false);
  st = exam.stats();
  assert.strictEqual(st.seen, 3);
  assert.strictEqual(st.attempts, 5);
  assert.strictEqual(st.correct, 3);
  assert.strictEqual(st.pct, 60);
  assert.strictEqual(st.mastered, 2, "last answer right counts as mastered");
  assert.strictEqual(st.weak, 1, "last answer wrong counts as weak");
  assert.deepStrictEqual(JSON.parse(JSON.stringify(exam.themeStats("werk"))), { done: 3, total: 12, mastered: 2, weak: 1 });
  assert.strictEqual(store.knmProgress()["knm-werk-1"].seen, 1);
  assert.strictEqual(store.knmProgress()["knm-werk-1"].lastOk, true);
  assert.strictEqual(store.knmProgress()["knm-werk-2"].correct, 1);
  assert.strictEqual(store.knmProgress()["knm-werk-3"].lastOk, false);
  assert.ok(store.knmProgress()["knm-werk-1"].last > 0);
});

test("legacy knm progress without lastOk still resolves mastered and weak", () => {
  const saved = {
    knm: {
      "knm-werk-1": { seen: 2, correct: 2, last: 5 },
      "knm-werk-2": { seen: 2, correct: 1, last: 5 },
      "knm-werk-3": { seen: 1, correct: 0, last: 5 }
    }
  };
  const { exam, store } = makeEnv(saved);
  const st = exam.stats();
  assert.strictEqual(st.seen, 3);
  assert.strictEqual(st.mastered, 1);
  assert.strictEqual(st.weak, 2);
  store.recordKnm("knm-werk-2", true);
  assert.strictEqual(store.knmProgress()["knm-werk-2"].lastOk, true);
  assert.strictEqual(exam.stats().mastered, 2);
});

test("knm progress persists across reloads and is cleared on reset", () => {
  const first = makeEnv();
  first.store.setUiLang("ur");
  first.store.recordKnm("knm-zorg-1", true);
  const raw = JSON.parse(first.__win.localStorage.getItem("taalmaatje.v1"));
  assert.strictEqual(raw.knm["knm-zorg-1"].correct, 1);

  const second = makeEnv(raw);
  assert.strictEqual(second.store.knmProgress()["knm-zorg-1"].seen, 1);
  assert.strictEqual(second.exam.stats().seen, 1);
  assert.strictEqual(second.store.uiLang(), "ur");

  second.store.resetProgress();
  assert.strictEqual(second.store.uiLang(), "ur", "language kept on reset");
  assert.strictEqual(second.exam.stats().seen, 0);
  assert.strictEqual(Object.keys(second.store.knmProgress()).length, 0);
});

console.log("i18n");

test("i18n dictionaries stay in sync and exam strings exist in EN and UR", () => {
  const { i18n } = makeEnv();
  const en = Object.keys(i18n.en).sort();
  const ur = Object.keys(i18n.ur).sort();
  assert.deepStrictEqual(ur, en, "EN and UR keys match");
  const keys = [
    "nav_exam", "home_exam_title", "home_exam_desc", "home_exam_cta", "exam_title", "exam_sub",
    "exam_intro", "exam_disclaimer", "exam_parts_title", "exam_lezen", "exam_luisteren", "exam_spreken",
    "exam_schrijven", "exam_knm", "exam_extras", "exam_knm_title", "exam_knm_quiz_title",
    "exam_start_knm", "exam_knm_stats", "exam_knm_themes", "exam_knm_theme_practised",
    "exam_knm_theme_practise", "exam_tips_title", "exam_tip_1", "exam_tip_2", "exam_tip_3", "exam_tip_4",
    "exam_tip_5", "exam_official", "knm_prompt", "knm_explanation", "knm_review", "knm_back_exam",
    "knm_result_title", "session_knm", "knm_mock_title", "knm_mock_desc", "knm_review_title",
    "exam_knm_review_desc", "exam_start_mock", "exam_start_review", "exam_knm_mastered_n",
    "exam_knm_theme_meta", "knm_mock_short", "knm_review_short", "knm_skip", "knm_skipped",
    "knm_time_left", "knm_mock_result_title", "knm_mock_pass", "knm_mock_fail", "knm_mock_time_up",
    "knm_mock_score", "knm_mock_badge_pass", "knm_mock_badge_fail", "knm_review_empty"
  ];
  for (const k of keys) {
    assert.ok(typeof i18n.en[k] === "string" && i18n.en[k].length > 0, "EN " + k);
    assert.ok(typeof i18n.ur[k] === "string" && i18n.ur[k].length > 0, "UR " + k);
  }
  const placeholders = (s) => (s.match(/\{[a-z_]+\}/g) || []).sort().join(",");
  for (const k of Object.keys(i18n.en)) {
    assert.strictEqual(placeholders(i18n.ur[k]), placeholders(i18n.en[k]), "placeholders " + k);
  }
});

console.log("exam page");

test("renderPage shows all exam parts, A2 practice links, KNM themes and official links", () => {
  const { exam, store } = makeEnv();
  store.recordKnm("knm-werk-1", true);
  const page = exam.renderPage({ onStartKnm() {} });
  const html = page.html;
  assert.ok(typeof page.bind === "function");
  for (const mode of ["quiz", "listening", "flashcards", "typing"]) {
    assert.ok(html.includes("mode=" + mode + "&scope=level:A2"), "A2 practice link for " + mode);
  }
  assert.ok(html.includes("https://www.inburgeren.nl"));
  assert.ok(html.includes("https://www.ind.nl"));
  assert.ok(html.includes("1 of 96"), "stats show practised count");
  assert.ok(html.includes("100% correct"));
  assert.ok(html.includes("1 mastered"));
  const themeButtons = html.match(/class="knm-theme"/g) || [];
  assert.strictEqual(themeButtons.length, 8);
  const startButtons = html.match(/data-exam-start/g) || [];
  assert.strictEqual(startButtons.length, 12, "2 quiz buttons + mock + review + 8 theme tiles");
  assert.ok(html.includes('data-exam-start="werk"'));
  assert.ok(html.includes('data-exam-start="mock"'));
  assert.ok(html.includes('data-exam-start="review"'));
  const tipItems = html.match(/<li>/g) || [];
  assert.strictEqual(tipItems.length, 5, "tips list present");
});

test("renderPage switches to Urdu", () => {
  const { exam, store } = makeEnv();
  store.setUiLang("ur");
  const html = exam.renderPage({ onStartKnm() {} }).html;
  assert.ok(html.includes('dir="rtl"'));
  assert.ok(html.includes(exam.themes()[0].ur));
  const enHtml = (() => {
    store.setUiLang("en");
    return exam.renderPage({}).html;
  })();
  assert.ok(enHtml.includes("Exam preparation"));
});

test("exam page bind starts KNM with the clicked config (quiz, mock, review, theme)", () => {
  const { exam } = makeEnv();
  const called = [];
  const page = exam.renderPage({ onStartKnm: (cfg) => called.push(cfg) });
  const attrs = [];
  const re = /<button[^>]*data-exam-start="([^"]*)"[^>]*>/g;
  let m;
  while ((m = re.exec(page.html))) attrs.push(m[1]);
  const els = attrs.map((attr) => ({ getAttribute: () => attr }));
  const root = {
    querySelectorAll: (sel) => {
      assert.strictEqual(sel, "[data-exam-start]");
      return els.map((el) => ({
        getAttribute: el.getAttribute,
        addEventListener: (ev, fn) => { el._click = fn; }
      }));
    }
  };
  page.bind(root);
  els.forEach((el) => el._click());
  assert.strictEqual(called.length, 12);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(called[0])), {}, "first quiz button starts mixed quiz");
  assert.ok(called.some((c) => c.mode === "mock"));
  assert.ok(called.some((c) => c.mode === "review"));
  assert.strictEqual(called.filter((c) => c.themeId === "werk").length, 1);
  assert.ok(called.some((c) => c.themeId === "onderwijs"));
});

console.log("KNM quiz engine");

test("KNM engine plays a full themed quiz, records progress, XP and results", () => {
  const { exam, store, __doc } = makeEnv();
  const root = makeFakeRoot();
  let exited = 0;
  const S = exam.start({ themeId: "werk", rng: () => 0.5 }, root, { onExit: () => { exited++; } });
  assert.strictEqual(S.questions.length, 12);
  assert.ok(root.innerHTML.includes('data-mode="knm"'));
  assert.ok(root.innerHTML.includes("knm-option"));
  assert.ok(root.innerHTML.includes("0 / 12"));

  const q0 = S.questions[0];
  const correctIdx = q0.options.findIndex((o) => o.correct);
  root.clicks["option:" + correctIdx]();
  assert.strictEqual(S.answered, 1);
  assert.strictEqual(S.correct, 1);
  assert.strictEqual(S.xp, 10);
  assert.strictEqual(store.totalXp(), 10);
  assert.strictEqual(store.knmProgress()[q0.id].correct, 1);
  assert.ok(root.innerHTML.includes("feedback ok"));
  assert.ok(root.innerHTML.includes("example-box"));
  assert.ok(root.innerHTML.includes(q0.explain.ur), "trilingual explanation shown");

  // Wrong answer on question 2, then advance with keyboard.
  __doc.keydown({ key: "Enter", preventDefault() {} });
  assert.strictEqual(S.index, 1);
  const q1 = S.questions[1];
  const wrongIdx = q1.options.findIndex((o) => !o.correct);
  root.clicks["option:" + wrongIdx]();
  assert.strictEqual(S.correct, 1);
  assert.strictEqual(S.answered, 2);
  assert.strictEqual(S.xp, 10);
  assert.ok(root.innerHTML.includes("feedback bad"));
  assert.strictEqual(store.knmProgress()[q1.id].seen, 1);
  assert.strictEqual(store.knmProgress()[q1.id].correct, 0);

  // Answer the remaining ten right via keyboard shortcuts (1-4).
  __doc.keydown({ key: "Enter", preventDefault() {} });
  for (let i = 2; i < 12; i++) {
    const q = S.questions[i];
    const idx = q.options.findIndex((o) => o.correct);
    __doc.keydown({ key: String(idx + 1), preventDefault() {} });
    assert.strictEqual(S.selected, idx);
    if (i < 11) __doc.keydown({ key: "Enter", preventDefault() {} });
  }
  __doc.keydown({ key: "Enter", preventDefault() {} });
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 11);
  assert.strictEqual(S.xp, 110);
  assert.ok(root.innerHTML.includes("KNM quiz complete!"));
  assert.ok(root.innerHTML.includes("92%"));
  assert.ok(root.innerHTML.includes("knm-review-item"), "wrong question listed for review");
  assert.ok(root.innerHTML.includes(q1.options.find((o) => o.correct).nl));
  assert.strictEqual(store.sessions().length, 1);
  assert.strictEqual(store.sessions()[0].mode, "knm");
  assert.strictEqual(store.sessions()[0].scope, "KNM · Work & income");
  assert.strictEqual(store.sessions()[0].correct, 11);
  assert.strictEqual(store.sessions()[0].total, 12);
  assert.strictEqual(store.sessions()[0].xp, 110);

  // "Practise again" restarts the same themed quiz (12 questions, fresh state).
  root.clicks.again();
  assert.ok(root.innerHTML.includes("0 / 12"));
  assert.ok(root.innerHTML.includes("knm-option"));
  assert.ok(!root.innerHTML.includes("result-card"));

  // Finish the restarted quiz, then "Back to exam prep" exits the overlay session.
  for (let i = 0; i < 12; i++) {
    const q = S.questions[i];
    const idx = q.options.findIndex((o) => o.correct);
    __doc.keydown({ key: String(idx + 1), preventDefault() {} });
    if (i < 11) __doc.keydown({ key: "Enter", preventDefault() {} });
  }
  __doc.keydown({ key: "Enter", preventDefault() {} });
  assert.ok(root.innerHTML.includes("KNM quiz complete!"));
  assert.ok(root.innerHTML.includes("100%"));
  assert.strictEqual(store.sessions().length, 2);
  root.clicks["back-exam"]();
  assert.strictEqual(exited, 1);
  assert.strictEqual(__doc.keydown, undefined, "key listener removed on exit");
});

test("KNM engine: Escape asks to confirm only after an answer", () => {
  const env = makeEnv();
  const __doc = env.__doc;
  const root = makeFakeRoot();
  let exited = 0;
  let confirms = 0;
  env.exam.start({ themeId: null, rng: seeded(1) }, root, { onExit: () => { exited++; } });
  env.__win.confirm = () => { confirms++; return false; };
  // First press with 0 answers exits immediately without confirm.
  __doc.keydown({ key: "Escape", preventDefault() {} });
  assert.strictEqual(exited, 1);
  assert.strictEqual(confirms, 0);

  // Fresh session: answer one question, then Escape -> confirm decides.
  const root2 = makeFakeRoot();
  let exited2 = 0;
  let confirms2 = 0;
  const S2 = env.exam.start({ themeId: "zorg", rng: seeded(2) }, root2, { onExit: () => { exited2++; } });
  env.__win.confirm = () => { confirms2++; return false; };
  __doc.keydown({ key: "1", preventDefault() {} });
  assert.ok(S2.selected !== null);
  __doc.keydown({ key: "Escape", preventDefault() {} });
  assert.strictEqual(confirms2, 1);
  assert.strictEqual(exited2, 0, "cancelled confirm keeps the session");
  env.__win.confirm = () => { confirms2++; return true; };
  __doc.keydown({ key: "Escape", preventDefault() {} });
  assert.strictEqual(confirms2, 2);
  assert.strictEqual(exited2, 1);
});

test("KNM engine: full mixed quiz uses 10 questions and results with perfect score", () => {
  const { store, exam, __doc } = makeEnv();
  const root = makeFakeRoot();
  const S = exam.start({ themeId: null, rng: seeded(11) }, root, { onExit() {} });
  assert.strictEqual(S.questions.length, 10);
  assert.ok(root.innerHTML.includes("0 / 10"));
  for (let i = 0; i < 10; i++) {
    const q = S.questions[i];
    const idx = q.options.findIndex((o) => o.correct);
    __doc.keydown({ key: String(idx + 1), preventDefault() {} });
    if (i < 9) __doc.keydown({ key: "Enter", preventDefault() {} });
  }
  __doc.keydown({ key: "Enter", preventDefault() {} });
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 10);
  assert.strictEqual(S.xp, 100);
  assert.ok(root.innerHTML.includes("100%"));
  assert.ok(root.innerHTML.includes("Every answer was correct!"), "no wrong review");
  assert.strictEqual(exam.stats().seen, 10);
  assert.strictEqual(exam.stats().pct, 100);
  assert.strictEqual(store.totalXp(), 100);
});

console.log("Exam store helpers & new KNM modes");

test("store: skill progress, checklist and explicit words scope", () => {
  const { store, __win } = makeEnv();
  assert.deepStrictEqual(JSON.parse(JSON.stringify(store.skillProgress())), {});
  store.recordSkill("lezen", { correct: 3, total: 4, items: ["lz-1", "lz-2"] });
  store.recordSkill("lezen", { correct: 2, total: 2, items: ["lz-3", "lz-2"] });
  const lp = store.skillProgress().lezen;
  assert.strictEqual(lp.sessions, 2);
  assert.strictEqual(lp.correct, 5);
  assert.strictEqual(lp.total, 6);
  assert.deepStrictEqual(Object.keys(lp.items).sort(), ["lz-1", "lz-2", "lz-3"]);

  assert.deepStrictEqual(JSON.parse(JSON.stringify(store.checklist())), {});
  assert.strictEqual(store.toggleChecklist("digid"), true);
  assert.strictEqual(store.checklist().digid, true);
  assert.strictEqual(store.toggleChecklist("digid"), false);
  assert.strictEqual(store.checklist().digid, undefined);

  // Persistence + reset.
  store.toggleChecklist("inschrijven");
  store.setUiLang("ur");
  const raw = JSON.parse(__win.localStorage.getItem("taalmaatje.v1"));
  assert.strictEqual(raw.examSkills.lezen.correct, 5);
  assert.strictEqual(raw.checklist.inschrijven, true);
  const second = makeEnv(raw);
  assert.strictEqual(second.store.skillProgress().lezen.sessions, 2);
  assert.strictEqual(second.store.checklist().inschrijven, true);
  second.store.resetProgress();
  assert.deepStrictEqual(JSON.parse(JSON.stringify(second.store.skillProgress())), {});
  assert.deepStrictEqual(JSON.parse(JSON.stringify(second.store.checklist())), {});
  assert.strictEqual(second.store.uiLang(), "ur", "language kept on reset");

  // Explicit words scope returns only the given word ids.
  const ids = ["a0-greetings-0", "a0-greetings-1", "a1-verbs-0"];
  const picked = store.pickWords({ type: "words", words: ids.concat(["nope"]) }, 10);
  assert.deepStrictEqual(Array.from(picked).sort(), ids.slice().sort());
  assert.strictEqual(store.pickWords({ type: "words", words: ids }, 2).length, 2);
  assert.strictEqual(store.pickWords({ type: "words", words: ["nope"] }, 5).length, 0);
});

test("KNM engine: weak-question review session and empty state", () => {
  const { exam, store, __doc } = makeEnv();
  store.recordKnm("knm-werk-1", true);
  store.recordKnm("knm-werk-2", false);
  store.recordKnm("knm-zorg-3", false);
  store.recordKnm("knm-zorg-3", true);
  store.recordKnm("knm-zorg-4", true);
  store.recordKnm("knm-zorg-4", false);
  const weak = exam.weakQuestions(seeded(3));
  assert.deepStrictEqual(Array.from(weak, (q) => q.id).sort(), ["knm-werk-2", "knm-zorg-4"]);

  const root = makeFakeRoot();
  const S = exam.start({ mode: "review", rng: seeded(3) }, root, { onExit() {} });
  assert.strictEqual(S.mode, "review");
  assert.strictEqual(S.empty, false);
  assert.strictEqual(S.questions.length, 2);
  assert.ok(root.innerHTML.includes("0 / 2"));
  assert.ok(root.innerHTML.includes("Review"));
  for (let i = 0; i < 2; i++) {
    const q = S.questions[i];
    root.clicks["option:" + q.options.findIndex((o) => o.correct)]();
    root.clicks.next();
  }
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 2);
  assert.strictEqual(S.xp, 20);
  assert.strictEqual(store.sessions()[0].scope, "KNM review");
  assert.strictEqual(store.sessions()[0].total, 2);
  assert.strictEqual(exam.weakQuestions().length, 0, "all weak questions fixed");

  const root2 = makeFakeRoot();
  const S2 = exam.start({ mode: "review" }, root2, { onExit() {} });
  assert.strictEqual(S2.empty, true);
  assert.ok(root2.innerHTML.includes("No weak questions right now"));
  assert.ok(root2.innerHTML.includes('data-action="quiz-start"'));
  root2.clicks["quiz-start"]();
  assert.ok(root2.innerHTML.includes("0 / 10"), "empty review offers a fresh quiz");
  assert.ok(!root2.innerHTML.includes("No weak questions right now"));
  __doc.keydown({ key: "Escape", preventDefault() {} });
});

test("KNM engine: mock exam — 40 questions, timer, skip, timeout and target", () => {
  const env = makeEnv();
  const timers = [];
  let cleared = 0;
  env.__win.setInterval = (fn, ms) => { timers.push({ fn, ms }); return 77; };
  env.__win.clearInterval = (id) => { if (id === 77) cleared++; };
  const root = makeFakeRoot();
  const S = env.exam.start({ mode: "mock", rng: seeded(21) }, root, { onExit() {} });
  assert.strictEqual(S.mode, "mock");
  assert.strictEqual(S.questions.length, 40);
  assert.strictEqual(S.timeLeft, 45 * 60);
  assert.strictEqual(timers.length, 1);
  assert.strictEqual(timers[0].ms, 1000);
  assert.ok(root.innerHTML.includes("knm-timer"));
  assert.ok(root.innerHTML.includes("45:00"));
  assert.ok(root.innerHTML.includes("0 / 40"));
  assert.ok(root.innerHTML.includes('data-action="skip"'));

  // Answer all 40 correctly.
  for (let i = 0; i < 40; i++) {
    const q = S.questions[i];
    root.clicks["option:" + q.options.findIndex((o) => o.correct)]();
    root.clicks.next();
  }
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 40);
  assert.strictEqual(S.xp, 400);
  assert.strictEqual(cleared, 1, "timer cleared on finish");
  assert.ok(root.innerHTML.includes("Mock exam complete!"));
  assert.ok(root.innerHTML.includes("Score: 40 / 40 · target 26"));
  assert.ok(root.innerHTML.includes("Target reached"));
  assert.ok(root.innerHTML.includes("100%"));
  assert.strictEqual(env.store.sessions()[0].scope, "KNM mock exam");
  assert.strictEqual(env.store.sessions()[0].total, 40);
  assert.strictEqual(env.store.sessions()[0].correct, 40);
  env.exam.stop();

  // Second mock: wrong answer, skip, then timeout with unanswered questions.
  const env2 = makeEnv();
  const timers2 = [];
  let cleared2 = 0;
  env2.__win.setInterval = (fn, ms) => { timers2.push({ fn, ms }); return 88; };
  env2.__win.clearInterval = (id) => { if (id === 88) cleared2++; };
  const root2 = makeFakeRoot();
  const S2 = env2.exam.start({ mode: "mock", rng: seeded(5) }, root2, { onExit() {} });
  const q0 = S2.questions[0];
  root2.clicks["option:" + q0.options.findIndex((o) => !o.correct)]();
  root2.clicks.next();
  assert.strictEqual(S2.answered, 1);
  assert.strictEqual(S2.correct, 0);
  root2.clicks.skip();
  assert.strictEqual(S2.skipped, 1);
  assert.strictEqual(S2.index, 2);
  assert.strictEqual(S2.results.length, 2);
  assert.strictEqual(env2.store.knmProgress()[S2.questions[1].id].lastOk, false, "skipped counts as wrong");
  // Keyboard cannot select after skip? We are on question 3 now; let time run out.
  S2.timeLeft = 2;
  timers2[0].fn();
  assert.strictEqual(S2.timeLeft, 1);
  assert.strictEqual(S2.done, false);
  timers2[0].fn();
  assert.strictEqual(S2.timeLeft, 0);
  assert.strictEqual(S2.done, true);
  assert.strictEqual(S2.timedOut, true);
  assert.strictEqual(S2.skipped, 39, "1 skipped + 38 unanswered");
  assert.strictEqual(S2.results.length, 40);
  assert.strictEqual(cleared2, 1);
  assert.ok(root2.innerHTML.includes("Time is up!"));
  assert.ok(root2.innerHTML.includes("Mock exam complete!"));
  assert.ok(root2.innerHTML.includes("Below target"));
  assert.ok(root2.innerHTML.includes("Skipped"));
  assert.ok(root2.innerHTML.includes("0%"));
  assert.ok(root2.innerHTML.includes("knm-review-item"));
  assert.strictEqual(env2.store.sessions()[0].correct, 0);
  assert.strictEqual(env2.store.sessions()[0].total, 40);
  assert.strictEqual(env2.exam.weakQuestions().length, 40, "all 40 mock questions are now weak");
  env2.exam.stop();
});

console.log("\n" + passed + " tests passed");

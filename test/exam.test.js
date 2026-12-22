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

test("KNM bank has 8 themes and 32 valid questions (4 per theme)", () => {
  const { exam, __win } = makeEnv();
  const data = __win.EXAM_KNM;
  assert.strictEqual(data.themes.length, 8);
  assert.strictEqual(exam.themes().length, 8);
  assert.strictEqual(exam.bank().length, 32);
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
  for (const id of themeIds) assert.strictEqual(per[id], 4, "4 questions for " + id);
});

console.log("KNM question selection");

test("buildQuestions returns 10 unique questions, filters by theme and is deterministic", () => {
  const { exam } = makeEnv();
  const a = exam.buildQuestions(null, seeded(42));
  assert.strictEqual(a.length, 10);
  assert.strictEqual(new Set(a.map((q) => q.id)).size, 10);
  const b = exam.buildQuestions(null, seeded(42));
  assert.deepStrictEqual(a.map((q) => q.id), b.map((q) => q.id));

  for (const th of exam.themes()) {
    const qs = exam.buildQuestions(th.id, seeded(9));
    assert.strictEqual(qs.length, 4, "theme " + th.id);
    assert.ok(qs.every((q) => q.theme === th.id));
    assert.strictEqual(new Set(qs.map((q) => q.id)).size, 4);
  }
  assert.strictEqual(exam.bank().length, 32, "bank is not mutated");
});

console.log("KNM progress in store");

test("knm progress records answers, computes stats and theme breakdown", () => {
  const { store, exam } = makeEnv();
  let st = exam.stats();
  assert.deepStrictEqual(JSON.parse(JSON.stringify(st)), { seen: 0, total: 32, attempts: 0, correct: 0, pct: 0 });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(exam.themeStats("werk"))), { done: 0, total: 4 });

  store.recordKnm("knm-werk-1", true);
  store.recordKnm("knm-werk-2", false);
  store.recordKnm("knm-werk-2", true);
  st = exam.stats();
  assert.strictEqual(st.seen, 2);
  assert.strictEqual(st.attempts, 3);
  assert.strictEqual(st.correct, 2);
  assert.strictEqual(st.pct, 67);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(exam.themeStats("werk"))), { done: 2, total: 4 });
  assert.strictEqual(store.knmProgress()["knm-werk-1"].seen, 1);
  assert.strictEqual(store.knmProgress()["knm-werk-2"].correct, 1);
  assert.ok(store.knmProgress()["knm-werk-1"].last > 0);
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
    "knm_result_title", "session_knm"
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
  assert.ok(html.includes("1 of 32"), "stats show practised count");
  assert.ok(html.includes("100% correct"));
  const themeButtons = html.match(/class="knm-theme"/g) || [];
  assert.strictEqual(themeButtons.length, 8);
  const startButtons = html.match(/data-exam-start/g) || [];
  assert.strictEqual(startButtons.length, 10, "2 quiz buttons + 8 theme tiles");
  assert.ok(html.includes('data-exam-start="werk"'));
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

test("exam page bind starts KNM with the clicked theme or null", () => {
  const { exam } = makeEnv();
  const called = [];
  const page = exam.renderPage({ onStartKnm: (id) => called.push(id) });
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
  assert.strictEqual(called.length, 10);
  assert.strictEqual(called[0], null);
  assert.ok(called.includes("werk"));
  assert.ok(called.includes("onderwijs"));
});

console.log("KNM quiz engine");

test("KNM engine plays a full themed quiz, records progress, XP and results", () => {
  const { exam, store, __doc } = makeEnv();
  const root = makeFakeRoot();
  let exited = 0;
  const S = exam.start({ themeId: "werk", rng: () => 0.5 }, root, { onExit: () => { exited++; } });
  assert.strictEqual(S.questions.length, 4);
  assert.ok(root.innerHTML.includes('data-mode="knm"'));
  assert.ok(root.innerHTML.includes("knm-option"));
  assert.ok(root.innerHTML.includes("0 / 4"));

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

  // Answer the last two right via keyboard shortcuts (1-4).
  __doc.keydown({ key: "Enter", preventDefault() {} });
  for (let i = 2; i < 4; i++) {
    const q = S.questions[i];
    const idx = q.options.findIndex((o) => o.correct);
    __doc.keydown({ key: String(idx + 1), preventDefault() {} });
    assert.strictEqual(S.selected, idx);
    if (i < 3) __doc.keydown({ key: "Enter", preventDefault() {} });
  }
  __doc.keydown({ key: "Enter", preventDefault() {} });
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 3);
  assert.strictEqual(S.xp, 30);
  assert.ok(root.innerHTML.includes("KNM quiz complete!"));
  assert.ok(root.innerHTML.includes("75%"));
  assert.ok(root.innerHTML.includes("knm-review-item"), "wrong question listed for review");
  assert.ok(root.innerHTML.includes(q1.options.find((o) => o.correct).nl));
  assert.strictEqual(store.sessions().length, 1);
  assert.strictEqual(store.sessions()[0].mode, "knm");
  assert.strictEqual(store.sessions()[0].scope, "KNM · Work & income");
  assert.strictEqual(store.sessions()[0].correct, 3);
  assert.strictEqual(store.sessions()[0].total, 4);
  assert.strictEqual(store.sessions()[0].xp, 30);

  // "Practise again" restarts the same themed quiz (4 questions, fresh state).
  root.clicks.again();
  assert.ok(root.innerHTML.includes("0 / 4"));
  assert.ok(root.innerHTML.includes("knm-option"));
  assert.ok(!root.innerHTML.includes("result-card"));

  // Finish the restarted quiz, then "Back to exam prep" exits the overlay session.
  for (let i = 0; i < 4; i++) {
    const q = S.questions[i];
    const idx = q.options.findIndex((o) => o.correct);
    __doc.keydown({ key: String(idx + 1), preventDefault() {} });
    if (i < 3) __doc.keydown({ key: "Enter", preventDefault() {} });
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

console.log("\n" + passed + " tests passed");

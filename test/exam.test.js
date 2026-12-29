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
  const files = ["data-a0.js", "data-a1.js", "data-a2.js", "data-b1.js", "i18n.js", "store.js", "questions.js", "exam-knm.js", "exam-vocab.js", "exam-skills-data.js", "exam-skills.js", "exam.js"];
  for (const file of files) {
    vm.runInContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox, { filename: file });
  }
  const App = sandbox.window.App;
  App.speech = { stop() {}, dutch() {}, hasDutch: () => true };
  App.fx = { click() {}, correct() {}, wrong() {}, win() {} };
  App.icons = { exam: "E", arrowRight: "R", play: "P", star: "S", x: "X", check: "C", speaker: "A", eye: "Y", book: "B", mic: "M" };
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
      if (sel === "[data-role='answer']") {
        if (!root.innerHTML.includes('data-role="answer"')) return null;
        if (!root._answerEl) {
          root._answerEl = {
            get value() { return root.answerValue || ""; },
            set value(v) { root.answerValue = v; },
            addEventListener: (ev, fn) => { root.clicks["answer-input"] = fn; }
          };
        }
        return root._answerEl;
      }
      if (sel === "[data-role='word-count']") {
        if (!root.innerHTML.includes('data-role="word-count"')) return null;
        if (!root._wcEl) root._wcEl = { textContent: "" };
        return root._wcEl;
      }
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
      if (sel === "[data-action='audio']" || sel === "[data-action='audio-slow']") {
        const action = sel.includes("slow") ? "audio-slow" : "audio";
        const out = [];
        const re = new RegExp('data-action="' + action + '" data-text="([^"]*)"', "g");
        let m;
        while ((m = re.exec(root.innerHTML))) {
          const text = m[1];
          out.push({
            dataset: { text },
            addEventListener: (ev, fn) => { if (!root.clicks[action]) root.clicks[action] = fn; }
          });
        }
        return out;
      }
      if (sel === "[data-action='check']") {
        const out = [];
        const re = /data-action="check" data-index="(\d+)"/g;
        let m;
        while ((m = re.exec(root.innerHTML))) {
          const idx = m[1];
          out.push({
            dataset: { index: idx },
            addEventListener: (ev, fn) => { root.clicks["check:" + idx] = fn; }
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
    "knm_mock_score", "knm_mock_badge_pass", "knm_mock_badge_fail", "knm_review_empty",
    "readiness_title", "readiness_sub", "readiness_score", "readiness_status_high", "readiness_status_mid",
    "readiness_status_low", "readiness_desc_high", "readiness_desc_mid", "readiness_desc_low",
    "readiness_components", "readiness_weight", "readiness_words", "readiness_words_detail",
    "readiness_knm", "readiness_knm_detail", "readiness_lezen", "readiness_luisteren", "readiness_spreken",
    "readiness_schrijven", "readiness_mcq_detail", "readiness_spreken_detail", "readiness_schrijven_detail",
    "readiness_not_practised", "readiness_disclaimer",
    "skill_lezen_start", "skill_luisteren_start", "skill_spreken_start", "skill_schrijven_start",
    "skill_lezen_meta", "skill_luisteren_meta", "skill_spreken_meta", "skill_schrijven_meta",
    "session_lezen", "session_luisteren", "session_spreken", "session_schrijven",
    "skill_texts_n", "skill_questions_n", "skill_prompts_n", "skill_tasks_n", "skill_text_n",
    "skill_item_n", "skill_prompt_n", "skill_task_n", "skill_show_translation", "skill_listen_prompt",
    "skill_listen_hint", "skill_no_voice", "skill_speak_prompt", "skill_write_prompt", "skill_reveal",
    "skill_model_answer", "skill_self_rate_hint", "skill_rate_good", "skill_rate_again",
    "skill_your_answer", "skill_write_placeholder", "skill_word_count", "skill_min_words",
    "skill_checklist_title", "skill_result_title", "skill_self_rated", "skill_good_label",
    "skill_again_label", "skill_review_again", "skill_review_none", "skill_self_great",
    "skill_self_ok", "skill_self_low", "exam_vocab_title", "exam_vocab_sub", "vocab_scope"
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

  // Readiness dashboard and exam-style skill buttons.
  assert.ok(html.includes('id="readiness"'));
  assert.ok(html.includes("Exam readiness"));
  const rdRows = html.match(/class="readiness-row"/g) || [];
  assert.strictEqual(rdRows.length, 6, "6 readiness components");
  assert.ok(html.includes("Weight 20%"));
  assert.ok(html.includes("Weight 25%"));
  assert.ok(html.includes("Weight 15%"));
  assert.ok(html.includes("Weight 12.5%"));
  assert.ok(html.includes("Not practised yet"));
  const skillAttrs = [];
  const sre = /data-exam-skill="([^"]+)"/g;
  let sm;
  while ((sm = sre.exec(html))) skillAttrs.push(sm[1]);
  assert.deepStrictEqual(skillAttrs, ["lezen", "lezen-real", "luisteren", "spreken", "schrijven"]);
  assert.ok(html.includes("12 texts · 24 questions"));
  assert.ok(html.includes("8 audio clips"));
  assert.ok(html.includes("10 speaking prompts"));
  assert.ok(html.includes("6 writing tasks"));

  // Exam-topic vocabulary section.
  assert.ok(html.includes('id="vocab"'));
  assert.ok(html.includes("Exam vocabulary by topic"));
  const topicCards = html.match(/data-topic-card="/g) || [];
  assert.strictEqual(topicCards.length, 7, "7 exam vocabulary topics");
  assert.strictEqual((html.match(/data-topic="/g) || []).length, 14, "quiz + flashcards per topic");
  assert.ok(html.includes("Work &amp; income"), "topic name is escaped");
  assert.ok(html.includes("32 words · 0 of 32 mastered"));
});

test("renderPage switches to Urdu", () => {
  const { exam, store } = makeEnv();
  store.setUiLang("ur");
  const html = exam.renderPage({ onStartKnm() {} }).html;
  assert.ok(html.includes('dir="rtl"'));
  assert.ok(html.includes(exam.themes()[0].ur));
  assert.ok(html.includes("امتحانی موضوعات کے الفاظ"));
  assert.ok(html.includes(exam.vocabThemes()[0].ur));
  const enHtml = (() => {
    store.setUiLang("en");
    return exam.renderPage({}).html;
  })();
  assert.ok(enHtml.includes("Exam preparation"));
});

test("exam topic vocabulary: every headword exists, no duplicates within or across topics", () => {
  const { exam } = makeEnv();
  const themes = exam.vocabThemes();
  assert.strictEqual(themes.length, 7);
  const owner = {};
  for (const th of themes) {
    assert.ok(th.id && th.emoji && th.en && th.ur, "topic metadata " + th.id);
    assert.ok(th.words.length >= 20, th.id + " has at least 20 words");
    assert.strictEqual(exam.vocabWordIds(th.id).length, th.words.length, th.id + ": every headword resolves to a unique word");
    for (const nl of th.words) {
      const key = nl.toLowerCase();
      assert.ok(!owner[key], '"' + nl + '" is in both ' + owner[key] + " and " + th.id);
      owner[key] = th.id;
    }
  }
});

test("exam page bind starts KNM, exam skills and topic vocab with the clicked config", () => {
  const { exam } = makeEnv();
  const called = [];
  const skillsCalled = [];
  const topicsCalled = [];
  const page = exam.renderPage({
    onStartKnm: (cfg) => called.push(cfg),
    onSkill: (s) => skillsCalled.push(s),
    onTopic: (id, mode) => topicsCalled.push({ id, mode })
  });
  const attrs = [];
  const re = /<button[^>]*data-exam-start="([^"]*)"[^>]*>/g;
  let m;
  while ((m = re.exec(page.html))) attrs.push(m[1]);
  const els = attrs.map((attr) => ({ getAttribute: () => attr }));
  const skillAttrs = [];
  const sre = /<button[^>]*data-exam-skill="([^"]*)"[^>]*>/g;
  while ((m = sre.exec(page.html))) skillAttrs.push(m[1]);
  const skillEls = skillAttrs.map((attr) => ({ getAttribute: () => attr }));
  const topicBtns = [];
  const tre = /<button[^>]*data-topic="([^"]*)"[^>]*data-topic-mode="([^"]*)"[^>]*>/g;
  while ((m = tre.exec(page.html))) topicBtns.push({ id: m[1], mode: m[2] });
  const topicEls = topicBtns.map((b) => ({
    getAttribute: (name) => (name === "data-topic" ? b.id : name === "data-topic-mode" ? b.mode : null)
  }));
  const selectors = [];
  const root = {
    querySelectorAll: (sel) => {
      selectors.push(sel);
      if (sel === "[data-exam-start]") {
        return els.map((el) => ({
          getAttribute: el.getAttribute,
          addEventListener: (ev, fn) => { el._click = fn; }
        }));
      }
      if (sel === "[data-exam-skill]") {
        return skillEls.map((el) => ({
          getAttribute: el.getAttribute,
          addEventListener: (ev, fn) => { el._click = fn; }
        }));
      }
      if (sel === "[data-topic]") {
        return topicEls.map((el) => ({
          getAttribute: el.getAttribute,
          addEventListener: (ev, fn) => { el._click = fn; }
        }));
      }
      throw new Error("unexpected selector " + sel);
    }
  };
  page.bind(root);
  assert.deepStrictEqual(selectors, ["[data-exam-start]", "[data-exam-skill]", "[data-topic]"]);
  els.forEach((el) => el._click());
  assert.strictEqual(called.length, 12);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(called[0])), {}, "first quiz button starts mixed quiz");
  assert.ok(called.some((c) => c.mode === "mock"));
  assert.ok(called.some((c) => c.mode === "review"));
  assert.strictEqual(called.filter((c) => c.themeId === "werk").length, 1);
  assert.ok(called.some((c) => c.themeId === "onderwijs"));
  skillEls.forEach((el) => el._click());
  assert.deepStrictEqual(skillsCalled, ["lezen", "lezen-real", "luisteren", "spreken", "schrijven"]);
  assert.strictEqual(topicEls.length, 14);
  topicEls.forEach((el) => el._click());
  assert.strictEqual(topicsCalled.length, 14);
  const expectedTopics = [];
  for (const th of exam.vocabThemes()) {
    expectedTopics.push({ id: th.id, mode: "quiz" });
    expectedTopics.push({ id: th.id, mode: "flashcards" });
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(topicsCalled)), expectedTopics);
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

console.log("Exam skills data & sessions");

test("exam skills data is valid: 12 texts/24 Qs (6 real-life), 8 listening clips, 10 speaking prompts, 6 writing tasks", () => {
  const { __win, examSkills } = makeEnv();
  const d = __win.EXAM_SKILLS;
  const tri = (obj, label) => {
    assert.ok(obj && obj.nl && obj.en && obj.ur, "trilingual " + label);
  };

  assert.strictEqual(d.lezen.length, 12);
  assert.strictEqual(d.lezen.filter((tx) => tx.kind === "real").length, 6);
  const textIds = new Set();
  const qIds = new Set();
  let qCount = 0;
  for (const tx of d.lezen) {
    assert.ok(!textIds.has(tx.id), "duplicate text id " + tx.id);
    textIds.add(tx.id);
    tri(tx.title, tx.id + " title");
    tri(tx.text, tx.id + " text");
    assert.strictEqual(tx.questions.length, 2, "2 questions in " + tx.id);
    for (const q of tx.questions) {
      assert.ok(!qIds.has(q.id), "duplicate question id " + q.id);
      qIds.add(q.id);
      qCount++;
      tri(q.q, q.id + " question");
      tri(q.explain, q.id + " explain");
      assert.strictEqual(q.options.length, 4, "4 options " + q.id);
      assert.strictEqual(q.options.filter((o) => o.correct).length, 1, "one correct " + q.id);
      q.options.forEach((o, i) => tri(o, q.id + " option " + i));
    }
  }
  assert.strictEqual(qCount, 24);

  assert.strictEqual(d.luisteren.length, 8);
  const lsIds = new Set();
  for (const clip of d.luisteren) {
    assert.ok(!lsIds.has(clip.id), "duplicate clip id " + clip.id);
    lsIds.add(clip.id);
    assert.ok(clip.audio && clip.audio.length > 10, "audio text " + clip.id);
    tri(clip.q, clip.id + " question");
    tri(clip.explain, clip.id + " explain");
    assert.strictEqual(clip.options.length, 4, "4 options " + clip.id);
    assert.strictEqual(clip.options.filter((o) => o.correct).length, 1, "one correct " + clip.id);
    clip.options.forEach((o, i) => tri(o, clip.id + " option " + i));
  }

  assert.strictEqual(d.spreken.length, 10);
  const spIds = new Set();
  for (const p of d.spreken) {
    assert.ok(!spIds.has(p.id), "duplicate prompt id " + p.id);
    spIds.add(p.id);
    tri(p.title, p.id + " title");
    tri(p.task, p.id + " task");
    tri(p.model, p.id + " model");
  }

  assert.strictEqual(d.schrijven.length, 6);
  const scIds = new Set();
  for (const p of d.schrijven) {
    assert.ok(!scIds.has(p.id), "duplicate writing id " + p.id);
    scIds.add(p.id);
    tri(p.title, p.id + " title");
    tri(p.task, p.id + " task");
    tri(p.model, p.id + " model");
    assert.ok(p.minWords >= 10, "minWords " + p.id);
    assert.strictEqual(p.checklist.length, 3, "3 checklist items " + p.id);
    p.checklist.forEach((c, i) => tri(c, p.id + " checklist " + i));
  }

  assert.deepStrictEqual(JSON.parse(JSON.stringify(examSkills.counts())), {
    lezen: { texts: 12, questions: 24, real: 6 },
    luisteren: { items: 8 },
    spreken: { items: 10 },
    schrijven: { items: 6 }
  });
  assert.deepStrictEqual(Array.from(examSkills.skills), ["lezen", "luisteren", "spreken", "schrijven"]);
  assert.strictEqual(examSkills.buildItems("lezen").length, 12);
  assert.strictEqual(examSkills.buildItems("luisteren").length, 8);
  assert.strictEqual(examSkills.buildItems("spreken").length, 10);
  assert.strictEqual(examSkills.buildItems("schrijven").length, 6);
});

test("Lezen session: passage, translation, MCQ feedback, XP, progress, results and restart", () => {
  const env = makeEnv();
  const { examSkills, store, __doc } = env;
  const root = makeFakeRoot();
  let exited = 0;
  const S = examSkills.start({ skill: "lezen" }, root, { onExit: () => { exited++; } });
  assert.strictEqual(S.items.length, 12);
  assert.ok(root.innerHTML.includes('data-mode="lezen"'));
  assert.ok(root.innerHTML.includes("passage-card"));
  assert.ok(root.innerHTML.includes("passage-translation"));
  assert.ok(root.innerHTML.includes("Show translation"));
  assert.ok(root.innerHTML.includes("Text 1 of 6"));
  assert.ok(root.innerHTML.includes("0 / 12"));

  const it0 = S.items[0];
  assert.strictEqual(it0.text.id, "lz-1");
  root.clicks["option:" + it0.options.findIndex((o) => o.correct)]();
  assert.strictEqual(S.answered, 1);
  assert.strictEqual(S.correct, 1);
  assert.strictEqual(S.xp, 10);
  assert.strictEqual(store.totalXp(), 10);
  assert.ok(root.innerHTML.includes("feedback ok"));
  assert.ok(root.innerHTML.includes("example-box"));
  assert.ok(root.innerHTML.includes(env.ur(it0.explain.ur)), "trilingual explanation shown");
  assert.ok(root.innerHTML.includes(env.esc(it0.explain.en)), "English explanation shown");

  __doc.keydown({ key: "Enter", preventDefault() {} });
  assert.strictEqual(S.index, 1);
  const it1 = S.items[1];
  root.clicks["option:" + it1.options.findIndex((o) => !o.correct)]();
  assert.strictEqual(S.correct, 1);
  assert.strictEqual(S.answered, 2);
  assert.strictEqual(S.xp, 10);
  assert.ok(root.innerHTML.includes("feedback bad"));
  const co1 = it1.options.find((o) => o.correct);
  assert.ok(root.innerHTML.includes(co1.nl), "correct answer shown after a wrong answer");

  __doc.keydown({ key: "Enter", preventDefault() {} });
  for (let i = 2; i < 12; i++) {
    const item = S.items[i];
    root.clicks["option:" + item.options.findIndex((o) => o.correct)]();
    root.clicks.next();
  }
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 11);
  assert.strictEqual(S.xp, 110);
  assert.ok(root.innerHTML.includes("Practice complete!"));
  assert.ok(root.innerHTML.includes("92%"));
  assert.ok(root.innerHTML.includes("knm-review-item"), "wrong question listed for review");
  const lp = store.skillProgress().lezen;
  assert.strictEqual(lp.sessions, 1);
  assert.strictEqual(lp.correct, 11);
  assert.strictEqual(lp.total, 12);
  assert.deepStrictEqual(Object.keys(lp.items).sort(), ["lz-1", "lz-2", "lz-3", "lz-4", "lz-5", "lz-6"]);
  assert.strictEqual(store.sessions().length, 1);
  assert.strictEqual(store.sessions()[0].mode, "lezen");
  assert.strictEqual(store.sessions()[0].scope, "6 texts");
  assert.strictEqual(store.sessions()[0].correct, 11);
  assert.strictEqual(store.sessions()[0].total, 12);
  assert.strictEqual(store.sessions()[0].xp, 110);

  // Practice again restarts a fresh 12-question reading session.
  root.clicks.again();
  assert.ok(root.innerHTML.includes("0 / 12"));
  assert.ok(root.innerHTML.includes("passage-card"));
  assert.ok(!root.innerHTML.includes("result-card"));
  // Escape with no answers exits immediately (no confirm).
  env.__win.confirm = () => { throw new Error("should not confirm with zero answers"); };
  __doc.keydown({ key: "Escape", preventDefault() {} });
  assert.strictEqual(exited, 1);
  assert.strictEqual(__doc.keydown, undefined, "key listener removed on exit");
});

test("Luisteren session: autoplay, replay, slow audio, XP and results; no-voice fallback", () => {
  const env = makeEnv();
  const { examSkills, store, __doc } = env;
  const calls = [];
  env.speech.dutch = (text, slow) => { calls.push({ text, slow: !!slow }); };
  env.speech.hasDutch = () => true;
  const root = makeFakeRoot();
  let exited = 0;
  const S = examSkills.start({ skill: "luisteren" }, root, { onExit: () => { exited++; } });
  assert.strictEqual(S.items.length, 8);
  assert.strictEqual(calls.length, 1, "audio autoplays on start");
  assert.strictEqual(calls[0].text, S.items[0].audio);
  assert.strictEqual(calls[0].slow, false);
  assert.ok(root.innerHTML.includes('data-mode="luisteren"'));
  assert.ok(root.innerHTML.includes("skill-listen-box"));
  assert.ok(root.innerHTML.includes("Clip 1 of 8"));
  assert.ok(root.innerHTML.includes("0 / 8"));

  root.clicks.audio();
  assert.strictEqual(calls.length, 2);
  assert.strictEqual(calls[1].text, S.items[0].audio);
  root.clicks["audio-slow"]();
  assert.strictEqual(calls.length, 3);
  assert.strictEqual(calls[2].slow, true);
  __doc.keydown({ key: " ", preventDefault() {} });
  assert.strictEqual(calls.length, 4, "Space replays while unanswered");

  const it0 = S.items[0];
  root.clicks["option:" + it0.options.findIndex((o) => o.correct)]();
  assert.strictEqual(S.correct, 1);
  assert.strictEqual(calls.length, 4, "no autoplay after answering");
  root.clicks.next();
  assert.strictEqual(S.index, 1);
  assert.strictEqual(calls.length, 5, "autoplays next clip");
  assert.strictEqual(calls[4].text, S.items[1].audio);

  for (let i = 1; i < 8; i++) {
    const item = S.items[i];
    root.clicks["option:" + item.options.findIndex((o) => o.correct)]();
    root.clicks.next();
  }
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 8);
  assert.strictEqual(S.xp, 80);
  assert.ok(root.innerHTML.includes("100%"));
  assert.ok(root.innerHTML.includes("Practice complete!"));
  assert.ok(root.innerHTML.includes("Every answer was correct!"));
  const lp = store.skillProgress().luisteren;
  assert.strictEqual(lp.sessions, 1);
  assert.strictEqual(lp.correct, 8);
  assert.strictEqual(lp.total, 8);
  assert.strictEqual(Object.keys(lp.items).length, 8);
  assert.strictEqual(store.sessions()[0].mode, "luisteren");
  assert.strictEqual(store.sessions()[0].scope, "8 questions");
  assert.strictEqual(store.sessions()[0].correct, 8);
  assert.strictEqual(store.sessions()[0].total, 8);
  assert.strictEqual(store.sessions()[0].xp, 80);
  root.clicks["back-exam"]();
  assert.strictEqual(exited, 1);

  // No Dutch voice: no autoplay, no audio buttons, transcript shown instead.
  const env2 = makeEnv();
  const calls2 = [];
  env2.speech.dutch = (text) => { calls2.push(text); };
  env2.speech.hasDutch = () => false;
  const root2 = makeFakeRoot();
  const S2 = env2.examSkills.start({ skill: "luisteren" }, root2, { onExit() {} });
  assert.strictEqual(calls2.length, 0, "no autoplay without a Dutch voice");
  assert.ok(root2.innerHTML.includes(env2.t("skill_no_voice")));
  assert.ok(root2.innerHTML.includes("skill-transcript"));
  assert.ok(!root2.innerHTML.includes('class="audio-btn xl"'));
  env2.__doc.keydown({ key: " ", preventDefault() {} });
  assert.strictEqual(calls2.length, 0, "Space does nothing without a Dutch voice");
  root2.clicks["option:" + S2.items[0].options.findIndex((o) => o.correct)]();
  assert.strictEqual(S2.correct, 1, "can still answer from the transcript");
  env2.examSkills.stop();
});

test("Spreken session: reveal, model answer, self-rating good/again, XP, review and results", () => {
  const env = makeEnv();
  const { examSkills, store, __doc } = env;
  const root = makeFakeRoot();
  let exited = 0;
  const S = examSkills.start({ skill: "spreken" }, root, { onExit: () => { exited++; } });
  assert.strictEqual(S.items.length, 10);
  assert.ok(root.innerHTML.includes('data-mode="spreken"'));
  assert.ok(root.innerHTML.includes("Prompt 1 of 10"));
  assert.ok(root.innerHTML.includes('data-action="reveal"'));
  assert.ok(!root.innerHTML.includes("rate-good"));
  // Enter before revealing does nothing (no accidental rating).
  __doc.keydown({ key: "Enter", preventDefault() {} });
  assert.strictEqual(S.answered, 0);
  assert.strictEqual(S.revealed, false);

  const p0 = S.items[0];
  root.clicks.reveal();
  assert.strictEqual(S.revealed, true);
  assert.ok(root.innerHTML.includes("Model answer"));
  assert.ok(root.innerHTML.includes(p0.model.nl));
  assert.ok(root.innerHTML.includes("I did well"));
  assert.ok(root.innerHTML.includes("Needs practice"));
  // Enter after revealing also does nothing; rating requires a click.
  __doc.keydown({ key: "Enter", preventDefault() {} });
  assert.strictEqual(S.answered, 0, "Enter must not auto-rate speaking prompts");
  assert.strictEqual(S.index, 0);

  root.clicks["rate-good"]();
  assert.strictEqual(S.answered, 1);
  assert.strictEqual(S.correct, 1);
  assert.strictEqual(S.xp, 10);
  assert.strictEqual(S.index, 1);
  assert.strictEqual(S.revealed, false);
  assert.strictEqual(store.totalXp(), 10);

  const p1 = S.items[1];
  root.clicks.reveal();
  root.clicks["rate-again"]();
  assert.strictEqual(S.answered, 2);
  assert.strictEqual(S.correct, 1);
  assert.strictEqual(S.xp, 10);
  assert.strictEqual(S.index, 2);

  for (let i = 2; i < 10; i++) {
    root.clicks.reveal();
    root.clicks["rate-good"]();
  }
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 9);
  assert.strictEqual(S.xp, 90);
  assert.ok(root.innerHTML.includes("Practice complete!"));
  assert.ok(root.innerHTML.includes("90%"));
  assert.ok(root.innerHTML.includes("Self-rated good"));
  assert.ok(root.innerHTML.includes("Prompts to practise again"));
  assert.ok(root.innerHTML.includes(p1.title.en), "prompt rated 'needs practice' listed for review");
  assert.ok(root.innerHTML.includes(p1.model.nl));
  const sp = store.skillProgress().spreken;
  assert.strictEqual(sp.sessions, 1);
  assert.strictEqual(sp.correct, 9);
  assert.strictEqual(sp.total, 10);
  assert.strictEqual(Object.keys(sp.items).length, 10);
  assert.strictEqual(store.sessions()[0].mode, "spreken");
  assert.strictEqual(store.sessions()[0].scope, "10 speaking prompts");
  assert.strictEqual(store.sessions()[0].correct, 9);
  assert.strictEqual(store.sessions()[0].total, 10);
  assert.strictEqual(store.sessions()[0].xp, 90);
  root.clicks["back-exam"]();
  assert.strictEqual(exited, 1);
});

test("Schrijven session: writing area, word count, checklist toggles, model and self-rating", () => {
  const env = makeEnv();
  const { examSkills, store, __doc } = env;
  const root = makeFakeRoot();
  let exited = 0;
  const S = examSkills.start({ skill: "schrijven" }, root, { onExit: () => { exited++; } });
  assert.strictEqual(S.items.length, 6);
  assert.ok(root.innerHTML.includes('data-mode="schrijven"'));
  assert.ok(root.innerHTML.includes("Task 1 of 6"));
  assert.ok(root.innerHTML.includes('data-role="answer"'));
  assert.ok(root.innerHTML.includes('data-role="word-count"'));
  const t0 = S.items[0];
  assert.ok(root.innerHTML.includes("0 / " + t0.minWords + " words"));
  assert.ok(root.innerHTML.includes("Write at least " + t0.minWords + " words."));
  assert.ok(!root.innerHTML.includes("rate-good"));

  const draft = "Beste tandartspraktijk ik kan morgen niet komen";
  root.answerValue = draft;
  root.clicks["answer-input"]();
  const words = draft.split(/\s+/).length;
  assert.strictEqual(root._wcEl.textContent, env.t("skill_word_count", { count: words, min: t0.minWords }));

  root.clicks.reveal();
  assert.strictEqual(S.revealed, true);
  assert.strictEqual(S.drafts[t0.id], draft, "draft captured on reveal");
  assert.ok(root.innerHTML.includes(t0.model.nl));
  assert.ok(root.innerHTML.includes("skill-checklist"));
  assert.strictEqual((root.innerHTML.match(/data-action="check"/g) || []).length, 3);
  assert.strictEqual((root.innerHTML.match(/class="skill-check done"/g) || []).length, 0);

  root.clicks["check:0"]();
  assert.strictEqual((root.innerHTML.match(/class="skill-check done"/g) || []).length, 1);
  assert.ok(root.innerHTML.includes('aria-pressed="true"'));
  root.clicks["check:1"]();
  assert.strictEqual((root.innerHTML.match(/class="skill-check done"/g) || []).length, 2);
  root.clicks["check:0"]();
  assert.strictEqual((root.innerHTML.match(/class="skill-check done"/g) || []).length, 1, "checklist item toggles off");

  root.clicks["rate-good"]();
  assert.strictEqual(S.answered, 1);
  assert.strictEqual(S.correct, 1);
  assert.strictEqual(S.xp, 10);
  assert.strictEqual(S.index, 1);
  assert.strictEqual(S.revealed, false);
  assert.strictEqual(store.totalXp(), 10);

  for (let i = 1; i < 6; i++) {
    root.answerValue = "";
    root.clicks.reveal();
    root.clicks["rate-good"]();
  }
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 6);
  assert.strictEqual(S.xp, 60);
  assert.ok(root.innerHTML.includes("Practice complete!"));
  assert.ok(root.innerHTML.includes("100%"));
  assert.ok(root.innerHTML.includes("Nothing marked"));
  let sc = store.skillProgress().schrijven;
  assert.strictEqual(sc.sessions, 1);
  assert.strictEqual(sc.correct, 6);
  assert.strictEqual(sc.total, 6);
  assert.deepStrictEqual(Object.keys(sc.items).sort(), ["sc-1", "sc-2", "sc-3", "sc-4", "sc-5", "sc-6"]);
  assert.strictEqual(store.sessions().length, 1);
  assert.strictEqual(store.sessions()[0].mode, "schrijven");
  assert.strictEqual(store.sessions()[0].scope, "6 writing tasks");
  assert.strictEqual(store.sessions()[0].correct, 6);
  assert.strictEqual(store.sessions()[0].total, 6);
  assert.strictEqual(store.sessions()[0].xp, 60);

  // Practise again, rate the first task "needs practice", then finish all: review lists it.
  root.clicks.again();
  assert.ok(root.innerHTML.includes("0 / 6"));
  root.answerValue = "";
  root.clicks.reveal();
  root.clicks["rate-again"]();
  for (let i = 1; i < 6; i++) {
    root.answerValue = "";
    root.clicks.reveal();
    root.clicks["rate-good"]();
  }
  assert.ok(root.innerHTML.includes("Practice complete!"));
  assert.ok(root.innerHTML.includes("83%"));
  assert.ok(root.innerHTML.includes("Prompts to practise again"));
  assert.ok(root.innerHTML.includes(t0.title.en), "writing task rated 'needs practice' listed for review");
  assert.ok(root.innerHTML.includes(t0.model.nl));
  sc = store.skillProgress().schrijven;
  assert.strictEqual(sc.sessions, 2);
  assert.strictEqual(sc.correct, 11);
  assert.strictEqual(sc.total, 12);
  assert.strictEqual(store.sessions().length, 2);
  // Sessions are stored newest first.
  assert.strictEqual(store.sessions()[0].correct, 5);
  assert.strictEqual(store.sessions()[0].total, 6);
  assert.strictEqual(store.sessions()[0].xp, 50);
  assert.strictEqual(store.sessions()[1].correct, 6);
  assert.strictEqual(store.sessions()[1].xp, 60);
  assert.strictEqual(store.totalXp(), 110);
  root.clicks["back-exam"]();
  assert.strictEqual(exited, 1);
  assert.strictEqual(__doc.keydown, undefined, "key listener removed on exit");
});

console.log("Exam readiness dashboard");

test("readiness starts at 0 low with documented weights and targets", () => {
  const { exam, store } = makeEnv();
  const rd = exam.readiness();
  assert.strictEqual(rd.score, 0);
  assert.strictEqual(rd.status, "low");
  assert.deepStrictEqual(Array.from(rd.components, (c) => c.key), ["words", "knm", "lezen", "luisteren", "spreken", "schrijven"]);
  assert.deepStrictEqual(Array.from(rd.components, (c) => c.weight), [0.2, 0.25, 0.15, 0.15, 0.125, 0.125]);
  assert.ok(rd.components.every((c) => c.value === 0));
  assert.strictEqual(rd.words.total, store.catalog().levelById.A2.wordIds.length);
  assert.strictEqual(rd.words.mastered, 0);
  assert.strictEqual(rd.knm.total, 96);
  assert.strictEqual(rd.lezen.target, 24);
  assert.strictEqual(rd.luisteren.target, 8);
  assert.strictEqual(rd.spreken.target, 10);
  assert.strictEqual(rd.schrijven.target, 6);
  const html = exam.renderPage({}).html;
  assert.ok(html.includes("Just getting started"));
  assert.ok(html.includes("Exam readiness"));
  assert.ok(html.includes("Not practised yet"));
});

test("Lezen picks 6 texts per session: unread first, then a shuffled mix; real-life set only uses kind real", () => {
  const { examSkills, store } = makeEnv();
  const ids = (items) => Array.from(new Set(items.map((it) => it.text.id)));
  assert.deepStrictEqual(ids(examSkills.buildItems("lezen")), ["lz-1", "lz-2", "lz-3", "lz-4", "lz-5", "lz-6"]);
  store.recordSkill("lezen", { correct: 12, total: 12, items: ["lz-1", "lz-2", "lz-3", "lz-4", "lz-5", "lz-6"] });
  assert.deepStrictEqual(ids(examSkills.buildItems("lezen")), ["lz-7", "lz-8", "lz-9", "lz-10", "lz-11", "lz-12"]);
  store.recordSkill("lezen", { correct: 3, total: 4, items: ["lz-7", "lz-8"] });
  const mix = ids(examSkills.buildItems("lezen", { rng: seeded(3) }));
  assert.strictEqual(mix.length, 6);
  ["lz-9", "lz-10", "lz-11", "lz-12"].forEach((id) => assert.ok(mix.includes(id), "unread " + id + " first"));
  const items = examSkills.buildItems("lezen", { rng: seeded(3) });
  assert.strictEqual(items[0].txTotal, 6);
  assert.deepStrictEqual(ids(examSkills.buildItems("lezen", { set: "real" })), ["lz-7", "lz-8", "lz-9", "lz-10", "lz-11", "lz-12"]);
  const root = makeFakeRoot();
  const S = examSkills.start({ skill: "lezen-real" }, root, {});
  assert.strictEqual(S.skill, "lezen");
  assert.strictEqual(S.set, "real");
  assert.strictEqual(S.items.length, 12);
  assert.ok(root.innerHTML.includes("Text 1 of 6"));
  assert.ok(root.innerHTML.includes("Een brief van de Belastingdienst"));
});

test("Spreken recorder: record, stop, play back with transcript, re-record, mic denied, unsupported, cleanup", () => {
  const { examSkills, __win } = makeEnv();
  const App = __win.App;
  const now = (v) => ({ then(ok) { ok(v); } });
  const fail = () => ({ then(ok, bad) { bad(new Error("denied")); } });
  let n = 0;
  const revoked = [];
  let cancels = 0;
  let deny = false;
  App.recorder = {
    supported: () => true,
    canTranscribe: () => true,
    start: () => (deny ? fail() : now()),
    stop: () => now({ url: "blob:" + (++n), transcript: n === 1 ? "ik woon in Utrecht" : "" }),
    cancel: () => { cancels++; },
    revoke: (u) => revoked.push(u)
  };
  const root = makeFakeRoot();
  let exited = 0;
  const S = examSkills.start({ skill: "spreken" }, root, { onExit: () => { exited++; } });
  assert.ok(root.innerHTML.includes('data-action="rec"') && root.innerHTML.includes("Record your answer"));
  root.clicks.rec();
  assert.strictEqual(S.recording, S.items[0].id);
  assert.ok(root.innerHTML.includes("rec-box live") && root.innerHTML.includes("Stop"));
  root.clicks.rec();
  assert.strictEqual(S.recording, null);
  assert.ok(root.innerHTML.includes('<audio class="rec-audio" controls preload="metadata" src="blob:1">'));
  assert.ok(root.innerHTML.includes("The computer heard:") && root.innerHTML.includes("ik woon in Utrecht"));
  assert.ok(root.innerHTML.includes("Record again"));
  root.clicks.rec();
  root.clicks.rec();
  assert.deepStrictEqual(revoked, ["blob:1"], "old recording released");
  assert.ok(root.innerHTML.includes('src="blob:2"') && root.innerHTML.includes("didn't catch any words"));
  root.clicks.reveal();
  assert.ok(root.innerHTML.includes('src="blob:2"'), "recording stays next to the model answer");
  root.clicks["rate-good"]();
  assert.strictEqual(S.index, 1);
  assert.ok(!root.innerHTML.includes("<audio"), "next prompt starts without a recording");
  deny = true;
  root.clicks.rec();
  assert.ok(root.innerHTML.includes("microphone is blocked"));
  deny = false;
  root.clicks.rec();
  assert.strictEqual(S.recording, S.items[1].id);
  root.clicks.exit();
  assert.ok(cancels >= 1, "live recording cancelled on exit");
  assert.ok(revoked.includes("blob:2"), "recordings released on exit");

  App.recorder.supported = () => false;
  const root2 = makeFakeRoot();
  examSkills.start({ skill: "spreken" }, root2, {});
  assert.ok(root2.innerHTML.includes("Recording isn't available in this browser") && !root2.innerHTML.includes('data-action="rec"'));
  const root3 = makeFakeRoot();
  examSkills.start({ skill: "schrijven" }, root3, {});
  assert.ok(!root3.innerHTML.includes("rec-"), "no recorder for writing");
});

test("readiness formulas: accuracy × coverage for MCQ parts, unique items for self-rated parts", () => {
  const { exam, store } = makeEnv();
  // Lezen: 12/24 accuracy with every question covered -> 0.5.
  store.recordSkill("lezen", { correct: 12, total: 24, items: ["lz-1", "lz-2", "lz-3", "lz-4", "lz-5", "lz-6", "lz-7", "lz-8", "lz-9", "lz-10", "lz-11", "lz-12"] });
  // Luisteren: 50% accuracy with all 8 clips covered -> 0.5.
  store.recordSkill("luisteren", { correct: 8, total: 16, items: ["ls-1", "ls-2", "ls-3", "ls-4", "ls-5", "ls-6", "ls-7", "ls-8"] });
  // Spreken: only 5 unique prompts -> 0.5 even when practised twice.
  store.recordSkill("spreken", { correct: 5, total: 5, items: ["sp-1", "sp-2", "sp-3", "sp-4", "sp-5"] });
  store.recordSkill("spreken", { correct: 5, total: 5, items: ["sp-1", "sp-2", "sp-3", "sp-4", "sp-5"] });
  // Schrijven: 3 unique tasks -> 0.5.
  store.recordSkill("schrijven", { correct: 3, total: 3, items: ["sc-1", "sc-2", "sc-3"] });
  // KNM: 8/96 seen, all correct -> 0.6 * (8/96) + 0.4 * 1 = 0.45.
  for (let i = 0; i < 8; i++) store.recordKnm(exam.bank()[i].id, true);
  const rd = exam.readiness();
  const comp = {};
  rd.components.forEach((c) => { comp[c.key] = c; });
  const close = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, msg + " expected " + b + " got " + a);
  close(comp.words.value, 0, "words");
  close(comp.knm.value, 0.45, "knm");
  close(comp.lezen.value, 0.5, "lezen");
  close(comp.luisteren.value, 0.5, "luisteren");
  close(comp.spreken.value, 0.5, "spreken");
  close(comp.schrijven.value, 0.5, "schrijven");
  close(rd.spreken.value, 0.5, "spreken repeats do not double count");
  // 0.25*0.45 + 0.15*0.5 + 0.15*0.5 + 0.125*0.5 + 0.125*0.5 = 0.3875 -> 39
  assert.strictEqual(rd.score, 39);
  assert.strictEqual(rd.status, "low");
});

test("readiness progresses with vocabulary, KNM and all four skills from low to mid to high", () => {
  const { exam, store } = makeEnv();
  const a2Ids = store.catalog().levelById.A2.wordIds;
  const A2 = a2Ids.length;
  assert.ok(A2 >= 96, "A2 has at least the original 96 words");
  // 2 mastered A2 words = 2/A2 of the 20% vocabulary weight.
  a2Ids.slice(0, 2).forEach((id) => { store.gradeWord(id, "easy"); store.gradeWord(id, "easy"); });
  assert.strictEqual(store.levelStats("A2").mastered, 2);
  assert.strictEqual(store.levelStats("A2").total, A2);
  // All 96 KNM questions answered correctly.
  exam.bank().forEach((q) => store.recordKnm(q.id, true));
  // Two full Lezen runs (24/24, all 12 texts).
  store.recordSkill("lezen", { correct: 12, total: 12, items: ["lz-1", "lz-2", "lz-3", "lz-4", "lz-5", "lz-6"] });
  store.recordSkill("lezen", { correct: 12, total: 12, items: ["lz-7", "lz-8", "lz-9", "lz-10", "lz-11", "lz-12"] });
  let rd = exam.readiness();
  // 0.2*(2/A2) + 0.25 + 0.15 = just over 0.40 -> 40
  assert.strictEqual(rd.score, 40);
  assert.strictEqual(rd.status, "low");
  assert.ok(Math.abs(rd.words.value - 2 / A2) < 1e-9);
  assert.strictEqual(rd.knm.value, 1);
  assert.strictEqual(rd.lezen.value, 1);
  assert.strictEqual(rd.spreken.value, 0);

  // Full Luisteren run (8/8) -> +15 => 55 (mid).
  store.recordSkill("luisteren", { correct: 8, total: 8, items: ["ls-1", "ls-2", "ls-3", "ls-4", "ls-5", "ls-6", "ls-7", "ls-8"] });
  rd = exam.readiness();
  assert.strictEqual(rd.score, 55);
  assert.strictEqual(rd.status, "mid");

  // All 10 Spreken prompts -> +12.5 => 68 (mid).
  store.recordSkill("spreken", { correct: 10, total: 10, items: ["sp-1", "sp-2", "sp-3", "sp-4", "sp-5", "sp-6", "sp-7", "sp-8", "sp-9", "sp-10"] });
  rd = exam.readiness();
  assert.strictEqual(rd.score, 68);
  assert.strictEqual(rd.status, "mid");

  // All 6 Schrijven tasks -> +12.5 => 80 (high boundary).
  store.recordSkill("schrijven", { correct: 6, total: 6, items: ["sc-1", "sc-2", "sc-3", "sc-4", "sc-5", "sc-6"] });
  rd = exam.readiness();
  assert.strictEqual(rd.score, 80);
  assert.strictEqual(rd.status, "high");

  const html = exam.renderPage({}).html;
  assert.ok(html.includes("On track"));
  assert.ok(html.includes("96 mastered · 96 / 96 seen · 100% correct"));
  assert.ok(html.includes("24 / 24 correct"));
  assert.ok(html.includes("8 / 8 correct"));
  assert.ok(html.includes("10 / 10 prompts practised"));
  assert.ok(html.includes("6 / 6 tasks written"));
  assert.ok(html.includes("2 / " + A2 + " A2 words mastered"));
  assert.ok(!html.includes("Not practised yet"));

  // Master the remaining A2 words -> 100.
  a2Ids.slice(2).forEach((id) => { store.gradeWord(id, "easy"); store.gradeWord(id, "easy"); });
  rd = exam.readiness();
  assert.strictEqual(rd.words.mastered, A2);
  assert.strictEqual(rd.score, 100);
  assert.strictEqual(rd.status, "high");
  const html2 = exam.renderPage({}).html;
  assert.ok(html2.includes(A2 + " / " + A2 + " A2 words mastered"));
  assert.ok(html2.includes("Weight 20%"));
  assert.ok(html2.includes("Weight 25%"));
  assert.ok(html2.includes("Weight 15%"));
  assert.ok(html2.includes("Weight 12.5%"));
});

console.log("\n" + passed + " tests passed");

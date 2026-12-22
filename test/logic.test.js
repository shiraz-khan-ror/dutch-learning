#!/usr/bin/env node
// Offline logic tests for the store and question builders. Run: node test/logic.test.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const dir = path.join(__dirname, "..", "js");

function makeEnv(saved) {
  const storage = new Map();
  if (saved) storage.set("taalmaatje.v1", JSON.stringify(saved));
  const sandbox = {
    console,
    window: {
      localStorage: {
        getItem: (k) => (storage.has(k) ? storage.get(k) : null),
        setItem: (k, v) => storage.set(k, String(v)),
        removeItem: (k) => storage.delete(k)
      }
    }
  };
  sandbox.window.window = sandbox.window;
  vm.createContext(sandbox);
  for (const file of ["data-a0.js", "data-a1.js", "data-a2.js", "data-b1.js", "store.js", "questions.js"]) {
    vm.runInContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox, { filename: file });
  }
  return Object.assign(sandbox.window.App, { __win: sandbox.window });
}

const DAY = 24 * 60 * 60 * 1000;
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
function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

console.log("catalog");

test("catalog has 668 words, 55 units and 4 levels", () => {
  const { store } = makeEnv();
  const cat = store.catalog();
  assert.strictEqual(cat.words.length, 668);
  assert.strictEqual(cat.units.length, 55);
  assert.strictEqual(cat.levels.length, 4);
  const counts = { A0: 150, A1: 168, A2: 252, B1: 98 };
  for (const id of Object.keys(counts)) {
    assert.strictEqual(store.levelWordIds(id).length, counts[id], "level " + id);
    assert.strictEqual(store.levelStats(id).total, counts[id], "levelStats " + id);
  }
});

test("word ids are unique and levelWordIds only returns valid ids", () => {
  const { store } = makeEnv();
  const cat = store.catalog();
  const ids = store.allWordIds();
  assert.strictEqual(new Set(ids).size, ids.length);
  for (const id of store.levelWordIds("A1")) {
    assert.ok(cat.byId[id], "missing word " + id);
    assert.strictEqual(cat.byId[id].levelId, "A1");
  }
});

console.log("spaced repetition");

test("fresh state: nothing mastered, A0 recommended", () => {
  const { store } = makeEnv();
  const st = store.overallStats(1000);
  assert.strictEqual(st.total, 668);
  assert.strictEqual(st.mastered, 0);
  assert.strictEqual(st.learning, 0);
  assert.strictEqual(st.due, 0);
  assert.strictEqual(store.recommendedLevel(), "A0");
  assert.strictEqual(store.wordStatus("a0-greetings-0", 1000), "new");
});

test("grading moves boxes, computes due dates and masters at box 4", () => {
  const { store } = makeEnv();
  const id = "a0-greetings-0";
  const t0 = 1_700_000_000_000;
  let s = store.gradeWord(id, "good", t0);
  assert.strictEqual(s.box, 1);
  assert.strictEqual(s.correct, 1);
  assert.strictEqual(s.due, t0 + store.INTERVALS_MIN[1] * 60000);
  assert.strictEqual(store.wordStatus(id, t0), "learning");

  s = store.gradeWord(id, "hard", t0 + 10);
  assert.strictEqual(s.box, 1, "hard keeps the box");
  assert.strictEqual(s.due, t0 + 10 + store.INTERVALS_MIN[1] * 60000);

  s = store.gradeWord(id, "easy", t0 + 20);
  assert.strictEqual(s.box, 3);
  assert.strictEqual(store.isMastered(id), false);
  s = store.gradeWord(id, "good", t0 + 30);
  assert.strictEqual(s.box, 4);
  assert.strictEqual(store.isMastered(id), true);
  assert.strictEqual(store.wordStatus(id, t0 + 30), "mastered");

  s = store.gradeWord(id, "again", t0 + 40);
  assert.strictEqual(s.box, 0);
  assert.strictEqual(s.wrong, 1);
  assert.strictEqual(s.due, t0 + 40 + store.INTERVALS_MIN[0] * 60000);
  assert.strictEqual(store.wordStatus(id, t0 + 40 + 5 * 60000), "due");
  assert.strictEqual(store.isDue(id, t0 + 40 + 5 * 60000), true);
  assert.strictEqual(store.isDue(id, t0 + 40), false);
});

test("box is capped at 6", () => {
  const { store } = makeEnv();
  const id = "a0-greetings-0";
  for (let i = 0; i < 10; i++) store.gradeWord(id, "easy", 1000 + i);
  assert.strictEqual(store.getWord(id).box, 6);
});

test("stats reflect learning, due and mastered words", () => {
  const { store } = makeEnv();
  const now = 5_000_000_000_000;
  store.gradeWord("a0-greetings-0", "good", now); // box 1, due tomorrow -> learning
  store.gradeWord("a0-greetings-1", "again", now); // box 0, due in 5 min
  for (let i = 0; i < 4; i++) store.gradeWord("a0-greetings-2", i === 0 ? "good" : "easy", now + i);
  const lvl = store.levelStats("A0", now);
  assert.strictEqual(lvl.total, 150);
  assert.strictEqual(lvl.learning, 2);
  assert.strictEqual(lvl.mastered, 1);
  assert.strictEqual(lvl.fresh, lvl.total - 3);
  const later = store.levelStats("A0", now + 6 * 60000);
  assert.strictEqual(later.due, 1, "again word becomes due after 5 minutes");
  assert.strictEqual(store.dueWordIds(now).length, 0);
  assert.deepStrictEqual(Array.from(store.dueWordIds(now + 6 * 60000)), ["a0-greetings-1"]);
});

console.log("xp, streak, settings");

test("xp, daily goal and streak across days", () => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0).getTime();
  const yesterday = today - DAY;
  const twoDaysAgo = today - 2 * DAY;

  const env = makeEnv();
  const { store } = env;
  assert.strictEqual(store.dailyGoal(), 50);
  store.addXp(20, today);
  store.addXp(15, today + 1000);
  assert.strictEqual(store.totalXp(), 35);
  assert.strictEqual(store.todayXp(), 35);
  assert.strictEqual(store.currentStreak(), 1);
  store.addXp(25, today + 2000);
  assert.strictEqual(store.totalXp(), 60);
  assert.strictEqual(store.todayXp(), 60);
  assert.strictEqual(store.currentStreak(), 1, "same day keeps one streak day");
  assert.strictEqual(store.sessions().length, 0);

  // Consecutive days extend the streak.
  const env2 = makeEnv();
  env2.store.addXp(10, yesterday);
  env2.store.addXp(20, today);
  assert.strictEqual(env2.store.currentStreak(), 2);
  assert.strictEqual(env2.store.totalXp(), 30);
  assert.strictEqual(env2.store.todayXp(), 20, "daily XP resets on a new day");

  // A missed day resets the streak to 1.
  const env3 = makeEnv();
  env3.store.addXp(10, twoDaysAgo);
  env3.store.addXp(20, today);
  assert.strictEqual(env3.store.currentStreak(), 1);
  const saved = JSON.parse(env3.__win.localStorage.getItem("taalmaatje.v1"));
  assert.strictEqual(saved.streak.count, 1);
  assert.strictEqual(saved.daily.xp, 20);
  assert.strictEqual(saved.xp, 30);
});

test("settings, language and reset progress", () => {
  const { store } = makeEnv();
  store.setUiLang("ur");
  store.setSetting("rate", 0.6);
  store.setSetting("autoPlay", false);
  store.setUiLang("ur");
  store.gradeWord("a0-greetings-0", "good", 1000);
  store.addXp(25, Date.now());
  store.logSession({ mode: "quiz", correct: 8, total: 10, xp: 80, scope: "A0" });
  assert.strictEqual(store.sessions().length, 1);

  store.resetProgress();
  assert.strictEqual(store.uiLang(), "ur", "language is preserved");
  assert.strictEqual(store.settings().rate, 0.6, "settings are preserved");
  assert.strictEqual(store.settings().autoPlay, false);
  assert.strictEqual(store.totalXp(), 0);
  assert.strictEqual(store.sessions().length, 0);
  assert.strictEqual(store.overallStats().mastered, 0);
  assert.strictEqual(store.getWord("a0-greetings-0"), null);
});

test("settings and words persist across reloads", () => {
  const first = makeEnv();
  first.store.setUiLang("ur");
  first.store.setSetting("sound", false);
  first.store.gradeWord("a1-people-0", "good", Date.now());
  const raw = JSON.parse(first.__win.localStorage.getItem("taalmaatje.v1"));
  const second = makeEnv(raw);
  assert.strictEqual(second.store.uiLang(), "ur");
  assert.strictEqual(second.store.settings().sound, false);
  assert.strictEqual(second.store.getWord("a1-people-0").box, 1);
  assert.strictEqual(second.store.recommendedLevel(), "A0");
});

console.log("word selection");

test("pickWords honours scope and limits, due words first", () => {
  const { store } = makeEnv();
  const rng = seeded(7);
  const unit = store.pickWords({ type: "unit", unitId: "a0-food" }, 10, 1000);
  assert.strictEqual(unit.length, 10);
  assert.ok(unit.every((id) => id.startsWith("a0-food-")));

  const lvl = store.pickWords({ type: "level", levelId: "B1" }, 20);
  assert.strictEqual(lvl.length, 20);
  assert.ok(lvl.every((id) => store.catalog().byId[id].levelId === "B1"));

  const all = store.pickWords({ type: "all" }, 1000);
  assert.strictEqual(all.length, 668);
  assert.strictEqual(new Set(all).size, 668);

  assert.strictEqual(store.pickWords({ type: "due" }, 10).length, 0, "nothing due on a fresh profile");

  const now = 10_000_000_000;
  store.gradeWord("a2-work-3", "good", now); // learning, due tomorrow
  store.gradeWord("a2-work-4", "again", now); // due in 5 minutes
  assert.deepStrictEqual(Array.from(store.pickWords({ type: "due" }, 10, now + 6 * 60000)), ["a2-work-4"]);
  const dueFirst = store.pickWords({ type: "all" }, 5, now + 6 * 60000);
  assert.strictEqual(dueFirst[0], "a2-work-4", "due word is ranked first");
});

test("smartWordIds returns 12 unique ids and prioritises due words", () => {
  const { store } = makeEnv();
  const now = 2_000_000_000_000;
  const fresh = store.smartWordIds(12, now);
  assert.strictEqual(fresh.length, 12);
  assert.strictEqual(new Set(fresh).size, 12);
  assert.ok(fresh.every((id) => store.catalog().byId[id]));
  assert.ok(fresh.every((id) => store.catalog().byId[id].levelId === "A0"), "starts with recommended level A0");

  store.gradeWord("b1-opinions-2", "good", now);
  store.gradeWord("b1-opinions-2", "again", now); // due at now + 5 min
  const picked = store.smartWordIds(12, now + 6 * 60000);
  assert.strictEqual(picked[0], "b1-opinions-2", "due review across levels comes first");
  assert.strictEqual(new Set(picked).size, 12);
});

test("recommendedLevel moves on as a level nears 90% mastery", () => {
  const env = makeEnv();
  const { store } = env;
  const ids = store.levelWordIds("A0");
  const now = 1000;
  // Master just over 90% of the A0 words.
  const target = Math.floor(ids.length * 0.9) + 1;
  for (let i = 0; i < target; i++) {
    store.gradeWord(ids[i], "good", now);
    store.gradeWord(ids[i], "easy", now + 1);
    store.gradeWord(ids[i], "easy", now + 2);
    store.gradeWord(ids[i], "good", now + 3);
  }
  assert.strictEqual(store.levelStats("A0").mastered, target);
  assert.strictEqual(store.recommendedLevel(), "A1");
});

console.log("questions");

test("norm and checkTyping ignore case, accents and optional article", () => {
  const { questions, store } = makeEnv();
  assert.strictEqual(questions.norm("  Café  "), "cafe");
  assert.strictEqual(questions.norm("’s-Hertogenbosch"), "'s-hertogenbosch");
  const noun = store.catalog().words.find((w) => w.nl === "kaas");
  assert.ok(noun, "kaas exists");
  assert.strictEqual(questions.checkTyping(noun, "kaas"), true);
  assert.strictEqual(questions.checkTyping(noun, "de kaas"), true);
  assert.strictEqual(questions.checkTyping(noun, "  DE   KAAS "), true);
  assert.strictEqual(questions.checkTyping(noun, "Kaas"), true);
  assert.strictEqual(questions.checkTyping(noun, "kazen"), false);
  assert.strictEqual(questions.checkTyping(noun, ""), false);
  assert.strictEqual(questions.checkTyping(noun, null), false);
  const phrase = store.catalog().words.find((w) => w.art === "" && w.nl.includes(" "));
  assert.ok(phrase, "multi-word phrase exists");
  assert.strictEqual(questions.checkTyping(phrase, phrase.nl.toUpperCase()), true);
  assert.strictEqual(questions.checkTyping(phrase, phrase.nl + "!"), false);
});

test("blankExample only matches whole words and reconstructs the sentence", () => {
  const { questions, store } = makeEnv();
  let checked = 0;
  for (const w of store.catalog().words) {
    const blank = questions.blankExample(w);
    const contains = questions.exampleContains(w);
    if (blank) {
      assert.strictEqual(blank.before + blank.answer + blank.after, w.xNl);
      assert.strictEqual(questions.norm(blank.answer), questions.norm(w.nl));
      assert.strictEqual(w.xNl.toLowerCase().includes(w.nl.toLowerCase()), true);
      assert.ok(!/\p{L}$/u.test(blank.before) && !/^\p{L}/u.test(blank.after), "blank is a whole word for " + w.id + ": " + w.xNl);
      checked++;
    } else {
      // Either the headword does not appear, or only as part of another word.
      const escaped = w.nl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const whole = new RegExp("(^|[^\\p{L}])" + escaped + "($|[^\\p{L}])", "iu");
      if (whole.test(w.xNl)) {
        // At least one example that contains the lemma must yield a blank.
        assert.fail("expected a blank for " + w.id + " (" + w.nl + "): " + w.xNl);
      }
    }
  }
  assert.ok(checked > 300, "most examples contain their headword");

  // "oor" must not match inside "voor".
  const fake = { nl: "oor", xNl: "Ik sta voor de deur." };
  assert.strictEqual(questions.exampleContains(fake), false);
  assert.strictEqual(questions.blankExample(fake), null);
  const real = { nl: "deur", xNl: "Ik sta voor de deur." };
  assert.deepStrictEqual(JSON.parse(JSON.stringify(questions.blankExample(real))), {
    before: "Ik sta voor de ",
    answer: "deur",
    after: "."
  });
  // A short headword must not match inside a longer word ("en" inside "een").
  const short = { nl: "en", xNl: "Ik heb een broer en een zus." };
  assert.deepStrictEqual(JSON.parse(JSON.stringify(questions.blankExample(short))), {
    before: "Ik heb een broer ",
    answer: "en",
    after: " een zus."
  });
});

test("distractors are unique and never the target", () => {
  const { questions, store } = makeEnv();
  const rng = seeded(42);
  for (const w of [store.catalog().words[0], store.catalog().words[150], store.catalog().words[375]]) {
    for (const field of [(x) => x.en, (x) => x.ur, (x) => x.full, (x) => x.nl]) {
      const wrongs = questions.distractors(w, field, 3, rng);
      assert.strictEqual(wrongs.length, 3);
      const values = wrongs.map((x) => questions.norm(x.value));
      assert.strictEqual(new Set(values).size, 3);
      assert.ok(!values.includes(questions.norm(field(w))));
      assert.ok(wrongs.every((x) => x.word.id !== w.id));
    }
  }
});

test("questionTypes adapts to mode, UI language and voice availability", () => {
  const { questions, store } = makeEnv();
  const w = store.catalog().words.find((x) => questions.blankExample(x));
  assert.deepStrictEqual(Array.from(questions.questionTypes(w, "en", true, { listening: true })), ["listen-meaning", "listen-word"]);
  assert.deepStrictEqual(Array.from(questions.questionTypes(w, "ur", false, { listening: true })), ["nl-ur", "nl-en"]);
  assert.strictEqual(questions.questionTypes(w, "en", false, { typing: true }).includes("type-en"), true);
  assert.strictEqual(questions.questionTypes(w, "ur", false, { typing: true }).includes("type-ur"), true);
  const quizNoVoice = questions.questionTypes(w, "en", false, {});
  assert.ok(!quizNoVoice.some((x) => x.startsWith("listen")));
  assert.ok(quizNoVoice.includes("context"));
});

test("makeQuestion produces 4 unique options with exactly one correct answer", () => {
  const { questions, store } = makeEnv();
  const rng = seeded(99);
  const words = store.catalog().words.filter((w) => questions.blankExample(w));
  const types = ["nl-en", "nl-ur", "en-nl", "ur-nl", "listen-meaning", "listen-word", "context"];
  for (let i = 0; i < 12; i++) {
    const w = words[(i * 17) % words.length];
    for (const lang of ["en", "ur"]) {
      for (const type of types) {
        const q = questions.makeQuestion(type, w, lang, rng);
        assert.strictEqual(q.kind, "mcq");
        assert.strictEqual(q.wordId, w.id);
        assert.strictEqual(q.options.length, 4, type + " options");
        assert.strictEqual(q.options.filter((o) => o.correct).length, 1, type + " correct count");
        const texts = q.options.map((o) => questions.norm(o.text));
        assert.strictEqual(new Set(texts).size, 4, type + " unique options");
        if (type === "nl-en") assert.ok(q.options.some((o) => o.correct && o.text === w.en && o.lang === "en"));
        if (type === "nl-ur") assert.ok(q.options.some((o) => o.correct && o.text === w.ur && o.lang === "ur"));
        if (type === "en-nl" || type === "ur-nl") assert.ok(q.options.some((o) => o.correct && o.text === w.full && o.lang === "nl"));
        if (type === "listen-meaning" || type === "listen-word") {
          assert.strictEqual(q.listen, true);
          assert.ok(q.promptAudio);
          assert.strictEqual(q.promptText, null);
        }
        if (type === "context") {
          assert.ok(q.sentence);
          assert.strictEqual(q.sentence.before + q.sentence.answer + q.sentence.after, w.xNl);
          assert.ok(q.options.some((o) => o.correct && o.text === q.sentence.answer));
        }
      }
    }
  }
});

test("typing questions carry prompt text and a hint for nouns", () => {
  const { questions, store } = makeEnv();
  const rng = seeded(3);
  const noun = store.catalog().words.find((w) => w.pos === "noun" && w.art && questions.blankExample(w));
  const qEn = questions.makeQuestion("type-en", noun, "en", rng);
  assert.strictEqual(qEn.kind, "typing");
  assert.strictEqual(qEn.promptText, noun.en);
  assert.strictEqual(qEn.promptLang, "en");
  assert.strictEqual(qEn.hint, noun.art + " …");
  const qUr = questions.makeQuestion("type-ur", noun, "ur", rng);
  assert.strictEqual(qUr.promptText, noun.ur);
  assert.strictEqual(qUr.promptLang, "ur");
  const qCtx = questions.makeQuestion("type-context", noun, "ur", rng);
  assert.strictEqual(qCtx.sentence.answer, questions.blankExample(noun).answer);
  assert.strictEqual(qCtx.labelKey, "prompt_type_context");
});

console.log("\n" + passed + " tests passed" + (process.exitCode ? " (with failures)" : ""));

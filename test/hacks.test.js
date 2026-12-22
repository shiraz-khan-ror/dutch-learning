#!/usr/bin/env node
// Offline tests for the Word hacks page (suffix swaps), its data and inline quiz.
// Run: node test/hacks.test.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const dir = path.join(__dirname, "..", "js");

function makeEnv() {
  const storage = new Map();
  const sandbox = {
    console,
    document: { getElementById: () => null },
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
  const files = ["data-a0.js", "data-a1.js", "data-a2.js", "data-b1.js", "i18n.js", "store.js", "word-hacks-data.js", "word-hacks.js"];
  for (const file of files) {
    vm.runInContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox, { filename: file });
  }
  const App = sandbox.window.App;
  const fx = { calls: [] };
  ["click", "correct", "wrong", "win"].forEach((k) => { fx[k] = () => fx.calls.push(k); });
  App.fx = fx;
  App.icons = { play: "", check: "", x: "", speaker: "" };
  return { App, hacks: App.wordHacks, store: App.store, fx, win: sandbox.window };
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

console.log("Word hacks data");

test("12 suffix patterns with valid rules, kinds, articles and unique Dutch examples", () => {
  const { hacks } = makeEnv();
  const list = hacks.patterns();
  assert.strictEqual(list.length, 12);
  const ids = new Set();
  const nls = new Set();
  for (const p of list) {
    assert.ok(!ids.has(p.id), "duplicate id " + p.id);
    ids.add(p.id);
    assert.ok(p.en.startsWith("-") && p.nl.startsWith("-"), p.id + " endings start with -");
    assert.strictEqual(p.nl.slice(1), p.suffix, p.id + " suffix matches the Dutch ending");
    assert.ok(["de", "het", "adj"].includes(p.kind), p.id + " kind");
    assert.ok(p.rule && p.rule.en && p.rule.ur, p.id + " rule in EN and UR");
    if (p.note) assert.ok(p.note.en && p.note.ur, p.id + " note in EN and UR");
    assert.ok(p.examples.length >= 5, p.id + " has at least 5 examples");
    for (const ex of p.examples) {
      assert.ok(ex.en && ex.nl && ex.ur, p.id + " example fields");
      assert.ok(!nls.has(ex.nl), "duplicate Dutch example " + ex.nl);
      nls.add(ex.nl);
      if (p.kind === "adj") assert.strictEqual(ex.art, "", ex.nl + " adjectives have no article");
      else assert.ok(["de", "het"].includes(ex.art), ex.nl + " nouns have de/het");
      if (p.kind === "het") assert.strictEqual(ex.art, "het", ex.nl + " -isme words are het");
    }
  }
  assert.strictEqual(hacks.exampleCount(), nls.size);
  assert.ok(hacks.exampleCount() >= 70);
  // Known corrections from the source cheat sheet.
  assert.ok(nls.has("artiest") && !nls.has("statie") && !nls.has("fameus") && !nls.has("mogelijk"));
});

test("quiz pool only uses examples that end in the pattern suffix", () => {
  const { hacks } = makeEnv();
  const pool = hacks.quizPool();
  assert.ok(pool.length >= 60, "pool size " + pool.length);
  for (const item of pool) assert.ok(item.ex.nl.endsWith(item.pattern.suffix), item.ex.nl);
  const nls = pool.map((i) => i.ex.nl);
  assert.ok(!nls.includes("artiest"), "irregular artiest is not quizzed");
  assert.ok(!nls.includes("dagelijks"), "dagelijks (-lijks) is not quizzed");
});

console.log("Word hacks quiz");

test("distractors: 3 unique wrong forms, never the answer; English word used when different", () => {
  const { hacks } = makeEnv();
  const rng = seeded(7);
  for (const { pattern, ex } of hacks.quizPool()) {
    const d = hacks.distractors(pattern, ex, rng);
    assert.strictEqual(d.length, 3, ex.nl);
    assert.strictEqual(new Set(d).size, 3, ex.nl + " unique");
    assert.ok(!d.includes(ex.nl), ex.nl + " never the answer");
    if (ex.en !== ex.nl && /^[a-z]+$/.test(ex.en)) assert.ok(d.includes(ex.en), ex.nl + " includes the English word");
  }
});

test("buildQuiz: 10 unique questions, 4 unique options, exactly one correct; deterministic with a seed", () => {
  const { hacks } = makeEnv();
  const quiz = hacks.buildQuiz(seeded(42));
  assert.strictEqual(quiz.length, hacks.QUIZ_LENGTH);
  assert.strictEqual(new Set(quiz.map((q) => q.nl)).size, 10);
  for (const q of quiz) {
    assert.strictEqual(q.options.length, 4);
    assert.strictEqual(new Set(q.options.map((o) => o.text)).size, 4);
    const right = q.options.filter((o) => o.correct);
    assert.strictEqual(right.length, 1);
    assert.strictEqual(right[0].text, q.nl);
  }
  const again = hacks.buildQuiz(seeded(42));
  assert.deepStrictEqual(again.map((q) => q.nl), quiz.map((q) => q.nl));
});

console.log("Word hacks page");

test("renderPage shows intro, every pattern and example, the de/het hack and the quiz", () => {
  const { hacks } = makeEnv();
  const page = hacks.renderPage();
  const html = page.html;
  assert.ok(html.includes("Word hacks"));
  assert.ok(html.includes("woordvorming") && html.includes("achtervoegsels") && html.includes("cognate patterns"));
  assert.strictEqual((html.match(/data-hack="/g) || []).length, 12);
  for (const p of hacks.patterns()) {
    for (const ex of p.examples) assert.ok(html.includes(ex.nl), "example " + ex.nl);
  }
  assert.ok(html.includes("12 patterns · " + hacks.exampleCount() + " example words"));
  assert.ok(html.includes('id="gender"') && html.includes("Bonus: the de/het hack"));
  assert.ok(html.includes("het toerisme"));
  assert.ok(html.includes('id="hacks-quiz"') && html.includes('data-hq="start"'));
  assert.ok(html.includes('data-audio="de informatie"'), "audio buttons include the article");
  assert.ok(html.includes("Watch out:"));
  assert.strictEqual(typeof page.bind, "function");
});

test("renderPage in Urdu shows Urdu rules and title, Dutch stays LTR", () => {
  const { hacks, store } = makeEnv();
  store.setUiLang("ur");
  const html = hacks.renderPage().html;
  assert.ok(html.includes("الفاظ کے آسان گُر"));
  assert.ok(html.includes('lang="ur" dir="rtl"'));
  assert.ok(html.includes(hacks.isolateLatin(hacks.patterns()[0].rule.ur)));
  assert.ok(html.includes('class="hack-swap" dir="ltr"'));
  assert.ok(html.includes("\u2066-tie\u2069"), "Latin endings are isolated LTR inside Urdu text");
  assert.ok(html.includes("\u2066-je\u2069"), "gender examples isolate -je");
  assert.strictEqual(hacks.isolateLatin("data-x -tie"), "data-x \u2066-tie\u2069", "hyphenated words are left alone");
});

test("inline quiz: start, answer, feedback, XP, results and session log", () => {
  const { hacks, store, fx } = makeEnv();
  const mount = { innerHTML: "", querySelectorAll: () => [] };
  hacks.quiz.mount(mount);
  assert.ok(mount.innerHTML.includes('data-hq="start"'));
  const S = hacks.quiz.start(seeded(3));
  assert.ok(mount.innerHTML.includes("Question 1 of 10"));
  assert.ok(mount.innerHTML.includes("How do you say “<b dir=\"ltr\">" + S.items[0].en + "</b>” in Dutch?"));
  hacks.quiz.next();
  assert.strictEqual(S.index, 0, "next does nothing before answering");
  for (let i = 0; i < 10; i++) {
    const q = S.items[i];
    const right = q.options.findIndex((o) => o.correct);
    const pick = i === 9 ? (right + 1) % 4 : right;
    hacks.quiz.answer(pick);
    hacks.quiz.answer(right);
    assert.ok(mount.innerHTML.includes(i === 9 ? "Not quite" : "Correct!"));
    assert.ok(mount.innerHTML.includes(q.nl));
    assert.ok(mount.innerHTML.includes(i === 9 ? "See my score" : "Next"));
    hacks.quiz.next();
  }
  assert.strictEqual(S.done, true);
  assert.strictEqual(S.correct, 9, "second answer on a question is ignored");
  assert.strictEqual(S.xp, 9 * hacks.XP_PER_CORRECT);
  assert.strictEqual(store.totalXp(), 45);
  assert.ok(mount.innerHTML.includes("Quiz complete!"));
  assert.ok(mount.innerHTML.includes("9 of 10 right · +45 XP"));
  assert.ok(mount.innerHTML.includes('data-hq="again"'));
  const log = store.sessions()[0];
  assert.strictEqual(log.mode, "hacks");
  assert.strictEqual(log.scope, "Word hacks");
  assert.strictEqual(log.correct, 9);
  assert.strictEqual(log.total, 10);
  assert.strictEqual(log.xp, 45);
  assert.strictEqual(fx.calls.filter((c) => c === "correct").length, 9);
  assert.strictEqual(fx.calls.filter((c) => c === "wrong").length, 1);
  assert.ok(fx.calls.includes("win"));
  hacks.quiz.start(seeded(4));
  assert.ok(mount.innerHTML.includes("Question 1 of 10"), "practise again restarts");
});

console.log("\n" + passed + " tests passed" + (process.exitCode ? " (with failures)" : ""));

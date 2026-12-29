#!/usr/bin/env node
// Offline tests for the Guide page (pronunciation + sentence building), its data and both exercises.
// Run: node test/guide.test.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const dir = path.join(__dirname, "..", "js");

function makeEnv(opts) {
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
  const files = ["data-a0.js", "data-a1.js", "data-a2.js", "data-b1.js", "i18n.js", "store.js", "guide-data.js", "grammar-data.js", "grammar.js", "guide.js"];
  for (const file of files) {
    vm.runInContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox, { filename: file });
  }
  const App = sandbox.window.App;
  const fx = { calls: [] };
  ["click", "correct", "wrong", "win"].forEach((k) => { fx[k] = () => fx.calls.push(k); });
  App.fx = fx;
  App.icons = { play: "", check: "", x: "", speaker: "", headphones: "", sparkles: "" };
  const spoken = [];
  const voice = !(opts && opts.noVoice);
  App.speech = { hasDutch: () => voice, dutch: (text, slow) => spoken.push({ text, slow: !!slow }) };
  return { App, guide: App.guide, grammar: App.grammar, store: App.store, fx, spoken };
}

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function fakeMount() {
  return { innerHTML: "", querySelectorAll: () => [] };
}

// Find an order of chunk indexes that spells the given sentence (punctuation/case-insensitive).
function orderFor(guide, item, sentence) {
  const n = item.chunks.length;
  const used = [];
  function go(order) {
    if (order.length === n) return norm(order.map((i) => item.chunks[i]).join(" ")) === norm(sentence) ? order : null;
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      used[i] = true;
      const r = go(order.concat(i));
      used[i] = false;
      if (r) return r;
    }
    return null;
  }
  return go([]);
}
function norm(s) {
  return String(s).toLowerCase().replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim();
}

// Arrays from the vm sandbox have another realm's prototype, so compare them as JSON.
function same(a, b, msg) {
  assert.strictEqual(JSON.stringify(a), JSON.stringify(b), msg);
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

console.log("Guide data");

test("sounds: 6 vowel pairs and 5 consonants, trilingual tips, every example contains its spelling", () => {
  const { guide } = makeEnv();
  const d = guide.data();
  same(d.vowels.map((v) => v.id), ["ui", "eu", "ij", "oe", "ou", "ie"]);
  same(d.consonants.map((c) => c.id), ["g", "sch", "v", "w", "j"]);
  for (const s of d.vowels.concat(d.consonants)) {
    assert.ok(s.tip.en && s.tip.ur, s.id + " tip");
    assert.ok(s.examples.length >= 3, s.id + " examples");
    for (const w of s.examples) {
      assert.ok(w.nl && w.en && w.ur, s.id + " example fields");
      assert.ok(guide.markSpelling(w.nl, s.spell).includes("<mark>"), w.nl + " contains " + s.spell);
    }
  }
  const words = d.vowels.flatMap((v) => v.examples.map((w) => w.nl));
  assert.ok(words.includes("huis") && words.includes("leuk") && words.includes("trein") && words.includes("blauw") && words.includes("fiets"));
  assert.strictEqual(guide.markSpelling("blauw", "ou / au"), "bl<mark>au</mark>w");
  assert.ok(d.consonants[0].tip.ur.includes("خ"), "g/ch is compared with Urdu خ");
  assert.ok(d.consonants.find((c) => c.id === "w").tip.ur.includes("وقت"), "w is compared with Urdu و");
  assert.ok(d.lengths.length >= 4);
  for (const p of d.lengths) assert.ok(p.short.nl && p.long.nl && p.short.ur && p.long.ur);
});

test("minimal pairs: 12 real-word pairs, two different words each, no made-up words", () => {
  const { guide } = makeEnv();
  const pairs = guide.data().pairs;
  assert.strictEqual(pairs.length, 12);
  for (const p of pairs) {
    assert.strictEqual(p.words.length, 2);
    assert.notStrictEqual(p.words[0].nl, p.words[1].nl);
    assert.ok(p.sound.includes(" / "));
    for (const w of p.words) assert.ok(w.nl && w.en && w.ur, w.nl);
  }
  const all = pairs.flatMap((p) => p.words.map((w) => w.nl));
  assert.ok(all.includes("man") && all.includes("maan") && !all.includes("huus"));
});

test("sentence rules: v2, tmp, sandwich, sub with formulas, examples and i18n role labels", () => {
  const { guide, App } = makeEnv();
  const rules = guide.data().rules;
  same(rules.map((r) => r.id), ["v2", "tmp", "sandwich", "sub"]);
  for (const r of rules) {
    assert.ok(r.title.en && r.title.ur && r.body.en && r.body.ur, r.id);
    for (const role of r.formula) assert.ok(App.i18n.en["guide_role_" + role] && App.i18n.ur["guide_role_" + role], role);
    for (const ex of r.examples) {
      assert.ok(ex.en && ex.ur, r.id + " example translations");
      for (const s of ex.slots) assert.ok(App.i18n.en["guide_role_" + s[1]], "role " + s[1]);
    }
    for (const key of ["guide_rule_" + r.id]) assert.ok(App.i18n.en[key] && App.i18n.ur[key], key);
  }
  const join = (ex) => ex.slots.map((s) => s[0]).join(" ");
  assert.strictEqual(join(rules[0].examples[0]), "Ik werk vandaag thuis.");
  assert.strictEqual(join(rules[0].examples[1]), "Vandaag werk ik thuis.");
  assert.strictEqual(join(rules[1].examples[0]), "Ik ga morgen met de trein naar Amsterdam.");
  assert.strictEqual(join(rules[2].examples[0]), "Ik wil morgen in Amsterdam koffie drinken.");
  assert.strictEqual(join(rules[3].examples[0]), "Ik blijf thuis, omdat ik vandaag moet werken.");
  for (const r of rules) {
    for (const ex of r.examples) {
      const verbAt = ex.slots.findIndex((s) => s[1] === "verb");
      if (verbAt >= 0) assert.strictEqual(verbAt, 1, join(ex) + ": the conjugated verb is in slot 2");
    }
  }
});

test("builder items: valid chunks/verbs, every alt can be built, locked items keep the verb in slot 2", () => {
  const { guide } = makeEnv();
  const items = guide.data().builder;
  assert.strictEqual(items.length, 14);
  const levels = ["A0", "A1", "A2", "B1"];
  let lastLevel = 0;
  for (const item of items) {
    const lvl = levels.indexOf(item.level);
    assert.ok(lvl >= lastLevel, "items are sorted A0 → B1");
    lastLevel = lvl;
    assert.ok(["v2", "tmp", "sandwich", "sub"].includes(item.rule));
    assert.strictEqual(new Set(item.chunks.map(norm)).size, item.chunks.length, item.en + " has unique chunks");
    assert.ok(item.verbs.length >= 1 && item.verbs.every((i) => i >= 0 && i < item.chunks.length));
    assert.ok(item.en && item.ur);
    const canonical = item.chunks.map((_, i) => i);
    assert.ok(guide.isCorrectOrder(item, canonical));
    if (item.lock) assert.ok(item.verbs.includes(1), item.en + " verb in slot 2");
    for (const alt of item.alt) {
      const order = orderFor(guide, item, alt);
      assert.ok(order, "alt can be built: " + alt);
      if (item.lock) assert.ok(item.verbs.includes(order[1]), alt + " keeps the verb in slot 2");
    }
  }
});

console.log("Guide helpers");

test("buildPairs: 10 unique pairs, a target per round, deterministic with a seed", () => {
  const { guide } = makeEnv();
  const a = guide.buildPairs(seeded(5));
  assert.strictEqual(a.length, guide.PAIRS_LENGTH);
  assert.strictEqual(new Set(a.map((q) => q.words[0].nl)).size, 10);
  assert.ok(a.every((q) => q.target === 0 || q.target === 1));
  assert.ok(a.some((q) => q.target === 0) && a.some((q) => q.target === 1));
  same(guide.buildPairs(seeded(5)).map((q) => q.words[q.target].nl), a.map((q) => q.words[q.target].nl));
});

test("buildBuilder: 8 items in level order, shuffled pools that aren't already correct, deterministic", () => {
  const { guide } = makeEnv();
  const all = guide.data().builder;
  for (let seed = 1; seed <= 30; seed++) {
    const items = guide.buildBuilder(seeded(seed));
    assert.strictEqual(items.length, guide.BUILD_LENGTH);
    const idx = items.map((q) => all.indexOf(q.item));
    same(idx.slice().sort((x, y) => x - y), idx, "kept in data order");
    for (const q of items) {
      assert.strictEqual(q.pool.length, q.item.chunks.length);
      assert.ok(!guide.isCorrectOrder(q.item, q.pool), "pool starts out of order");
      same(q.placed, []);
      assert.strictEqual(q.result, null);
    }
  }
  same(guide.buildBuilder(seeded(9)).map((q) => q.pool), guide.buildBuilder(seeded(9)).map((q) => q.pool));
});

test("isCorrectOrder accepts the canonical and alternative orders only; sentenceText capitalises", () => {
  const { guide } = makeEnv();
  const item = guide.data().builder[0];
  assert.ok(guide.isCorrectOrder(item, [0, 1, 2, 3]), "Ik werk vandaag thuis");
  assert.ok(guide.isCorrectOrder(item, [2, 1, 0, 3]), "Vandaag werk ik thuis");
  assert.ok(!guide.isCorrectOrder(item, [0, 2, 1, 3]), "Ik vandaag werk thuis");
  assert.ok(!guide.isCorrectOrder(item, [2, 0, 1, 3]), "Vandaag ik werk thuis (no inversion)");
  assert.strictEqual(guide.sentenceText(item, [2, 1, 0, 3]), "Vandaag werk ik thuis.");
  const sub = guide.data().builder.find((b) => b.chunks[0] === "als");
  assert.ok(guide.isCorrectOrder(sub, [0, 1, 2, 3, 4, 5]), "Als het regent, blijf ik thuis");
  assert.ok(guide.isCorrectOrder(sub, [4, 3, 5, 0, 1, 2]), "Ik blijf thuis als het regent");
  assert.ok(!guide.isCorrectOrder(sub, [0, 1, 2, 4, 3, 5]), "Als het regent, ik blijf thuis");
});

console.log("Guide page");

test("renderPage (EN): both sections, sound cards, length rule, sentence trains, demo and quizzes", () => {
  const { guide } = makeEnv();
  const page = guide.renderPage();
  const html = page.html;
  assert.ok(html.includes("Speak & write Dutch"));
  assert.ok(html.includes("Pronunciation (Uitspraak)") && html.includes("Writing sentences (Zinsbouw)"));
  assert.strictEqual((html.match(/data-sound="/g) || []).length, 11);
  assert.ok(html.includes("h<mark>ui</mark>s") && html.includes("bl<mark>au</mark>w"));
  assert.ok(html.includes('data-audio="huis"') && html.includes('data-audio="maan"'));
  assert.ok(html.includes('id="g-length"') && html.includes("Closed syllable"));
  assert.strictEqual((html.match(/class="card g-rule"/g) || []).length, 4);
  assert.ok(html.includes('data-audio="Ik werk vandaag thuis."'));
  assert.ok(html.includes('Literally: <span dir="ltr">I go tomorrow by train to Amsterdam.</span>'));
  assert.ok(html.includes('class="g-car role-verb locked"'));
  assert.ok(html.includes('data-g-demo="std"') && html.includes("data-g-demo-toggle") && html.includes('data-car="vandaag"'));
  assert.ok(html.includes('id="g-pairs"') && html.includes('data-gp="start"'));
  assert.ok(html.includes('id="g-build"') && html.includes('data-gb="start"'));
  assert.strictEqual((html.match(/data-guide-jump="/g) || []).length, 5);
  assert.ok(html.includes('id="g-grammar"') && html.includes('id="g-gram"') && html.includes('data-gd="start"'));
  assert.strictEqual(typeof page.bind, "function");
});

test("renderPage (UR): Urdu text, Urdu sound comparisons, Dutch trains stay LTR", () => {
  const { guide, store } = makeEnv();
  store.setUiLang("ur");
  const html = guide.renderPage().html;
  assert.ok(html.includes("ڈچ بولیں اور لکھیں"));
  assert.ok(html.includes("اردو «خ»"));
  assert.ok(html.includes('class="g-train" dir="ltr"'));
  assert.ok(html.includes('lang="ur" dir="rtl"'));
  assert.ok(html.includes("فاعل") && html.includes("فعل"));
  assert.ok(html.includes('<span class="g-ex-en" dir="ltr">I work at home today.</span>'), "English stays LTR inside Urdu pages");
});

console.log("Guide exercises");

test("minimal pairs: plays the word, scores, ignores double answers, logs the session", () => {
  const { guide, store, fx, spoken } = makeEnv();
  const mount = fakeMount();
  guide.pairs.mount(mount);
  assert.ok(mount.innerHTML.includes('data-gp="start"'));
  const P = guide.pairs.start(seeded(11));
  assert.ok(mount.innerHTML.includes("Round 1 of 10") && mount.innerHTML.includes("Which word did you hear?"));
  assert.strictEqual(spoken.length, 1, "the first word plays on start");
  assert.strictEqual(spoken[0].text, P.items[0].words[P.items[0].target].nl);
  guide.pairs.play(true);
  assert.strictEqual(spoken[1].slow, true);
  guide.pairs.next();
  assert.strictEqual(P.index, 0, "next does nothing before answering");
  for (let i = 0; i < 10; i++) {
    const q = P.items[i];
    const pick = i === 0 ? 1 - q.target : q.target;
    guide.pairs.answer(pick);
    guide.pairs.answer(q.target);
    assert.ok(mount.innerHTML.includes(i === 0 ? "Not quite" : "Correct!"));
    assert.ok(mount.innerHTML.includes("You heard"));
    guide.pairs.next();
  }
  assert.strictEqual(P.done, true);
  assert.strictEqual(P.correct, 9);
  assert.strictEqual(P.xp, 9 * guide.XP_PAIR);
  assert.strictEqual(store.totalXp(), 27);
  assert.strictEqual(spoken.length, 11, "each new round plays its word (10) + one slow replay");
  assert.ok(mount.innerHTML.includes("9 of 10 right · +27 XP"));
  const log = store.sessions()[0];
  assert.strictEqual(log.mode, "pairs");
  assert.strictEqual(log.scope, "Speak & write Dutch");
  assert.strictEqual(log.correct, 9);
  assert.strictEqual(fx.calls.filter((c) => c === "wrong").length, 1);
  assert.ok(fx.calls.includes("win"));
});

test("minimal pairs without a Dutch voice shows a notice and doesn't start", () => {
  const { guide, spoken } = makeEnv({ noVoice: true });
  const mount = fakeMount();
  guide.pairs.mount(mount);
  assert.strictEqual(guide.pairs.start(seeded(1)), null);
  assert.ok(mount.innerHTML.includes("needs a Dutch text-to-speech voice"));
  assert.strictEqual(guide.pairs.state(), null);
  assert.strictEqual(spoken.length, 0);
});

test("sentence builder: add/remove/clear, check only when full, scoring, alt orders, session log", () => {
  const { guide, store, fx } = makeEnv();
  const mount = fakeMount();
  guide.builder.mount(mount);
  assert.ok(mount.innerHTML.includes('data-gb="start"'));
  const B = guide.builder.start(seeded(2));
  assert.ok(mount.innerHTML.includes("Round 1 of 8") && mount.innerHTML.includes("Put the blocks in the right order"));
  const first = B.items[0];
  if (first.item.lock) assert.ok(mount.innerHTML.includes("verb-slot"), "slot 2 is marked for the verb");
  guide.builder.add(first.pool[0]);
  guide.builder.add(first.pool[0]);
  assert.strictEqual(first.placed.length, 1, "a block can only be placed once");
  guide.builder.check();
  assert.strictEqual(first.result, null, "check needs every slot filled");
  guide.builder.remove(0);
  assert.strictEqual(first.placed.length, 0);
  guide.builder.add(first.pool[1]);
  guide.builder.add(first.pool[0]);
  guide.builder.clear();
  assert.strictEqual(first.placed.length, 0);
  for (let i = 0; i < 8; i++) {
    const q = B.items[i];
    let order = q.item.chunks.map((_, j) => j);
    if (i === 1 && q.item.alt.length) order = orderFor(guide, q.item, q.item.alt[0]);
    if (i === 0) order = q.pool.slice();
    order.forEach((ci) => guide.builder.add(ci));
    guide.builder.check();
    assert.strictEqual(q.result, i !== 0, "round " + (i + 1));
    assert.ok(mount.innerHTML.includes(i === 0 ? "Not quite" : "Correct!"));
    assert.ok(mount.innerHTML.includes('class="g-verb"'), "verbs are highlighted in the answer");
    guide.builder.add(0);
    guide.builder.remove(0);
    assert.strictEqual(q.placed.length, q.item.chunks.length, "answer is locked after checking");
    guide.builder.next();
  }
  assert.strictEqual(B.done, true);
  assert.strictEqual(B.correct, 7);
  assert.strictEqual(B.xp, 7 * guide.XP_BUILD);
  assert.strictEqual(store.totalXp(), 42);
  assert.ok(mount.innerHTML.includes("7 of 8 right · +42 XP"));
  const log = store.sessions()[0];
  assert.strictEqual(log.mode, "builder");
  assert.strictEqual(log.total, 8);
  assert.strictEqual(fx.calls.filter((c) => c === "correct").length, 7);
  guide.builder.start(seeded(3));
  assert.ok(mount.innerHTML.includes("Round 1 of 8"), "practise again restarts");
});


console.log("Grammar");
test("grammar drill bank: every item valid, one right answer, unique options, explanations EN + UR", () => {
  const { grammar } = makeEnv();
  const all = grammar.buildDrill(seeded(1), 999);
  assert.strictEqual(all.length, 24);
  const ids = new Set();
  const lessons = new Set();
  all.forEach((q) => {
    assert.ok(!ids.has(q.id), "duplicate " + q.id);
    ids.add(q.id);
    lessons.add(q.lesson);
    assert.strictEqual(q.options.length, 4, q.id);
    assert.strictEqual(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.strictEqual(new Set(q.options.map((o) => o.text)).size, 4, "unique options " + q.id);
    assert.ok(q.explain.en && /[\u0600-\u06ff]/.test(q.explain.ur), "explain " + q.id);
    assert.ok(q.q.includes("___") || q.q.startsWith("Kies"), "prompt " + q.id);
  });
  same(Array.from(lessons).sort(), ["perfect", "plural", "present", "separable"]);
  same(grammar.buildDrill(seeded(7)).map((q) => q.id), grammar.buildDrill(seeded(7)).map((q) => q.id), "deterministic with a seed");
  assert.strictEqual(grammar.buildDrill(seeded(7)).length, 10);
});

test("grammar section html (EN + UR): 4 lessons + de/het card, tables, audio, link to Hacks", () => {
  const { grammar, store } = makeEnv();
  let html = grammar.sectionHtml();
  assert.strictEqual((html.match(/class="card gr-lesson/g) || []).length, 5);
  ["gr-present", "gr-perfect", "gr-separable", "gr-plural"].forEach((id) => assert.ok(html.includes('id="' + id + '"'), id));
  assert.ok(html.includes("De tegenwoordige tijd") && html.includes("Present tense"));
  assert.ok(html.includes("kofschip"));
  assert.ok(html.includes('data-audio="Ik bel je morgen op."'));
  assert.ok(html.includes('href="#/hacks"'));
  assert.ok(html.includes("Grammar drill"));
  store.setUiLang("ur");
  html = grammar.sectionHtml();
  assert.ok(html.includes("چھوٹے قدموں میں گرامر") && html.includes("زمانۂ حال"));
  assert.ok(html.includes('lang="nl" dir="ltr">Scheidbare werkwoorden'));
  assert.ok(html.includes("میں کام کرتا/کرتی ہوں"), "table gloss in Urdu");
});

test("grammar drill: start, answer right and wrong, explanation, XP, finish logs a session", () => {
  const { grammar, store, fx } = makeEnv();
  const m = fakeMount();
  grammar.drill.mount(m);
  assert.ok(m.innerHTML.includes('data-gd="start"'));
  const D = grammar.drill.start(seeded(5));
  assert.strictEqual(D.items.length, 10);
  assert.ok(m.innerHTML.includes("Question 1 of 10"));
  const q0 = D.items[0];
  grammar.drill.answer(q0.options.findIndex((o) => o.correct));
  assert.strictEqual(D.correct, 1);
  assert.strictEqual(store.totalXp(), 5);
  assert.ok(m.innerHTML.includes("feedback ok") && m.innerHTML.includes(App_esc(q0.explain.en)));
  grammar.drill.answer(0);
  assert.strictEqual(D.correct, 1, "can't answer twice");
  grammar.drill.next();
  const q1 = D.items[1];
  grammar.drill.answer(q1.options.findIndex((o) => !o.correct));
  assert.ok(m.innerHTML.includes("feedback bad") && m.innerHTML.includes(App_esc(q1.options.find((o) => o.correct).text)));
  grammar.drill.next();
  for (let i = 2; i < 10; i++) {
    grammar.drill.answer(D.items[i].options.findIndex((o) => o.correct));
    grammar.drill.next();
  }
  assert.strictEqual(D.done, true);
  assert.strictEqual(D.correct, 9);
  assert.ok(m.innerHTML.includes("9 of 10 right · +45 XP"));
  const last = store.sessions()[0];
  same({ mode: last.mode, correct: last.correct, total: last.total, xp: last.xp }, { mode: "grammar", correct: 9, total: 10, xp: 45 });
  void fx;
});

function App_esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

console.log("\n" + passed + " tests passed" + (process.exitCode ? " (with failures)" : ""));

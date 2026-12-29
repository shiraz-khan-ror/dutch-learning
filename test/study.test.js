#!/usr/bin/env node
// Offline tests for study helpers: progress backup, exam date, mistake notebook and the daily exam plan.
// Run: node test/study.test.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const dir = path.join(__dirname, "..", "js");
const DAY = 86400000;

function makeEnv(saved) {
  const storage = new Map();
  if (saved) storage.set("taalmaatje.v1", JSON.stringify(saved));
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
  for (const file of ["data-a0.js", "data-a1.js", "data-a2.js", "data-b1.js", "i18n.js", "store.js", "study-plan.js", "exam-day.js", "phrases.js", "writing-kit.js"]) {
    vm.runInContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox, { filename: file });
  }
  const App = sandbox.window.App;
  App.icons = { check: "", calendar: "", exam: "" };
  return { App, store: App.store, plan: App.studyPlan, day: App.examDay, phrases: App.phrases, kit: App.writingKit, storage };
}

const same = (a, b, msg) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), msg);
const at = (y, m, d, h) => new Date(y, m - 1, d, h || 12).getTime();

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

console.log("Progress backup");

test("export → import restores words, XP, KNM, sessions and settings on another device", () => {
  const a = makeEnv();
  const ids = a.store.allWordIds();
  a.store.gradeWord(ids[0], "good");
  a.store.gradeWord(ids[1], "again");
  a.store.addXp(42);
  a.store.recordKnm("werk-1", true);
  a.store.setSetting("rate", 0.6);
  a.store.setExamDate("2027-03-15");
  a.store.logSession({ mode: "quiz", scope: "A0", correct: 3, total: 4, xp: 30 });
  const file = a.store.exportData(Date.UTC(2026, 11, 29));
  const parsed = JSON.parse(file);
  assert.strictEqual(parsed.app, "darwaza-dutch");
  assert.strictEqual(parsed.exportedAt, "2026-12-29T00:00:00.000Z");

  const b = makeEnv();
  assert.strictEqual(b.store.totalXp(), 0);
  assert.strictEqual(b.store.importData(file), true);
  assert.strictEqual(b.store.totalXp(), 42);
  assert.strictEqual(b.store.getWord(ids[0]).box, 1);
  assert.strictEqual(b.store.getWord(ids[1]).wrong, 1);
  assert.strictEqual(b.store.knmProgress()["werk-1"].correct, 1);
  assert.strictEqual(b.store.settings().rate, 0.6);
  assert.strictEqual(b.store.examDate(), "2027-03-15");
  assert.strictEqual(b.store.sessions()[0].xp, 30);
  assert.ok(b.storage.get("taalmaatje.v1").includes('"xp":42'), "restored data is saved");
});

test("import rejects files that aren't backups and leaves progress alone", () => {
  const { store } = makeEnv();
  store.addXp(10);
  for (const bad of ["", "not json", "[]", "null", "42", '{"hello":1}', '{"app":"darwaza-dutch","data":[]}', '{"words":{},"xp":"lots"}']) {
    assert.strictEqual(store.importData(bad), false, JSON.stringify(bad));
  }
  assert.strictEqual(store.totalXp(), 10);
});

test("import accepts a raw saved state and repairs malformed parts", () => {
  const { store } = makeEnv();
  const ok = store.importData(JSON.stringify({ xp: 7, words: {}, knm: "broken", sessions: "nope", settings: { rate: 0.6 }, plan: [] }));
  assert.strictEqual(ok, true);
  assert.strictEqual(store.totalXp(), 7);
  same(store.knmProgress(), {});
  same(store.sessions(), []);
  assert.strictEqual(store.settings().rate, 0.6);
  assert.strictEqual(store.settings().autoPlay, true, "missing settings get defaults");
  assert.strictEqual(store.examDate(), null);
});

console.log("Exam date + mistakes");

test("exam date: valid dates only, persists, survives a progress reset", () => {
  const { store, storage } = makeEnv();
  assert.strictEqual(store.examDate(), null);
  assert.strictEqual(store.setExamDate("2027-02-01"), "2027-02-01");
  assert.strictEqual(store.setExamDate("1 Feb"), null);
  store.setExamDate("2027-02-01");
  const again = makeEnv(JSON.parse(storage.get("taalmaatje.v1")));
  assert.strictEqual(again.store.examDate(), "2027-02-01");
  store.addXp(5);
  store.resetProgress();
  assert.strictEqual(store.totalXp(), 0);
  assert.strictEqual(store.examDate(), "2027-02-01");
});

test("mistake notebook: wrong words appear (newest first) and leave after two right answers", () => {
  const { store } = makeEnv();
  const [a, b, c] = store.allWordIds();
  store.gradeWord(a, "again", 1000);
  store.gradeWord(b, "good", 2000);
  store.gradeWord(c, "again", 3000);
  same(store.mistakeWordIds(), [c, a]);
  store.gradeWord(a, "good", 4000);
  same(store.mistakeWordIds(), [a, c], "one right answer is not enough");
  store.gradeWord(a, "good", 5000);
  same(store.mistakeWordIds(), [c]);
  store.gradeWord(c, "easy", 6000);
  same(store.mistakeWordIds(), [], "easy jumps two boxes");
});

console.log("Daily exam plan");

test("daysLeft counts calendar days (time of day and DST don't matter); phases", () => {
  const { plan } = makeEnv();
  assert.strictEqual(plan.daysLeft(null, at(2027, 1, 1)), null);
  assert.strictEqual(plan.daysLeft("2027-01-11", at(2027, 1, 1, 0)), 10);
  assert.strictEqual(plan.daysLeft("2027-01-11", at(2027, 1, 1, 23)), 10);
  assert.strictEqual(plan.daysLeft("2027-04-05", at(2027, 3, 20)), 16, "across the March DST change");
  assert.strictEqual(plan.daysLeft("2027-01-01", at(2027, 1, 3)), -2);
  same([null, -1, 0, 1, 7, 8, 21, 22, 60, 61].map(plan.phase), ["none", "past", "today", "last", "last", "final", "final", "build", "build", "steady"]);
});

test("skill of the day rotates through Lezen, Luisteren, Spreken, Schrijven", () => {
  const { plan } = makeEnv();
  const seen = [0, 1, 2, 3].map((i) => plan.skillOfDay(at(2027, 1, 1) + i * DAY));
  same(seen.slice().sort(), ["lezen", "luisteren", "schrijven", "spreken"]);
  assert.strictEqual(plan.skillOfDay(at(2027, 1, 1)), plan.skillOfDay(at(2027, 1, 5)));
  assert.strictEqual(plan.skillOfDay(at(2027, 1, 1, 1)), plan.skillOfDay(at(2027, 1, 1, 23)));
});

test("buildPlan: tasks tick off from today's sessions only; mistakes task only when needed", () => {
  const { plan } = makeEnv();
  const now = at(2027, 1, 10);
  const skill = plan.skillOfDay(now);
  let p = plan.buildPlan({ examDate: "2027-06-01", now, due: 30, mistakes: 0, sessions: [] });
  assert.strictEqual(p.phase, "steady");
  same(p.tasks.map((x) => x.id), ["words", "knm", "skill"]);
  assert.strictEqual(p.tasks[0].key, "plan_task_due");
  assert.strictEqual(p.tasks[0].vars.n, 12, "capped at 12");
  assert.strictEqual(p.tasks[2].action, "skill:" + skill);
  assert.strictEqual(p.done, 0);
  const sessions = [
    { ts: now - 3600000, mode: "quiz", scope: "A0" },
    { ts: now - 1800000, mode: "knm", scope: "KNM" },
    { ts: now - DAY, mode: skill, scope: "yesterday" },
    { ts: now - 600000, mode: "quiz", scope: "Mistakes", tag: "mistakes" }
  ];
  p = plan.buildPlan({ examDate: "2027-06-01", now, due: 0, mistakes: 3, sessions });
  same(p.tasks.map((x) => x.id), ["words", "mistakes", "knm", "skill"]);
  same(p.tasks.map((x) => x.done), [true, true, true, false], "yesterday's skill session doesn't count");
  assert.strictEqual(p.tasks[0].key, "plan_task_new");
  const onlyMistakes = plan.buildPlan({ now, due: 0, mistakes: 1, sessions: [sessions[3]] });
  assert.strictEqual(onlyMistakes.tasks[0].done, false, "mistake practice doesn't tick the words task");
  assert.strictEqual(onlyMistakes.phase, "none");
});

test("buildPlan: a weekly KNM mock in the last 21 days", () => {
  const { plan } = makeEnv();
  const now = at(2027, 1, 10);
  assert.ok(!plan.buildPlan({ examDate: "2027-02-15", now, sessions: [] }).tasks.some((x) => x.id === "mock"), "36 days: no mock yet");
  const p = plan.buildPlan({ examDate: "2027-01-25", now, sessions: [] });
  assert.ok(p.tasks.some((x) => x.id === "mock" && !x.done), "15 days: mock task");
  const mockAgo = (d) => [{ ts: now - d * DAY, mode: "knm", scope: "KNM mock exam" }];
  assert.ok(!plan.buildPlan({ examDate: "2027-01-25", now, sessions: mockAgo(3) }).tasks.some((x) => x.id === "mock"), "mock 3 days ago: not again");
  assert.ok(plan.buildPlan({ examDate: "2027-01-25", now, sessions: mockAgo(8) }).tasks.some((x) => x.id === "mock"), "mock 8 days ago: again");
  const today = plan.buildPlan({ examDate: "2027-01-25", now, sessions: mockAgo(0) });
  assert.ok(today.tasks.find((x) => x.id === "mock").done, "mock done today stays visible as done");
  assert.ok(!today.tasks.find((x) => x.id === "knm").done, "a mock doesn't tick the normal KNM quiz");
  assert.ok(!plan.buildPlan({ examDate: "2027-01-01", now, sessions: [] }).tasks.some((x) => x.id === "mock"), "past exam: no mock");
});

test("card html (EN + UR): setup form without a date, countdown and tasks with a date", () => {
  const { plan, store } = makeEnv();
  const now = at(2027, 1, 10);
  let html = plan.render(store, now).html;
  assert.ok(html.includes("Your exam plan") && html.includes("When is your exam?"));
  assert.ok(html.includes('data-plan-date value="" min="2027-01-10"'));
  assert.ok(!html.includes("plan-form-wrap\" hidden"), "form open without a date");
  assert.ok(html.includes("Today's plan") && html.includes("0 of 3 done"));
  store.setExamDate("2027-01-15");
  html = plan.render(store, now).html;
  assert.ok(html.includes("<b>5</b><span>days to go</span>"));
  assert.ok(html.includes("5 days to your exam."));
  assert.ok(html.includes("Last week: fix your mistakes"));
  assert.ok(html.includes('class="plan-form-wrap" hidden'));
  assert.ok(html.includes("KNM mock exam (40 questions, 45 minutes)"));
  assert.ok(html.includes('data-plan-action="examday"'), "exam-day guide link in the last week");
  assert.ok(html.includes('data-plan-action="smart"') && html.includes('data-plan-action="knm"'));
  store.setExamDate("2027-01-11");
  assert.ok(plan.render(store, now).html.includes("Your exam is tomorrow!"));
  store.setUiLang("ur");
  store.setExamDate("2027-03-01");
  html = plan.render(store, now).html;
  assert.ok(html.includes("آپ کا امتحانی منصوبہ") && html.includes("50 دن باقی ہیں"));
});

console.log("Exam-day guide");
test("exam-day guide: 4 groups, unique checklist ids, EN + UR text everywhere", () => {
  const { day } = makeEnv();
  same(day.GROUPS.map((g) => g.id), ["before", "day", "during", "after"]);
  const ids = day.checkItems().map((i) => i.id);
  assert.strictEqual(ids.length, 6);
  assert.strictEqual(new Set(ids).size, ids.length);
  day.GROUPS.forEach((g) => g.items.forEach((i) => {
    assert.ok(i.en && i.ur, "en + ur for " + (i.id || i.en));
    assert.ok(/[\u0600-\u06ff]/.test(i.ur), "Urdu script: " + i.en);
  }));
});

test("exam-day checklist: ticks persist, count updates, reset clears; html EN + UR", () => {
  const { day, store, storage } = makeEnv();
  let html = day.sectionHtml(store);
  assert.ok(html.includes('id="examday"') && html.includes("Exam-day guide") && html.includes("0 of 6 ready"));
  assert.strictEqual((html.match(/data-examday-check=/g) || []).length, 6);
  assert.ok(html.includes("During the exam") && html.includes("Mijn Inburgering"));
  store.toggleChecklist("ed-id");
  store.toggleChecklist("ed-route");
  same(day.readyCount(store), { done: 2, total: 6 });
  assert.ok(day.sectionHtml(store).includes('data-examday-check="ed-id" aria-pressed="true"'));
  const again = makeEnv(JSON.parse(storage.get("taalmaatje.v1")));
  same(again.day.readyCount(again.store), { done: 2, total: 6 }, "persisted");
  store.toggleChecklist("ed-id");
  same(day.readyCount(store), { done: 1, total: 6 });
  store.resetProgress();
  same(day.readyCount(store), { done: 0, total: 6 }, "reset clears");
  store.toggleChecklist("ed-date");
  store.setUiLang("ur");
  html = day.sectionHtml(store);
  assert.ok(html.includes("امتحان کے دن کی رہنمائی") && html.includes("6 میں سے 1 تیار"));
});

console.log("Survival phrases");
test("survival phrases: 3 groups, unique Dutch, EN + UR, audio + slow audio, Dutch stays LTR in Urdu", () => {
  const { phrases, store } = makeEnv();
  same(phrases.GROUPS.map((g) => g.id), ["understand", "ask", "speak"]);
  const list = phrases.all();
  assert.ok(list.length >= 18);
  assert.strictEqual(new Set(list.map((p) => p.nl)).size, list.length, "unique Dutch");
  list.forEach((p) => assert.ok(p.nl && p.en && /[\u0600-\u06ff]/.test(p.ur), p.nl));
  let html = phrases.sectionHtml();
  assert.ok(html.includes('id="phrases"') && html.includes("Survival phrases"));
  assert.strictEqual((html.match(/data-audio="/g) || []).length, list.length);
  assert.strictEqual((html.match(/data-audio-slow="/g) || []).length, list.length);
  assert.ok(html.includes('data-audio="Kunt u dat herhalen, alstublieft?"'));
  assert.ok(html.includes("Could you repeat that, please?"));
  store.setUiLang("ur");
  html = phrases.sectionHtml();
  assert.ok(html.includes("کام آنے والے جملے") && html.includes("مجھے سمجھ نہیں آیا۔"));
  assert.ok(html.includes('lang="nl" dir="ltr">Ik begrijp het niet.'));
});

console.log("Writing toolkit");
test("writing kit form checks: names, dates, addresses, postcodes, phone numbers, email", () => {
  const { kit } = makeEnv();
  const ok = (kind, v) => assert.strictEqual(kit.checkField(kind, v), "", kind + " should accept " + v);
  const bad = (kind, v, key) => assert.strictEqual(kit.checkField(kind, v), key, kind + " should reject " + v);
  ok("name", "Amina"); ok("name", "De Vries"); ok("name", "Çelik"); ok("name", "O'Neill");
  bad("name", "amina", "wk_err_name"); bad("name", "Amina3", "wk_err_name"); bad("name", "  ", "wk_err_empty");
  ok("date", "03-05-1990"); ok("date", "29-02-2000");
  bad("date", "3-5-1990", "wk_err_date"); bad("date", "31-02-1990", "wk_err_date"); bad("date", "1990-05-03", "wk_err_date"); bad("date", "01-01-2999", "wk_err_date");
  ok("address", "Lindestraat 12"); ok("address", "Van Goghstraat 5a"); ok("address", "Kerkweg 10-2");
  bad("address", "12 Lindestraat", "wk_err_address"); bad("address", "Lindestraat", "wk_err_address");
  ok("postcode", "3511 AB");
  bad("postcode", "3511ab", "wk_err_postcode_style"); bad("postcode", "3511AB", "wk_err_postcode_style");
  bad("postcode", "0511 AB", "wk_err_postcode"); bad("postcode", "351 AB", "wk_err_postcode");
  ok("phone", "06 12345678"); ok("phone", "0612345678"); ok("phone", "+31 6 12345678"); ok("phone", "030-1234567");
  bad("phone", "12345", "wk_err_phone"); bad("phone", "06 1234", "wk_err_phone");
  ok("email", "amina.khan@voorbeeld.nl"); bad("email", "amina@", "wk_err_email"); bad("email", "amina khan@x.nl", "wk_err_email");
});

test("writing kit: form score, starters with audio, EN + UR html", () => {
  const { kit, store } = makeEnv();
  const good = { voornaam: "Amina", achternaam: "Khan", geboortedatum: "03-05-1990", adres: "Lindestraat 12", postcode: "3511 AB", woonplaats: "Utrecht", telefoon: "06 12345678", email: "a.khan@voorbeeld.nl" };
  same(kit.checkForm(good), { ok: 8, total: 8, errors: {} });
  const res = kit.checkForm(Object.assign({}, good, { postcode: "3511ab", email: "" }));
  assert.strictEqual(res.ok, 6);
  same(res.errors, { postcode: "wk_err_postcode_style", email: "wk_err_empty" });
  const all = kit.STARTERS.reduce((a, g) => a.concat(g.items), []);
  assert.strictEqual(new Set(all.map((p) => p.nl)).size, all.length, "unique starters");
  all.forEach((p) => assert.ok(p.en && /[\u0600-\u06ff]/.test(p.ur), p.nl));
  let html = kit.sectionHtml();
  assert.ok(html.includes('id="writing"') && html.includes("Writing toolkit (Schrijven)"));
  assert.strictEqual((html.match(/data-audio="/g) || []).length, all.length);
  assert.strictEqual((html.match(/data-wk-input="/g) || []).length, kit.FIELDS.length);
  assert.ok(html.includes("Geachte heer De Boer,") && html.includes("Groetjes,"));
  assert.ok(html.includes('placeholder="3511 AB"'));
  store.setUiLang("ur");
  html = kit.sectionHtml();
  assert.ok(html.includes("لکھنے کا ٹول کٹ") && html.includes("تاریخِ پیدائش") && html.includes('lang="nl" dir="ltr">Geboortedatum'));
});

console.log("\n" + passed + " tests passed" + (process.exitCode ? " (with failures)" : ""));

// Vocabulary catalog, persistent progress, spaced repetition and word selection.
(function () {
  const App = (window.App = window.App || {});
  const KEY = "taalmaatje.v1";
  const LEVEL_ORDER = ["A0", "A1", "A2", "B1"];
  // Minutes until the next review, indexed by box 0..6.
  const INTERVALS_MIN = [5, 24 * 60, 3 * 24 * 60, 7 * 24 * 60, 14 * 24 * 60, 30 * 24 * 60, 60 * 24 * 60];
  const MASTERED_BOX = 4;
  const MAX_BOX = 6;

  // ---------- catalog ----------
  let catalogCache = null;

  function catalog() {
    if (catalogCache) return catalogCache;
    const levels = (window.DUTCH_LEVELS || [])
      .slice()
      .sort((a, b) => LEVEL_ORDER.indexOf(a.id) - LEVEL_ORDER.indexOf(b.id));
    const words = [];
    const units = [];
    const byId = {};
    const unitById = {};
    const levelById = {};

    levels.forEach((level) => {
      const levelRec = { id: level.id, title: level.title, blurb: level.blurb, units: [], wordIds: [] };
      levelById[level.id] = levelRec;
      level.units.forEach((unit) => {
        const rec = { id: unit.id, levelId: level.id, emoji: unit.emoji, title: unit.title, wordIds: [] };
        unit.words.forEach((raw, i) => {
          const id = unit.id + "-" + i;
          const w = {
            id,
            levelId: level.id,
            unitId: unit.id,
            idx: words.length,
            nl: raw.nl.trim(),
            en: raw.en.trim(),
            ur: raw.ur.trim(),
            pos: raw.pos || "other",
            art: raw.art || "",
            pl: raw.pl || "",
            xNl: raw.xNl || "",
            xEn: raw.xEn || "",
            xUr: raw.xUr || ""
          };
          w.full = w.art ? w.art + " " + w.nl : w.nl;
          words.push(w);
          byId[id] = w;
          rec.wordIds.push(id);
        });
        units.push(rec);
        unitById[unit.id] = rec;
        levelRec.units.push(rec);
        levelRec.wordIds = levelRec.wordIds.concat(rec.wordIds);
      });
    });

    catalogCache = { levels, words, units, byId, unitById, levelById };
    return catalogCache;
  }

  function levelWordIds(levelId) {
    const level = catalog().levelById[levelId];
    return level ? level.units.flatMap((u) => u.wordIds) : [];
  }

  function allWordIds() {
    return catalog().words.map((w) => w.id);
  }

  // ---------- state ----------
  function defaultState() {
    return {
      version: 1,
      uiLang: "en",
      xp: 0,
      daily: { day: null, xp: 0, goal: 50 },
      streak: { count: 0, lastDay: null },
      words: {},
      knm: {},
      examSkills: {},
      checklist: {},
      sessions: [],
      plan: { examDate: null },
      settings: { rate: 0.9, autoPlay: true, sound: true }
    };
  }

  // Merge saved data onto the defaults, dropping anything malformed.
  function normalize(parsed) {
    const base = defaultState();
    const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
    return Object.assign(base, parsed, {
      daily: Object.assign(base.daily, obj(parsed.daily)),
      streak: Object.assign(base.streak, obj(parsed.streak)),
      settings: Object.assign(base.settings, obj(parsed.settings)),
      plan: Object.assign(base.plan, obj(parsed.plan)),
      words: obj(parsed.words),
      knm: obj(parsed.knm),
      examSkills: obj(parsed.examSkills),
      checklist: obj(parsed.checklist),
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : []
    });
  }

  function load() {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaultState();
      return normalize(parsed);
    } catch (e) {
      return defaultState();
    }
  }

  let state = load();

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* storage may be unavailable (private mode) */ }
  }

  function dayKey(d) {
    const x = d || new Date();
    const p = (n) => String(n).padStart(2, "0");
    return x.getFullYear() + "-" + p(x.getMonth() + 1) + "-" + p(x.getDate());
  }

  // ---------- preferences ----------
  function uiLang() {
    return state.uiLang === "ur" ? "ur" : "en";
  }
  function setUiLang(lang) {
    state.uiLang = lang === "ur" ? "ur" : "en";
    save();
  }
  function settings() {
    return state.settings;
  }
  function setSetting(key, value) {
    state.settings[key] = value;
    save();
  }

  // ---------- per-word progress ----------
  function getWord(id) {
    return state.words[id] || null;
  }
  function isNew(id) {
    const s = state.words[id];
    return !s || !s.seen;
  }
  function isMastered(id) {
    const s = state.words[id];
    return !!s && s.box >= MASTERED_BOX;
  }
  function isDue(id, now) {
    const s = state.words[id];
    return !!s && s.seen > 0 && s.due <= (now || Date.now());
  }
  function wordStatus(id, now) {
    if (isMastered(id)) return "mastered";
    if (isNew(id)) return "new";
    if (isDue(id, now)) return "due";
    return "learning";
  }

  // grade: "again" | "hard" | "good" | "easy"
  function gradeWord(id, grade, now) {
    now = now || Date.now();
    const s = state.words[id] || { box: 0, due: now, seen: 0, correct: 0, wrong: 0, last: 0 };
    s.seen += 1;
    s.last = now;
    if (grade === "again") {
      s.box = 0;
      s.wrong += 1;
      s.due = now + INTERVALS_MIN[0] * 60000;
    } else if (grade === "hard") {
      s.correct += 1;
      s.due = now + INTERVALS_MIN[Math.min(s.box, 1)] * 60000;
    } else {
      const step = grade === "easy" ? 2 : 1;
      s.box = Math.min(MAX_BOX, s.box + step);
      s.correct += 1;
      s.due = now + INTERVALS_MIN[s.box] * 60000;
    }
    state.words[id] = s;
    save();
    return s;
  }

  // ---------- exam (KNM) progress ----------
  // Per-question stats: { [questionId]: { seen, correct, last, lastOk } }.
  function knmProgress() {
    return state.knm;
  }
  function recordKnm(id, ok) {
    const s = state.knm[id] || { seen: 0, correct: 0, last: 0 };
    s.seen += 1;
    if (ok) s.correct += 1;
    s.last = Date.now();
    s.lastOk = !!ok;
    state.knm[id] = s;
    save();
    return s;
  }

  // ---------- exam skills progress ----------
  // Per-skill stats: { [skill]: { sessions, correct, total, items: { [itemId]: true }, last } }.
  function skillProgress() {
    return state.examSkills;
  }
  function recordSkill(skill, result) {
    const r = result || {};
    const s = state.examSkills[skill] || { sessions: 0, correct: 0, total: 0, items: {}, last: 0 };
    s.sessions += 1;
    s.correct += r.correct || 0;
    s.total += r.total || 0;
    if (Array.isArray(r.items)) r.items.forEach((id) => { if (id != null) s.items[String(id)] = true; });
    s.last = Date.now();
    state.examSkills[skill] = s;
    save();
    return s;
  }

  // ---------- before-exam checklist ----------
  function checklist() {
    return state.checklist;
  }
  function toggleChecklist(id) {
    const key = String(id);
    if (state.checklist[key]) delete state.checklist[key];
    else state.checklist[key] = true;
    save();
    return !!state.checklist[key];
  }

  // ---------- XP, daily goal, streak ----------
  function addXp(amount, now) {
    if (!amount) return;
    const d = now ? new Date(now) : new Date();
    const today = dayKey(d);
    if (state.daily.day !== today) {
      state.daily.day = today;
      state.daily.xp = 0;
    }
    state.daily.xp += amount;
    state.xp += amount;
    if (state.streak.lastDay !== today) {
      const y = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
      state.streak.count = state.streak.lastDay === dayKey(y) ? state.streak.count + 1 : 1;
      state.streak.lastDay = today;
    }
    save();
  }

  function totalXp() {
    return state.xp;
  }
  function currentStreak() {
    const today = dayKey();
    const y = new Date();
    y.setDate(y.getDate() - 1);
    if (state.streak.lastDay === today || state.streak.lastDay === dayKey(y)) return state.streak.count;
    return 0;
  }
  function todayXp() {
    return state.daily.day === dayKey() ? state.daily.xp : 0;
  }
  function dailyGoal() {
    return state.daily.goal || 50;
  }

  // ---------- sessions ----------
  function logSession(entry) {
    state.sessions.unshift(Object.assign({ ts: Date.now() }, entry));
    state.sessions = state.sessions.slice(0, 20);
    save();
  }
  function sessions() {
    return state.sessions.slice();
  }

  // ---------- statistics ----------
  function statsFor(wordIds, now) {
    const t = now || Date.now();
    const out = { total: wordIds.length, mastered: 0, learning: 0, fresh: 0, due: 0 };
    wordIds.forEach((id) => {
      const st = wordStatus(id, t);
      if (st === "mastered") out.mastered++;
      else if (st === "new") out.fresh++;
      else {
        out.learning++;
        if (st === "due") out.due++;
      }
    });
    return out;
  }
  function unitStats(unitId, now) {
    const u = catalog().unitById[unitId];
    return statsFor(u ? u.wordIds : [], now);
  }
  function levelStats(levelId, now) {
    return statsFor(levelWordIds(levelId), now);
  }
  function overallStats(now) {
    return statsFor(allWordIds(), now);
  }
  function dueWordIds(now) {
    const t = now || Date.now();
    return catalog().words.filter((w) => isDue(w.id, t)).map((w) => w.id);
  }

  // The first level that is not yet ~90% mastered; B1 when everything is.
  function recommendedLevel() {
    const cat = catalog();
    for (const level of cat.levels) {
      const s = levelStats(level.id);
      if (s.total === 0 || s.mastered / s.total < 0.9) return level.id;
    }
    return cat.levels[cat.levels.length - 1].id;
  }

  // ---------- deterministic-friendly randomness ----------
  function shuffle(arr, rng) {
    const a = arr.slice();
    const r = rng || Math.random;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  // Pick up to `limit` words from a scope. Due reviews come first, then
  // learning words, then new words; ties are shuffled.
  function pickWords(scope, limit, now) {
    const cat = catalog();
    const nowMs = now || Date.now();
    let pool;
    if (scope.type === "unit") {
      const u = cat.unitById[scope.unitId];
      pool = u ? u.wordIds : [];
    } else if (scope.type === "level") {
      pool = levelWordIds(scope.levelId);
    } else if (scope.type === "due") {
      pool = dueWordIds(nowMs);
    } else if (scope.type === "words") {
      pool = Array.isArray(scope.words) ? scope.words.filter((id) => cat.byId[id]) : [];
    } else {
      pool = allWordIds();
    }
    const unique = Array.from(new Set(pool));
    const ranked = shuffle(unique)
      .map((id, i) => {
        const s = state.words[id];
        let tier = 2;
        let overdue = 0;
        let box = 0;
        if (s && s.seen > 0) {
          box = s.box;
          if (s.due <= nowMs) {
            tier = 0;
            overdue = nowMs - s.due;
          } else {
            tier = 1;
          }
        }
        return { id, i, tier, overdue, box };
      })
      .sort((a, b) => a.tier - b.tier || b.overdue - a.overdue || a.box - b.box || a.i - b.i)
      .map((x) => x.id);
    return ranked.slice(0, limit);
  }

  // Smart mix: due reviews from any level, then the weakest learning words and
  // new words of the recommended level.
  function smartWordIds(limit, now) {
    const cat = catalog();
    const nowMs = now || Date.now();
    const rec = recommendedLevel();
    const levelIds = levelWordIds(rec);
    const picked = [];
    const push = (id) => {
      if (id && picked.length < limit && !picked.includes(id) && cat.byId[id]) picked.push(id);
    };

    dueWordIds(nowMs)
      .sort((a, b) => state.words[a].due - state.words[b].due)
      .forEach(push);

    shuffle(levelIds)
      .sort((a, b) => {
        const sa = state.words[a];
        const sb = state.words[b];
        const ba = sa && sa.seen ? sa.box : 99;
        const bb = sb && sb.seen ? sb.box : 99;
        return ba - bb;
      })
      .forEach(push);

    shuffle(levelIds.filter(isNew)).forEach(push);
    shuffle(allWordIds()).forEach(push);
    return picked;
  }

  // ---------- backup ----------
  const BACKUP_APP = "darwaza-dutch";

  function exportData(now) {
    return JSON.stringify({ app: BACKUP_APP, version: 1, exportedAt: new Date(now || Date.now()).toISOString(), data: state }, null, 2);
  }

  // Replace all progress with a backup file's contents. Returns true, or false for anything that isn't a backup.
  function importData(text) {
    let parsed;
    try {
      parsed = JSON.parse(String(text));
    } catch (e) {
      return false;
    }
    if (!parsed || typeof parsed !== "object") return false;
    const data = parsed.app === BACKUP_APP ? parsed.data : parsed;
    if (!data || typeof data !== "object" || Array.isArray(data)) return false;
    if (typeof data.words !== "object" || typeof data.xp !== "number") return false;
    state = normalize(data);
    save();
    return true;
  }

  // ---------- exam plan ----------
  function examDate() {
    const d = state.plan && state.plan.examDate;
    return typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null;
  }

  function setExamDate(d) {
    state.plan.examDate = typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null;
    save();
    return state.plan.examDate;
  }

  // ---------- mistakes ----------
  // Words answered wrong at least once and not yet answered right twice since (box < 2), most recent first.
  const MISTAKE_FIXED_BOX = 2;
  function mistakeWordIds() {
    const byId = catalog().byId;
    return Object.keys(state.words)
      .filter((id) => byId[id] && state.words[id].wrong > 0 && state.words[id].box < MISTAKE_FIXED_BOX)
      .sort((a, b) => (state.words[b].last || 0) - (state.words[a].last || 0));
  }

  function resetProgress() {
    const keepLang = state.uiLang;
    const keepSettings = state.settings;
    const keepPlan = state.plan;
    state = defaultState();
    state.uiLang = keepLang;
    state.settings = keepSettings;
    state.plan = keepPlan;
    save();
  }

  App.store = {
    KEY,
    LEVEL_ORDER,
    INTERVALS_MIN,
    MASTERED_BOX,
    catalog,
    levelWordIds,
    allWordIds,
    uiLang,
    setUiLang,
    settings,
    setSetting,
    getWord,
    isNew,
    isMastered,
    isDue,
    wordStatus,
    gradeWord,
    knmProgress,
    recordKnm,
    skillProgress,
    recordSkill,
    checklist,
    toggleChecklist,
    addXp,
    totalXp,
    currentStreak,
    todayXp,
    dailyGoal,
    logSession,
    sessions,
    statsFor,
    unitStats,
    levelStats,
    overallStats,
    dueWordIds,
    recommendedLevel,
    shuffle,
    pickWords,
    smartWordIds,
    resetProgress,
    exportData,
    importData,
    examDate,
    setExamDate,
    mistakeWordIds,
    dayKey
  };
})();

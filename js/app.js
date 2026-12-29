// Darwaza Dutch app shell, pages, routing and settings.
(function () {
  const App = (window.App = window.App || {});
  const esc = App.esc;
  const t = (k, v) => App.t(k, v);
  const store = App.store;
  const icons = (App.icons = App.icons || {});

  // ---------- icons ----------
  const ICONS = {
    speaker: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 4.5a9.5 9.5 0 0 1 0 15"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z" fill="currentColor" stroke="none"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    words: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    settings: '<path d="M4 6h9"/><path d="M17 6h3"/><path d="M4 12h3"/><path d="M11 12h9"/><path d="M4 18h11"/><path d="M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    cards: '<rect x="3" y="8" width="13" height="13" rx="2"/><path d="M8 4h11a2 2 0 0 1 2 2v12"/>',
    headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="m4 4 5 5"/>',
    sparkles: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 4.9.7c0 1.6-2.4 2.3-2.4 2.3"/><path d="M12 17h.01"/>',
    trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>',
    play: '<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
    exam: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><path d="M22 10v6"/>'
  };
  Object.keys(ICONS).forEach((name) => {
    icons[name] = '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICONS[name] + "</svg>";
  });

  // ---------- shared helpers ----------
  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));

  function levelName(level) {
    return App.isUr() ? App.ur(level.title.ur) : esc(level.title.en);
  }
  function unitName(unit) {
    return App.isUr() ? App.ur(unit.title.ur) : esc(unit.title.en);
  }
  function pct(a, b) {
    return b ? Math.max(0, Math.min(100, Math.round((a / b) * 100))) : 0;
  }
  function barHtml(percent, cls) {
    return '<div class="bar ' + (cls || "") + '" aria-hidden="true"><span style="width:' + Math.max(0, Math.min(100, percent)) + '%"></span></div>';
  }
  function levelChip(levelId) {
    return '<span class="chip level-' + levelId + '">' + levelId + "</span>";
  }
  function audioBtn(text, cls, extra) {
    return '<button class="audio-btn ' + (cls || "small") + '" type="button" data-audio="' + esc(text) + '" aria-label="' + t("play_audio") + '" title="' + t("play_audio") + '"' + (extra || "") + ">" + icons.speaker + "</button>";
  }
  function statusInfo(wordId, now) {
    const st = store.wordStatus(wordId, now);
    const label = st === "mastered" ? t("mastered_badge") : st === "due" ? t("due_badge") : st === "learning" ? t("learning_badge") : t("new_badge");
    return { key: st, label };
  }
  function posLabel(word) {
    return t("pos_" + (word.pos || "other"));
  }
  function exampleBox(w, compact) {
    return '<div class="example-box' + (compact ? " compact" : "") + '">' +
      '<div class="ex-nl nl">' + esc(w.xNl) + " " + audioBtn(w.xNl, "tiny") + "</div>" +
      '<div class="ex-en">' + esc(w.xEn) + "</div>" +
      '<div class="ex-ur">' + App.ur(w.xUr) + "</div>" +
      "</div>";
  }
  function wordOfDay() {
    const words = store.catalog().words;
    if (!words.length) return null;
    const now = new Date();
    const dayNum = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return words[((dayNum % words.length) + words.length) % words.length];
  }
  function formatSessionTime(ts) {
    try {
      const d = new Date(ts);
      const lang = App.isUr() ? "ur-PK" : "en-GB";
      return d.toLocaleDateString(lang, { day: "numeric", month: "short" }) + " · " + d.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit", hour12: false });
    } catch (e) {
      return "";
    }
  }
  function modeLabel(mode) {
    return t("session_" + mode);
  }
  const MODE_ICONS = { flashcards: "cards", quiz: "help", listening: "headphones", typing: "keyboard", match: "shuffle", smart: "sparkles", knm: "exam", lezen: "book", luisteren: "headphones", spreken: "mic", schrijven: "keyboard", hacks: "sparkles", pairs: "headphones", builder: "shuffle", grammar: "book" };
  const MODES = ["flashcards", "quiz", "listening", "typing", "match", "smart"];

  // ---------- app state ----------
  const ui = {
    route: { name: "home", levelId: null, params: {}, hash: "#/" },
    lastHash: null,
    words: { query: "", level: "all", unit: "all", limit: 12 },
    practice: { mode: "smart", scopeKey: "smart" },
    openUnits: {},
    scrollKeeper: null
  };

  function parseRoute() {
    const raw = String(location.hash || "#/").replace(/^#\/?/, "");
    const parts = raw.split("?");
    const params = {};
    (parts[1] || "").split("&").forEach((kv) => {
      if (!kv) return;
      const i = kv.indexOf("=");
      const k = decodeURIComponent(i < 0 ? kv : kv.slice(0, i));
      const v = decodeURIComponent(i < 0 ? "" : kv.slice(i + 1));
      params[k] = v;
    });
    const seg = (parts[0] || "").split("/").filter(Boolean);
    let name = "home";
    let levelId = null;
    if (seg[0] === "level" && seg[1]) {
      name = "level";
      levelId = decodeURIComponent(seg[1]).toUpperCase();
    } else if (seg[0] === "words") name = "words";
    else if (seg[0] === "practice") name = "practice";
    else if (seg[0] === "exam") name = "exam";
    else if (seg[0] === "hacks") name = "hacks";
    else if (seg[0] === "guide") name = "guide";
    else if (seg[0] === "mistakes") name = "mistakes";
    else if (seg[0] === "progress") name = "progress";
    return { name, levelId, params, hash: location.hash || "#/" };
  }

  function applyRouteParams(route) {
    const cat = store.catalog();
    if (route.name === "words") {
      const w = ui.words;
      const hadChange = "level" in route.params || "unit" in route.params;
      if ("unit" in route.params && cat.unitById[route.params.unit]) {
        w.unit = route.params.unit;
        w.level = cat.unitById[w.unit].levelId;
      } else if ("level" in route.params && (route.params.level === "all" || cat.levelById[route.params.level])) {
        w.level = route.params.level;
        w.unit = "all";
      }
      if (hadChange) {
        w.limit = 12;
        w.query = "";
      }
    }
    if (route.name === "practice") {
      if (route.params.mode && MODES.includes(route.params.mode)) ui.practice.mode = route.params.mode;
      const sc = route.params.scope;
      if (sc && validScopeKey(sc)) ui.practice.scopeKey = sc;
    }
  }

  function syncDoc() {
    const lang = store.uiLang();
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ur" ? "rtl" : "ltr";
    document.body.classList.toggle("ui-ur", lang === "ur");
    document.title = lang === "ur" ? "Darwaza Dutch — ڈچ سیکھیں" : "Darwaza Dutch — Learn Dutch";
  }

  // ---------- shell ----------
  const NAV = [
    { id: "home", href: "#/", icon: "home", key: "nav_home" },
    { id: "words", href: "#/words", icon: "words", key: "nav_words" },
    { id: "hacks", href: "#/hacks", icon: "sparkles", key: "nav_hacks" },
    { id: "guide", href: "#/guide", icon: "book", key: "nav_guide" },
    { id: "practice", href: "#/practice", icon: "target", key: "nav_practice" },
    { id: "exam", href: "#/exam", icon: "exam", key: "nav_exam" },
    { id: "progress", href: "#/progress", icon: "chart", key: "nav_progress" }
  ];

  function topbarHtml(route) {
    const lang = store.uiLang();
    const active = route.name === "level" ? "home" : route.name;
    const links = NAV.map((n) =>
      '<a class="nav-link' + (active === n.id ? " active" : "") + '" href="' + n.href + '"' + (active === n.id ? ' aria-current="page"' : "") + ">" + icons[n.icon] + "<span>" + t(n.key) + "</span></a>"
    ).join("");
    return '<header class="topbar"><div class="topbar-inner">' +
      '<a class="brand" href="#/" aria-label="' + t("appName") + '"><span class="brand-mark" aria-hidden="true"><svg viewBox="104 104 304 344" width="22" height="25"><path d="M140 420V236a116 116 0 0 1 232 0v184z" fill="#fff"/><path d="M172 420V240a84 84 0 0 1 168 0v180z" fill="#fcd34d"/><path d="M172 232L252 256V444L172 420z" fill="#fff"/><rect x="112" y="416" width="288" height="16" rx="8" fill="#fff"/></svg></span>' +
      '<span class="brand-text"><span class="brand-name">' + t("appName") + '</span><span class="brand-tag">' + t("tagline") + "</span></span></a>" +
      '<nav class="topnav" aria-label="' + t("nav_home") + '">' + links + "</nav>" +
      '<div class="topbar-actions">' +
      '<div class="lang-switch" role="group" aria-label="' + t("ui_lang") + '">' +
      '<button type="button" class="lang-btn' + (lang === "en" ? " active" : "") + '" data-lang="en" lang="en" aria-pressed="' + (lang === "en") + '">EN</button>' +
      '<button type="button" class="lang-btn ur' + (lang === "ur" ? " active" : "") + '" data-lang="ur" lang="ur" aria-pressed="' + (lang === "ur") + '">اردو</button>' +
      "</div>" +
      '<button type="button" class="icon-btn topbar-settings" aria-label="' + t("settings_title") + '" title="' + t("settings_title") + '">' + icons.settings + "</button>" +
      "</div></div></header>";
  }

  function bottomNavHtml(route) {
    const active = route.name === "level" ? "home" : route.name;
    return '<nav class="bottom-nav" aria-label="' + t("nav_home") + '">' +
      NAV.map((n) => '<a class="bnav-link' + (active === n.id ? " active" : "") + '" href="' + n.href + '"' + (active === n.id ? ' aria-current="page"' : "") + ">" + icons[n.icon] + "<span>" + t(n.key) + "</span></a>").join("") +
      "</nav>";
  }

  // ---------- page: home ----------
  function renderHome() {
    const cat = store.catalog();
    const st = store.overallStats();
    const streak = store.currentStreak();
    const today = store.todayXp();
    const goal = store.dailyGoal();
    const goalPct = pct(today, goal);
    const rec = store.recommendedLevel();

    const heroCta = st.due > 0 ? t(st.due === 1 ? "hero_cta_due_one" : "hero_cta_due", { n: st.due }) : t("hero_cta_new");
    const hero = '<section class="hero">' +
      '<div class="hero-copy">' +
      '<span class="eyebrow">' + icons.sparkles + " A0 – B1 · " + t("lang_en") + " + " + App.ur(t("lang_ur")) + "</span>" +
      "<h1>" + t("hero_title") + "</h1>" +
      '<p class="hero-sub">' + t("hero_sub") + "</p>" +
      '<div class="hero-actions">' +
      '<button type="button" class="btn primary lg" data-action="start-smart">' + icons.play + " " + heroCta + "</button>" +
      '<a class="btn ghost lg" href="#/practice">' + t("start_practice") + " " + icons.arrowRight + "</a>" +
      "</div></div>" +
      '<div class="hero-art" aria-hidden="true">' +
      '<div class="hero-blob"></div>' +
      '<div class="hero-card c1"><span class="chip level-A0">A0</span><b lang="nl" dir="ltr">hallo</b><span class="hc-mean">hello</span><span class="hc-ur ur" lang="ur" dir="rtl">ہیلو</span></div>' +
      '<div class="hero-card c2"><span class="chip level-A1">A1</span><b lang="nl" dir="ltr">de fiets</b><span class="hc-mean">bicycle</span><span class="hc-ur ur" lang="ur" dir="rtl">سائیکل</span></div>' +
      '<div class="hero-card c3"><span class="chip level-A2">A2</span><b lang="nl" dir="ltr">de reis</b><span class="hc-mean">journey</span><span class="hc-ur ur" lang="ur" dir="rtl">سفر</span></div>' +
      "</div></section>";

    const stats = '<section class="stats-row" aria-label="' + t("progress_title") + '">' +
      statCard("star", "orange", st.mastered + "<small>/" + st.total + "</small>", t("stat_mastered")) +
      statCard("bolt", "teal", String(st.learning), t("stat_learning")) +
      statCard("calendar", "blue", String(st.due), t("stat_due")) +
      statCard("trophy", "yellow", String(store.totalXp()), t("stat_xp")) +
      "</section>";

    const streakCard = '<section class="home-grid">' +
      '<div class="card streak-card">' +
      '<span class="round-icon flame">' + icons.flame + "</span>" +
      "<div><b class=\"big-num\">" + streak + '</b><span class="muted">' + (streak > 0 ? t("streak_days", { n: streak }) : t("streak_zero")) + "</span></div>" +
      "</div>" +
      '<div class="card goal-card">' +
      '<div class="goal-head"><span class="round-icon teal">' + icons.target + "</span><b>" + t("daily_goal") + '</b><span class="goal-xp">' + t("daily_xp", { n: today, goal }) + (today >= goal ? " · " + t("goal_done") : "") + "</span></div>" +
      barHtml(goalPct, "goal-bar") +
      "</div></section>";

    const levelCards = cat.levels.map((level) => {
      const ls = store.levelStats(level.id);
      const p = pct(ls.mastered, ls.total);
      return '<a class="level-card lvl-' + level.id + (level.id === rec ? " recommended" : "") + '" href="#/level/' + level.id + '">' +
        '<div class="level-top">' + levelChip(level.id) + (level.id === rec ? '<span class="rec-tag">' + icons.sparkles + " " + t("recommended") + "</span>" : "") + "</div>" +
        '<h3>' + levelName(level) + "</h3>" +
        '<p class="muted level-blurb">' + (App.isUr() ? App.ur(level.blurb.ur) : esc(level.blurb.en)) + "</p>" +
        '<div class="level-progress">' + barHtml(p) + '<span class="muted small">' + t("mastered_of", { done: ls.mastered, total: ls.total }) + " · " + t("words_count", { n: ls.total }) + "</span></div>" +
        '<span class="level-link">' + t("level_open") + " " + icons.arrowRight + "</span>" +
        "</a>";
    }).join("");

    const levelsSection = '<section class="section"><div class="section-head"><h2>' + t("levels_title") + "</h2></div>" +
      '<div class="levels-grid">' + levelCards + "</div></section>";

    const quickTiles = MODES.map((mode) =>
      '<button type="button" class="mode-tile mode-' + mode + '" data-quick="' + mode + '">' +
      '<span class="mode-icon">' + icons[MODE_ICONS[mode]] + "</span>" +
      '<span class="mode-copy"><b>' + t("mode_" + mode) + "</b><span>" + t("mode_" + mode + "_desc") + "</span></span>" +
      "</button>"
    ).join("");
    const quick = '<section class="section"><div class="section-head"><h2>' + t("quick_title") + '</h2><p class="muted">' + t("quick_sub") + " · " + t("recommended") + ": " + levelChip(rec) + "</p></div>" +
      '<div class="modes-grid">' + quickTiles + "</div></section>";

    const wod = wordOfDay();
    let wodHtml = "";
    if (wod) {
      const unit = cat.unitById[wod.unitId];
      const ws = statusInfo(wod.id);
      wodHtml = '<section class="section"><div class="section-head"><h2>' + t("word_of_day") + "</h2></div>" +
        '<div class="card wod-card">' +
        '<div class="wod-main">' +
        '<div class="wod-meta">' + levelChip(wod.levelId) + '<span class="chip ghost">' + unit.emoji + " " + unitName(unit) + '</span><span class="chip soft">' + posLabel(wod) + '</span><span class="status-badge ' + ws.key + '">' + ws.label + "</span></div>" +
        '<div class="wod-word-row"><span class="wod-word nl" lang="nl" dir="ltr">' + (wod.art ? '<span class="art">' + esc(wod.art) + "</span> " : "") + esc(wod.nl) + "</span>" + audioBtn(wod.full, "big") + "</div>" +
        '<div class="wod-mean"><span class="lang-tag">EN</span> ' + esc(wod.en) + "</div>" +
        '<div class="wod-mean"><span class="lang-tag ur-tag">UR</span> ' + App.ur(wod.ur) + "</div>" +
        (wod.pl ? '<div class="wod-pl small muted">' + t("plural") + ": <b class=\"nl\" lang=\"nl\" dir=\"ltr\">" + esc(wod.pl) + "</b></div>" : "") +
        "</div>" +
        '<div class="wod-side">' + exampleBox(wod) + "</div>" +
        "</div></section>";
    }

    const examBanner = '<section class="exam-banner">' +
      '<span class="exam-banner-ico">' + icons.exam + "</span>" +
      '<div class="exam-banner-copy"><h2>' + t("home_exam_title") + "</h2><p>" + t("home_exam_desc") + "</p></div>" +
      '<a class="btn soft" href="#/exam">' + t("home_exam_cta") + " " + icons.arrowRight + "</a>" +
      "</section>";

    const hacksBanner = '<section class="exam-banner hacks-banner">' +
      '<span class="exam-banner-ico">' + icons.sparkles + "</span>" +
      '<div class="exam-banner-copy"><h2>' + t("home_hacks_title") + "</h2><p>" + t("home_hacks_desc") + "</p></div>" +
      '<a class="btn soft" href="#/hacks">' + t("home_hacks_cta") + " " + icons.arrowRight + "</a>" +
      "</section>";

    const planCard = App.studyPlan ? App.studyPlan.render(store).html : "";
    return { html: hero + planCard + stats + streakCard + levelsSection + examBanner + hacksBanner + quick + wodHtml, bind: bindHome };
  }

  function statCard(iconName, color, value, label) {
    return '<div class="stat-card"><span class="stat-icon ' + color + '">' + icons[iconName] + '</span><div class="stat-copy"><b>' + value + "</b><span>" + label + "</span></div></div>";
  }

  function planAction(action) {
    if (action === "smart") startSmartSession();
    else if (action === "mistakes") startMistakeSession("quiz");
    else if (action === "knm") startKnmSession({});
    else if (action === "mock") startKnmSession({ mode: "mock" });
    else if (action === "examday") location.hash = "#/exam?focus=examday";
    else if (action.indexOf("skill:") === 0) startExamSkill(action.slice(6));
  }

  function bindHome(root) {
    if (App.studyPlan) App.studyPlan.bind(root, store, { onAction: planAction, onChange: () => render({ keepScroll: true }) });
    const smartBtn = $("[data-action='start-smart']", root);
    if (smartBtn) smartBtn.addEventListener("click", () => startSmartSession());
    $$("[data-quick]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.quick;
        const rec = store.recommendedLevel();
        if (mode === "smart") startSmartSession();
        else startSession({ mode, scope: { type: "level", levelId: rec }, scopeLabel: t("scope_level", { level: rec }) });
      });
    });
  }

  // ---------- page: level ----------
  function unitPlainTitle(unit) {
    return App.isUr() ? unit.title.ur : unit.title.en;
  }

  function renderLevel(route) {
    const cat = store.catalog();
    const level = cat.levelById[route.levelId];
    if (!level) {
      return {
        html: '<section class="card empty-card"><p>' + t("no_results") + '</p><a class="btn primary" href="#/">' + t("back_home") + "</a></section>",
        bind: null
      };
    }
    const ls = store.levelStats(level.id);
    const rec = store.recommendedLevel();
    const p = pct(ls.mastered, ls.total);
    const now = Date.now();
    const unitRecs = level.units.map((u) => cat.unitById[u.id]);

    const unitsHtml = unitRecs.map((unit) => {
      const us = store.unitStats(unit.id, now);
      const up = pct(us.mastered, us.total);
      const open = !!ui.openUnits[unit.id];
      const rows = open
        ? '<div class="unit-words">' + unit.wordIds.map((id) => {
            const w = cat.byId[id];
            const st = statusInfo(id, now);
            return '<div class="unit-word">' +
              '<div class="uw-nl"><span class="status-dot ' + st.key + '" title="' + st.label + '"></span><span class="nl" lang="nl" dir="ltr">' + (w.art ? '<span class="art">' + esc(w.art) + "</span> " : "") + "<b>" + esc(w.nl) + "</b></span>" + audioBtn(w.full, "tiny") + "</div>" +
              '<div class="uw-en">' + esc(w.en) + "</div>" +
              '<div class="uw-ur">' + App.ur(w.ur) + "</div>" +
              "</div>";
          }).join("") + "</div>"
        : "";
      return '<article class="card unit-card">' +
        '<div class="unit-head">' +
        '<span class="unit-emoji" aria-hidden="true">' + unit.emoji + "</span>" +
        '<div class="unit-title-wrap"><h3>' + unitName(unit) + '</h3><span class="muted small">' + t("words_count", { n: us.total }) + " · " + t("mastered_of", { done: us.mastered, total: us.total }) + "</span></div>" +
        '<div class="unit-progress">' + barHtml(up) + "</div>" +
        "</div>" +
        '<div class="unit-actions">' +
        '<button type="button" class="btn soft sm" data-unit-act="flashcards" data-unit="' + unit.id + '">' + icons.cards + " " + t("study_unit") + "</button>" +
        '<button type="button" class="btn soft sm" data-unit-act="quiz" data-unit="' + unit.id + '">' + icons.help + " " + t("quiz_unit") + "</button>" +
        '<button type="button" class="btn soft sm" data-unit-act="match" data-unit="' + unit.id + '">' + icons.shuffle + " " + t("mode_match") + "</button>" +
        '<button type="button" class="btn ghost sm toggle-unit" data-toggle-unit="' + unit.id + '" aria-expanded="' + open + '">' + icons.eye + " " + (open ? t("collapse") : t("expand")) + ' <span class="count-pill">' + us.total + "</span></button>" +
        "</div>" + rows + "</article>";
    }).join("");

    const html = '<div class="page level-page">' +
      '<a class="back-link" href="#/">' + icons.arrowLeft + " " + t("back_home") + "</a>" +
      '<section class="level-hero lvl-' + level.id + '">' +
      '<div class="level-hero-top">' + levelChip(level.id) + (level.id === rec ? '<span class="rec-tag">' + icons.sparkles + " " + t("recommended") + "</span>" : "") + "</div>" +
      "<h1>" + levelName(level) + "</h1>" +
      '<p class="level-hero-blurb">' + (App.isUr() ? App.ur(level.blurb.ur) : esc(level.blurb.en)) + "</p>" +
      '<div class="level-hero-stats">' +
      '<span class="mini-stat"><b>' + ls.mastered + "</b> " + t("stat_mastered") + "</span>" +
      '<span class="mini-stat"><b>' + ls.learning + "</b> " + t("stat_learning") + "</span>" +
      '<span class="mini-stat"><b>' + ls.due + "</b> " + t("stat_due") + "</span>" +
      '<span class="mini-stat"><b>' + ls.total + "</b> " + t("scope_label") + "</span>" +
      "</div>" +
      '<div class="level-progress">' + barHtml(p) + '<span class="muted small">' + t("mastered_of", { done: ls.mastered, total: ls.total }) + "</span></div>" +
      '<div class="hero-actions">' +
      '<button type="button" class="btn primary" data-level-act="quiz">' + icons.play + " " + t("practice_level") + "</button>" +
      '<button type="button" class="btn ghost" data-level-act="flashcards">' + icons.cards + " " + t("mode_flashcards") + "</button>" +
      '<a class="btn ghost" href="#/words?level=' + level.id + '">' + icons.words + " " + t("view_words") + "</a>" +
      "</div></section>" +
      '<div class="section-head units-head"><h2>' + t("units_title") + '</h2><span class="muted">' + t("words_in_level", { n: ls.total }) + "</span></div>" +
      '<div class="units-list">' + unitsHtml + "</div>" +
      "</div>";

    return { html, bind: (root) => bindLevel(root, level, unitRecs) };
  }

  function bindLevel(root, level, unitRecs) {
    const scopeLevel = () => ({ type: "level", levelId: level.id });
    const levelLabel = t("scope_level", { level: level.id });
    $$("[data-level-act]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.levelAct;
        startSession({ mode, scope: scopeLevel(), scopeLabel: levelLabel });
      });
    });
    $$("[data-unit-act]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        const unit = store.catalog().unitById[btn.dataset.unit];
        if (!unit) return;
        const mode = btn.dataset.unitAct;
        startSession({
          mode,
          scope: { type: "unit", unitId: unit.id },
          scopeLabel: t("scope_unit", { name: unitPlainTitle(unit) })
        });
      });
    });
    $$("[data-toggle-unit]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleUnit;
        ui.openUnits[id] = !ui.openUnits[id];
        render({ keepScroll: true });
      });
    });
  }

  // ---------- page: words ----------
  function fold(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function wordsFiltered() {
    const cat = store.catalog();
    const w = ui.words;
    const q = w.query.trim();
    const qLower = q.toLowerCase();
    const qFold = fold(q);
    return cat.words.filter((word) => {
      if (w.unit !== "all") {
        if (word.unitId !== w.unit) return false;
      } else if (w.level !== "all" && word.levelId !== w.level) {
        return false;
      }
      if (!q) return true;
      if (fold(word.nl).includes(qFold) || fold(word.full).includes(qFold) || fold(word.en).includes(qFold)) return true;
      if (word.ur.includes(q)) return true;
      if (fold(word.xNl).includes(qFold) || fold(word.xEn).includes(qFold)) return true;
      return false;
    });
  }

  function wordCardHtml(word, now) {
    const cat = store.catalog();
    const unit = cat.unitById[word.unitId];
    const st = statusInfo(word.id, now);
    return '<article class="card word-card" data-word-id="' + word.id + '">' +
      '<div class="word-card-top">' +
      '<div class="word-card-nl"><span class="word-nl nl" lang="nl" dir="ltr">' + (word.art ? '<span class="art">' + esc(word.art) + "</span> " : "") + esc(word.nl) + "</span>" + audioBtn(word.full, "small") + "</div>" +
      '<span class="status-badge ' + st.key + '">' + st.label + "</span>" +
      "</div>" +
      '<div class="word-card-meta">' + levelChip(word.levelId) + '<span class="chip ghost">' + unit.emoji + " " + unitName(unit) + '</span><span class="chip soft">' + posLabel(word) + "</span></div>" +
      '<div class="word-meanings">' +
      '<div class="translation-row"><span class="lang-tag">EN</span><span class="tr-en">' + esc(word.en) + "</span></div>" +
      '<div class="translation-row"><span class="lang-tag ur-tag">UR</span>' + App.ur(word.ur) + "</div>" +
      "</div>" +
      (word.pl ? '<div class="word-plural small muted">' + t("plural") + ': <b class="nl" lang="nl" dir="ltr">' + esc(word.pl) + "</b></div>" : "") +
      exampleBox(word, true) +
      "</article>";
  }

  function wordsResultsHtml() {
    const list = wordsFiltered();
    const shown = list.slice(0, ui.words.limit);
    const now = Date.now();
    if (!list.length) {
      return '<div class="card empty-card"><p>' + t("no_results") + '</p><button type="button" class="btn ghost" data-action="clear-filters">' + t("clear_filters") + "</button></div>";
    }
    let html = '<div class="word-grid">' + shown.map((w) => wordCardHtml(w, now)).join("") + "</div>";
    if (list.length > shown.length) {
      html += '<div class="load-more-wrap"><button type="button" class="btn ghost lg" data-more>' + t("load_more", { n: list.length - shown.length }) + "</button></div>";
    }
    return html;
  }

  function renderWords() {
    const cat = store.catalog();
    const w = ui.words;
    if (w.level !== "all" && !cat.levelById[w.level]) w.level = "all";
    if (w.unit !== "all" && !cat.unitById[w.unit]) w.unit = "all";

    const levelChips = ['<button type="button" class="filter-chip' + (w.level === "all" && w.unit === "all" ? " active" : "") + '" data-level="all">' + t("filter_all") + "</button>"]
      .concat(cat.levels.map((l) => '<button type="button" class="filter-chip' + (w.level === l.id ? " active" : "") + '" data-level="' + l.id + '">' + l.id + " · " + levelName(l) + "</button>"))
      .join("");

    let unitOptions = '<option value="all">' + t("all_units") + "</option>";
    cat.levels.forEach((l) => {
      if (w.level !== "all" && l.id !== w.level) return;
      unitOptions += '<optgroup label="' + l.id + " · " + esc(l.title[App.isUr() ? "ur" : "en"]) + '">' +
        l.units.map((u) => '<option value="' + u.id + '"' + (w.unit === u.id ? " selected" : "") + ">" + u.emoji + " " + esc(u.title[App.isUr() ? "ur" : "en"]) + " (" + u.words.length + ")</option>").join("") +
        "</optgroup>";
    });

    const total = cat.words.length;
    const list = wordsFiltered();
    const shownCount = Math.min(list.length, w.limit);

    const html = '<div class="page words-page">' +
      '<div class="page-head"><h1>' + t("words_title") + '</h1><p class="muted">' + t("words_sub", { n: total }) + "</p>" +
      '<a class="btn ghost sm words-hacks-link" href="#/hacks">' + icons.sparkles + " " + t("words_hacks_link") + "</a></div>" +
      '<section class="card filter-card">' +
      '<div class="search-wrap"><span class="search-ico">' + icons.search + '</span>' +
      '<input id="words-search" class="search-input" type="search" placeholder="' + t("search_placeholder") + '" value="' + esc(w.query) + '" autocomplete="off" spellcheck="false" aria-label="' + t("search_placeholder") + '">' +
      "</div>" +
      '<div class="filter-row">' +
      '<div class="chips-row" role="group" aria-label="' + t("filter_level") + '">' + levelChips + "</div>" +
      '<div class="unit-select-wrap"><label class="sr-only" for="words-unit">' + t("filter_unit") + '</label><select id="words-unit" class="unit-select">' + unitOptions + "</select></div>" +
      "</div></section>" +
      '<p class="muted small words-count" id="words-count" aria-live="polite">' + t("words_showing", { shown: shownCount, total: list.length }) + "</p>" +
      '<div id="words-results">' + wordsResultsHtml() + "</div>" +
      "</div>";

    return {
      html,
      bind: (root) => {
        const input = $("#words-search", root);
        const results = $("#words-results", root);
        const countEl = $("#words-count", root);

        function refresh() {
          w.limit = Math.max(12, w.limit);
          results.innerHTML = wordsResultsHtml();
          const l = wordsFiltered();
          countEl.textContent = t("words_showing", { shown: Math.min(l.length, w.limit), total: l.length });
          bindResults();
        }
        function bindResults() {
          const more = $("[data-more]", results);
          if (more) more.addEventListener("click", () => {
            w.limit += 12;
            refresh();
          });
          const clear = $("[data-action='clear-filters']", results);
          if (clear) clear.addEventListener("click", () => {
            w.query = "";
            w.level = "all";
            w.unit = "all";
            w.limit = 12;
            render({ keepScroll: true });
          });
        }
        bindResults();
        if (input) {
          input.addEventListener("input", () => {
            w.query = input.value;
            w.limit = 12;
            refresh();
          });
        }
        $$("[data-level]", root).forEach((btn) => {
          btn.addEventListener("click", () => {
            const lvl = btn.dataset.level;
            if (w.level === lvl && w.unit === "all") return;
            w.level = lvl;
            w.unit = "all";
            w.limit = 12;
            render({ keepScroll: true });
          });
        });
        const sel = $("#words-unit", root);
        if (sel) {
          sel.addEventListener("change", () => {
            const val = sel.value;
            if (val === "all") {
              w.unit = "all";
            } else if (cat.unitById[val]) {
              w.unit = val;
              w.level = cat.unitById[val].levelId;
            }
            w.limit = 12;
            render({ keepScroll: true });
          });
        }
      }
    };
  }

  // ---------- page: practice ----------
  function validScopeKey(key) {
    const cat = store.catalog();
    if (key === "smart" || key === "due" || key === "all") return true;
    if (typeof key === "string" && key.indexOf("level:") === 0) return !!cat.levelById[key.slice(6)];
    return false;
  }

  function scopeFromKey(key) {
    if (key === "smart") return { type: "smart" };
    if (key === "due") return { type: "due" };
    if (key === "all") return { type: "all" };
    if (key.indexOf("level:") === 0) return { type: "level", levelId: key.slice(6) };
    return { type: "smart" };
  }

  function scopeLabelFor(scope) {
    if (scope.type === "smart") return t("scope_weak");
    if (scope.type === "due") return t("scope_due", { n: store.dueWordIds().length });
    if (scope.type === "level") return t("scope_level", { level: scope.levelId });
    if (scope.type === "unit") return t("scope_unit", { name: "" });
    return t("scope_all", { n: store.allWordIds().length });
  }

  function renderPractice() {
    const cat = store.catalog();
    const w = ui.practice;
    if (!MODES.includes(w.mode)) w.mode = "smart";
    if (!validScopeKey(w.scopeKey)) w.scopeKey = "smart";
    const rec = store.recommendedLevel();
    const due = store.dueWordIds().length;
    const overall = store.overallStats();
    const isSmartMode = w.mode === "smart";

    const modeCards = MODES.map((m) =>
      '<button type="button" class="mode-option m-' + m + (w.mode === m ? " selected" : "") + '" data-pmode="' + m + '" aria-pressed="' + (w.mode === m) + '">' +
      '<span class="mode-icon">' + icons[MODE_ICONS[m]] + "</span>" +
      '<span class="mode-copy"><b>' + t("mode_" + m) + "</b><span>" + t("mode_" + m + "_desc") + "</span></span>" +
      '<span class="radio-dot" aria-hidden="true"></span></button>'
    ).join("");

    let scopeSection;
    if (isSmartMode) {
      scopeSection = '<section class="card practice-scope">' +
        '<div class="smart-banner"><span class="mode-icon">' + icons.sparkles + '</span><div><b>' + t("scope_weak") + '</b><span class="muted">' + t("smart_hint") + "</span></div></div></section>";
    } else {
      const opts = [
        { key: "smart", title: t("scope_weak"), sub: t("recommended") + ": " + rec + " · " + t("scope_due", { n: due }), icon: "sparkles" },
        { key: "due", title: t("scope_due", { n: due }), sub: due === 0 ? t("no_due") : null, icon: "calendar" }
      ];
      cat.levels.forEach((l) => {
        const s = store.levelStats(l.id);
        opts.push({ key: "level:" + l.id, title: l.id + " · " + esc(l.title[App.isUr() ? "ur" : "en"]), sub: t("mastered_of", { done: s.mastered, total: s.total }) + " · " + t("words_count", { n: s.total }), chip: l.id });
      });
      opts.push({ key: "all", title: t("scope_all", { n: overall.total }), sub: t("mastered_of", { done: overall.mastered, total: overall.total }), icon: "globe" });

      scopeSection = '<section class="card practice-scope">' +
        '<div class="scope-grid">' + opts.map((o) =>
          '<button type="button" class="scope-option' + (w.scopeKey === o.key ? " selected" : "") + '" data-pscope="' + o.key + '" aria-pressed="' + (w.scopeKey === o.key) + '">' +
          (o.chip ? levelChip(o.chip) : '<span class="scope-ico">' + icons[o.icon] + "</span>") +
          '<span class="scope-copy"><b>' + o.title + "</b>" + (o.sub ? '<span class="muted small">' + o.sub + "</span>" : "") + "</span>" +
          '<span class="radio-dot" aria-hidden="true"></span></button>'
        ).join("") + "</div>" +
        (w.scopeKey === "due" && due === 0 ? '<p class="notice">' + t("no_due") + "</p>" : "") +
        "</section>";
    }

    let summary;
    if (isSmartMode || w.scopeKey === "smart") summary = t("scope_weak");
    else if (w.scopeKey === "due") summary = t("scope_due", { n: due });
    else if (w.scopeKey === "all") summary = t("scope_all", { n: overall.total });
    else summary = t("scope_level", { level: w.scopeKey.slice(6) });

    const startCard = '<section class="card start-card">' +
      '<div class="start-summary"><span class="start-mode-icon">' + icons[MODE_ICONS[w.mode]] + '</span><div><b>' + t("mode_" + w.mode) + '</b><span class="muted small">' + summary + "</span></div></div>" +
      '<button type="button" class="btn primary lg" data-action="start-practice">' + icons.play + " " + t("start_session") + "</button>" +
      "</section>";

    const html = '<div class="page practice-page">' +
      '<div class="page-head"><h1>' + t("practice_title") + '</h1><p class="muted">' + t("practice_sub") + "</p></div>" +
      '<section class="section"><div class="section-head"><h2><span class="step-num">1</span> ' + t("choose_mode") + '</h2></div><div class="mode-options">' + modeCards + "</div></section>" +
      '<section class="section"><div class="section-head"><h2><span class="step-num">2</span> ' + t("choose_words") + "</h2></div>" + scopeSection + "</section>" +
      startCard + "</div>";

    return { html, bind: bindPractice };
  }

  function bindPractice(root) {
    $$("[data-pmode]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.practice.mode = btn.dataset.pmode;
        App.fx.click();
        render({ keepScroll: true });
      });
    });
    $$("[data-pscope]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.practice.scopeKey = btn.dataset.pscope;
        App.fx.click();
        render({ keepScroll: true });
      });
    });
    const startBtn = $("[data-action='start-practice']", root);
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        const mode = ui.practice.mode;
        const key = ui.practice.scopeKey;
        const rec = store.recommendedLevel();
        let scope;
        let label;
        if (mode === "smart" || key === "smart") {
          scope = { type: "smart" };
          label = t("scope_weak");
        } else if (key === "due" && store.dueWordIds().length === 0) {
          scope = { type: "level", levelId: rec };
          label = t("scope_level", { level: rec });
        } else {
          scope = scopeFromKey(key);
          label = scopeLabelFor(scope);
        }
        startSession({ mode, scope, scopeLabel: label });
      });
    }
  }

  // ---------- page: progress + settings ----------
  function voiceStatusHtml() {
    if (!App.speech.supported) return t("voice_missing");
    const v = App.speech.dutchVoice();
    return v ? t("voice_found", { name: v.name }) : t("voice_missing");
  }

  function refreshVoiceStatus() {
    const el = $("#voice-status");
    if (el) el.textContent = voiceStatusHtml();
  }

  let voiceWatch = null;
  function watchVoices() {
    clearInterval(voiceWatch);
    if (App.speech.hasDutch() || !App.speech.supported) return;
    let tries = 0;
    voiceWatch = setInterval(() => {
      tries++;
      refreshVoiceStatus();
      if (App.speech.hasDutch() || tries > 25) clearInterval(voiceWatch);
    }, 200);
  }

  // ---------- page: mistake notebook ----------
  function renderMistakes() {
    const cat = store.catalog();
    const ids = store.mistakeWordIds();
    const weak = App.exam && App.exam.weakQuestions ? App.exam.weakQuestions(() => 0.5) : [];
    const modes = ["quiz", "flashcards", "typing"];
    const rows = ids.slice(0, 60).map((id) => {
      const w = cat.byId[id];
      const rec = store.getWord(id);
      return '<li class="mistake-row">' + levelChip(w.levelId) +
        '<span class="mistake-word nl" lang="nl" dir="ltr">' + (w.art ? '<span class="art">' + esc(w.art) + "</span> " : "") + esc(w.nl) + "</span>" +
        audioBtn(w.full, "tiny") +
        '<span class="mistake-mean"><span dir="ltr">' + esc(w.en) + "</span>" + App.ur(w.ur) + "</span>" +
        '<span class="chip mistake-count" title="' + esc(t("mistakes_wrong_n", { n: rec.wrong })) + '">' + icons.x + " " + rec.wrong + "</span></li>";
    }).join("");
    const words = '<section class="card mistakes-card">' +
      '<div class="mistakes-head"><h2>' + t("mistakes_words_title") + ' <span class="chip soft">' + ids.length + "</span></h2>" +
      (ids.length ? '<div class="mistakes-actions">' + modes.map((m) => '<button type="button" class="btn ' + (m === "quiz" ? "primary" : "ghost") + ' sm" data-mistake-mode="' + m + '">' + icons[MODE_ICONS[m]] + " " + t("mode_" + m) + "</button>").join("") + "</div>" : "") +
      "</div>" +
      (ids.length ? '<ul class="mistake-list">' + rows + "</ul>" + (ids.length > 60 ? '<p class="muted small">' + t("mistakes_more", { n: ids.length - 60 }) + "</p>" : "")
        : '<p class="muted">' + t("mistakes_empty") + "</p>") +
      "</section>";
    const knmRows = weak.slice(0, 8).map((q) => '<li class="mistake-knm"><b class="nl" lang="nl" dir="ltr">' + esc(q.q) + "</b>" +
      (App.isUr() ? App.ur(q.ur) : '<span class="muted small">' + esc(q.en) + "</span>") + "</li>").join("");
    const knm = '<section class="card mistakes-card">' +
      '<div class="mistakes-head"><h2>' + t("mistakes_knm_title") + ' <span class="chip soft">' + weak.length + "</span></h2>" +
      (weak.length ? '<button type="button" class="btn primary sm" data-mistake-knm>' + icons.exam + " " + t("mistakes_knm_start") + "</button>" : "") + "</div>" +
      (weak.length ? '<ul class="mistake-knm-list">' + knmRows + "</ul>" : '<p class="muted">' + t("mistakes_knm_empty") + "</p>") +
      "</section>";
    const html = '<div class="page mistakes-page">' +
      '<div class="page-head"><h1>' + t("mistakes_title") + '</h1><p class="muted">' + t("mistakes_sub") + "</p></div>" +
      words + knm + "</div>";
    function bind(root) {
      $$("[data-mistake-mode]", root).forEach((btn) => btn.addEventListener("click", () => startMistakeSession(btn.dataset.mistakeMode)));
      const k = $("[data-mistake-knm]", root);
      if (k) k.addEventListener("click", () => startKnmSession({ mode: "review" }));
    }
    return { html, bind };
  }

  function renderProgress() {
    const cat = store.catalog();
    const st = store.overallStats();
    const p = pct(st.mastered, st.total);
    const totalXp = store.totalXp();
    const streak = store.currentStreak();
    const sessions = store.sessions();
    const s = store.settings();
    const lang = store.uiLang();

    const overall = '<section class="card overall-card"><div class="overall-main">' +
      '<div class="ring" style="background: conic-gradient(var(--accent) ' + p * 3.6 + 'deg, var(--line) 0deg)"><div class="ring-inner"><b>' + p + '%</b><span>' + t("stat_mastered") + "</span></div></div>" +
      '<div class="overall-copy"><h2>' + t("overall") + '</h2><p class="muted">' + t("words_mastered_n", { a: st.mastered, b: st.total }) + "</p>" +
      '<div class="overall-chips">' +
      '<span class="ov-chip">' + icons.trophy + " <b>" + totalXp + "</b> " + t("stat_xp") + "</span>" +
      '<span class="ov-chip">' + icons.flame + " <b>" + streak + "</b> " + t("day_streak") + "</span>" +
      '<span class="ov-chip">' + icons.calendar + " <b>" + st.due + "</b> " + t("stat_due") + "</span>" +
      '<span class="ov-chip">' + icons.bolt + " <b>" + st.learning + "</b> " + t("stat_learning") + "</span>" +
      "</div>" + barHtml(p) + "</div></div></section>";

    const byLevel = '<section class="card list-card"><h2>' + t("by_level") + "</h2>" +
      cat.levels.map((l) => {
        const ls = store.levelStats(l.id);
        return '<a class="level-row lvl-' + l.id + '" href="#/level/' + l.id + '">' + levelChip(l.id) +
          '<div class="level-row-main"><div class="level-row-top"><b>' + levelName(l) + '</b><span class="muted small">' + t("mastered_of", { done: ls.mastered, total: ls.total }) + "</span></div>" + barHtml(pct(ls.mastered, ls.total)) + "</div>" +
          '<span class="row-arrow">' + icons.arrowRight + "</span></a>";
      }).join("") + "</section>";

    const mistakeCount = store.mistakeWordIds().length + (App.exam && App.exam.stats ? App.exam.stats().weak : 0);
    const mistakesLink = '<a class="card mistakes-link" href="#/mistakes"><span class="round-icon flame">' + icons.x + "</span>" +
      '<div><b>' + t("mistakes_title") + '</b><span class="muted small">' + (mistakeCount ? t("mistakes_link_n", { n: mistakeCount }) : t("mistakes_link_none")) + "</span></div>" +
      '<span class="row-arrow">' + icons.arrowRight + "</span></a>";
    const recent = '<section class="card list-card"><h2>' + t("recent_sessions") + "</h2>" +
      (sessions.length
        ? '<div class="session-list">' + sessions.slice(0, 8).map((x) =>
            '<div class="session-row"><span class="session-mode-icon">' + icons[MODE_ICONS[x.mode] || "play"] + "</span>" +
            '<div class="session-row-main"><b>' + modeLabel(x.mode) + (x.scope ? " · " + esc(x.scope) : "") + '</b><span class="muted small">' + formatSessionTime(x.ts) + "</span></div>" +
            '<div class="session-row-stats"><span class="score">' + x.correct + "/" + x.total + '</span><span class="xp">+' + x.xp + " XP</span></div></div>"
          ).join("") + "</div>"
        : '<p class="muted">' + t("no_sessions") + "</p>") + "</section>";

    const settings = '<section class="card settings-card" id="settings"><h2>' + icons.settings + " " + t("settings_title") + "</h2>" +
      '<div class="setting-row"><div class="setting-copy"><b>' + t("setting_ui") + "</b></div>" +
      '<div class="segmented"><button type="button" class="' + (lang === "en" ? "active" : "") + '" data-set-lang="en" lang="en">English</button><button type="button" class="ur' + (lang === "ur" ? " active" : "") + '" data-set-lang="ur" lang="ur">اردو</button></div></div>' +
      '<div class="setting-row"><div class="setting-copy"><b>' + t("setting_speed") + "</b></div>" +
      '<div class="segmented"><button type="button" class="' + (s.rate >= 0.8 ? "active" : "") + '" data-set-rate="0.9">' + t("speed_normal") + '</button><button type="button" class="' + (s.rate < 0.8 ? "active" : "") + '" data-set-rate="0.6">' + t("speed_slow") + "</button></div></div>" +
      '<div class="setting-row"><div class="setting-copy"><b>' + t("setting_autoplay") + '</b></div><div class="setting-control"><span class="muted small">' + (s.autoPlay ? t("on") : t("off")) + '</span><button type="button" class="switch' + (s.autoPlay ? " on" : "") + '" role="switch" aria-checked="' + !!s.autoPlay + '" data-toggle-setting="autoPlay" aria-label="' + t("setting_autoplay") + '"><span></span></button></div></div>' +
      '<div class="setting-row"><div class="setting-copy"><b>' + t("setting_sound") + '</b></div><div class="setting-control"><span class="muted small">' + (s.sound !== false ? t("on") : t("off")) + '</span><button type="button" class="switch' + (s.sound !== false ? " on" : "") + '" role="switch" aria-checked="' + (s.sound !== false) + '" data-toggle-setting="sound" aria-label="' + t("setting_sound") + '"><span></span></button></div></div>' +
      '<div class="setting-row"><div class="setting-copy"><b>' + t("setting_voice") + '</b><span class="muted small" id="voice-status">' + esc(voiceStatusHtml()) + '</span></div><button type="button" class="btn ghost sm" data-action="test-voice">' + icons.speaker + " " + t("play_audio") + "</button></div>" +
      installRowHtml() +
      '<div class="setting-row"><div class="setting-copy"><b>' + t("backup_title") + '</b><span class="muted small">' + t("backup_desc") + "</span></div>" +
      '<div class="setting-control backup-actions"><button type="button" class="btn ghost sm" data-action="backup-export">' + icons.arrowRight + " " + t("backup_export") + "</button>" +
      '<label class="btn ghost sm backup-import">' + t("backup_import") + '<input type="file" accept="application/json,.json" data-action="backup-import" hidden></label></div></div>' +
      "</section>";

    const danger = '<section class="card danger-card"><div><h2>' + icons.trash + " " + t("reset_title") + '</h2><p class="muted">' + t("reset_desc") + '</p></div><button type="button" class="btn danger" data-action="reset">' + icons.trash + " " + t("reset_button") + "</button></section>";

    const html = '<div class="page progress-page">' +
      '<div class="page-head"><h1>' + t("progress_title") + '</h1><p class="muted">' + t("progress_sub") + "</p></div>" +
      overall + mistakesLink + byLevel + recent + settings + danger + "</div>";

    return { html, bind: bindProgress };
  }

  function installRowHtml() {
    const state = App.pwa ? App.pwa.installState() : "manual";
    const hint = { installed: "install_done", prompt: "install_desc", ios: "install_ios", manual: "install_manual" }[state];
    return '<div class="setting-row install-row" data-install-state="' + state + '"><div class="setting-copy"><b>' + t("setting_install") + '</b><span class="muted small">' + t(hint) + "</span></div>" +
      (state === "prompt" ? '<button type="button" class="btn primary sm" data-action="install">' + icons.arrowRight + " " + t("install_btn") + "</button>" : "") +
      (state === "installed" ? '<span class="chip soft">' + icons.check + " " + t("install_badge") + "</span>" : "") +
      "</div>";
  }

  function bindProgress(root) {
    refreshVoiceStatus();
    watchVoices();
    $$("[data-set-lang]", root).forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.setLang));
    });
    $$("[data-set-rate]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        store.setSetting("rate", Number(btn.dataset.setRate));
        App.fx.click();
        render({ keepScroll: true });
      });
    });
    $$("[data-toggle-setting]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.toggleSetting;
        const cur = store.settings()[key];
        const next = key === "sound" ? cur === false : !cur;
        store.setSetting(key, next);
        if (key === "sound" && next) App.fx.click();
        render({ keepScroll: true });
      });
    });
    const voiceBtn = $("[data-action='test-voice']", root);
    if (voiceBtn) voiceBtn.addEventListener("click", () => App.speech.dutch("Hallo! Welkom bij Darwaza Dutch."));
    const installBtn = $("[data-action='install']", root);
    if (installBtn) installBtn.addEventListener("click", () => {
      App.fx.click();
      App.pwa.promptInstall().then(() => render({ keepScroll: true }));
    });
    const exportBtn = $("[data-action='backup-export']", root);
    if (exportBtn) exportBtn.addEventListener("click", () => {
      const blob = new Blob([store.exportData()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "darwaza-dutch-progress-" + store.dayKey() + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast(t("backup_saved"));
    });
    const importInput = $("[data-action='backup-import']", root);
    if (importInput) importInput.addEventListener("change", () => {
      const file = importInput.files && importInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        importInput.value = "";
        if (!window.confirm(t("backup_confirm"))) return;
        if (store.importData(reader.result)) {
          syncDoc();
          toast(t("backup_restored"));
          render({ keepScroll: true });
        } else {
          toast(t("backup_invalid"));
        }
      };
      reader.readAsText(file);
    });
    const resetBtn = $("[data-action='reset']", root);
    if (resetBtn) resetBtn.addEventListener("click", () => {
      if (!window.confirm(t("reset_confirm"))) return;
      store.resetProgress();
      toast(t("reset_done"));
      render({ keepScroll: true });
    });
  }

  function scrollToSettings() {
    const el = document.getElementById("settings");
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function goSettings() {
    if (parseRoute().name === "progress") scrollToSettings();
    else location.hash = "#/progress?focus=settings";
  }

  // ---------- language, toast, session overlay ----------
  function setLang(lang) {
    const next = lang === "ur" ? "ur" : "en";
    if (store.uiLang() === next) return;
    store.setUiLang(next);
    syncDoc();
    render({ keepScroll: true });
  }

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
      el.hidden = true;
    }, 2400);
  }

  function startMistakeSession(mode) {
    const ids = store.mistakeWordIds();
    if (!ids.length) {
      location.hash = "#/mistakes";
      return;
    }
    startSession({ mode: mode || "quiz", scope: { type: "words", words: ids.slice(0, 40) }, scopeLabel: t("mistakes_title"), tag: "mistakes" });
  }

  function startSmartSession() {
    startSession({ mode: "smart", scope: { type: "smart" }, scopeLabel: t("scope_weak") });
  }

  function startSession(config) {
    const overlay = document.getElementById("session-overlay");
    if (!overlay) return;
    App.fx.click();
    overlay.innerHTML = "";
    overlay.hidden = false;
    document.body.classList.add("session-open");
    App.session.start(config, overlay, { onExit: closeSession });
    try { overlay.scrollTop = 0; } catch (e) { /* ignore */ }
  }

  function startKnmSession(config) {
    const overlay = document.getElementById("session-overlay");
    if (!overlay || !App.exam) return;
    let cfg = config;
    if (typeof config === "string") cfg = { themeId: config };
    else if (!config || typeof config !== "object") cfg = {};
    overlay.innerHTML = "";
    overlay.hidden = false;
    document.body.classList.add("session-open");
    App.exam.start(cfg, overlay, { onExit: closeSession });
    try { overlay.scrollTop = 0; } catch (e) { /* ignore */ }
  }

  function startExamSkill(skill) {
    const overlay = document.getElementById("session-overlay");
    if (!overlay || !App.examSkills) return;
    overlay.innerHTML = "";
    overlay.hidden = false;
    document.body.classList.add("session-open");
    App.examSkills.start({ skill: skill }, overlay, { onExit: closeSession });
    try { overlay.scrollTop = 0; } catch (e) { /* ignore */ }
  }

  function startTopicSession(themeId, mode) {
    if (!App.exam || typeof App.exam.vocabWordIds !== "function") return;
    const theme = App.exam.vocabTheme(themeId);
    const words = App.exam.vocabWordIds(themeId);
    if (!theme || !words.length) return;
    const name = App.isUr() ? theme.ur : theme.en;
    startSession({
      mode: mode === "flashcards" ? "flashcards" : "quiz",
      scope: { type: "words", words: words },
      scopeLabel: t("vocab_scope", { topic: name })
    });
  }

  function closeSession() {
    const overlay = document.getElementById("session-overlay");
    if (overlay) {
      overlay.hidden = true;
      overlay.innerHTML = "";
    }
    if (App.examSkills && App.examSkills.stop) App.examSkills.stop();
    document.body.classList.remove("session-open");
    App.speech.stop();
    render({ keepScroll: true });
  }

  // ---------- render + boot ----------
  let boundApp = null;

  function render(opts) {
    const appEl = document.getElementById("app");
    if (!appEl) return;
    const keepScroll = !!(opts && opts.keepScroll);
    const y = window.scrollY || window.pageYOffset || 0;
    const route = parseRoute();
    const hashChanged = route.hash !== ui.lastHash;
    if (hashChanged) {
      ui.lastHash = route.hash;
      applyRouteParams(route);
    }
    syncDoc();

    let page;
    if (route.name === "level") page = renderLevel(route);
    else if (route.name === "words") page = renderWords(route);
    else if (route.name === "practice") page = renderPractice(route);
    else if (route.name === "exam") page = App.exam.renderPage({ onStartKnm: startKnmSession, onSkill: startExamSkill, onTopic: startTopicSession });
    else if (route.name === "progress") page = renderProgress(route);
    else if (route.name === "mistakes") page = renderMistakes();
    else if (route.name === "hacks" && App.wordHacks) page = App.wordHacks.renderPage();
    else if (route.name === "guide" && App.guide) page = App.guide.renderPage();
    else page = renderHome(route);

    appEl.innerHTML = '<div class="shell">' + topbarHtml(route) + '<main class="view" id="view">' + page.html + "</main>" + bottomNavHtml(route) + "</div>";

    bindShell(appEl);
    if (page.bind) page.bind(appEl);

    if (keepScroll) window.scrollTo(0, y);
    else window.scrollTo(0, 0);

    if (route.name === "progress") {
      if (route.params.focus === "settings") scrollToSettings();
    }
    if (route.name === "exam" && route.params.focus === "examday") {
      const go = () => {
        const ed = document.getElementById("examday");
        if (ed && ed.scrollIntoView) ed.scrollIntoView({ block: "start" });
      };
      go();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(go));
    }
  }

  function bindShell(root) {
    $$("[data-lang]", root).forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });
    const gear = $(".topbar-settings", root);
    if (gear) gear.addEventListener("click", goSettings);
  }

  function onAppClick(e) {
    const target = e.target && e.target.closest ? e.target : null;
    const btn = target && target.closest("[data-audio], [data-audio-slow]");
    if (!btn) return;
    e.preventDefault();
    const appEl = document.getElementById("app");
    if (!appEl || !appEl.contains(btn)) return;
    if (btn.hasAttribute("data-audio")) {
      App.fx.click();
      App.speech.dutch(btn.getAttribute("data-audio"));
    } else {
      App.speech.dutch(btn.getAttribute("data-audio-slow"), true);
    }
  }

  // Test-only hook (used by test/ui.test.js).
  App._ui = {
    get state() { return ui; },
    render,
    setLang,
    wordsFiltered
  };

  function init() {
    App.speech.init();
    syncDoc();
    const appEl = document.getElementById("app");
    if (appEl && appEl !== boundApp) {
      boundApp = appEl;
      appEl.addEventListener("click", onAppClick);
    }
    window.addEventListener("hashchange", () => render());
    window.addEventListener("dd:pwa", () => {
      if (ui.route && ui.route.name === "progress") render({ keepScroll: true });
    });
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

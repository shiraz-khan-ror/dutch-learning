// Interactive session engine: flashcards, quiz, listening, typing, matching.
(function () {
  const App = (window.App = window.App || {});
  const esc = App.esc;
  const t = (k, v) => App.t(k, v);
  const icon = (name) => (App.icons && App.icons[name]) || "";
  const cat = () => App.store.catalog();
  const SESSION_LENGTH = { quiz: 10, listening: 10, typing: 10, match: 18, flashcards: 20, smart: 12 };
  const XP_GRADE = { again: 0, hard: 3, good: 5, easy: 6 };

  let root = null;
  let cbs = null;
  let S = null;
  let keyHandler = null;
  let uidCounter = 0;

  // ---------- building ----------
  function build(config) {
    const store = App.store;
    const Q = App.questions;
    const mode = config.mode;
    const rng = config.rng || Math.random;
    const ui = store.uiLang();
    const hasVoice = App.speech.hasDutch();
    const smart = mode === "smart" || (config.scope && config.scope.type === "smart");
    const words = (smart
      ? store.smartWordIds(SESSION_LENGTH.smart)
      : store.pickWords(config.scope || { type: "all" }, SESSION_LENGTH[mode] || 10)
    ).map((id) => store.catalog().byId[id]).filter(Boolean);

    const tasks = [];
    let rounds = null;
    const quizQuestion = (w) => {
      const types = Q.questionTypes(w, ui, hasVoice, { quiz: true }, rng);
      return { type: "question", q: Q.makeQuestion(Q.shuffle(types, rng)[0], w, ui, rng), wordId: w.id };
    };

    if (mode === "flashcards") {
      words.forEach((w) => tasks.push({ type: "flashcard", wordId: w.id }));
    } else if (mode === "quiz") {
      words.forEach((w) => tasks.push(quizQuestion(w)));
    } else if (mode === "listening") {
      words.forEach((w, i) => {
        const types = Q.questionTypes(w, ui, hasVoice, { listening: true }, rng);
        const type = hasVoice ? types[i % types.length] : types[Math.floor(rng() * types.length)];
        tasks.push({ type: "question", q: Q.makeQuestion(type, w, ui, rng), wordId: w.id });
      });
    } else if (mode === "typing") {
      words.forEach((w, i) => {
        const types = Q.questionTypes(w, ui, hasVoice, { typing: true }, rng);
        const type = types[i % types.length];
        tasks.push({ type: "question", q: Q.makeQuestion(type, w, ui, rng), wordId: w.id });
      });
    } else if (mode === "smart") {
      words.forEach((w) => {
        tasks.push(store.isNew(w.id) ? { type: "flashcard", wordId: w.id } : quizQuestion(w));
      });
    } else if (mode === "match") {
      rounds = [];
      const meaningKey = Q.meaningField(ui);
      words.forEach((w) => {
        let round = rounds[rounds.length - 1];
        if (!round || round.length >= 6) {
          round = [];
          rounds.push(round);
        }
        const meaning = w[meaningKey];
        if (round.some((p) => Q.norm(p.meaning) === Q.norm(meaning))) return;
        round.push({ wordId: w.id, nl: w.full, meaning });
      });
      while (rounds.length > 1 && rounds[rounds.length - 1].length < 2) {
        const tail = rounds.pop();
        const prev = rounds[rounds.length - 1];
        tail.forEach((p) => {
          if (prev.length < 6 && !prev.some((x) => Q.norm(x.meaning) === Q.norm(p.meaning))) prev.push(p);
        });
      }
      if (rounds.length && rounds[0].length < 2) rounds = [];
    }

    return { tasks, rounds, hasVoice, wordIds: words.map((w) => w.id) };
  }

  // ---------- lifecycle ----------
  function start(config, mount, callbacks) {
    root = mount;
    cbs = callbacks || {};
    const built = build(config);
    S = {
      uid: ++uidCounter,
      config,
      mode: config.mode,
      scopeLabel: config.scopeLabel || "",
      tag: config.tag || "",
      tasks: built.tasks,
      rounds: built.rounds,
      hasVoice: built.hasVoice,
      index: 0,
      correct: 0,
      answered: 0,
      xp: 0,
      results: [],
      done: false,
      gen: 0,
      ui: freshUi(),
      match: null,
      empty: built.tasks.length === 0 && !(built.rounds && built.rounds.length)
    };
    if (S.mode === "match" && S.rounds && S.rounds.length) initMatch();
    bindKeys();
    render();
    return S;
  }

  function freshUi() {
    return { selected: null, reveal: false, input: "", submitted: false, correct: false };
  }

  function cleanup() {
    unbindKeys();
    App.speech.stop();
    S = null;
    root = null;
    cbs = null;
  }

  function requestExit() {
    if (!S) return;
    if (S.done || S.answered === 0) {
      exit();
      return;
    }
    if (window.confirm(t("session_leave"))) exit();
  }

  function exit() {
    const done = cbs && cbs.onExit;
    cleanup();
    if (done) done();
  }

  // ---------- rendering: shared ----------
  function unitTitle(unit) {
    return App.isUr() ? App.ur(unit.title.ur) : esc(unit.title.en);
  }

  function metaChips(word, extra) {
    const unit = cat().unitById[word.unitId];
    return `<div class="card-meta">
      <span class="chip level-${word.levelId}">${word.levelId}</span>
      <span class="chip ghost">${unit.emoji} ${unitTitle(unit)}</span>
      ${extra || ""}
    </div>`;
  }

  function posChip(word) {
    return `<span class="chip soft">${t("pos_" + word.pos)}</span>`;
  }

  function exampleBox(w) {
    return `<div class="example-box">
      <div class="ex-nl">${esc(w.xNl)} <button class="audio-btn tiny" data-action="audio" data-text="${esc(w.xNl)}" aria-label="${t("play_audio")}">${icon("speaker")}</button></div>
      <div class="ex-en">${esc(w.xEn)}</div>
      <div class="ex-ur">${App.ur(w.xUr)}</div>
    </div>`;
  }

  function wordExplain(w) {
    return `<div class="explain">
      <div class="explain-head">
        <span class="explain-word">${w.art ? `<span class="art">${esc(w.art)}</span> ` : ""}${esc(w.nl)}</span>
        <button class="audio-btn small" data-action="audio" data-text="${esc(w.full)}" aria-label="${t("play_audio")}">${icon("speaker")}</button>
      </div>
      ${w.pl ? `<div class="explain-plural">${t("plural")}: <b>${esc(w.pl)}</b></div>` : ""}
      <div class="explain-mean"><span class="lang-tag">EN</span> ${esc(w.en)}</div>
      <div class="explain-mean"><span class="lang-tag ur-tag">UR</span> ${App.ur(w.ur)}</div>
      ${exampleBox(w)}
    </div>`;
  }

  function headerHtml() {
    let pos, total;
    if (S.mode === "match") {
      pos = S.match ? S.match.matchedTotal : 0;
      total = S.match ? S.match.totalPairs : 0;
    } else {
      pos = Math.min(S.index, S.tasks.length);
      total = S.tasks.length;
    }
    const pct = total ? Math.round((pos / total) * 100) : 0;
    return `<header class="session-top">
      <button class="icon-btn" data-action="exit" aria-label="${t("close")}" title="${t("close")}">${icon("x")}</button>
      <div class="session-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
        <span class="bar"><span style="width:${pct}%"></span></span>
      </div>
      <span class="session-count">${pos} / ${total}</span>
      <span class="session-xp" title="${t("result_xp")}">${icon("star")} ${S.xp}</span>
    </header>`;
  }

  function render() {
    if (!S || !root) return;
    if (S.empty) return renderEmpty();
    if (S.done) return renderResults();
    if (S.mode === "match") return renderMatch();
    return renderTask();
  }

  function renderEmpty() {
    root.innerHTML = `<div class="session">${headerHtml()}
      <main class="session-body"><div class="q-card empty-card">
        <p class="prompt-label">${t("session_empty")}</p>
        <button class="btn primary" data-action="exit">${t("back_home")}</button>
      </div></main></div>`;
    const btn = root.querySelector("[data-action='exit']");
    if (btn) btn.addEventListener("click", () => exit());
  }

  // ---------- rendering: tasks ----------
  function renderTask() {
    const task = S.tasks[S.index];
    if (!task) {
      finish();
      return;
    }
    const banner = S.mode === "listening" && !S.hasVoice ? `<p class="notice">${t("no_dutch_voice")}</p>` : "";
    const body = task.type === "flashcard" ? flashcardHtml(task) : questionHtml(task);
    root.innerHTML = `<div class="session" data-mode="${S.mode}">
      ${headerHtml()}
      <main class="session-body">${banner}${body}</main>
    </div>`;
    bindTask(task);
    afterTask(task);
  }

  function afterTask(task) {
    const store = App.store;
    if (task.type === "flashcard") {
      if (!S.ui.reveal && store.settings().autoPlay && S.hasVoice) {
        App.speech.dutch(cat().byId[task.wordId].full);
      }
      return;
    }
    if (task.q.kind === "typing" && !S.ui.submitted) {
      const input = root.querySelector(".typing-input");
      if (input) input.focus();
      return;
    }
    if (task.q.listen && S.ui.selected === null && S.hasVoice) {
      App.speech.dutch(task.q.promptAudio);
    }
  }

  function flashcardHtml(task) {
    const w = cat().byId[task.wordId];
    const revealed = S.ui.reveal;
    return `<div class="fc-card ${revealed ? "revealed" : ""}">
      ${metaChips(w, posChip(w))}
      <div class="fc-word">${w.art ? `<span class="art">${esc(w.art)}</span> ` : ""}${esc(w.nl)}</div>
      <div class="fc-audio-row">
        <button class="audio-btn big" data-action="audio" data-text="${esc(w.full)}" aria-label="${t("play_audio")}">${icon("speaker")}</button>
        <button class="audio-btn ghost" data-action="audio-slow" data-text="${esc(w.full)}" aria-label="${t("slow")}" title="${t("slow")}">0.6×</button>
      </div>
      ${!revealed
        ? `<p class="fc-hint">${t("tap_to_reveal")}</p>
           <button class="btn primary lg" data-action="reveal">${t("show_answer")}</button>`
        : `<div class="fc-answer">
            <div class="translation-row"><span class="lang-tag">EN</span><span class="tr-en">${esc(w.en)}</span></div>
            <div class="translation-row"><span class="lang-tag ur-tag">UR</span>${App.ur(w.ur)}</div>
            ${exampleBox(w)}
          </div>
          <div class="grade-row" role="group">
            <button class="grade again" data-action="grade" data-grade="again"><span>${t("grade_again")}</span><kbd>1</kbd></button>
            <button class="grade hard" data-action="grade" data-grade="hard"><span>${t("grade_hard")}</span><kbd>2</kbd></button>
            <button class="grade good" data-action="grade" data-grade="good"><span>${t("grade_good")}</span><kbd>3</kbd></button>
            <button class="grade easy" data-action="grade" data-grade="easy"><span>${t("grade_easy")}</span><kbd>4</kbd></button>
          </div>`}
    </div>`;
  }

  function questionHtml(task) {
    const q = task.q;
    if (q.kind === "typing") return typingHtml(task);
    const w = q.word;
    const answered = S.ui.selected !== null;
    const chosen = answered ? q.options[S.ui.selected] : null;
    const correctOpt = q.options.find((o) => o.correct);
    const isCorrect = !!chosen && chosen.correct;

    let promptHtml = "";
    if (q.listen) {
      promptHtml = `<div class="listen-box">
        <button class="audio-btn xl" data-action="audio" data-text="${esc(q.promptAudio)}" aria-label="${t("play_audio")}">${icon("speaker")}</button>
        <p class="muted small">${t("listen_hint")}</p>
      </div>`;
    } else if (q.sentence) {
      const filled = answered ? (chosen ? (chosen.correct ? q.sentence.answer : chosen.text) : "") : "";
      promptHtml = `<div class="sentence-box">
        ${esc(q.sentence.before)}<span class="blank ${answered ? (isCorrect ? "ok" : "bad") : ""}">${answered ? esc(filled) : "______"}</span>${esc(q.sentence.after)}
      </div>`;
    } else {
      const isUrdu = q.promptLang === "ur";
      promptHtml = `<div class="prompt-main ${isUrdu ? "ur" : ""}" ${isUrdu ? 'lang="ur" dir="rtl"' : ""}>${esc(q.promptText)}</div>
        ${q.promptAudio ? `<button class="audio-btn" data-action="audio" data-text="${esc(q.promptAudio)}" aria-label="${t("play_audio")}">${icon("speaker")}</button>` : ""}`;
    }

    const optionsHtml = q.options
      .map((o, i) => {
        let cls = "option";
        if (answered) {
          if (o.correct) cls += " correct";
          else if (i === S.ui.selected) cls += " wrong";
          cls += " locked";
        }
        const isUrdu = o.lang === "ur";
        return `<button class="${cls}" data-action="option" data-index="${i}" ${answered ? "disabled" : ""}>
          <span class="opt-key">${i + 1}</span>
          <span class="opt-text ${isUrdu ? "ur" : ""}" ${isUrdu ? 'lang="ur" dir="rtl"' : ""}>${esc(o.text)}</span>
          ${answered && o.correct ? `<span class="opt-mark">${icon("check")}</span>` : ""}
        </button>`;
      })
      .join("");

    let feedback = "";
    if (answered) {
      const coUrdu = correctOpt && correctOpt.lang === "ur";
      feedback = `<div class="feedback ${isCorrect ? "ok" : "bad"}" role="status">
        <div class="fb-title">${isCorrect ? icon("check") + " " + t("correct") : icon("x") + " " + t("incorrect")}</div>
        ${!isCorrect ? `<div class="fb-correct">${t("correct_answer")}: <b class="${coUrdu ? "ur" : ""}" ${coUrdu ? 'lang="ur" dir="rtl"' : ""}>${esc(correctOpt ? correctOpt.text : "")}</b></div>` : ""}
        ${wordExplain(w)}
        <button class="btn primary lg" data-action="next">${t("continue")}</button>
      </div>`;
    }

    return `<div class="q-card">
      ${metaChips(w)}
      <p class="prompt-label">${t(q.labelKey)}</p>
      ${promptHtml}
      <div class="options">${optionsHtml}</div>
      ${feedback}
    </div>`;
  }

  function typingHtml(task) {
    const q = task.q;
    const w = q.word;
    const submitted = S.ui.submitted;
    const ok = S.ui.correct;
    let promptHtml = "";
    if (q.sentence) {
      const filled = submitted ? (ok ? q.sentence.answer : S.ui.input) : "";
      promptHtml = `<div class="sentence-box">${esc(q.sentence.before)}<span class="blank ${submitted ? (ok ? "ok" : "bad") : ""}">${submitted ? esc(filled || "…") : "______"}</span>${esc(q.sentence.after)}</div>`;
    } else {
      const isUrdu = q.promptLang === "ur";
      promptHtml = `<div class="prompt-main ${isUrdu ? "ur" : ""}" ${isUrdu ? 'lang="ur" dir="rtl"' : ""}>${esc(q.promptText)}</div>`;
    }
    const formHtml = submitted
      ? `<div class="feedback ${ok ? "ok" : "bad"}" role="status">
          <div class="fb-title">${ok ? icon("check") + " " + t("correct") : icon("x") + " " + t("incorrect")}</div>
          ${!ok ? `<div class="fb-correct">${t("correct_answer")}: <b>${esc(w.full)}</b> <button class="audio-btn tiny" data-action="audio" data-text="${esc(w.full)}" aria-label="${t("play_audio")}">${icon("speaker")}</button></div>` : ""}
          ${wordExplain(w)}
          <button class="btn primary lg" data-action="next">${t("continue")}</button>
        </div>`
      : `<div class="typing-row">
          <input class="typing-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"
                 placeholder="${t("typing_placeholder")}" value="${esc(S.ui.input)}" aria-label="${t("typing_placeholder")}">
          <button class="btn primary" data-action="submit">${t("check")}</button>
        </div>
        <div class="typing-actions">
          ${q.hint ? `<span class="muted small">${esc(q.hint)} · ${t("hint_noun")}</span>` : ""}
          <button class="btn ghost" data-action="dontknow">${t("dont_know")}</button>
        </div>`;
    return `<div class="q-card typing-card">
      ${metaChips(w)}
      <p class="prompt-label">${t(q.labelKey)}</p>
      ${promptHtml}
      ${formHtml}
    </div>`;
  }

  // ---------- events: tasks ----------
  function bindTask(task) {
    const exitBtn = root.querySelector("[data-action='exit']");
    if (exitBtn) exitBtn.addEventListener("click", requestExit);

    root.querySelectorAll("[data-action='audio']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        App.fx.click();
        App.speech.dutch(btn.dataset.text);
      });
    });
    root.querySelectorAll("[data-action='audio-slow']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        App.speech.dutch(btn.dataset.text, true);
      });
    });
    root.querySelectorAll("[data-action='reveal']").forEach((el) => {
      el.addEventListener("click", () => {
        if (task.type !== "flashcard" || S.ui.reveal) return;
        S.ui.reveal = true;
        App.fx.click();
        render();
      });
    });
    root.querySelectorAll("[data-action='grade']").forEach((btn) => {
      btn.addEventListener("click", () => gradeFlashcard(task, btn.dataset.grade));
    });
    root.querySelectorAll("[data-action='option']").forEach((btn) => {
      btn.addEventListener("click", () => selectOption(task, Number(btn.dataset.index)));
    });
    const nextBtn = root.querySelector("[data-action='next']");
    if (nextBtn) nextBtn.addEventListener("click", advance);

    const submitBtn = root.querySelector("[data-action='submit']");
    if (submitBtn) submitBtn.addEventListener("click", () => submitTyping(task, null));
    const dontKnow = root.querySelector("[data-action='dontknow']");
    if (dontKnow) dontKnow.addEventListener("click", () => submitTyping(task, "", true));
    const input = root.querySelector(".typing-input");
    if (input) {
      input.addEventListener("input", () => {
        S.ui.input = input.value;
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          e.stopPropagation();
          submitTyping(task, input.value);
        }
      });
    }
  }

  function recordAnswer(wordId, ok, qtype, grade, xp) {
    S.answered++;
    if (ok) S.correct++;
    S.results.push({ wordId, correct: ok, qtype });
    App.store.gradeWord(wordId, grade);
    if (xp) {
      App.store.addXp(xp);
      S.xp += xp;
    }
    if (ok) App.fx.correct();
    else App.fx.wrong();
  }

  function gradeFlashcard(task, grade) {
    if (!S || task.type !== "flashcard" || !S.ui.reveal) return;
    const wordId = task.wordId;
    const ok = grade !== "again";
    App.store.gradeWord(wordId, grade);
    const xp = XP_GRADE[grade] || 0;
    if (xp) {
      App.store.addXp(xp);
      S.xp += xp;
    }
    S.answered++;
    if (ok) S.correct++;
    S.results.push({ wordId, correct: ok, qtype: "flashcard" });
    if (!ok) S.tasks.push({ type: "flashcard", wordId });
    if (ok) App.fx.correct();
    else App.fx.wrong();
    S.index++;
    nextTask();
  }

  function selectOption(task, idx) {
    if (!S || S.ui.selected !== null) return;
    const q = task.q;
    const opt = q.options[idx];
    if (!opt) return;
    S.ui.selected = idx;
    recordAnswer(q.wordId, !!opt.correct, q.qtype, opt.correct ? "good" : "again", opt.correct ? 10 : 0);
    render();
  }

  function submitTyping(task, value, force) {
    if (!S || S.ui.submitted) return;
    const q = task.q;
    const input = value === null || value === undefined ? S.ui.input : value;
    if (!force && !String(input).trim()) return;
    S.ui.input = input;
    const ok = App.questions.checkTyping(q.word, input);
    S.ui.submitted = true;
    S.ui.correct = ok;
    recordAnswer(q.wordId, ok, q.qtype, ok ? "good" : "again", ok ? 12 : 0);
    render();
  }

  function nextTask() {
    S.ui = freshUi();
    if (S.index >= S.tasks.length) {
      finish();
      return;
    }
    render();
  }

  function advance() {
    if (!S) return;
    S.index++;
    nextTask();
  }

  function finish() {
    if (!S || S.done) return;
    S.done = true;
    App.speech.stop();
    App.store.logSession(Object.assign({ mode: S.mode, scope: S.scopeLabel, correct: S.correct, total: S.answered, xp: S.xp }, S.tag ? { tag: S.tag } : {}));
    App.fx.win();
    render();
  }

  // ---------- results ----------
  function renderResults() {
    const accuracy = S.answered ? Math.round((S.correct / S.answered) * 100) : 0;
    const wrongIds = Array.from(new Set(S.results.filter((r) => !r.correct).map((r) => r.wordId)));
    const words = cat().byId;
    const msg = accuracy >= 80 ? t("result_great") : accuracy >= 50 ? t("result_ok") : t("result_low");
    const reviewHtml = wrongIds.length
      ? `<div class="review-list">${wrongIds
          .map((id) => {
            const w = words[id];
            if (!w) return "";
            return `<div class="review-item">
              <div class="review-nl">${w.art ? `<span class="art">${esc(w.art)}</span> ` : ""}${esc(w.nl)}
                <button class="audio-btn tiny" data-action="audio" data-text="${esc(w.full)}" aria-label="${t("play_audio")}">${icon("speaker")}</button>
              </div>
              <div class="review-mean">${esc(w.en)}</div>
              <div class="review-ur">${App.ur(w.ur)}</div>
            </div>`;
          })
          .join("")}</div>`
      : `<p class="muted">${t("result_none")}</p>`;
    root.innerHTML = `<div class="session">
      ${headerHtml()}
      <main class="session-body">
        <div class="result-card">
          <div class="result-emoji">${accuracy >= 80 ? "🎉" : accuracy >= 50 ? "💪" : "🌱"}</div>
          <h2>${t("result_title")}</h2>
          <p class="muted">${msg}</p>
          <div class="result-stats">
            <div class="ring" style="background: conic-gradient(var(--ok) ${accuracy * 3.6}deg, var(--line) 0deg)">
              <div class="ring-inner"><b>${accuracy}%</b><span>${t("result_accuracy")}</span></div>
            </div>
            <div class="result-side">
              <div class="result-line"><span>${t("result_xp")}</span><b>+${S.xp} XP</b></div>
              <div class="result-line"><span>${t("correct")}</span><b>${S.correct} / ${S.answered}</b></div>
            </div>
          </div>
          <h3>${t("result_review")}</h3>
          ${reviewHtml}
          <div class="result-actions">
            <button class="btn primary lg" data-action="again">${t("practice_again")}</button>
            <button class="btn ghost lg" data-action="home">${t("back_to_home")}</button>
          </div>
        </div>
      </main>
    </div>`;
    root.querySelectorAll("[data-action='audio']").forEach((btn) => {
      btn.addEventListener("click", () => App.speech.dutch(btn.dataset.text));
    });
    const again = root.querySelector("[data-action='again']");
    if (again) {
      again.addEventListener("click", () => {
        const cfg = S.config;
        start(cfg, root, cbs);
      });
    }
    const home = root.querySelector("[data-action='home']");
    if (home) {
      home.addEventListener("click", () => {
        exit();
        if (location.hash && location.hash !== "#/") location.hash = "#/";
      });
    }
  }

  // ---------- match mode ----------
  function initMatch() {
    S.match = {
      roundIndex: 0,
      left: [],
      right: [],
      selectedLeft: null,
      selectedRight: null,
      locked: false,
      roundDone: false,
      mistakes: 0,
      matchedTotal: 0,
      totalPairs: S.rounds.reduce((n, r) => n + r.length, 0),
      roundMistaken: new Set()
    };
    setupRound(0);
  }

  function setupRound(i) {
    const m = S.match;
    const pairs = S.rounds[i];
    m.roundIndex = i;
    m.left = App.store.shuffle(pairs.map((p) => ({ wordId: p.wordId, text: p.nl, state: "idle" })));
    m.right = App.store.shuffle(pairs.map((p) => ({ wordId: p.wordId, text: p.meaning, state: "idle" })));
    m.selectedLeft = null;
    m.selectedRight = null;
    m.locked = false;
    m.roundDone = false;
    m.roundMistaken = new Set();
  }

  function renderMatch() {
    const m = S.match;
    const isUrdu = App.isUr();
    const leftHtml = m.left
      .map((tile, i) => `<button class="match-tile left ${tile.state}" data-action="tile" data-side="left" data-index="${i}" ${tile.state === "matched" || m.locked || m.roundDone ? "disabled" : ""}>${esc(tile.text)}</button>`)
      .join("");
    const rightHtml = m.right
      .map((tile, i) => `<button class="match-tile right ${tile.state}" data-action="tile" data-side="right" data-index="${i}" ${tile.state === "matched" || m.locked || m.roundDone ? "disabled" : ""}><span class="${isUrdu ? "ur" : ""}" ${isUrdu ? 'lang="ur" dir="rtl"' : ""}>${esc(tile.text)}</span></button>`)
      .join("");
    const last = m.roundIndex >= S.rounds.length - 1;
    const footer = m.roundDone
      ? `<div class="match-done">
          <b>${icon("check")} ${t("match_title")} ✓</b>
          <button class="btn primary" data-action="match-next">${last ? t("done") : t("next")}</button>
        </div>`
      : "";
    root.innerHTML = `<div class="session">
      ${headerHtml()}
      <main class="session-body">
        <div class="q-card match-card">
          <p class="prompt-label">${t("match_title")} · ${m.roundIndex + 1} / ${S.rounds.length}</p>
          <p class="muted small">${t("match_sub")}</p>
          <div class="match-board">
            <div class="match-col">${leftHtml}</div>
            <div class="match-col">${rightHtml}</div>
          </div>
          ${footer}
        </div>
      </main>
    </div>`;
    const exitBtn = root.querySelector("[data-action='exit']");
    if (exitBtn) exitBtn.addEventListener("click", requestExit);
    root.querySelectorAll("[data-action='tile']").forEach((btn) => {
      btn.addEventListener("click", () => onTile(btn.dataset.side, Number(btn.dataset.index)));
    });
    const nextBtn = root.querySelector("[data-action='match-next']");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (m.roundIndex >= S.rounds.length - 1) finish();
        else {
          setupRound(m.roundIndex + 1);
          renderMatch();
        }
      });
    }
  }

  function onTile(side, idx) {
    const m = S.match;
    if (!m || m.locked || m.roundDone) return;
    const tile = side === "left" ? m.left[idx] : m.right[idx];
    if (!tile || tile.state === "matched") return;
    App.fx.click();
    if (side === "left") m.selectedLeft = m.selectedLeft === tile.wordId ? null : tile.wordId;
    else m.selectedRight = m.selectedRight === tile.wordId ? null : tile.wordId;

    m.left.forEach((x) => {
      if (x.state !== "matched") x.state = x.wordId === m.selectedLeft ? "selected" : "idle";
    });
    m.right.forEach((x) => {
      if (x.state !== "matched") x.state = x.wordId === m.selectedRight ? "selected" : "idle";
    });

    if (m.selectedLeft && m.selectedRight) {
      if (m.selectedLeft === m.selectedRight) resolveMatch();
      else resolveMismatch();
      return;
    }
    renderMatch();
  }

  function resolveMatch() {
    const m = S.match;
    const id = m.selectedLeft;
    const firstTry = !m.roundMistaken.has(id);
    const lt = m.left.find((x) => x.wordId === id);
    const rt = m.right.find((x) => x.wordId === id);
    if (lt) lt.state = "matched";
    if (rt) rt.state = "matched";
    m.selectedLeft = null;
    m.selectedRight = null;
    m.matchedTotal++;
    App.store.gradeWord(id, firstTry ? "good" : "hard");
    const xp = firstTry ? 3 : 1;
    App.store.addXp(xp);
    S.xp += xp;
    S.answered++;
    if (firstTry) S.correct++;
    S.results.push({ wordId: id, correct: firstTry, qtype: "match" });
    App.fx.correct();
    if (m.left.every((x) => x.state === "matched")) m.roundDone = true;
    renderMatch();
  }

  function resolveMismatch() {
    const m = S.match;
    const l = m.selectedLeft;
    const r = m.selectedRight;
    m.mistakes++;
    m.roundMistaken.add(l);
    m.roundMistaken.add(r);
    m.left.forEach((x) => {
      if (x.wordId === l) x.state = "wrong";
    });
    m.right.forEach((x) => {
      if (x.wordId === r) x.state = "wrong";
    });
    m.locked = true;
    App.fx.wrong();
    const uid = S.uid;
    const gen = ++S.gen;
    renderMatch();
    setTimeout(() => {
      if (!S || S.uid !== uid || S.gen !== gen || S.done || !S.match) return;
      const mm = S.match;
      mm.locked = false;
      mm.selectedLeft = null;
      mm.selectedRight = null;
      mm.left.forEach((x) => {
        if (x.state === "wrong") x.state = "idle";
      });
      mm.right.forEach((x) => {
        if (x.state === "wrong") x.state = "idle";
      });
      renderMatch();
    }, 700);
  }

  // ---------- keyboard ----------
  function bindKeys() {
    unbindKeys();
    keyHandler = (e) => {
      if (!S || !root || S.done || S.empty) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") {
        requestExit();
        return;
      }
      if (S.mode === "match") return;
      const task = S.tasks[S.index];
      if (!task) return;

      if (task.type === "flashcard") {
        if (!S.ui.reveal) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            S.ui.reveal = true;
            App.fx.click();
            render();
          }
        } else if (["1", "2", "3", "4"].includes(e.key)) {
          e.preventDefault();
          gradeFlashcard(task, ["again", "hard", "good", "easy"][Number(e.key) - 1]);
        } else if (e.key === " ") {
          e.preventDefault();
          App.speech.dutch(cat().byId[task.wordId].full);
        }
        return;
      }

      const q = task.q;
      if (q.kind === "typing") {
        if (S.ui.submitted && e.key === "Enter") {
          e.preventDefault();
          advance();
        }
        return;
      }
      if (S.ui.selected === null) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < q.options.length) {
            e.preventDefault();
            selectOption(task, idx);
          }
        } else if (e.key === " " && q.promptAudio) {
          e.preventDefault();
          App.speech.dutch(q.promptAudio);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        advance();
      } else if (e.key === " " && q.promptAudio) {
        e.preventDefault();
        App.speech.dutch(q.promptAudio);
      }
    };
    document.addEventListener("keydown", keyHandler);
  }

  function unbindKeys() {
    if (keyHandler) {
      document.removeEventListener("keydown", keyHandler);
      keyHandler = null;
    }
  }

  App.session = { start, stop: cleanup, build };
})();

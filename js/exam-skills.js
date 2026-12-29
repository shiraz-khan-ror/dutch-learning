// Exam-style practice sessions for Lezen, Luisteren, Spreken and Schrijven (A2).
// Reading/listening are multiple choice with feedback; speaking/writing use model
// answers, self-checks and good/again self-rating.
(function () {
  const App = (window.App = window.App || {});
  const esc = App.esc;
  const t = (k, v) => App.t(k, v);
  const icon = (name) => (App.icons && App.icons[name]) || "";
  const SKILLS = ["lezen", "luisteren", "spreken", "schrijven"];

  function data() {
    return (typeof window !== "undefined" && window.EXAM_SKILLS) || {};
  }

  function counts() {
    const d = data();
    const lezen = Array.isArray(d.lezen) ? d.lezen : [];
    const lezenQuestions = lezen.reduce((n, tx) => n + ((tx.questions && tx.questions.length) || 0), 0);
    return {
      lezen: { texts: lezen.length, questions: lezenQuestions, real: lezen.filter((tx) => tx.kind === "real").length },
      luisteren: { items: Array.isArray(d.luisteren) ? d.luisteren.length : 0 },
      spreken: { items: Array.isArray(d.spreken) ? d.spreken.length : 0 },
      schrijven: { items: Array.isArray(d.schrijven) ? d.schrijven.length : 0 }
    };
  }

  function isSelfRated(skill) {
    return skill === "spreken" || skill === "schrijven";
  }

  // Lezen sessions use LEZEN_TEXTS texts: unread ones first (data order), then read ones shuffled.
  // set "real" = only the real-life texts (letters, bills, timetables; kind: "real").
  const LEZEN_TEXTS = 6;
  function pickTexts(all, set, rng) {
    const pool = set === "real" ? all.filter((tx) => tx.kind === "real") : all;
    if (pool.length <= LEZEN_TEXTS) return pool;
    const sp = App.store && App.store.skillProgress ? App.store.skillProgress().lezen : null;
    const done = (sp && sp.items) || {};
    const fresh = pool.filter((tx) => !done[tx.id]);
    const seen = pool.filter((tx) => done[tx.id]);
    const r = typeof rng === "function" ? rng : Math.random;
    for (let i = seen.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const tmp = seen[i]; seen[i] = seen[j]; seen[j] = tmp;
    }
    const chosen = fresh.concat(seen).slice(0, LEZEN_TEXTS);
    return pool.filter((tx) => chosen.indexOf(tx) >= 0);
  }

  function buildItems(skill, opts) {
    const d = data();
    const o = opts || {};
    if (skill === "lezen") {
      const items = [];
      const texts = pickTexts(Array.isArray(d.lezen) ? d.lezen : [], o.set, o.rng);
      texts.forEach((tx, ti) => {
        (tx.questions || []).forEach((q, qi) => {
          items.push({
            id: q.id,
            text: tx,
            txIndex: ti,
            txTotal: texts.length,
            qIndex: qi,
            prompt: q.q,
            options: q.options || [],
            explain: q.explain
          });
        });
      });
      return items;
    }
    const list = Array.isArray(d[skill]) ? d[skill] : [];
    if (skill === "luisteren") {
      return list.map((clip) => ({
        id: clip.id,
        audio: clip.audio,
        prompt: clip.q,
        options: clip.options || [],
        explain: clip.explain
      }));
    }
    return list;
  }

  function countWords(s) {
    const str = String(s == null ? "" : s).trim();
    if (!str) return 0;
    return str.split(/\s+/).filter(Boolean).length;
  }

  function hasVoice() {
    return !!(App.speech && typeof App.speech.hasDutch === "function" && App.speech.hasDutch());
  }

  function audioBtn(text, cls, action, extra) {
    return `<button type="button" class="audio-btn ${cls || "small"}" data-action="${action || "audio"}" data-text="${esc(text)}" aria-label="${extra || t("play_audio")}" title="${extra || t("play_audio")}">${action === "audio-slow" ? "0.6×" : icon("speaker")}</button>`;
  }

  // ---------- session state ----------
  let root = null;
  let cbs = null;
  let S = null;
  let keyHandler = null;
  let uidCounter = 0;

  function start(config, mount, callbacks) {
    const cfg = config || {};
    const set = cfg.skill === "lezen-real" || cfg.set === "real" ? "real" : "";
    const skill = SKILLS.indexOf(cfg.skill) >= 0 ? cfg.skill : "lezen";
    dropRecordings();
    root = mount;
    cbs = callbacks || {};
    if (App.speech && App.speech.stop) App.speech.stop();
    S = {
      uid: ++uidCounter,
      config: { skill: skill, set: set, rng: cfg.rng },
      skill: skill,
      set: set,
      items: buildItems(skill, { set: set, rng: cfg.rng }),
      index: 0,
      selected: null,
      revealed: false,
      answered: 0,
      correct: 0,
      xp: 0,
      results: [],
      ratings: [],
      drafts: {},
      checks: {},
      recordings: {},
      recording: null,
      recError: false,
      done: false
    };
    bindKeys();
    render();
    return S;
  }

  function dropRecordings() {
    const R = App.recorder;
    if (!S || !R) return;
    if (S.recording) R.cancel();
    Object.keys(S.recordings || {}).forEach((id) => R.revoke(S.recordings[id].url));
    S.recordings = {};
    S.recording = null;
  }

  function cleanup() {
    unbindKeys();
    if (App.speech && App.speech.stop) App.speech.stop();
    dropRecordings();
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

  function scopeLabel() {
    const c = counts();
    if (!S) return "";
    if (S.skill === "lezen") {
      const n = S.items.reduce((acc, it) => (it.text && acc.indexOf(it.text.id) < 0 ? acc.concat(it.text.id) : acc), []).length;
      return S.set === "real" ? t("skill_real_scope", { n: n }) : t("skill_texts_n", { n: n });
    }
    if (S.skill === "luisteren") return t("skill_questions_n", { n: c.luisteren.items });
    if (S.skill === "spreken") return t("skill_prompts_n", { n: c.spreken.items });
    return t("skill_tasks_n", { n: c.schrijven.items });
  }

  function headerHtml() {
    const total = S.items.length;
    const pos = Math.min(S.index, total);
    const pct = total ? Math.round((pos / total) * 100) : 0;
    return `<header class="session-top">
      <button type="button" class="icon-btn" data-action="exit" aria-label="${t("close")}" title="${t("close")}">${icon("x")}</button>
      <div class="session-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
        <span class="bar"><span style="width:${pct}%"></span></span>
      </div>
      <span class="session-count">${pos} / ${total}</span>
      <span class="session-xp" title="${t("result_xp")}">${icon("star")} ${S.xp}</span>
    </header>`;
  }

  function render() {
    if (!S || !root) return;
    if (S.done) return renderResults();
    if (isSelfRated(S.skill)) return renderSelf();
    renderQuestion();
  }

  // ---------- reading & listening ----------
  function passageHtml(item) {
    const tx = item.text;
    const isUr = App.isUr();
    const totalTexts = item.txTotal || counts().lezen.texts || 1;
    return `<div class="passage-card">
      <div class="passage-head">
        <div class="passage-heading">
          <div class="passage-title nl" lang="nl" dir="ltr">${esc(tx.title.nl)}</div>
          <div class="passage-title-tr">${isUr ? App.ur(tx.title.ur) : esc(tx.title.en)}</div>
        </div>
        ${audioBtn(tx.text.nl, "small")}
      </div>
      <div class="passage-text nl" lang="nl" dir="ltr">${esc(tx.text.nl)}</div>
      <details class="passage-translation">
        <summary>${t("skill_show_translation")}</summary>
        <div class="passage-tr-en">${esc(tx.text.en)}</div>
        <div class="passage-tr-ur">${App.ur(tx.text.ur)}</div>
      </details>
      <div class="passage-meta muted small">${t("skill_text_n", { n: item.txIndex + 1, total: totalTexts })}</div>
    </div>`;
  }

  function listenBoxHtml(item) {
    if (hasVoice()) {
      return `<div class="listen-box skill-listen-box">
        <div class="listen-controls">
          <button type="button" class="audio-btn xl" data-action="audio" data-text="${esc(item.audio)}" aria-label="${t("play_audio")}" title="${t("play_audio")}">${icon("speaker")}</button>
          <button type="button" class="audio-btn ghost" data-action="audio-slow" data-text="${esc(item.audio)}" aria-label="${t("slow")}" title="${t("slow")}">0.6× ${t("slow")}</button>
        </div>
        <p class="muted small">${t("skill_listen_hint")}</p>
      </div>`;
    }
    return `<p class="notice">${t("skill_no_voice")}</p>
      <div class="sentence-box skill-transcript nl" lang="nl" dir="ltr">${esc(item.audio)}</div>`;
  }

  function optionsHtml(item, answered) {
    const isUr = App.isUr();
    return item.options.map((o, i) => {
      let cls = "option knm-option";
      if (answered) {
        if (o.correct) cls += " correct";
        else if (i === S.selected) cls += " wrong";
        cls += " locked";
      }
      return `<button type="button" class="${cls}" data-action="option" data-index="${i}" ${answered ? "disabled" : ""}>
        <span class="opt-key">${i + 1}</span>
        <span class="knm-opt-text">
          <span class="knm-opt-nl nl" lang="nl" dir="ltr">${esc(o.nl)}</span>
          <span class="knm-opt-tr">${isUr ? App.ur(o.ur) : esc(o.en)}</span>
        </span>
        ${answered && o.correct ? `<span class="opt-mark">${icon("check")}</span>` : ""}
      </button>`;
    }).join("");
  }

  function feedbackHtml(item) {
    const chosen = S.selected !== null ? item.options[S.selected] : null;
    const isCorrect = !!chosen && !!chosen.correct;
    const co = item.options.find((o) => o.correct) || { nl: "", en: "", ur: "" };
    return `<div class="feedback ${isCorrect ? "ok" : "bad"}" role="status">
      <div class="fb-title">${isCorrect ? icon("check") + " " + t("correct") : icon("x") + " " + t("incorrect")}</div>
      ${!isCorrect ? `<div class="fb-correct">${t("correct_answer")}: <b class="nl" lang="nl" dir="ltr">${esc(co.nl)}</b></div>` : ""}
      <div class="knm-explain-label">${t("knm_explanation")}</div>
      <div class="example-box">
        <div class="ex-nl nl" lang="nl" dir="ltr">${esc(item.explain.nl)} ${audioBtn(item.explain.nl, "tiny")}</div>
        <div class="ex-en">${esc(item.explain.en)}</div>
        <div class="ex-ur">${App.ur(item.explain.ur)}</div>
      </div>
      <button type="button" class="btn primary lg" data-action="next">${t("continue")}</button>
    </div>`;
  }

  function renderQuestion() {
    const item = S.items[S.index];
    if (!item) {
      finish();
      return;
    }
    const answered = S.selected !== null;
    const isLezen = S.skill === "lezen";
    const isUr = App.isUr();
    const chips = isLezen
      ? `<span class="chip soft">${t("exam_lezen")}</span>`
      : `<span class="chip soft">${t("exam_luisteren")}</span><span class="chip ghost">${t("skill_item_n", { n: S.index + 1, total: S.items.length })}</span>`;
    const topBlock = isLezen ? passageHtml(item) : listenBoxHtml(item);
    const promptLabel = isLezen ? t("knm_prompt") : t("skill_listen_prompt");
    const promptNl = esc(item.prompt.nl);
    const promptTr = isUr ? App.ur(item.prompt.ur) : esc(item.prompt.en);

    root.innerHTML = `<div class="session skill-session" data-mode="${S.skill}">
      ${headerHtml()}
      <main class="session-body skill-body">
        ${topBlock}
        <div class="q-card knm-card skill-question">
          <div class="card-meta">${chips}</div>
          <p class="prompt-label">${promptLabel}</p>
          <div class="knm-q-head">
            <div class="knm-q-nl nl" lang="nl" dir="ltr">${promptNl}</div>
            ${audioBtn(item.prompt.nl, "small")}
          </div>
          <div class="knm-q-tr">${promptTr}</div>
          <div class="options knm-options">${optionsHtml(item, answered)}</div>
          ${answered ? feedbackHtml(item) : ""}
        </div>
      </main>
    </div>`;
    bindQuestion();
    if (S.skill === "luisteren" && S.selected === null) {
      const st = App.store && App.store.settings ? App.store.settings() : {};
      if (hasVoice() && st.autoPlay !== false) App.speech.dutch(item.audio);
    }
  }

  function bindQuestion() {
    const exitBtn = root.querySelector("[data-action='exit']");
    if (exitBtn) exitBtn.addEventListener("click", requestExit);
    root.querySelectorAll("[data-action='audio']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        App.fx.click();
        App.speech.dutch(btn.dataset.text);
      });
    });
    root.querySelectorAll("[data-action='audio-slow']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        App.fx.click();
        App.speech.dutch(btn.dataset.text, true);
      });
    });
    root.querySelectorAll("[data-action='option']").forEach((btn) => {
      btn.addEventListener("click", () => selectOption(Number(btn.dataset.index)));
    });
    const nextBtn = root.querySelector("[data-action='next']");
    if (nextBtn) nextBtn.addEventListener("click", advance);
  }

  function selectOption(idx) {
    if (!S || S.done || S.selected !== null) return;
    const item = S.items[S.index];
    const opt = item && item.options[idx];
    if (!opt) return;
    const ok = !!opt.correct;
    S.selected = idx;
    S.answered++;
    if (ok) {
      S.correct++;
      S.xp += 10;
      App.store.addXp(10);
      App.fx.correct();
    } else {
      App.fx.wrong();
    }
    S.results.push({ id: item.id, correct: ok });
    render();
  }

  function advance() {
    if (!S || S.done || S.selected === null) return;
    App.fx.click();
    S.index++;
    S.selected = null;
    if (S.index >= S.items.length) {
      finish();
      return;
    }
    render();
  }

  // ---------- speaking & writing ----------
  function modelHtml(item) {
    return `<div class="skill-model">
      <div class="knm-explain-label">${t("skill_model_answer")}</div>
      <div class="example-box">
        <div class="ex-nl nl" lang="nl" dir="ltr">${esc(item.model.nl)} ${audioBtn(item.model.nl, "tiny")} <button type="button" class="audio-btn ghost" data-action="audio-slow" data-text="${esc(item.model.nl)}" aria-label="${t("slow")}" title="${t("slow")}">0.6× ${t("slow")}</button></div>
        <div class="ex-en">${esc(item.model.en)}</div>
        <div class="ex-ur">${App.ur(item.model.ur)}</div>
      </div>
    </div>`;
  }

  // Spreken: record yourself, play it back, compare with the model answer.
  function recorderHtml(item) {
    const R = App.recorder;
    if (S.skill !== "spreken" || !R) return "";
    if (!R.supported()) return `<p class="muted small rec-unsupported">${t("rec_unsupported")}</p>`;
    const rec = S.recordings[item.id];
    const live = S.recording === item.id;
    let html = `<div class="rec-box${live ? " live" : ""}">
      <div class="rec-row">
        <button type="button" class="btn ${live ? "rec-stop" : "ghost"} rec-btn" data-action="rec">${live ? '<span class="rec-dot" aria-hidden="true"></span> ' + t("rec_stop") : icon("mic") + " " + t(rec ? "rec_again" : "rec_start")}</button>
        <span class="muted small rec-hint">${live ? t("rec_live") : t("rec_hint")}</span>
      </div>`;
    if (S.recError) html += `<p class="small rec-error">${t("rec_denied")}</p>`;
    if (rec && !live) {
      html += `<audio class="rec-audio" controls preload="metadata" src="${esc(rec.url)}"></audio>`;
      if (rec.transcript) html += `<div class="rec-heard"><span class="muted small">${t("rec_heard")}</span> <span class="nl" lang="nl" dir="ltr">${esc(rec.transcript)}</span></div>`;
      else if (R.canTranscribe()) html += `<p class="muted small rec-heard-none">${t("rec_heard_none")}</p>`;
    }
    return html + "</div>";
  }

  function toggleRec(item) {
    const R = App.recorder;
    if (!R || !S) return;
    const uid = S.uid;
    const alive = () => S && S.uid === uid;
    if (S.recording === item.id) {
      S.recording = null;
      R.stop().then((res) => {
        if (!alive() || !res) { if (res) R.revoke(res.url); return; }
        const old = S.recordings[item.id];
        if (old) R.revoke(old.url);
        S.recordings[item.id] = res;
        render();
      });
      render();
      return;
    }
    S.recError = false;
    if (App.speech && App.speech.stop) App.speech.stop();
    R.start().then(() => {
      if (!alive() || S.items[S.index] !== item) { R.cancel(); return; }
      S.recording = item.id;
      render();
    }, () => {
      if (!alive()) return;
      S.recError = true;
      render();
    });
  }

  function checklistHtml(item) {
    const isUr = App.isUr();
    const checks = item.checklist || [];
    return `<div class="skill-checklist">
      <div class="knm-explain-label">${t("skill_checklist_title")}</div>
      <div class="skill-checks">${checks.map((c, i) => {
        const on = !!S.checks[item.id + ":" + i];
        return `<button type="button" class="skill-check${on ? " done" : ""}" data-action="check" data-index="${i}" aria-pressed="${on}">
          <span class="skill-check-box">${on ? icon("check") : ""}</span>
          <span class="skill-check-text">
            <span class="skill-check-nl nl" lang="nl" dir="ltr">${esc(c.nl)}</span>
            <span class="skill-check-tr">${isUr ? App.ur(c.ur) : esc(c.en)}</span>
          </span>
        </button>`;
      }).join("")}</div>
    </div>`;
  }

  function renderSelf() {
    const item = S.items[S.index];
    if (!item) {
      finish();
      return;
    }
    if (S.recording && S.recording !== item.id && App.recorder) {
      App.recorder.cancel();
      S.recording = null;
    }
    const isWrite = S.skill === "schrijven";
    const isUr = App.isUr();
    const chips = `<span class="chip soft">${t("exam_" + S.skill)}</span><span class="chip ghost">${t(isWrite ? "skill_task_n" : "skill_prompt_n", { n: S.index + 1, total: S.items.length })}</span>`;
    let body = recorderHtml(item);
    if (!S.revealed) {
      if (isWrite) {
        const draft = S.drafts[item.id] || "";
        body += `<label class="skill-label" for="skill-answer">${t("skill_your_answer")}</label>
          <textarea id="skill-answer" class="skill-textarea" data-role="answer" rows="6" lang="nl" dir="ltr" placeholder="${t("skill_write_placeholder")}">${esc(draft)}</textarea>
          <div class="skill-write-meta">
            <span class="muted small" data-role="word-count">${t("skill_word_count", { count: countWords(draft), min: item.minWords })}</span>
            <span class="muted small">${t("skill_min_words", { n: item.minWords })}</span>
          </div>`;
      }
      body += `<button type="button" class="btn primary lg skill-reveal" data-action="reveal">${icon("eye")} ${t("skill_reveal")}</button>`;
    } else {
      body += modelHtml(item);
      if (isWrite) body += checklistHtml(item);
      body += `<p class="muted small skill-rate-hint">${t("skill_self_rate_hint")}</p>
        <div class="skill-rate-row">
          <button type="button" class="btn skill-rate-good" data-action="rate-good">${icon("check")} ${t("skill_rate_good")}</button>
          <button type="button" class="btn ghost skill-rate-again" data-action="rate-again">${t("skill_rate_again")}</button>
        </div>`;
    }

    root.innerHTML = `<div class="session skill-session" data-mode="${S.skill}">
      ${headerHtml()}
      <main class="session-body skill-body">
        <div class="q-card skill-card">
          <div class="card-meta">${chips}</div>
          <p class="prompt-label">${t(isWrite ? "skill_write_prompt" : "skill_speak_prompt")}</p>
          <div class="skill-title nl" lang="nl" dir="ltr">${esc(item.title.nl)}</div>
          <div class="skill-title-tr">${isUr ? App.ur(item.title.ur) : esc(item.title.en)}</div>
          <div class="sentence-box skill-task nl" lang="nl" dir="ltr">${esc(item.task.nl)} ${audioBtn(item.task.nl, "small")}</div>
          <div class="knm-q-tr">${isUr ? App.ur(item.task.ur) : esc(item.task.en)}</div>
          ${body}
        </div>
      </main>
    </div>`;
    bindSelf(item);
  }

  function bindSelf(item) {
    const exitBtn = root.querySelector("[data-action='exit']");
    if (exitBtn) exitBtn.addEventListener("click", requestExit);
    root.querySelectorAll("[data-action='audio']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        App.fx.click();
        App.speech.dutch(btn.dataset.text);
      });
    });
    root.querySelectorAll("[data-action='audio-slow']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        App.fx.click();
        App.speech.dutch(btn.dataset.text, true);
      });
    });
    const revealBtn = root.querySelector("[data-action='reveal']");
    if (revealBtn) revealBtn.addEventListener("click", reveal);
    const recBtn = root.querySelector("[data-action='rec']");
    if (recBtn) recBtn.addEventListener("click", () => toggleRec(item));
    const goodBtn = root.querySelector("[data-action='rate-good']");
    if (goodBtn) goodBtn.addEventListener("click", () => rate("good"));
    const againBtn = root.querySelector("[data-action='rate-again']");
    if (againBtn) againBtn.addEventListener("click", () => rate("again"));
    const ta = root.querySelector("[data-role='answer']");
    if (ta) {
      ta.addEventListener("input", () => {
        S.drafts[item.id] = ta.value;
        const wc = root.querySelector("[data-role='word-count']");
        if (wc) wc.textContent = t("skill_word_count", { count: countWords(ta.value), min: item.minWords });
      });
    }
    root.querySelectorAll("[data-action='check']").forEach((btn) => {
      btn.addEventListener("click", () => toggleCheck(Number(btn.dataset.index)));
    });
  }

  function readDraft() {
    if (!S || S.skill !== "schrijven") return;
    const item = S.items[S.index];
    if (!item) return;
    const ta = root && root.querySelector ? root.querySelector("[data-role='answer']") : null;
    if (ta && typeof ta.value === "string") S.drafts[item.id] = ta.value;
  }

  function reveal() {
    if (!S || S.done || S.revealed) return;
    readDraft();
    S.revealed = true;
    App.fx.click();
    render();
  }

  function toggleCheck(idx) {
    if (!S || S.done || !S.revealed) return;
    const item = S.items[S.index];
    if (!item || !item.checklist || !item.checklist[idx]) return;
    const key = item.id + ":" + idx;
    if (S.checks[key]) delete S.checks[key];
    else S.checks[key] = true;
    App.fx.click();
    render();
  }

  function rate(kind) {
    if (!S || S.done || !S.revealed) return;
    const item = S.items[S.index];
    if (!item) return;
    const good = kind === "good";
    S.ratings.push({ id: item.id, good: good });
    S.answered++;
    if (good) {
      S.correct++;
      S.xp += 10;
      App.store.addXp(10);
      App.fx.correct();
    } else {
      App.fx.click();
    }
    S.index++;
    S.revealed = false;
    if (S.index >= S.items.length) {
      finish();
      return;
    }
    render();
  }

  // ---------- finish & results ----------
  function finish() {
    if (!S || S.done) return;
    S.done = true;
    if (App.speech && App.speech.stop) App.speech.stop();
    let items;
    if (S.skill === "lezen") {
      const seen = {};
      S.results.forEach((r) => {
        const it = S.items.find((x) => x.id === r.id);
        if (it && it.text) seen[it.text.id] = true;
      });
      items = Object.keys(seen);
    } else if (S.skill === "luisteren") {
      items = S.results.map((r) => r.id);
    } else {
      items = S.items.map((x) => x.id);
    }
    const total = S.items.length;
    App.store.recordSkill(S.skill, { correct: S.correct, total: total, items: items });
    App.store.logSession({ mode: S.skill, scope: scopeLabel(), correct: S.correct, total: total, xp: S.xp });
    App.fx.win();
    render();
  }

  function mcqReviewHtml() {
    const wrong = S.results.filter((r) => !r.correct);
    if (!wrong.length) return `<p class="muted">${t("result_none")}</p>`;
    const byId = {};
    S.items.forEach((it) => {
      byId[it.id] = it;
    });
    const isUr = App.isUr();
    return '<div class="review-list knm-review-list">' + wrong.map((r) => {
      const it = byId[r.id];
      if (!it) return "";
      const co = it.options.find((o) => o.correct) || { nl: "", en: "", ur: "" };
      return `<div class="review-item knm-review-item">
        <div class="knm-review-q nl" lang="nl" dir="ltr">${esc(it.prompt.nl)}${it.audio ? " " + audioBtn(it.audio, "tiny") : ""}</div>
        <div class="knm-review-tr">${isUr ? App.ur(it.prompt.ur) : esc(it.prompt.en)}</div>
        <div class="knm-review-a"><span class="knm-review-label">${t("correct_answer")}</span> <b class="nl" lang="nl" dir="ltr">${esc(co.nl)}</b></div>
        <div class="knm-review-mean">${isUr ? App.ur(co.ur) : esc(co.en)}</div>
      </div>`;
    }).join("") + "</div>";
  }

  function selfReviewHtml() {
    const again = S.ratings.filter((r) => !r.good);
    if (!again.length) return `<p class="muted">${t("skill_review_none")}</p>`;
    const byId = {};
    S.items.forEach((it) => {
      byId[it.id] = it;
    });
    const isUr = App.isUr();
    return '<div class="review-list knm-review-list">' + again.map((r) => {
      const it = byId[r.id];
      if (!it) return "";
      return `<div class="review-item knm-review-item">
        <div class="knm-review-q nl" lang="nl" dir="ltr">${esc(it.title.nl)}</div>
        <div class="knm-review-tr">${isUr ? App.ur(it.title.ur) : esc(it.title.en)}</div>
        <div class="skill-review-model nl" lang="nl" dir="ltr">${esc(it.model.nl)}</div>
        <div class="knm-review-mean">${isUr ? App.ur(it.model.ur) : esc(it.model.en)}</div>
      </div>`;
    }).join("") + "</div>";
  }

  function renderResults() {
    const selfRated = isSelfRated(S.skill);
    const total = S.items.length;
    const accuracy = total ? Math.round((S.correct / total) * 100) : 0;
    const msg = selfRated
      ? (accuracy >= 80 ? t("skill_self_great") : accuracy >= 50 ? t("skill_self_ok") : t("skill_self_low"))
      : (accuracy >= 80 ? t("result_great") : accuracy >= 50 ? t("result_ok") : t("result_low"));
    const emoji = accuracy >= 80 ? "🎉" : accuracy >= 50 ? "💪" : "🌱";
    const sideLines = selfRated
      ? `<div class="result-line"><span>${t("result_xp")}</span><b>+${S.xp} XP</b></div>
         <div class="result-line"><span>${t("skill_good_label")}</span><b>${S.correct} / ${total}</b></div>
         <div class="result-line"><span>${t("skill_again_label")}</span><b>${total - S.correct}</b></div>`
      : `<div class="result-line"><span>${t("result_xp")}</span><b>+${S.xp} XP</b></div>
         <div class="result-line"><span>${t("correct")}</span><b>${S.correct} / ${total}</b></div>`;
    const ring = `<div class="ring" style="background: conic-gradient(var(--ok) ${accuracy * 3.6}deg, var(--line) 0deg)">
        <div class="ring-inner"><b>${accuracy}%</b><span>${t(selfRated ? "skill_self_rated" : "result_accuracy")}</span></div>
      </div>`;

    root.innerHTML = `<div class="session skill-session" data-mode="${S.skill}">
      ${headerHtml()}
      <main class="session-body">
        <div class="result-card">
          <div class="result-emoji">${emoji}</div>
          <div class="card-meta"><span class="chip soft">${t("exam_" + S.skill)}</span></div>
          <h2>${t("skill_result_title")}</h2>
          <p class="muted">${msg}</p>
          <div class="result-stats">
            ${ring}
            <div class="result-side">${sideLines}</div>
          </div>
          <h3>${t(selfRated ? "skill_review_again" : "knm_review")}</h3>
          ${selfRated ? selfReviewHtml() : mcqReviewHtml()}
          <div class="result-actions">
            <button type="button" class="btn primary lg" data-action="again">${t("practice_again")}</button>
            <button type="button" class="btn ghost lg" data-action="back-exam">${t("knm_back_exam")}</button>
          </div>
        </div>
      </main>
    </div>`;

    root.querySelectorAll("[data-action='audio']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        App.fx.click();
        App.speech.dutch(btn.dataset.text);
      });
    });
    root.querySelectorAll("[data-action='audio-slow']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        App.fx.click();
        App.speech.dutch(btn.dataset.text, true);
      });
    });
    root.querySelectorAll("[data-action='exit'], [data-action='back-exam']").forEach((btn) => {
      btn.addEventListener("click", () => exit());
    });
    const again = root.querySelector("[data-action='again']");
    if (again) {
      again.addEventListener("click", () => {
        App.fx.click();
        const cfg = S.config;
        start(cfg, root, cbs);
      });
    }
  }

  // ---------- keyboard ----------
  function bindKeys() {
    unbindKeys();
    keyHandler = (e) => {
      if (!S || !root || S.done) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") {
        requestExit();
        return;
      }
      if (isSelfRated(S.skill)) return;
      const item = S.items[S.index];
      if (!item) return;
      if (S.selected === null) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < item.options.length) {
            e.preventDefault();
            selectOption(idx);
          }
        } else if (e.key === " " && S.skill === "luisteren" && hasVoice()) {
          e.preventDefault();
          App.speech.dutch(item.audio);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        advance();
      } else if (e.key === " " && hasVoice()) {
        e.preventDefault();
        App.speech.dutch(item.prompt.nl);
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

  App.examSkills = {
    start,
    stop: cleanup,
    skills: SKILLS,
    counts,
    buildItems
  };
})();

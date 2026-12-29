// Exam countdown + daily study plan (Home card). Tasks tick themselves off from today's logged sessions.
(function () {
  const App = (window.App = window.App || {});
  const esc = App.esc;
  const t = (k, v) => App.t(k, v);
  const icon = (name) => (App.icons && App.icons[name]) || "";
  const DAY = 86400000;
  const SKILLS = ["lezen", "luisteren", "spreken", "schrijven"];
  const WORD_MODES = ["smart", "flashcards", "quiz", "listening", "typing", "match"];

  function parseDay(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : null;
  }

  // Whole local calendar days, so DST and the time of day never matter.
  function dayNumber(ts) {
    const d = new Date(ts);
    return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
  }

  function daysLeft(examDate, now) {
    const exam = parseDay(examDate);
    if (exam === null) return null;
    return Math.round(exam / DAY) - dayNumber(now || Date.now());
  }

  function phase(days) {
    if (days === null || days === undefined) return "none";
    if (days < 0) return "past";
    if (days === 0) return "today";
    if (days <= 7) return "last";
    if (days <= 21) return "final";
    if (days <= 60) return "build";
    return "steady";
  }

  function skillOfDay(now) {
    return SKILLS[((dayNumber(now || Date.now()) % SKILLS.length) + SKILLS.length) % SKILLS.length];
  }

  const isMock = (x) => x.mode === "knm" && /mock/i.test(x.scope || "");

  function buildPlan(input) {
    const now = input.now || Date.now();
    const sessions = input.sessions || [];
    const days = daysLeft(input.examDate, now);
    const ph = phase(days);
    const today = dayNumber(now);
    const todays = sessions.filter((x) => x && x.ts && dayNumber(x.ts) === today);
    const has = (fn) => todays.some(fn);
    const due = input.due || 0;
    const mistakes = input.mistakes || 0;
    const tasks = [];

    tasks.push({
      id: "words",
      key: due > 0 ? "plan_task_due" : "plan_task_new",
      vars: { n: Math.min(due, 12) },
      action: "smart",
      done: has((x) => WORD_MODES.indexOf(x.mode) >= 0 && x.tag !== "mistakes")
    });
    if (mistakes > 0 || has((x) => x.tag === "mistakes")) {
      tasks.push({ id: "mistakes", key: "plan_task_mistakes", vars: { n: mistakes }, action: "mistakes", done: has((x) => x.tag === "mistakes") });
    }
    tasks.push({ id: "knm", key: "plan_task_knm", vars: {}, action: "knm", done: has((x) => x.mode === "knm" && !isMock(x)) });
    const skill = skillOfDay(now);
    tasks.push({ id: "skill", key: "plan_task_skill_" + skill, vars: {}, action: "skill:" + skill, done: has((x) => x.mode === skill) });
    if (days !== null && days >= 0 && days <= 21) {
      const mockToday = has(isMock);
      const recentMock = sessions.some((x) => x && isMock(x) && today - dayNumber(x.ts) < 7);
      if (mockToday || !recentMock) tasks.push({ id: "mock", key: "plan_task_mock", vars: {}, action: "mock", done: mockToday });
    }
    return { days, phase: ph, skill, tasks, done: tasks.filter((x) => x.done).length };
  }

  // ---------- card ----------
  function headline(plan) {
    if (plan.phase === "none") return t("plan_setup");
    if (plan.phase === "past") return t("plan_past");
    if (plan.phase === "today") return t("plan_today");
    return t(plan.days === 1 ? "plan_day_one" : "plan_days", { n: plan.days });
  }

  function dateForm(value, todayIso) {
    return '<div class="plan-date-form" data-plan-form>' +
      '<label class="plan-date-label"><span>' + t("plan_date_label") + '</span><input type="date" data-plan-date value="' + esc(value || "") + '" min="' + esc(todayIso) + '"></label>' +
      '<button type="button" class="btn primary sm" data-plan-save>' + t("plan_save") + "</button>" +
      (value ? '<button type="button" class="btn ghost sm" data-plan-clear>' + t("plan_clear") + "</button>" : "") +
      "</div>";
  }

  function isoDay(ts) {
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }

  function cardHtml(plan, examDate, now) {
    const has = plan.phase !== "none";
    const countdown = has && plan.days > 0
      ? '<div class="plan-count"><b>' + plan.days + "</b><span>" + t(plan.days === 1 ? "plan_day_unit_one" : "plan_day_unit") + "</span></div>"
      : '<div class="plan-count plan-count-icon">' + icon("calendar") + "</div>";
    const rows = plan.tasks.map((task) =>
      '<li class="plan-task' + (task.done ? " done" : "") + '" data-plan-task="' + esc(task.id) + '">' +
      '<span class="plan-check" aria-hidden="true">' + (task.done ? icon("check") : "") + "</span>" +
      '<span class="plan-task-text">' + t(task.key, task.vars) + "</span>" +
      '<button type="button" class="btn ' + (task.done ? "ghost" : "soft") + ' sm" data-plan-action="' + esc(task.action) + '">' + (task.done ? t("plan_again") : t("plan_start")) + "</button>" +
      "</li>"
    ).join("");
    const allDone = plan.done === plan.tasks.length;
    return '<section class="card plan-card" id="plan">' +
      '<div class="plan-head">' + countdown +
      '<div class="plan-head-copy"><h2>' + t("plan_title") + "</h2><p>" + headline(plan) + "</p>" +
      (has ? '<p class="muted small">' + t("plan_phase_" + plan.phase) + "</p>" : "") + "</div>" +
      (has ? '<button type="button" class="btn ghost sm plan-edit" data-plan-edit>' + icon("calendar") + " " + t("plan_change") + "</button>" : "") +
      "</div>" +
      '<div class="plan-form-wrap"' + (has ? " hidden" : "") + ">" + dateForm(examDate, isoDay(now || Date.now())) + "</div>" +
      '<div class="plan-today"><div class="plan-today-head"><b>' + t("plan_today_title") + '</b><span class="chip ' + (allDone ? "level-A1" : "soft") + '">' +
      (allDone ? icon("check") + " " + t("plan_all_done") : t("plan_done_n", { done: plan.done, total: plan.tasks.length })) + "</span></div>" +
      '<ul class="plan-tasks">' + rows + "</ul></div>" +
      (plan.phase === "last" || plan.phase === "today" ? '<a class="btn ghost sm plan-examday" href="#/exam" data-plan-action="examday">' + icon("exam") + " " + t("plan_examday_link") + "</a>" : "") +
      "</section>";
  }

  function render(store, now) {
    const ts = now || Date.now();
    const plan = buildPlan({
      examDate: store.examDate(),
      now: ts,
      due: store.overallStats().due,
      mistakes: store.mistakeWordIds().length,
      sessions: store.sessions()
    });
    return { plan, html: cardHtml(plan, store.examDate(), ts) };
  }

  // handlers: { onAction(action), onChange() }
  function bind(root, store, handlers) {
    const card = root.querySelector("#plan");
    if (!card) return;
    const h = handlers || {};
    const edit = card.querySelector("[data-plan-edit]");
    const wrap = card.querySelector(".plan-form-wrap");
    if (edit && wrap) edit.addEventListener("click", () => { wrap.hidden = !wrap.hidden; });
    const save = card.querySelector("[data-plan-save]");
    const input = card.querySelector("[data-plan-date]");
    if (save && input) save.addEventListener("click", () => {
      if (!input.value) return;
      store.setExamDate(input.value);
      if (h.onChange) h.onChange();
    });
    const clear = card.querySelector("[data-plan-clear]");
    if (clear) clear.addEventListener("click", () => {
      store.setExamDate(null);
      if (h.onChange) h.onChange();
    });
    card.querySelectorAll("[data-plan-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const action = btn.getAttribute("data-plan-action");
        e.preventDefault();
        if (h.onAction) h.onAction(action);
      });
    });
  }

  App.studyPlan = { daysLeft, phase, skillOfDay, buildPlan, cardHtml, render, bind, SKILLS };
})();

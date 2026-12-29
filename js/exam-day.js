/* Darwaza Dutch — exam-day guide (App.examDay): what to bring, how the day goes, tips, results.
   Practical advice only; no real exam content. "before" items are a tick-off checklist (store.checklist). */
(function () {
  "use strict";
  const App = (window.App = window.App || {});

  const GROUPS = [
    {
      id: "before", icon: "📋", check: true,
      items: [
        { id: "ed-date", en: "Check the date, time and address of your exam in your invitation (letter or Mijn Inburgering).", ur: "اپنے دعوت نامے (خط یا Mijn Inburgering) میں امتحان کی تاریخ، وقت اور پتا چیک کریں۔" },
        { id: "ed-id", en: "Make sure your ID is valid on the exam day: passport, ID card or residence permit. Without valid ID you cannot take the exam.", ur: "یقینی بنائیں کہ امتحان کے دن آپ کی شناختی دستاویز درست ہو: پاسپورٹ، شناختی کارڈ یا رہائشی اجازت نامہ۔ درست شناخت کے بغیر آپ امتحان نہیں دے سکتے۔" },
        { id: "ed-route", en: "Plan your route and leave early. Try to arrive about 30 minutes before the start.", ur: "راستہ پہلے سے طے کریں اور جلدی نکلیں۔ شروع ہونے سے تقریباً 30 منٹ پہلے پہنچنے کی کوشش کریں۔" },
        { id: "ed-practice", en: "Do the free official practice exams (oefenexamens) on inburgeren.nl at least once.", ur: "inburgeren.nl پر مفت سرکاری مشقی امتحانات (oefenexamens) کم از کم ایک بار ضرور کریں۔" },
        { id: "ed-glasses", en: "Need reading glasses or a hearing aid? Pack them the night before.", ur: "پڑھنے کی عینک یا سننے کا آلہ چاہیے؟ ایک رات پہلے بیگ میں رکھ لیں۔" },
        { id: "ed-rest", en: "Sleep well and eat something before you go.", ur: "اچھی نیند لیں اور جانے سے پہلے کچھ کھا لیں۔" }
      ]
    },
    {
      id: "day", icon: "🏢",
      items: [
        { en: "Show your valid ID at the desk. The staff check who you are.", ur: "کاؤنٹر پر اپنی درست شناختی دستاویز دکھائیں۔ عملہ آپ کی شناخت چیک کرتا ہے۔" },
        { en: "Phones, smartwatches, bags and coats go in a locker or a set place. You may not use them during the exam.", ur: "فون، اسمارٹ واچ، بیگ اور کوٹ لاکر یا مقررہ جگہ پر رکھے جاتے ہیں۔ امتحان کے دوران آپ انہیں استعمال نہیں کر سکتے۔" },
        { en: "Late? You may not be allowed in, so leave extra time for traffic and trains.", ur: "دیر ہو گئی؟ ہو سکتا ہے آپ کو اندر جانے نہ دیا جائے، اس لیے ٹریفک اور ٹرین کے لیے اضافی وقت رکھیں۔" },
        { en: "Something not clear? Ask the staff before the exam starts.", ur: "کچھ سمجھ نہیں آیا؟ امتحان شروع ہونے سے پہلے عملے سے پوچھ لیں۔" }
      ]
    },
    {
      id: "during", icon: "✍️",
      items: [
        { en: "Lezen, Luisteren and KNM are multiple-choice questions on a computer. For Luisteren you wear headphones.", ur: "Lezen، Luisteren اور KNM کمپیوٹر پر کثیر انتخابی سوالات ہیں۔ Luisteren کے لیے آپ ہیڈ فون پہنتے ہیں۔" },
        { en: "Spreken: you speak your answers into a microphone and they are recorded. Speak clearly and use whole sentences.", ur: "Spreken: آپ اپنے جواب مائیکروفون میں بولتے ہیں اور وہ ریکارڈ ہوتے ہیں۔ صاف بولیں اور پورے جملے استعمال کریں۔" },
        { en: "Schrijven: read each task twice and answer every point it asks for (who, what, when, why).", ur: "Schrijven: ہر سوال دو بار پڑھیں اور اس میں پوچھی گئی ہر بات کا جواب دیں (کون، کیا، کب، کیوں)۔" },
        { en: "Watch the time. Stuck on a question? Choose an answer, go on, and come back later if you can.", ur: "وقت پر نظر رکھیں۔ کسی سوال پر اٹک گئے؟ ایک جواب چنیں، آگے بڑھیں، اور ہو سکے تو بعد میں واپس آئیں۔" },
        { en: "Answer every question: a guess is better than an empty answer.", ur: "ہر سوال کا جواب دیں: خالی چھوڑنے سے اندازہ لگانا بہتر ہے۔" }
      ]
    },
    {
      id: "after", icon: "📬",
      items: [
        { en: "You get your results later in Mijn Inburgering on inburgeren.nl (log in with DigiD).", ur: "نتیجہ بعد میں inburgeren.nl پر Mijn Inburgering میں ملتا ہے (DigiD سے لاگ ان کریں)۔" },
        { en: "Didn't pass a part? You only redo that part, not the whole exam.", ur: "کوئی حصہ پاس نہیں ہوا؟ آپ صرف وہی حصہ دوبارہ دیتے ہیں، پورا امتحان نہیں۔" },
        { en: "Keep practising — the Dutch you learn now helps you every day.", ur: "مشق جاری رکھیں — جو ڈچ آپ اب سیکھ رہے ہیں وہ روزمرہ زندگی میں کام آتی ہے۔" }
      ]
    }
  ];

  function t(k, v) { return App.t(k, v); }
  function esc(s) { return App.esc(s); }
  function text(item) { return App.isUr && App.isUr() ? item.ur : item.en; }
  function checkItems() { return GROUPS.filter((g) => g.check).reduce((a, g) => a.concat(g.items), []); }

  function readyCount(store) {
    const done = store.checklist();
    const items = checkItems();
    return { done: items.filter((i) => done[i.id]).length, total: items.length };
  }

  function sectionHtml(store) {
    const done = store.checklist();
    const rc = readyCount(store);
    const groups = GROUPS.map((g) => {
      const items = g.items.map((item) => {
        if (!g.check) return "<li>" + esc(text(item)) + "</li>";
        const on = !!done[item.id];
        return '<li class="ed-check-item' + (on ? " done" : "") + '">' +
          '<button type="button" class="ed-check" data-examday-check="' + esc(item.id) + '" aria-pressed="' + on + '">' +
          '<span class="ed-box" aria-hidden="true">' + (on ? "✓" : "") + "</span>" +
          "<span>" + esc(text(item)) + "</span></button></li>";
      }).join("");
      return '<div class="ed-group" data-examday-group="' + g.id + '">' +
        '<h3><span aria-hidden="true">' + g.icon + "</span> " + t("examday_" + g.id) +
        (g.check ? ' <span class="chip ghost ed-ready" data-examday-ready>' + t("examday_ready", rc) + "</span>" : "") +
        "</h3>" +
        (g.check ? '<ul class="ed-checklist">' : '<ul class="ed-list">') + items + "</ul></div>";
    }).join("");
    return '<section class="section" id="examday">' +
      '<div class="section-head"><h2>' + t("examday_title") + '</h2><p class="muted">' + t("examday_sub") + "</p></div>" +
      '<div class="card examday-card">' + groups +
      '<p class="muted small exam-official">' + t("examday_note") + "</p></div></section>";
  }

  function bind(root, store) {
    root.querySelectorAll("[data-examday-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = root.querySelector("#examday");
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    root.querySelectorAll("[data-examday-check]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const on = store.toggleChecklist(btn.getAttribute("data-examday-check"));
        btn.setAttribute("aria-pressed", String(on));
        const li = btn.closest("li");
        if (li) li.classList.toggle("done", on);
        const box = btn.querySelector(".ed-box");
        if (box) box.textContent = on ? "✓" : "";
        const chip = root.querySelector("[data-examday-ready]");
        if (chip) chip.textContent = t("examday_ready", readyCount(store));
        if (App.fx && App.fx.click) App.fx.click();
      });
    });
  }

  App.examDay = { GROUPS, checkItems, readyCount, sectionHtml, bind };
})();

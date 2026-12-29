/* Darwaza Dutch — Schrijven toolkit (App.writingKit): message frame (formal/informal), sentence
   starters with audio, a Dutch form to fill in with format checks, and writing tips. Exam page #writing. */
(function () {
  "use strict";
  const App = (window.App = window.App || {});

  const L = (nl, en, ur) => ({ nl, en, ur });

  const FRAME = [
    { step: "greet", formal: ["Geachte heer De Boer,", "Geachte mevrouw Jansen,", "Beste tandartspraktijk,"], informal: ["Hoi Sara,", "Lieve buren,", "Beste Ahmed,"] },
    { step: "why", formal: ["Ik schrijf u omdat …", "Ik heb een vraag over …"], informal: ["Ik stuur je dit bericht omdat …", "Ik wil je iets vragen."] },
    { step: "ask", formal: ["Kunt u …?", "Wilt u mij laten weten of …?"], informal: ["Kun jij …?", "Laat je even weten of …?"] },
    { step: "close", formal: ["Met vriendelijke groet,", "[Uw naam]"], informal: ["Groetjes,", "[Je naam]"] }
  ];

  const STARTERS = [
    { id: "cancel", items: [
      L("Ik kan helaas niet komen, omdat ik moet werken.", "Unfortunately I can't come, because I have to work.", "افسوس، میں نہیں آ سکتا/سکتی کیونکہ مجھے کام کرنا ہے۔"),
      L("Mag ik een nieuwe afspraak maken?", "May I make a new appointment?", "کیا میں نئی اپائنٹمنٹ لے سکتا/سکتی ہوں؟"),
      L("Ik ben vandaag ziek. Ik heb koorts.", "I am ill today. I have a fever.", "میں آج بیمار ہوں۔ مجھے بخار ہے۔")
    ] },
    { id: "ask", items: [
      L("Ik wil graag weten wanneer de cursus begint.", "I would like to know when the course starts.", "میں جاننا چاہتا/چاہتی ہوں کہ کورس کب شروع ہوتا ہے۔"),
      L("Kunt u mij laten weten of dat kan?", "Can you let me know if that's possible?", "کیا آپ مجھے بتا سکتے ہیں کہ کیا یہ ممکن ہے؟"),
      L("Hoeveel kost het?", "How much does it cost?", "اس کی قیمت کتنی ہے؟")
    ] },
    { id: "invite", items: [
      L("Ik wil je uitnodigen voor mijn verjaardag.", "I want to invite you to my birthday.", "میں آپ کو اپنی سالگرہ پر بلانا چاہتا/چاہتی ہوں۔"),
      L("Het feest begint om acht uur.", "The party starts at eight o'clock.", "پارٹی آٹھ بجے شروع ہوتی ہے۔"),
      L("Kom je ook?", "Are you coming too?", "کیا آپ بھی آئیں گے؟")
    ] },
    { id: "complain", items: [
      L("Ik wil een probleem melden.", "I want to report a problem.", "میں ایک مسئلے کی اطلاع دینا چاہتا/چاہتی ہوں۔"),
      L("De verwarming is al een week kapot.", "The heating has been broken for a week.", "ہیٹنگ ایک ہفتے سے خراب ہے۔"),
      L("Kunt u dit snel oplossen?", "Can you solve this quickly?", "کیا آپ یہ جلد ٹھیک کر سکتے ہیں؟")
    ] },
    { id: "thanks", items: [
      L("Alvast bedankt voor uw hulp.", "Thank you in advance for your help.", "آپ کی مدد کا پیشگی شکریہ۔"),
      L("Bedankt voor het mooie cadeau!", "Thank you for the lovely present!", "خوبصورت تحفے کا شکریہ!")
    ] },
    { id: "about", items: [
      L("Mijn naam is Amina Khan.", "My name is Amina Khan.", "میرا نام آمنہ خان ہے۔"),
      L("Ik woon aan de Lindestraat 12 in Utrecht.", "I live at Lindestraat 12 in Utrecht.", "میں اوترخت میں Lindestraat 12 میں رہتی ہوں۔"),
      L("Ik ben geboren op 3 mei 1990.", "I was born on 3 May 1990.", "میں 3 مئی 1990 کو پیدا ہوئی۔")
    ] }
  ];

  // Form fields: label (Dutch, as on real forms), meaning, example, and a format check.
  const FIELDS = [
    { id: "voornaam", label: L("Voornaam", "First name", "پہلا نام"), ex: "Amina", check: "name" },
    { id: "achternaam", label: L("Achternaam", "Surname", "خاندانی نام"), ex: "Khan", check: "name" },
    { id: "geboortedatum", label: L("Geboortedatum", "Date of birth", "تاریخِ پیدائش"), ex: "03-05-1990", check: "date" },
    { id: "adres", label: L("Straat en huisnummer", "Street and house number", "گلی اور مکان نمبر"), ex: "Lindestraat 12", check: "address" },
    { id: "postcode", label: L("Postcode", "Postcode", "پوسٹ کوڈ"), ex: "3511 AB", check: "postcode" },
    { id: "woonplaats", label: L("Woonplaats", "Town or city", "رہائش کا شہر"), ex: "Utrecht", check: "name" },
    { id: "telefoon", label: L("Telefoonnummer", "Phone number", "فون نمبر"), ex: "06 12345678", check: "phone" },
    { id: "email", label: L("E-mailadres", "Email address", "ای میل ایڈریس"), ex: "amina.khan@voorbeeld.nl", check: "email" }
  ];

  const TIPS = [1, 2, 3, 4, 5];

  // Returns "" when the value looks right, otherwise an error key.
  function checkField(kind, raw) {
    const v = String(raw == null ? "" : raw).trim();
    if (!v) return "wk_err_empty";
    if (kind === "name") return /^[\p{L}][\p{L} .'-]*$/u.test(v) && /^\p{Lu}/u.test(v) ? "" : "wk_err_name";
    if (kind === "date") {
      const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(v);
      if (!m) return "wk_err_date";
      const d = +m[1], mo = +m[2], y = +m[3];
      const dt = new Date(y, mo - 1, d);
      const ok = dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d && y >= 1900 && dt.getTime() <= Date.now();
      return ok ? "" : "wk_err_date";
    }
    if (kind === "address") return /^\p{Lu}[\p{L} .'-]*\s\d+\s?[a-zA-Z]?(-?\d+)?$/u.test(v) ? "" : "wk_err_address";
    if (kind === "postcode") return /^[1-9]\d{3} ?[A-Za-z]{2}$/.test(v) ? (/^[1-9]\d{3} [A-Z]{2}$/.test(v) ? "" : "wk_err_postcode_style") : "wk_err_postcode";
    if (kind === "phone") return /^(\+31|0)[\d\s-]{9,13}$/.test(v) && v.replace(/\D/g, "").length >= 10 && v.replace(/\D/g, "").length <= 11 ? "" : "wk_err_phone";
    if (kind === "email") return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? "" : "wk_err_email";
    return "";
  }

  function t(k, v) { return App.t(k, v); }
  function esc(s) { return App.esc(s); }
  function mean(o) { return App.isUr && App.isUr() ? o.ur : o.en; }
  function speaker() { return (App.icons && App.icons.speaker) || "▶"; }
  function audioBtn(text) {
    return '<button class="audio-btn tiny" type="button" data-audio="' + esc(text) + '" aria-label="' + t("play_audio") + '" title="' + t("play_audio") + '">' + speaker() + "</button>";
  }
  const nl = (s) => '<span class="nl" lang="nl" dir="ltr">' + esc(s) + "</span>";

  function frameHtml() {
    const rows = FRAME.map((f, i) => '<div class="wk-step">' +
      '<div class="wk-step-head"><span class="wk-step-no">' + (i + 1) + "</span> " + t("wk_step_" + f.step) + "</div>" +
      '<div class="wk-cols">' +
      '<div class="wk-col"><span class="chip ghost">' + t("wk_formal") + "</span>" + f.formal.map((s) => "<div>" + nl(s) + "</div>").join("") + "</div>" +
      '<div class="wk-col"><span class="chip soft">' + t("wk_informal") + "</span>" + f.informal.map((s) => "<div>" + nl(s) + "</div>").join("") + "</div>" +
      "</div></div>").join("");
    return '<div class="wk-block"><h3>✉️ ' + t("wk_frame_title") + '</h3><p class="muted small">' + t("wk_frame_sub") + "</p>" + rows + "</div>";
  }

  function startersHtml() {
    const groups = STARTERS.map((g) => '<details class="wk-starters"' + (g.id === "cancel" ? " open" : "") + ">" +
      "<summary>" + t("wk_st_" + g.id) + ' <span class="muted small">(' + g.items.length + ")</span></summary>" +
      '<ul class="phrase-list">' + g.items.map((p) => '<li class="phrase-row"><div class="phrase-audio">' + audioBtn(p.nl) + "</div>" +
        '<div class="phrase-text"><span class="phrase-nl" lang="nl" dir="ltr">' + esc(p.nl) + '</span><span class="muted small phrase-mean">' + esc(mean(p)) + "</span></div></li>").join("") +
      "</ul></details>").join("");
    return '<div class="wk-block"><h3>🧩 ' + t("wk_starters_title") + '</h3><p class="muted small">' + t("wk_starters_sub") + "</p>" + groups + "</div>";
  }

  function formHtml() {
    const fields = FIELDS.map((f) => '<div class="wk-field" data-wk-field="' + f.id + '">' +
      '<label for="wk-' + f.id + '"><span class="nl" lang="nl" dir="ltr">' + esc(f.label.nl) + '</span> <span class="muted small">' + esc(mean(f.label)) + "</span></label>" +
      '<input id="wk-' + f.id + '" class="wk-input" type="text" lang="nl" dir="ltr" autocomplete="off" spellcheck="false" placeholder="' + esc(f.ex) + '" data-wk-input="' + f.id + '">' +
      '<span class="small wk-msg" data-wk-msg="' + f.id + '" aria-live="polite"></span></div>').join("");
    return '<div class="wk-block"><h3>📝 ' + t("wk_form_title") + '</h3><p class="muted small">' + t("wk_form_sub") + "</p>" +
      '<form class="wk-form" data-wk-form novalidate><div class="wk-grid">' + fields + "</div>" +
      '<div class="wk-form-actions"><button type="submit" class="btn primary sm">' + t("wk_form_check") + '</button><span class="small wk-result" data-wk-result aria-live="polite"></span></div></form></div>';
  }

  function tipsHtml() {
    return '<div class="wk-block"><h3>💡 ' + t("wk_tips_title") + '</h3><ol class="exam-tip-list">' + TIPS.map((n) => "<li>" + (App.isUr && App.isUr() ? App.isoLatin(t("wk_tip_" + n)) : t("wk_tip_" + n)) + "</li>").join("") + "</ol></div>";
  }

  function sectionHtml() {
    return '<section class="section" id="writing">' +
      '<div class="section-head"><h2>' + t("wk_title") + '</h2><p class="muted">' + t("wk_sub") + "</p></div>" +
      '<div class="card wk-card">' + frameHtml() + startersHtml() + formHtml() + tipsHtml() + "</div></section>";
  }

  // Checks every field; returns { ok, total, errors: { id: key } } and paints messages when a root is given.
  function checkForm(values, root) {
    const errors = {};
    FIELDS.forEach((f) => {
      const err = checkField(f.check, values[f.id]);
      if (err) errors[f.id] = err;
      if (root) {
        const msg = root.querySelector('[data-wk-msg="' + f.id + '"]');
        const box = root.querySelector('[data-wk-field="' + f.id + '"]');
        if (msg) msg.textContent = err ? t(err, { ex: f.ex }) : "✓";
        if (box) { box.classList.toggle("ok", !err); box.classList.toggle("bad", !!err); }
      }
    });
    const ok = FIELDS.length - Object.keys(errors).length;
    return { ok, total: FIELDS.length, errors };
  }

  function bind(root) {
    const form = root.querySelector("[data-wk-form]");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const values = {};
      FIELDS.forEach((f) => {
        const input = form.querySelector('[data-wk-input="' + f.id + '"]');
        values[f.id] = input ? input.value : "";
      });
      const res = checkForm(values, form);
      const out = form.querySelector("[data-wk-result]");
      if (out) out.textContent = res.ok === res.total ? t("wk_form_all_ok") : t("wk_form_score", { done: res.ok, total: res.total });
      if (App.fx) { if (res.ok === res.total) App.fx.correct(); else App.fx.click(); }
    });
  }

  App.writingKit = { FRAME, STARTERS, FIELDS, checkField, checkForm, sectionHtml, bind };
})();

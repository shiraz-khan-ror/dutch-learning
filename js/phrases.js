/* Darwaza Dutch — survival phrases (App.phrases): short sentences that keep a conversation
   (or the Spreken exam) going. Rendered on the Exam page (#phrases) with normal + slow audio. */
(function () {
  "use strict";
  const App = (window.App = window.App || {});

  const GROUPS = [
    {
      id: "understand", icon: "👂",
      items: [
        { nl: "Kunt u dat herhalen, alstublieft?", en: "Could you repeat that, please?", ur: "کیا آپ یہ دوبارہ کہہ سکتے ہیں، براہِ کرم؟" },
        { nl: "Kunt u wat langzamer praten?", en: "Could you speak a bit more slowly?", ur: "کیا آپ تھوڑا آہستہ بول سکتے ہیں؟" },
        { nl: "Ik begrijp het niet.", en: "I don't understand.", ur: "مجھے سمجھ نہیں آیا۔" },
        { nl: "Wat betekent dat woord?", en: "What does that word mean?", ur: "اس لفظ کا کیا مطلب ہے؟" },
        { nl: "Hoe zeg je dat in het Nederlands?", en: "How do you say that in Dutch?", ur: "اسے ڈچ میں کیسے کہتے ہیں؟" },
        { nl: "Kunt u dat spellen?", en: "Can you spell that?", ur: "کیا آپ اس کے ہجے بتا سکتے ہیں؟" }
      ]
    },
    {
      id: "ask", icon: "🙋",
      items: [
        { nl: "Mag ik iets vragen?", en: "May I ask something?", ur: "کیا میں کچھ پوچھ سکتا/سکتی ہوں؟" },
        { nl: "Kunt u mij helpen?", en: "Can you help me?", ur: "کیا آپ میری مدد کر سکتے ہیں؟" },
        { nl: "Pardon, waar is de ingang?", en: "Excuse me, where is the entrance?", ur: "معاف کیجیے، داخلی دروازہ کہاں ہے؟" },
        { nl: "Ik heb een afspraak om tien uur.", en: "I have an appointment at ten o'clock.", ur: "میری دس بجے ملاقات (اپائنٹمنٹ) ہے۔" },
        { nl: "Sorry, ik ben te laat.", en: "Sorry, I'm late.", ur: "معاف کیجیے، مجھے دیر ہو گئی۔" },
        { nl: "Dank u wel voor uw hulp.", en: "Thank you for your help.", ur: "آپ کی مدد کا بہت شکریہ۔" }
      ]
    },
    {
      id: "speak", icon: "💬",
      items: [
        { nl: "Even denken…", en: "Let me think…", ur: "ذرا سوچنے دیں…" },
        { nl: "Ik denk dat het een goed idee is.", en: "I think it's a good idea.", ur: "میرے خیال میں یہ اچھا خیال ہے۔" },
        { nl: "Volgens mij is dat te duur.", en: "In my opinion that is too expensive.", ur: "میری رائے میں یہ بہت مہنگا ہے۔" },
        { nl: "Ik vind het leuk, omdat ik graag buiten ben.", en: "I like it, because I like being outside.", ur: "مجھے یہ اچھا لگتا ہے، کیونکہ مجھے باہر رہنا پسند ہے۔" },
        { nl: "Aan de ene kant is het goedkoop, aan de andere kant is het ver.", en: "On the one hand it's cheap, on the other hand it's far.", ur: "ایک طرف یہ سستا ہے، دوسری طرف یہ دور ہے۔" },
        { nl: "Daar ben ik het mee eens.", en: "I agree with that.", ur: "میں اس سے متفق ہوں۔" },
        { nl: "Ik eet gezond, bijvoorbeeld veel groente.", en: "I eat healthily, for example lots of vegetables.", ur: "میں صحت مند کھانا کھاتا/کھاتی ہوں، مثلاً بہت سی سبزیاں۔" }
      ]
    }
  ];

  function t(k, v) { return App.t(k, v); }
  function esc(s) { return App.esc(s); }
  function all() { return GROUPS.reduce((a, g) => a.concat(g.items), []); }

  function sectionHtml() {
    const ur = App.isUr && App.isUr();
    const speaker = (App.icons && App.icons.speaker) || "▶";
    const groups = GROUPS.map((g) => {
      const rows = g.items.map((p) => '<li class="phrase-row">' +
        '<div class="phrase-audio">' +
        '<button class="audio-btn tiny" type="button" data-audio="' + esc(p.nl) + '" aria-label="' + t("play_audio") + '" title="' + t("play_audio") + '">' + speaker + "</button>" +
        '<button class="audio-btn tiny phrase-slow" type="button" data-audio-slow="' + esc(p.nl) + '" aria-label="' + t("phrases_slow") + '" title="' + t("phrases_slow") + '"><span aria-hidden="true">🐢</span></button>' +
        "</div>" +
        '<div class="phrase-text"><span class="phrase-nl" lang="nl" dir="ltr">' + esc(p.nl) + "</span>" +
        '<span class="muted small phrase-mean"' + (ur ? ' dir="rtl"' : "") + ">" + esc(ur ? p.ur : p.en) + "</span></div>" +
        "</li>").join("");
      return '<div class="phrase-group" data-phrase-group="' + g.id + '">' +
        '<h3><span aria-hidden="true">' + g.icon + "</span> " + t("phrases_" + g.id) + "</h3>" +
        '<p class="muted small">' + t("phrases_" + g.id + "_tip") + "</p>" +
        '<ul class="phrase-list">' + rows + "</ul></div>";
    }).join("");
    return '<section class="section" id="phrases">' +
      '<div class="section-head"><h2>' + t("phrases_title") + '</h2><p class="muted">' + t("phrases_sub") + "</p></div>" +
      '<div class="card phrases-card">' + groups + "</div></section>";
  }

  App.phrases = { GROUPS, all, sectionHtml };
})();

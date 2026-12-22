// Exam-topic vocabulary sets: maps existing Taalmaatje words (by their Dutch
// headword) to six topics that come up in the inburgeringsexamen and KNM.
// App.exam resolves each headword to a catalog word id.
(function () {
  window.EXAM_VOCAB = {
    themes: [
      {
        id: "werk",
        emoji: "💼",
        en: "Work & income",
        ur: "کام اور آمدنی",
        words: [
          "baan", "baas", "collega", "kantoor", "vergadering", "monteur", "kok", "salaris",
          "solliciteren", "ervaring", "pauze", "werken", "carrière", "functie", "leidinggevende",
          "samenwerken", "deadline", "uitdaging", "prestatie", "efficiënt"
        ]
      },
      {
        id: "wonen",
        emoji: "🏠",
        en: "Housing & neighbourhood",
        ur: "رہائش اور محلہ",
        words: [
          "huis", "deur", "raam", "keuken", "kamer", "badkamer", "sleutel", "huur",
          "appartement", "verdieping", "trap", "tuin", "balkon", "meubel", "koelkast",
          "wasmachine", "verhuizen", "buurt", "woning", "wonen"
        ]
      },
      {
        id: "zorg",
        emoji: "🩺",
        en: "Health & care",
        ur: "صحت اور دیکھ بھال",
        words: [
          "dokter", "ziek", "moe", "hoofd", "oor", "tand", "hart", "gezondheid",
          "voeding", "beweging", "stress", "rust", "verslaving", "dieet", "conditie",
          "klacht", "behandeling", "medicijn", "ziekenhuis", "preventie"
        ]
      },
      {
        id: "instanties",
        emoji: "🏛️",
        en: "Government & services",
        ur: "سرکاری ادارے اور خدمات",
        words: [
          "gemeente", "afspraak", "formulier", "post", "paspoort", "bellen", "regelen",
          "wachten", "op tijd", "open", "dicht", "pinnen", "boodschappen", "overheid",
          "wet", "recht", "politiek", "bericht", "telefoon", "stad"
        ]
      },
      {
        id: "onderwijs",
        emoji: "🎓",
        en: "Education & language",
        ur: "تعلیم اور زبان",
        words: [
          "school", "klas", "leerling", "studie", "examen", "huiswerk", "vraag", "antwoord",
          "woord", "zin", "taal", "uitleggen", "boek", "lezen", "schrijven", "luisteren",
          "spreken", "onderwijs", "proberen", "bespreken"
        ]
      },
      {
        id: "samenleving",
        emoji: "🌍",
        en: "Society & environment",
        ur: "معاشرہ اور ماحول",
        words: [
          "samenleving", "cultuur", "religie", "vrijheid", "milieu", "economie", "natuur",
          "klimaat", "energie", "afval", "vervuiling", "duurzaam", "verbruiken", "besparen",
          "opwarming", "maatregel", "mening", "respect", "vertrouwen", "relatie"
        ]
      }
    ]
  };
})();

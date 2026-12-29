// Exam-topic vocabulary sets: maps existing Darwaza Dutch words (by their Dutch
// headword) to seven topics that come up in the inburgeringsexamen and KNM.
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
          "samenwerken", "deadline", "uitdaging", "prestatie", "efficiënt",
          "vacature", "sollicitatiebrief", "cv", "sollicitatiegesprek", "contract", "werkgever",
          "werknemer", "parttime", "fulltime", "ziekmelden", "uitzendbureau", "verdienen"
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
          "wasmachine", "verhuizen", "buurt", "woning", "wonen",
          "buurman", "buurvrouw", "overlast", "lawaai", "klagen", "vuilniszak", "container",
          "glasbak", "scheiden", "verhuurder", "kapot", "repareren", "huren"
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
          "klacht", "behandeling", "medicijn", "ziekenhuis", "preventie",
          "huisarts", "apotheek", "recept", "pijn", "koorts", "hoofdpijn", "hoesten",
          "verkoudheid", "pil", "verzekering", "spreekuur", "beterschap",
          "misselijk", "duizelig", "gezond", "allergisch", "griep", "tandarts", "rusten", "herstellen"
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
          "wet", "recht", "politiek", "bericht", "telefoon", "stad",
          "loket", "identiteitsbewijs", "adres", "handtekening", "geboortedatum", "inschrijven",
          "brief", "versturen", "verblijfsvergunning", "invullen", "pakket", "postzegel",
          "telefoonnummer", "terugbellen", "afzeggen", "verzetten"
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
          "spreken", "onderwijs", "proberen", "bespreken",
          "basisschool", "juf", "meester", "ouder", "tienminutengesprek", "kinderopvang",
          "schoolplein", "rapport", "leerplicht", "schoolreisje", "leren", "begrijpen"
        ]
      },
      {
        id: "samenleving",
        emoji: "🌍",
        en: "Society, safety & environment",
        ur: "معاشرہ، حفاظت اور ماحول",
        words: [
          "samenleving", "cultuur", "religie", "vrijheid", "milieu", "economie", "natuur",
          "klimaat", "energie", "afval", "vervuiling", "duurzaam", "verbruiken", "besparen",
          "opwarming", "maatregel", "mening", "respect", "vertrouwen", "relatie",
          "alarmnummer", "politie", "brandweer", "ambulance", "brand", "ongeluk", "gewond",
          "gevaarlijk", "veilig", "stelen", "aangifte doen", "help"
        ]
      },
      {
        id: "dagelijks",
        emoji: "🛒",
        en: "Shopping & transport",
        ur: "خریداری اور سفر",
        words: [
          "kopen", "betalen", "prijs", "geld", "kassa", "bon", "aanbieding", "korting", "duur",
          "goedkoop", "kosten", "pinpas", "contant", "wisselgeld", "ruilen", "maat", "trein",
          "bus", "station", "fiets", "tram", "perron", "halte", "OV-chipkaart", "inchecken",
          "instappen", "uitstappen", "overstappen", "vertraging", "dienstregeling", "conducteur",
          "enkele reis"
        ]
      }
    ]
  };
})();

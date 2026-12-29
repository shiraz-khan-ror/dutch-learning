/* Darwaza Dutch — grammar mini-lessons + drill bank (window.GRAMMAR). Rendered by js/grammar.js on the Guide page. */
window.GRAMMAR = {
  lessons: [
    {
      id: "present",
      nl: "De tegenwoordige tijd",
      title: { en: "Present tense", ur: "زمانۂ حال" },
      intro: { en: "Take the infinitive, remove -en: that's the stem. Then add a t for jij, u, hij, zij and het.", ur: "مصدر (infinitive) سے ‎-en‎ ہٹا دیں: یہ جڑ (stem) ہے۔ پھر jij، u، hij، zij اور het کے لیے t لگائیں۔" },
      table: [["ik werk", { en: "I work", ur: "میں کام کرتا/کرتی ہوں" }], ["jij / u werkt", { en: "you work", ur: "تم / آپ کام کرتے ہیں" }], ["hij / zij / het werkt", { en: "he / she / it works", ur: "وہ کام کرتا/کرتی ہے" }], ["wij / jullie / zij werken", { en: "we / you all / they work", ur: "ہم / تم سب / وہ کام کرتے ہیں" }]],
      rules: [
        { en: "Plural (wij, jullie, zij) = the whole infinitive: wij werken.", ur: "جمع (wij، jullie، zij) = پورا مصدر: wij werken۔" },
        { en: "Question with jij: the t drops. Werk jij morgen? But: Werkt u morgen?", ur: "jij کے ساتھ سوال میں t ہٹ جاتا ہے: Werk jij morgen? لیکن: Werkt u morgen?" },
        { en: "Keep the sound when you write the stem: maken → ik maak, zitten → ik zit, leven → ik leef, reizen → ik reis.", ur: "جڑ لکھتے وقت آواز برقرار رکھیں: maken ← ik maak، zitten ← ik zit، leven ← ik leef، reizen ← ik reis۔" },
        { en: "Learn the two big irregular verbs: zijn (ik ben, jij bent, hij is, wij zijn) and hebben (ik heb, jij hebt, hij heeft, wij hebben).", ur: "دو اہم بے قاعدہ افعال یاد کریں: zijn (ik ben، jij bent، hij is، wij zijn) اور hebben (ik heb، jij hebt، hij heeft، wij hebben)۔" }
      ],
      examples: [
        { nl: "Ik woon in Utrecht.", en: "I live in Utrecht.", ur: "میں اوترخت میں رہتا/رہتی ہوں۔" },
        { nl: "Werk jij vandaag?", en: "Are you working today?", ur: "کیا تم آج کام کر رہے ہو؟" },
        { nl: "Wij leren Nederlands.", en: "We are learning Dutch.", ur: "ہم ڈچ سیکھ رہے ہیں۔" }
      ]
    },
    {
      id: "perfect",
      nl: "De voltooide tijd (perfectum)",
      title: { en: "Past: the perfectum", ur: "ماضی: perfectum" },
      intro: { en: "Dutch usually talks about the past with hebben or zijn + a past participle at the end: ge + stem + t or d.", ur: "ڈچ میں ماضی کی بات عموماً hebben یا zijn اور جملے کے آخر میں past participle سے ہوتی ہے: ge + جڑ + t یا d۔" },
      table: [["werken → gewerkt", "Ik heb gewerkt."], ["wonen → gewoond", "Wij hebben daar gewoond."], ["gaan → gegaan", "Zij is naar huis gegaan."], ["eten → gegeten", "Ik heb al gegeten."]],
      rules: [
        { en: "'t kofschip: if the stem ends in t, k, f, s, ch or p → -t (gewerkt, gekookt). Otherwise → -d (gewoond, gespeeld). Use the letter of the infinitive: leven (v) → geleefd, reizen (z) → gereisd.", ur: "'t kofschip: اگر جڑ t، k، f، s، ch یا p پر ختم ہو ← ‎-t‎ (gewerkt، gekookt)۔ ورنہ ← ‎-d‎ (gewoond، gespeeld)۔ مصدر کا حرف دیکھیں: leven (v) ← geleefd، reizen (z) ← gereisd۔" },
        { en: "Most verbs use hebben. Use zijn for going somewhere or changing: gaan, komen, blijven, worden. Ik ben thuis gebleven.", ur: "زیادہ تر افعال hebben کے ساتھ آتے ہیں۔ کہیں جانے یا تبدیلی کے لیے zijn: gaan، komen، blijven، worden۔ Ik ben thuis gebleven۔" },
        { en: "No ge- when the verb starts with be-, ge-, her-, ont- or ver-: betalen → betaald, vertellen → verteld.", ur: "اگر فعل be-، ge-، her-، ont- یا ver- سے شروع ہو تو ge- نہیں لگتا: betalen ← betaald، vertellen ← verteld۔" },
        { en: "Common irregular forms to learn by heart: gegeten, gedronken, gezien, gedaan, geschreven, gelezen, gekomen.", ur: "عام بے قاعدہ صورتیں یاد کریں: gegeten، gedronken، gezien، gedaan، geschreven، gelezen، gekomen۔" }
      ],
      examples: [
        { nl: "Ik heb gisteren lang gewerkt.", en: "I worked long hours yesterday.", ur: "میں نے کل دیر تک کام کیا۔" },
        { nl: "Wij zijn met de trein gekomen.", en: "We came by train.", ur: "ہم ٹرین سے آئے۔" },
        { nl: "Heb je de huur al betaald?", en: "Have you paid the rent yet?", ur: "کیا تم نے کرایہ ادا کر دیا ہے؟" }
      ]
    },
    {
      id: "separable",
      nl: "Scheidbare werkwoorden",
      title: { en: "Separable verbs", ur: "الگ ہونے والے افعال" },
      intro: { en: "Many verbs start with a small word like op, mee, af, aan, uit or terug. In a normal sentence that small word goes to the end.", ur: "بہت سے افعال op، mee، af، aan، uit یا terug جیسے چھوٹے لفظ سے شروع ہوتے ہیں۔ عام جملے میں یہ چھوٹا لفظ آخر میں چلا جاتا ہے۔" },
      table: [["opbellen", "Ik bel je morgen op."], ["meenemen", "Neem je paspoort mee."], ["afspreken", "We spreken om drie uur af."], ["aankomen", "De trein komt om tien uur aan."]],
      rules: [
        { en: "Main sentence: verb in place 2, the small part at the very end.", ur: "سادہ جملہ: فعل دوسرے نمبر پر، چھوٹا حصہ بالکل آخر میں۔" },
        { en: "With a second verb (willen, kunnen, moeten, gaan) the verb stays together at the end: Ik wil je morgen opbellen.", ur: "دوسرے فعل (willen، kunnen، moeten، gaan) کے ساتھ فعل اکٹھا آخر میں رہتا ہے: Ik wil je morgen opbellen۔" },
        { en: "Perfectum: ge goes in the middle: opgebeld, meegenomen, afgesproken.", ur: "Perfectum میں ge درمیان میں آتا ہے: opgebeld، meegenomen، afgesproken۔" },
        { en: "You stress the first part: OPbellen, MEEnemen.", ur: "زور پہلے حصے پر ہوتا ہے: OPbellen، MEEnemen۔" }
      ],
      examples: [
        { nl: "Ik bel de huisarts morgen op.", en: "I'll call the GP tomorrow.", ur: "میں کل ڈاکٹر کو فون کروں گا/گی۔" },
        { nl: "Je moet je paspoort meenemen.", en: "You must bring your passport.", ur: "تمہیں اپنا پاسپورٹ ساتھ لانا ہو گا۔" },
        { nl: "We hebben om drie uur afgesproken.", en: "We arranged to meet at three.", ur: "ہم نے تین بجے ملنا طے کیا۔" }
      ]
    },
    {
      id: "plural",
      nl: "Het meervoud",
      title: { en: "Plurals", ur: "جمع" },
      intro: { en: "Most nouns get -en. Words ending in -el, -em, -en, -er and -je get -s. Every plural takes de.", ur: "زیادہ تر اسموں کے ساتھ ‎-en‎ لگتا ہے۔ ‎-el، -em، -en، -er‎ اور ‎-je‎ پر ختم ہونے والے الفاظ کے ساتھ ‎-s‎۔ ہر جمع کے ساتھ de آتا ہے۔" },
      table: [["het boek → de boeken", { en: "+en", ur: "‎+en‎" }], ["de tafel → de tafels", { en: "+s (-el)", ur: "‎+s (-el)‎" }], ["de straat → de straten", { en: "long vowel: one letter", ur: "لمبی آواز: ایک حرف" }], ["de bus → de bussen", { en: "short vowel: double consonant", ur: "چھوٹی آواز: دوہرا حرف" }]],
      rules: [
        { en: "Long vowel stays long, so write one vowel: boom → bomen, straat → straten.", ur: "لمبی آواز لمبی رہتی ہے، اس لیے ایک حرفِ علت لکھیں: boom ← bomen، straat ← straten۔" },
        { en: "Short vowel: double the last consonant: bus → bussen, bed → bedden.", ur: "چھوٹی آواز: آخری حرف دوہرا کریں: bus ← bussen، bed ← bedden۔" },
        { en: "f becomes v and s becomes z: brief → brieven, huis → huizen.", ur: "f بدل کر v اور s بدل کر z بن جاتا ہے: brief ← brieven، huis ← huizen۔" },
        { en: "Words ending in a, i, o, u or y get 's: auto → auto's. Irregular: kind → kinderen, ei → eieren, stad → steden.", ur: "a، i، o، u یا y پر ختم ہونے والے الفاظ کے ساتھ 's: auto ← auto's۔ بے قاعدہ: kind ← kinderen، ei ← eieren، stad ← steden۔" }
      ],
      examples: [
        { nl: "Ik heb twee kinderen.", en: "I have two children.", ur: "میرے دو بچے ہیں۔" },
        { nl: "De huizen in deze straat zijn oud.", en: "The houses in this street are old.", ur: "اس گلی کے مکان پرانے ہیں۔" },
        { nl: "Er staan drie auto's voor de deur.", en: "There are three cars in front of the door.", ur: "دروازے کے سامنے تین گاڑیاں کھڑی ہیں۔" }
      ]
    }
  ],

  // Drill bank. options[0] is correct (shuffled at runtime).
  drill: [
    { id: "pr-1", lesson: "present", q: "Jij ___ in Utrecht. (wonen)", options: ["woont", "woon", "wonen", "gewoond"], explain: { en: "jij + stem + t: woon + t = woont.", ur: "jij + جڑ + t: ‏woon + t = woont‏۔" } },
    { id: "pr-2", lesson: "present", q: "Wij ___ elke dag Nederlands. (leren)", options: ["leren", "leer", "leert", "geleerd"], explain: { en: "Plural (wij) uses the whole infinitive: wij leren.", ur: "جمع (wij) کے ساتھ پورا مصدر: wij leren۔" } },
    { id: "pr-3", lesson: "present", q: "___ jij morgen? (werken)", options: ["Werk", "Werkt", "Werken", "Gewerkt"], explain: { en: "When jij comes after the verb, the t drops: Werk jij?", ur: "جب jij فعل کے بعد آئے تو t ہٹ جاتا ہے: Werk jij?" } },
    { id: "pr-4", lesson: "present", q: "Ik ___ een brief. (schrijven)", options: ["schrijf", "schrijv", "schrijft", "schrijven"], explain: { en: "ik = stem only, and a v at the end becomes f: schrijf.", ur: "ik کے ساتھ صرف جڑ، اور آخر کا v بدل کر f بنتا ہے: schrijf۔" } },
    { id: "pr-5", lesson: "present", q: "Hij ___ twee kinderen. (hebben)", options: ["heeft", "hebt", "heb", "hebben"], explain: { en: "hebben is irregular: hij heeft.", ur: "hebben بے قاعدہ ہے: hij heeft۔" } },
    { id: "pr-6", lesson: "present", q: "Zij ___ elke ochtend koffie. (maken)", options: ["maakt", "makt", "maken", "maak"], explain: { en: "maken → stem maak (keep the long a) + t = maakt.", ur: "maken ← جڑ maak (لمبی a برقرار) + t = maakt۔" } },
    { id: "pf-1", lesson: "perfect", q: "Ik heb gisteren lang ___. (werken)", options: ["gewerkt", "gewerkd", "gewerken", "werkte"], explain: { en: "'t kofschip: werk ends in k → -t: gewerkt.", ur: "'t kofschip: werk کا آخری حرف k ہے ← ‎-t‎: gewerkt۔" } },
    { id: "pf-2", lesson: "perfect", q: "Wij hebben in Rotterdam ___. (wonen)", options: ["gewoond", "gewoont", "gewonen", "wonen"], explain: { en: "woon ends in n (not in 't kofschip) → -d: gewoond.", ur: "woon کا آخری حرف n ہے ('t kofschip میں نہیں) ← ‎-d‎: gewoond۔" } },
    { id: "pf-3", lesson: "perfect", q: "Mijn zus ___ naar de markt gegaan.", options: ["is", "heeft", "hebben", "ben"], explain: { en: "gaan (going somewhere) uses zijn: zij is gegaan.", ur: "gaan (کہیں جانا) کے ساتھ zijn آتا ہے: zij is gegaan۔" } },
    { id: "pf-4", lesson: "perfect", q: "Ik heb de rekening al ___. (betalen)", options: ["betaald", "gebetaald", "betaalt", "betalen"], explain: { en: "be- verbs get no ge-, and l → -d: betaald.", ur: "be- والے افعال کے ساتھ ge- نہیں، اور l ← ‎-d‎: betaald۔" } },
    { id: "pf-5", lesson: "perfect", q: "Wat heb je gisteren ___? (eten)", options: ["gegeten", "geëet", "geeten", "eette"], explain: { en: "eten is irregular: gegeten.", ur: "eten بے قاعدہ ہے: gegeten۔" } },
    { id: "pf-6", lesson: "perfect", q: "Ik ___ gisteren thuis gebleven.", options: ["ben", "heb", "is", "heeft"], explain: { en: "blijven uses zijn, and ik → ben: Ik ben gebleven.", ur: "blijven کے ساتھ zijn، اور ik کے ساتھ ben: Ik ben gebleven۔" } },
    { id: "sp-1", lesson: "separable", q: "Kies de goede zin. (opbellen)", options: ["Ik bel je morgen op.", "Ik opbel je morgen.", "Ik bel op je morgen.", "Ik je morgen opbel."], explain: { en: "Verb in place 2, op at the end: Ik bel je morgen op.", ur: "فعل دوسرے نمبر پر، op آخر میں: Ik bel je morgen op۔" } },
    { id: "sp-2", lesson: "separable", q: "Kies de goede zin. (meenemen)", options: ["Ik neem mijn paspoort mee.", "Ik meeneem mijn paspoort.", "Ik neem mee mijn paspoort.", "Ik mijn paspoort meeneem."], explain: { en: "neem in place 2, mee at the end.", ur: "neem دوسرے نمبر پر، mee آخر میں۔" } },
    { id: "sp-3", lesson: "separable", q: "Ik wil je morgen ___. (opbellen)", options: ["opbellen", "bellen op", "op bellen", "opgebeld"], explain: { en: "After willen the verb stays together at the end: opbellen.", ur: "willen کے بعد فعل اکٹھا آخر میں رہتا ہے: opbellen۔" } },
    { id: "sp-4", lesson: "separable", q: "Hebben jullie al ___? (afspreken)", options: ["afgesproken", "geafsproken", "afgespreekt", "afspreken"], explain: { en: "Perfectum of a separable verb: ge in the middle: af-ge-sproken.", ur: "الگ ہونے والے فعل کے perfectum میں ge درمیان میں: af-ge-sproken۔" } },
    { id: "pl-1", lesson: "plural", q: "één boek, twee ___", options: ["boeken", "boeks", "boekken", "boekens"], explain: { en: "Most words: +en. boek → boeken.", ur: "زیادہ تر الفاظ: ‎+en‎۔ boek ← boeken۔" } },
    { id: "pl-2", lesson: "plural", q: "één tafel, twee ___", options: ["tafels", "tafelen", "tafellen", "tafel's"], explain: { en: "Words ending in -el get -s: tafels.", ur: "‎-el‎ پر ختم ہونے والے الفاظ کے ساتھ ‎-s‎: tafels۔" } },
    { id: "pl-3", lesson: "plural", q: "één huis, twee ___", options: ["huizen", "huisen", "huissen", "huizes"], explain: { en: "s becomes z before -en: huizen.", ur: "‎-en‎ سے پہلے s بدل کر z: huizen۔" } },
    { id: "pl-4", lesson: "plural", q: "één bus, twee ___", options: ["bussen", "busen", "buzen", "busses"], explain: { en: "Short vowel: double the s: bussen.", ur: "چھوٹی آواز: s دوہرا کریں: bussen۔" } },
    { id: "pl-5", lesson: "plural", q: "één straat, twee ___", options: ["straten", "straaten", "strate", "straats"], explain: { en: "The long aa stays long with one a: straten.", ur: "لمبی aa ایک a کے ساتھ لمبی رہتی ہے: straten۔" } },
    { id: "pl-6", lesson: "plural", q: "één kind, twee ___", options: ["kinderen", "kinden", "kinds", "kindes"], explain: { en: "Irregular: kind → kinderen.", ur: "بے قاعدہ: kind ← kinderen۔" } },
    { id: "pl-7", lesson: "plural", q: "één auto, twee ___", options: ["auto's", "autos", "autoën", "auten"], explain: { en: "Words ending in a, i, o, u, y get 's: auto's.", ur: "a، i، o، u، y پر ختم ہونے والے الفاظ کے ساتھ 's: auto's۔" } },
    { id: "pl-8", lesson: "plural", q: "het boek → ___ boeken", options: ["de", "het", "een", "–"], explain: { en: "Every plural takes de: de boeken.", ur: "ہر جمع کے ساتھ de آتا ہے: de boeken۔" } }
  ]
};

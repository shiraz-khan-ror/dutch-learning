// Guide page data (#/guide): pronunciation (uitspraak) and sentence building (zinsbouw).
// Sounds: { id, spell, tip:{en,ur}, examples:[{nl,en,ur}] }.
// Rules: { id, level, nl, title:{en,ur}, body:{en,ur}, formula:[role], examples:[{ slots:[[text, role, slot?]], en, lit?, ur }], note? }.
// Builder: { level, rule, chunks (correct order), alt (other correct orders), verbs (chunk indexes), lock (slot 2 = verb), en, ur }.
(function () {
  window.GUIDE = {
    vowels: [
      {
        id: "ui", spell: "ui",
        tip: {
          en: "No exact English match. Start with the “ou” in house, then round your lips tightly.",
          ur: "اردو یا انگریزی میں بالکل ایسی آواز نہیں۔ انگریزی house کی «اَو» سے شروع کریں اور ہونٹ گول کر لیں۔"
        },
        examples: [
          { nl: "huis", en: "house", ur: "گھر" },
          { nl: "uit", en: "out", ur: "باہر" },
          { nl: "tuin", en: "garden", ur: "باغ" }
        ]
      },
      {
        id: "eu", spell: "eu",
        tip: {
          en: "Like the “u” in burn or fur (without the r), with rounded lips.",
          ur: "انگریزی burn کی «اَ» جیسی آواز (r کے بغیر)، مگر ہونٹ گول رکھیں۔"
        },
        examples: [
          { nl: "leuk", en: "nice, fun", ur: "اچھا، مزے دار" },
          { nl: "deur", en: "door", ur: "دروازہ" },
          { nl: "neus", en: "nose", ur: "ناک" }
        ]
      },
      {
        id: "ij", spell: "ij / ei",
        tip: {
          en: "Two spellings, one sound: like the “ay” in say or day, opening a little towards “eye”.",
          ur: "دو ہجے، ایک ہی آواز: «اَے» جیسی، جیسے انگریزی say یا day، ہلکا سا «آئی» کی طرف۔"
        },
        examples: [
          { nl: "trein", en: "train", ur: "ٹرین" },
          { nl: "mijn", en: "my", ur: "میرا" },
          { nl: "tijd", en: "time", ur: "وقت" }
        ]
      },
      {
        id: "oe", spell: "oe",
        tip: {
          en: "Like the “oo” in boot or moon.",
          ur: "«او» جیسی لمبی آواز، جیسے اردو «پھول» یا «دُور» میں۔"
        },
        examples: [
          { nl: "boek", en: "book", ur: "کتاب" },
          { nl: "moe", en: "tired", ur: "تھکا ہوا" },
          { nl: "voet", en: "foot", ur: "پاؤں" }
        ]
      },
      {
        id: "ou", spell: "ou / au",
        tip: {
          en: "Two spellings, one sound: like the “ow” in now or loud.",
          ur: "دو ہجے، ایک ہی آواز: «آؤ» جیسی، جیسے انگریزی now میں۔"
        },
        examples: [
          { nl: "blauw", en: "blue", ur: "نیلا" },
          { nl: "koud", en: "cold", ur: "ٹھنڈا" },
          { nl: "vrouw", en: "woman", ur: "عورت" }
        ]
      },
      {
        id: "ie", spell: "ie",
        tip: {
          en: "Like the “ee” in see or tree.",
          ur: "«ای» جیسی آواز، جیسے اردو «تیر» یا «تین» میں۔"
        },
        examples: [
          { nl: "fiets", en: "bicycle", ur: "سائیکل" },
          { nl: "drie", en: "three", ur: "تین" },
          { nl: "lief", en: "sweet, kind", ur: "پیارا" }
        ]
      }
    ],

    lengths: [
      { short: { nl: "man", en: "man", ur: "آدمی" }, long: { nl: "maan", en: "moon", ur: "چاند" } },
      { short: { nl: "bom", en: "bomb", ur: "بم" }, long: { nl: "boom", en: "tree", ur: "درخت" } },
      { short: { nl: "zon", en: "sun", ur: "سورج" }, long: { nl: "zoon", en: "son", ur: "بیٹا" } },
      { short: { nl: "mannen", en: "men", ur: "آدمی (جمع)" }, long: { nl: "manen", en: "moons", ur: "چاند (جمع)" } },
      { short: { nl: "bommen", en: "bombs", ur: "بم (جمع)" }, long: { nl: "bomen", en: "trees", ur: "درخت (جمع)" } }
    ],

    consonants: [
      {
        id: "g", spell: "g / ch",
        tip: {
          en: "A soft, raspy sound from the back of the throat, like gently clearing your throat or the “ch” in Scottish loch. Never the hard “g” of go.",
          ur: "حلق کے پچھلے حصے سے نکلنے والی آواز، بالکل اردو «خ» جیسی (جیسے «خوش»)۔ انگریزی go والا «گ» کبھی نہیں۔"
        },
        examples: [
          { nl: "goed", en: "good", ur: "اچھا" },
          { nl: "acht", en: "eight", ur: "آٹھ" },
          { nl: "graag", en: "gladly, please", ur: "خوشی سے" }
        ]
      },
      {
        id: "sch", spell: "sch",
        tip: {
          en: "Say it as “s” + the throat “ch”: school sounds like s-khool. (At the end of a word, -isch is just “-ies”.)",
          ur: "اسے «س» + «خ» پڑھیں: school کو «سخول» جیسا بولیں۔ (لفظ کے آخر میں -isch صرف «-یس» ہے۔)"
        },
        examples: [
          { nl: "school", en: "school", ur: "اسکول" },
          { nl: "schoon", en: "clean", ur: "صاف" },
          { nl: "schrijven", en: "to write", ur: "لکھنا" }
        ]
      },
      {
        id: "v", spell: "v",
        tip: {
          en: "Sounds closer to an English f: vader sounds like “fah-der”.",
          ur: "تقریباً «ف» جیسی آواز: vader کو «فادر» جیسا بولتے ہیں۔"
        },
        examples: [
          { nl: "vader", en: "father", ur: "والد" },
          { nl: "vis", en: "fish", ur: "مچھلی" },
          { nl: "vier", en: "four", ur: "چار" }
        ]
      },
      {
        id: "w", spell: "w",
        tip: {
          en: "Lighter than an English w: your top teeth lightly touch your bottom lip, halfway between an English v and w.",
          ur: "بالکل اردو «و» جیسی، جیسے «وقت» میں: اوپر کے دانت نچلے ہونٹ کو ہلکا سا چھوتے ہیں۔"
        },
        examples: [
          { nl: "water", en: "water", ur: "پانی" },
          { nl: "wat", en: "what", ur: "کیا" },
          { nl: "werk", en: "work", ur: "کام" }
        ]
      },
      {
        id: "j", spell: "j",
        tip: {
          en: "Always like the English y in yes, never like the j in jam.",
          ur: "ہمیشہ «ی» جیسی آواز، جیسے «یار»۔ انگریزی jam والا «ج» کبھی نہیں۔"
        },
        examples: [
          { nl: "ja", en: "yes", ur: "ہاں" },
          { nl: "jas", en: "coat", ur: "کوٹ" },
          { nl: "jong", en: "young", ur: "جوان" }
        ]
      }
    ],

    // Minimal pairs: two real words that differ in one sound.
    pairs: [
      { sound: "a / aa", words: [{ nl: "man", en: "man", ur: "آدمی" }, { nl: "maan", en: "moon", ur: "چاند" }] },
      { sound: "a / aa", words: [{ nl: "stad", en: "city", ur: "شہر" }, { nl: "staat", en: "state", ur: "ریاست" }] },
      { sound: "o / oo", words: [{ nl: "bom", en: "bomb", ur: "بم" }, { nl: "boom", en: "tree", ur: "درخت" }] },
      { sound: "o / oo", words: [{ nl: "zon", en: "sun", ur: "سورج" }, { nl: "zoon", en: "son", ur: "بیٹا" }] },
      { sound: "o / oo", words: [{ nl: "pot", en: "pot", ur: "برتن" }, { nl: "poot", en: "paw", ur: "پنجہ" }] },
      { sound: "e / ee", words: [{ nl: "vel", en: "sheet, skin", ur: "ورق، کھال" }, { nl: "veel", en: "many", ur: "بہت" }] },
      { sound: "ui / oe", words: [{ nl: "huis", en: "house", ur: "گھر" }, { nl: "hoes", en: "cover", ur: "غلاف" }] },
      { sound: "ui / oe", words: [{ nl: "buik", en: "belly", ur: "پیٹ" }, { nl: "boek", en: "book", ur: "کتاب" }] },
      { sound: "eu / oo", words: [{ nl: "deur", en: "door", ur: "دروازہ" }, { nl: "door", en: "through", ur: "کے ذریعے" }] },
      { sound: "eu / oo", words: [{ nl: "leuk", en: "nice", ur: "اچھا" }, { nl: "look", en: "garlic", ur: "لہسن" }] },
      { sound: "ij / ie", words: [{ nl: "lijf", en: "body", ur: "جسم" }, { nl: "lief", en: "sweet", ur: "پیارا" }] },
      { sound: "ou / oe", words: [{ nl: "hout", en: "wood", ur: "لکڑی" }, { nl: "hoed", en: "hat", ur: "ٹوپی" }] }
    ],

    rules: [
      {
        id: "v2", level: "A0–A1", nl: "Werkwoord op plek 2",
        title: { en: "The golden rule: verb second (V2)", ur: "سنہری اصول: فعل دوسرے نمبر پر (V2)" },
        body: {
          en: "In every normal Dutch statement the conjugated verb sits in slot 2. Put a time or place word in slot 1 for emphasis and the subject moves to slot 3, so the verb can stay in slot 2.",
          ur: "ہر عام ڈچ جملے میں گردان شدہ فعل دوسری جگہ پر آتا ہے۔ اگر وقت یا جگہ کا لفظ پہلی جگہ پر رکھیں تو فاعل تیسری جگہ پر چلا جاتا ہے، تاکہ فعل دوسری جگہ پر ہی رہے۔"
        },
        formula: ["subj", "verb", "rest"],
        examples: [
          { slots: [["Ik", "subj", 1], ["werk", "verb", 2], ["vandaag thuis.", "rest", 3]], en: "I work at home today.", ur: "میں آج گھر سے کام کرتا ہوں۔" },
          { slots: [["Vandaag", "time", 1], ["werk", "verb", 2], ["ik", "subj", 3], ["thuis.", "place"]], en: "Today I work at home.", ur: "آج میں گھر سے کام کرتا ہوں۔" }
        ],
        demo: true
      },
      {
        id: "tmp", level: "A1–A2", nl: "Tijd – Manier – Plaats",
        title: { en: "Details in order: Time → Manner → Place", ur: "تفصیل کی ترتیب: وقت ← طریقہ ← جگہ" },
        body: {
          en: "Extra details in the middle of a sentence follow Time → Manner → Place. English usually puts the place first (“to Amsterdam tomorrow”); Dutch says the time first.",
          ur: "جملے کے درمیان اضافی تفصیل اس ترتیب میں آتی ہے: پہلے وقت، پھر طریقہ، پھر جگہ۔ انگریزی میں جگہ عموماً پہلے آتی ہے، ڈچ میں وقت پہلے۔"
        },
        formula: ["subj", "verb", "time", "manner", "place"],
        examples: [
          { slots: [["Ik", "subj"], ["ga", "verb"], ["morgen", "time"], ["met de trein", "manner"], ["naar Amsterdam.", "place"]], en: "I'm going to Amsterdam by train tomorrow.", lit: "I go tomorrow by train to Amsterdam.", ur: "میں کل ٹرین سے ایمسٹرڈیم جا رہا ہوں۔" },
          { slots: [["Zij", "subj"], ["fietst", "verb"], ["elke dag", "time"], ["snel", "manner"], ["naar haar werk.", "place"]], en: "She cycles quickly to work every day.", lit: "She cycles every day quickly to her work.", ur: "وہ ہر روز تیزی سے سائیکل پر کام پر جاتی ہے۔" }
        ]
      },
      {
        id: "sandwich", level: "A2", nl: "De tang",
        title: { en: "The sandwich: two verbs", ur: "سینڈوچ: دو فعل" },
        body: {
          en: "With a helper verb such as willen (want), kunnen (can) or moeten (must), the conjugated helper stays in slot 2 and the second verb (the infinitive) goes to the very end. Everything else is the filling.",
          ur: "جب willen (چاہنا)، kunnen (سکنا) یا moeten (پڑنا) جیسا مددگار فعل ہو تو مددگار فعل دوسری جگہ پر رہتا ہے اور دوسرا فعل (مصدر) بالکل آخر میں جاتا ہے۔ باقی سب درمیان میں۔"
        },
        formula: ["subj", "verb", "mid", "verb2"],
        examples: [
          { slots: [["Ik", "subj"], ["wil", "verb"], ["morgen", "time"], ["in Amsterdam", "place"], ["koffie", "obj"], ["drinken.", "verb2"]], en: "I want to drink coffee in Amsterdam tomorrow.", lit: "I want tomorrow in Amsterdam coffee drink.", ur: "میں کل ایمسٹرڈیم میں کافی پینا چاہتا ہوں۔" },
          { slots: [["Je", "subj"], ["moet", "verb"], ["vandaag", "time"], ["je huiswerk", "obj"], ["maken.", "verb2"]], en: "You have to do your homework today.", lit: "You must today your homework make.", ur: "تمہیں آج اپنا ہوم ورک کرنا ہے۔" }
        ]
      },
      {
        id: "sub", level: "B1", nl: "Bijzin",
        title: { en: "Sub-clauses: connectors push the verbs to the end", ur: "ذیلی جملے: جوڑنے والے الفاظ فعل کو آخر میں بھیج دیتے ہیں" },
        body: {
          en: "Connectors such as omdat (because), als (if/when) and dat (that) are “verb kickers”: in their clause, all verbs move to the very end.",
          ur: "omdat (کیونکہ)، als (اگر/جب) اور dat (کہ) جیسے الفاظ اپنے حصے کے تمام فعل جملے کے بالکل آخر میں بھیج دیتے ہیں۔"
        },
        formula: ["main", "conj", "subj", "rest", "verbs"],
        examples: [
          { slots: [["Ik blijf thuis,", "main"], ["omdat", "conj"], ["ik", "subj"], ["vandaag", "time"], ["moet werken.", "verbs"]], en: "I'm staying home because I have to work today.", lit: "I stay home, because I today must work.", ur: "میں گھر پر رہتا ہوں کیونکہ مجھے آج کام کرنا ہے۔" },
          { slots: [["Ik weet", "main"], ["dat", "conj"], ["hij", "subj"], ["morgen", "time"], ["komt.", "verbs"]], en: "I know that he is coming tomorrow.", lit: "I know that he tomorrow comes.", ur: "مجھے معلوم ہے کہ وہ کل آئے گا۔" },
          { slots: [["Als het regent,", "clause", 1], ["blijf", "verb", 2], ["ik", "subj", 3], ["thuis.", "place"]], en: "If it rains, I stay at home.", ur: "اگر بارش ہو تو میں گھر پر رہتا ہوں۔" }
        ],
        note: {
          en: "Start with the sub-clause and it fills slot 1 on its own, so the main verb comes straight after it (V2 again): Als het regent, blijf ik thuis.",
          ur: "اگر ذیلی جملہ شروع میں ہو تو وہ پورا پہلی جگہ بن جاتا ہے، اس لیے اصل فعل فوراً اس کے بعد آتا ہے (پھر V2): Als het regent, blijf ik thuis."
        }
      }
    ],

    builder: [
      { level: "A0", rule: "v2", chunks: ["ik", "werk", "vandaag", "thuis"], alt: ["vandaag werk ik thuis"], verbs: [1], lock: true, en: "I work at home today.", ur: "میں آج گھر سے کام کرتا ہوں۔" },
      { level: "A0", rule: "v2", chunks: ["wij", "eten", "om zes uur"], alt: ["om zes uur eten wij"], verbs: [1], lock: true, en: "We eat at six o'clock.", ur: "ہم چھ بجے کھانا کھاتے ہیں۔" },
      { level: "A1", rule: "v2", chunks: ["morgen", "gaat", "zij", "naar school"], alt: ["zij gaat morgen naar school"], verbs: [1], lock: true, en: "Tomorrow she goes to school.", ur: "کل وہ اسکول جائے گی۔" },
      { level: "A1", rule: "v2", chunks: ["hij", "drinkt", "elke ochtend", "koffie"], alt: ["elke ochtend drinkt hij koffie"], verbs: [1], lock: true, en: "He drinks coffee every morning.", ur: "وہ ہر صبح کافی پیتا ہے۔" },
      { level: "A1", rule: "tmp", chunks: ["ik", "ga", "morgen", "met de trein", "naar Amsterdam"], alt: ["morgen ga ik met de trein naar Amsterdam"], verbs: [1], lock: true, en: "I'm going to Amsterdam by train tomorrow.", ur: "میں کل ٹرین سے ایمسٹرڈیم جا رہا ہوں۔" },
      { level: "A2", rule: "tmp", chunks: ["zij", "fietst", "elke dag", "snel", "naar haar werk"], alt: ["elke dag fietst zij snel naar haar werk"], verbs: [1], lock: true, en: "She cycles quickly to work every day.", ur: "وہ ہر روز تیزی سے سائیکل پر کام پر جاتی ہے۔" },
      { level: "A2", rule: "tmp", chunks: ["wij", "gaan", "zaterdag", "met de bus", "naar de markt"], alt: ["zaterdag gaan wij met de bus naar de markt"], verbs: [1], lock: true, en: "On Saturday we're going to the market by bus.", ur: "ہفتے کو ہم بس سے بازار جائیں گے۔" },
      { level: "A2", rule: "sandwich", chunks: ["ik", "wil", "morgen", "koffie", "drinken"], alt: ["morgen wil ik koffie drinken"], verbs: [1, 4], lock: true, en: "I want to drink coffee tomorrow.", ur: "میں کل کافی پینا چاہتا ہوں۔" },
      { level: "A2", rule: "sandwich", chunks: ["je", "moet", "vandaag", "je huiswerk", "maken"], alt: ["vandaag moet je je huiswerk maken"], verbs: [1, 4], lock: true, en: "You have to do your homework today.", ur: "تمہیں آج اپنا ہوم ورک کرنا ہے۔" },
      { level: "A2", rule: "sandwich", chunks: ["wij", "kunnen", "morgen", "samen", "eten"], alt: ["morgen kunnen wij samen eten"], verbs: [1, 4], lock: true, en: "We can eat together tomorrow.", ur: "ہم کل اکٹھے کھانا کھا سکتے ہیں۔" },
      { level: "B1", rule: "sub", chunks: ["ik blijf thuis,", "omdat", "ik", "vandaag", "moet", "werken"], alt: ["ik blijf thuis omdat ik vandaag werken moet"], verbs: [4, 5], lock: false, en: "I'm staying home because I have to work today.", ur: "میں گھر پر رہتا ہوں کیونکہ مجھے آج کام کرنا ہے۔" },
      { level: "B1", rule: "sub", chunks: ["ik weet", "dat", "hij", "morgen", "komt"], alt: [], verbs: [4], lock: false, en: "I know that he is coming tomorrow.", ur: "مجھے معلوم ہے کہ وہ کل آئے گا۔" },
      { level: "B1", rule: "sub", chunks: ["ik denk", "dat", "het", "morgen", "gaat", "regenen"], alt: ["ik denk dat het morgen regenen gaat"], verbs: [4, 5], lock: false, en: "I think it's going to rain tomorrow.", ur: "میرا خیال ہے کہ کل بارش ہوگی۔" },
      { level: "B1", rule: "sub", chunks: ["als", "het", "regent,", "blijf", "ik", "thuis"], alt: ["ik blijf thuis als het regent"], verbs: [2, 3], lock: false, en: "If it rains, I stay at home.", ur: "اگر بارش ہو تو میں گھر پر رہتا ہوں۔" }
    ]
  };
})();

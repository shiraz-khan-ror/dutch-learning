// Word hacks: predictable English → Dutch suffix swaps (woordvorming / cognate patterns).
// Each pattern: { id, en, nl, suffix, kind: "de" | "het" | "adj", rule, note?, examples: [{ en, nl, art, ur }] }.
// `suffix` is the Dutch ending without the dash; examples that end in it are used in the quiz.
(function () {
  window.WORD_HACKS = {
    patterns: [
      {
        id: "tion", en: "-tion", nl: "-tie", suffix: "tie", kind: "de",
        rule: { en: "Swap the ending and you have the Dutch noun. Say -tie like “tsee”: informatie = in-for-MAA-tsee.", ur: "آخری حصہ بدلیں تو ڈچ اسم بن جاتا ہے۔ -tie کو «تسی» کی طرح بولیں۔" },
        note: { en: "Some words keep the French -tion: het station (say sta-SHON).", ur: "کچھ الفاظ فرانسیسی انداز میں ویسے ہی رہتے ہیں: het station (ستا-شون)۔" },
        examples: [
          { en: "information", nl: "informatie", art: "de", ur: "معلومات" },
          { en: "situation", nl: "situatie", art: "de", ur: "صورتحال" },
          { en: "organisation", nl: "organisatie", art: "de", ur: "تنظیم" },
          { en: "tradition", nl: "traditie", art: "de", ur: "روایت" },
          { en: "vacation", nl: "vakantie", art: "de", ur: "چھٹیاں" },
          { en: "relation", nl: "relatie", art: "de", ur: "رشتہ" }
        ]
      },
      {
        id: "sion", en: "-sion", nl: "-sie", suffix: "sie", kind: "de",
        rule: { en: "Same trick for -sion. Say -sie like “see”: televisie = tay-luh-VEE-see.", ur: "-sion کے لیے بھی یہی طریقہ۔ -sie کو «سی» کی طرح بولیں۔" },
        examples: [
          { en: "television", nl: "televisie", art: "de", ur: "ٹیلی ویژن" },
          { en: "discussion", nl: "discussie", art: "de", ur: "بحث" },
          { en: "version", nl: "versie", art: "de", ur: "ورژن / نسخہ" },
          { en: "excursion", nl: "excursie", art: "de", ur: "تفریحی دورہ" },
          { en: "illusion", nl: "illusie", art: "de", ur: "وہم" },
          { en: "explosion", nl: "explosie", art: "de", ur: "دھماکا" }
        ]
      },
      {
        id: "ity", en: "-ity", nl: "-iteit", suffix: "iteit", kind: "de",
        rule: { en: "The stress moves to the end and rhymes with “light”: kwaliteit = kwaa-lee-TITE.", ur: "زور آخری حصے پر آتا ہے: kwaliteit = کوا-لی-ٹائٹ۔" },
        note: { en: "Dutch often writes k where English has q or c: quality → kwaliteit.", ur: "ڈچ میں انگریزی q یا c کی جگہ اکثر k لکھا جاتا ہے: kwaliteit۔" },
        examples: [
          { en: "university", nl: "universiteit", art: "de", ur: "یونیورسٹی" },
          { en: "quality", nl: "kwaliteit", art: "de", ur: "معیار" },
          { en: "reality", nl: "realiteit", art: "de", ur: "حقیقت" },
          { en: "activity", nl: "activiteit", art: "de", ur: "سرگرمی" },
          { en: "nationality", nl: "nationaliteit", art: "de", ur: "قومیت" },
          { en: "identity", nl: "identiteit", art: "de", ur: "شناخت" }
        ]
      },
      {
        id: "y", en: "-y", nl: "-ie", suffix: "ie", kind: "de",
        rule: { en: "Many -y nouns end in -ie, said “ee” with the stress on it: energie = ay-ner-ZHEE.", ur: "-y والے کئی اسم -ie پر ختم ہوتے ہیں، «ای» کی آواز اور زور اسی پر۔" },
        note: { en: "familie means your relatives; your household (parents and children) is het gezin.", ur: "familie سے مراد رشتہ دار ہیں؛ گھر کے افراد (والدین اور بچے) het gezin کہلاتے ہیں۔" },
        examples: [
          { en: "energy", nl: "energie", art: "de", ur: "توانائی" },
          { en: "family", nl: "familie", art: "de", ur: "خاندان / رشتہ دار" },
          { en: "biology", nl: "biologie", art: "de", ur: "حیاتیات" },
          { en: "democracy", nl: "democratie", art: "de", ur: "جمہوریت" },
          { en: "therapy", nl: "therapie", art: "de", ur: "علاج / تھراپی" },
          { en: "photography", nl: "fotografie", art: "de", ur: "فوٹوگرافی" }
        ]
      },
      {
        id: "ure", en: "-ure", nl: "-uur", suffix: "uur", kind: "de",
        rule: { en: "The ending is stressed and has a long rounded “uu” sound: natuur = naa-TUUR.", ur: "زور آخری حصے پر، لمبی «او» جیسی گول آواز کے ساتھ: natuur = نا-تیور۔" },
        note: { en: "Trap: het avontuur (adventure) is a het-word.", ur: "دھیان: het avontuur (مہم جوئی) ایک het لفظ ہے۔" },
        examples: [
          { en: "nature", nl: "natuur", art: "de", ur: "فطرت" },
          { en: "culture", nl: "cultuur", art: "de", ur: "ثقافت" },
          { en: "temperature", nl: "temperatuur", art: "de", ur: "درجہ حرارت" },
          { en: "literature", nl: "literatuur", art: "de", ur: "ادب" },
          { en: "architecture", nl: "architectuur", art: "de", ur: "فن تعمیر" },
          { en: "adventure", nl: "avontuur", art: "het", ur: "مہم جوئی" }
        ]
      },
      {
        id: "ical", en: "-ic / -ical", nl: "-isch", suffix: "isch", kind: "adj",
        rule: { en: "These are adjectives. -isch sounds like “-ees”: praktisch = PRAK-tees.", ur: "یہ صفات ہیں۔ -isch کو «ایس» بولا جاتا ہے: praktisch = پراک-ٹیس۔" },
        examples: [
          { en: "automatic", nl: "automatisch", art: "", ur: "خودکار" },
          { en: "logical", nl: "logisch", art: "", ur: "منطقی" },
          { en: "fantastic", nl: "fantastisch", art: "", ur: "شاندار" },
          { en: "practical", nl: "praktisch", art: "", ur: "عملی" },
          { en: "typical", nl: "typisch", art: "", ur: "مخصوص / عام" },
          { en: "electric", nl: "elektrisch", art: "", ur: "برقی" }
        ]
      },
      {
        id: "ic", en: "-ic (noun)", nl: "-iek", suffix: "iek", kind: "de",
        rule: { en: "Nouns get -iek, with the stress at the end: muziek = mu-ZEEK.", ur: "اسموں میں -iek آتا ہے اور زور آخر پر: muziek = میو-زیک۔" },
        examples: [
          { en: "music", nl: "muziek", art: "de", ur: "موسیقی" },
          { en: "politics", nl: "politiek", art: "de", ur: "سیاست" },
          { en: "panic", nl: "paniek", art: "de", ur: "گھبراہٹ" },
          { en: "republic", nl: "republiek", art: "de", ur: "جمہوریہ" },
          { en: "clinic", nl: "kliniek", art: "de", ur: "کلینک" },
          { en: "criticism", nl: "kritiek", art: "de", ur: "تنقید" }
        ]
      },
      {
        id: "ism", en: "-ism", nl: "-isme", suffix: "isme", kind: "het",
        rule: { en: "Just add an -e. Gender trap: these are het-words — het toerisme.", ur: "بس آخر میں -e لگائیں۔ دھیان: یہ het الفاظ ہیں — het toerisme۔" },
        examples: [
          { en: "tourism", nl: "toerisme", art: "het", ur: "سیاحت" },
          { en: "racism", nl: "racisme", art: "het", ur: "نسل پرستی" },
          { en: "optimism", nl: "optimisme", art: "het", ur: "رجائیت" },
          { en: "realism", nl: "realisme", art: "het", ur: "حقیقت پسندی" },
          { en: "capitalism", nl: "kapitalisme", art: "het", ur: "سرمایہ داری" },
          { en: "terrorism", nl: "terrorisme", art: "het", ur: "دہشت گردی" }
        ]
      },
      {
        id: "ist", en: "-ist", nl: "-ist", suffix: "ist", kind: "de",
        rule: { en: "Free words: the ending stays the same, only the spelling of the start may change (tourist → toerist).", ur: "مفت الفاظ: آخری حصہ ویسا ہی رہتا ہے، کبھی کبھی صرف شروع کے ہجے بدلتے ہیں۔" },
        note: { en: "Exception: artist → de artiest (a performer). A painter or visual artist is de kunstenaar.", ur: "استثنا: artist = de artiest (پرفارمر)۔ مصور یا فنکار کو de kunstenaar کہتے ہیں۔" },
        examples: [
          { en: "tourist", nl: "toerist", art: "de", ur: "سیاح" },
          { en: "pianist", nl: "pianist", art: "de", ur: "پیانو نواز" },
          { en: "journalist", nl: "journalist", art: "de", ur: "صحافی" },
          { en: "specialist", nl: "specialist", art: "de", ur: "ماہر" },
          { en: "activist", nl: "activist", art: "de", ur: "کارکن" },
          { en: "artist", nl: "artiest", art: "de", ur: "فنکار / پرفارمر" }
        ]
      },
      {
        id: "ous", en: "-ous", nl: "-eus", suffix: "eus", kind: "adj",
        rule: { en: "Adjectives again. -eus sounds like the vowel in French “deux”: nerveus = ner-VEUS.", ur: "یہ بھی صفات ہیں۔ -eus کی آواز فرانسیسی جیسی ہے: nerveus = نیر-ووس۔" },
        note: { en: "Not every -ous word works: famous is usually beroemd, and delicious is lekker.", ur: "ہر لفظ پر یہ اصول نہیں چلتا: famous عموماً beroemd اور delicious کو lekker کہتے ہیں۔" },
        examples: [
          { en: "serious", nl: "serieus", art: "", ur: "سنجیدہ" },
          { en: "nervous", nl: "nerveus", art: "", ur: "گھبرایا ہوا" },
          { en: "religious", nl: "religieus", art: "", ur: "مذہبی" },
          { en: "mysterious", nl: "mysterieus", art: "", ur: "پراسرار" },
          { en: "luxurious", nl: "luxueus", art: "", ur: "پرتعیش" }
        ]
      },
      {
        id: "ly", en: "-ly", nl: "-lijk", suffix: "lijk", kind: "adj",
        rule: { en: "Many -ly words end in -lijk, said like “luhk”: vriendelijk = VREEN-duh-luhk.", ur: "-ly والے کئی الفاظ -lijk پر ختم ہوتے ہیں، جسے «لک» بولتے ہیں۔" },
        note: { en: "Time words add an -s: dagelijks, wekelijks, jaarlijks. And mogelijk means possible.", ur: "وقت والے الفاظ میں -s لگتا ہے: dagelijks، wekelijks، jaarlijks۔ اور mogelijk کا مطلب ہے ممکن۔" },
        examples: [
          { en: "friendly", nl: "vriendelijk", art: "", ur: "دوستانہ" },
          { en: "personal(ly)", nl: "persoonlijk", art: "", ur: "ذاتی" },
          { en: "natural(ly)", nl: "natuurlijk", art: "", ur: "قدرتی / یقیناً" },
          { en: "daily", nl: "dagelijks", art: "", ur: "روزانہ" },
          { en: "weekly", nl: "wekelijks", art: "", ur: "ہفتہ وار" },
          { en: "yearly", nl: "jaarlijks", art: "", ur: "سالانہ" }
        ]
      },
      {
        id: "eur", en: "-or / -eer", nl: "-eur", suffix: "eur", kind: "de",
        rule: { en: "Job titles that came from French. The ending sounds like French “-eur”: directeur = dee-rek-TEUR.", ur: "فرانسیسی سے آئے پیشوں کے نام۔ آخری حصہ فرانسیسی انداز میں: directeur = ڈی-ریک-ٹور۔" },
        examples: [
          { en: "director", nl: "directeur", art: "de", ur: "ڈائریکٹر" },
          { en: "conductor", nl: "conducteur", art: "de", ur: "کنڈکٹر" },
          { en: "inspector", nl: "inspecteur", art: "de", ur: "انسپکٹر" },
          { en: "engineer", nl: "ingenieur", art: "de", ur: "انجینئر" },
          { en: "editor", nl: "redacteur", art: "de", ur: "مدیر" },
          { en: "amateur", nl: "amateur", art: "de", ur: "شوقیہ" }
        ]
      }
    ]
  };
})();

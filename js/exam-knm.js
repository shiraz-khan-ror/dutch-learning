// KNM question bank: Kennis van de Nederlandse Maatschappij.
// Themes follow the 8 KNM themes (eindtermen in force since 1 July 2025).
// Each question: { id, theme, q, en, ur, options: [{ nl, en, ur, correct }], explain: { nl, en, ur } }
// 96 questions: 12 per theme.
window.EXAM_KNM = {
  themes: [
    { id: "werk", emoji: "💼", en: "Work & income", ur: "کام اور آمدنی" },
    { id: "omgang", emoji: "🤝", en: "Manners, values & norms", ur: "آداب، اقدار اور اصول" },
    { id: "wonen", emoji: "🏠", en: "Housing", ur: "رہائش" },
    { id: "zorg", emoji: "🩺", en: "Health & healthcare", ur: "صحت اور علاج" },
    { id: "historie", emoji: "🗺️", en: "History & geography", ur: "تاریخ اور جغرافیہ" },
    { id: "instanties", emoji: "🏛️", en: "Authorities & services", ur: "حکام اور ادارے" },
    { id: "staat", emoji: "🗳️", en: "Government & rule of law", ur: "حکومت اور قانون" },
    { id: "onderwijs", emoji: "🎓", en: "Education & upbringing", ur: "تعلیم اور پرورش" }
  ],
  questions: [
    // ---------- werk: work & income ----------
    {
      id: "knm-werk-1",
      theme: "werk",
      q: "Je krijgt een nieuwe baan. Je ondertekent een arbeidsovereenkomst. Wat staat daarin?",
      en: "You get a new job. You sign an employment contract (arbeidsovereenkomst). What is stated in it?",
      ur: "آپ کو نئی نوکری ملتی ہے۔ آپ روزگار کا معاہدہ (arbeidsovereenkomst) دستخط کرتے ہیں۔ اس میں کیا لکھا ہوتا ہے؟",
      options: [
        { nl: "Je salaris en je werktijden", en: "Your salary and your working hours", ur: "آپ کی تنخواہ اور کام کے اوقات", correct: true },
        { nl: "Je bloedgroep en je lengte", en: "Your blood type and your height", ur: "آپ کا بلڈ گروپ اور قد" },
        { nl: "Je favoriete vakantieland", en: "Your favourite holiday country", ur: "آپ کا پسندیدہ تعطیلاتی ملک" },
        { nl: "Je cijfer voor Nederlands", en: "Your grade for Dutch", ur: "ڈچ زبان میں آپ کے نمبر" }
      ],
      explain: {
        nl: "In een arbeidsovereenkomst staan afspraken over je werk, bijvoorbeeld je salaris, je werktijden en je vakantiedagen.",
        en: "An employment contract contains agreements about your job, such as your salary, working hours and holiday days.",
        ur: "روزگار کے معاہدے میں کام سے متعلق شرائط ہوتی ہیں، مثلاً تنخواہ، کام کے اوقات اور چھٹیوں کے دن۔"
      }
    },
    {
      id: "knm-werk-2",
      theme: "werk",
      q: "Je raakt je baan kwijt en hebt geen werk meer. Bij welke instantie vraag je een WW-uitkering aan?",
      en: "You lose your job and have no work left. Which organisation do you apply to for an unemployment benefit (WW)?",
      ur: "آپ نوکری سے محروم ہو جاتے ہیں اور کوئی کام نہیں رہتا۔ بے روزگاری کا فائدہ (WW) آپ کس ادارے سے مانگتے ہیں؟",
      options: [
        { nl: "Het UWV", en: "UWV (the employee insurance agency)", ur: "UWV (ملازمین کی بیمہ ایجنسی)", correct: true },
        { nl: "De Belastingdienst", en: "The tax administration", ur: "ٹیکس کا محکمہ" },
        { nl: "De gemeente", en: "The municipality", ur: "میونسپلٹی (بلدیہ)" },
        { nl: "De woningcorporatie", en: "The housing corporation", ur: "ہاؤسنگ کارپوریشن" }
      ],
      explain: {
        nl: "Het UWV helpt bij het zoeken naar werk en bij uitkeringen zoals de WW. De gemeente helpt met een bijstandsuitkering.",
        en: "UWV helps with looking for work and with benefits such as the WW. The municipality helps with social assistance (bijstand).",
        ur: "UWV کام تلاش کرنے اور WW جیسے فوائد میں مدد کرتا ہے۔ میونسپلٹی سماجی امداد (bijstand) میں مدد دیتی ہے۔"
      }
    },
    {
      id: "knm-werk-3",
      theme: "werk",
      q: "Je wilt een eigen bedrijf beginnen. Waar schrijf je je bedrijf in?",
      en: "You want to start your own business. Where do you register your company?",
      ur: "آپ اپنا کاروبار شروع کرنا چاہتے ہیں۔ آپ اپنی کمپنی کہاں رجسٹر کرواتے ہیں؟",
      options: [
        { nl: "Bij de Kamer van Koophandel (KVK)", en: "At the Chamber of Commerce (KVK)", ur: "چیمبر آف کامرس (KVK) میں", correct: true },
        { nl: "Bij de politie", en: "At the police", ur: "پولیس میں" },
        { nl: "Bij het consultatiebureau", en: "At the child health clinic", ur: "بچوں کے صحت مرکز میں" },
        { nl: "Bij de Tweede Kamer", en: "At the House of Representatives", ur: "ایوانِ نمائندگان میں" }
      ],
      explain: {
        nl: "Als je een eigen bedrijf begint, schrijf je je in bij de Kamer van Koophandel (KVK). Je hebt vaak ook een btw-nummer nodig van de Belastingdienst.",
        en: "When you start your own business, you register with the Chamber of Commerce (KVK). You often also need a VAT number (btw-nummer) from the tax administration.",
        ur: "اپنا کاروبار شروع کرتے وقت آپ چیمبر آف کامرس (KVK) میں اندراج کرواتے ہیں۔ اکثر ٹیکس محکمے سے VAT نمبر (btw-nummer) بھی درکار ہوتا ہے۔"
      }
    },
    {
      id: "knm-werk-4",
      theme: "werk",
      q: "Je solliciteert naar een baan. De werkgever zegt: 'Wij nemen geen vrouwen aan voor deze functie.' Mag dat?",
      en: "You apply for a job. The employer says: 'We do not hire women for this position.' Is that allowed?",
      ur: "آپ ایک نوکری کے لیے درخواست دیتے ہیں۔ آجر کہتا ہے: 'ہم اس عہدے پر خواتین کو نہیں رکھتے۔' کیا یہ جائز ہے؟",
      options: [
        { nl: "Nee, dat is discriminatie en het is verboden.", en: "No, that is discrimination and it is forbidden.", ur: "نہیں، یہ امتیاز ہے اور ممنوع ہے۔", correct: true },
        { nl: "Ja, de werkgever mag altijd zelf kiezen.", en: "Yes, the employer is always free to choose.", ur: "ہاں، آجر کو ہمیشہ خود چننے کا اختیار ہے۔" },
        { nl: "Ja, maar alleen als het salaris hoog is.", en: "Yes, but only if the salary is high.", ur: "ہاں، مگر صرف اس صورت میں جب تنخواہ زیادہ ہو۔" },
        { nl: "Nee, maar alleen voor mannen.", en: "No, but only for men.", ur: "نہیں، مگر صرف مردوں کے لیے۔" }
      ],
      explain: {
        nl: "Discriminatie op het werk is verboden. Je mag niet worden afgewezen vanwege je geslacht, afkomst, leeftijd, religie of handicap.",
        en: "Discrimination at work is forbidden. You may not be rejected because of your sex, origin, age, religion or disability.",
        ur: "کام کی جگہ پر امتیاز ممنوع ہے۔ جنس، نسل، عمر، مذہب یا معذوری کی بنیاد پر آپ کو مسترد نہیں کیا جا سکتا۔"
      }
    },
    {
      id: "knm-werk-5",
      theme: "werk",
      q: "Je werkt 40 uur per week. Je werkgever moet je minimaal het minimumloon betalen. Wat is het minimumloon?",
      en: "You work 40 hours a week. Your employer must pay you at least the minimum wage (minimumloon). What is the minimum wage?",
      ur: "آپ ہفتے میں 40 گھنٹے کام کرتے ہیں۔ آپ کا آجر آپ کو کم از کم اجرت (minimumloon) دینا ضروری ہے۔ کم از کم اجرت کیا ہے؟",
      options: [
        { nl: "Het laagste salaris dat een werkgever wettelijk mag betalen.", en: "The lowest salary an employer is legally allowed to pay.", ur: "سب سے کم تنخواہ جو آجر قانوناً دے سکتا ہے۔", correct: true },
        { nl: "Het salaris van de baas.", en: "The boss's salary.", ur: "باس کی تنخواہ۔" },
        { nl: "Het geld dat je voor overwerk krijgt.", en: "The money you get for overtime.", ur: "اوور ٹائم کا پیسہ۔" },
        { nl: "Een bedrag dat je zelf mag kiezen.", en: "An amount you can choose yourself.", ur: "ایک رقم جو آپ خود چن سکتے ہیں۔" }
      ],
      explain: {
        nl: "Het minimumloon is het laagste bedrag dat een werkgever per uur of per maand aan een werknemer van 21 jaar en ouder moet betalen. Het bedrag staat in de wet.",
        en: "The minimum wage is the lowest amount an employer must pay per hour or per month to an employee aged 21 or older. The amount is set by law.",
        ur: "کم از کم اجرت وہ سب سے کم رقم ہے جو آجر کو 21 سال یا اس سے زیادہ عمر کے ملازم کو فی گھنٹہ یا فی ماہ دینی ہوتی ہے۔ یہ رقم قانون میں طے ہوتی ہے۔"
      }
    },
    {
      id: "knm-werk-6",
      theme: "werk",
      q: "Je hebt een nieuwe baan. In je contract staat een proeftijd van twee maanden. Wat betekent dat?",
      en: "You have a new job. Your contract mentions a probation period (proeftijd) of two months. What does that mean?",
      ur: "آپ کو نئی نوکری ملی ہے۔ معاہدے میں دو ماہ کا آزمائشی عرصہ (proeftijd) لکھا ہے۔ اس کا کیا مطلب ہے؟",
      options: [
        { nl: "In die twee maanden kunnen jij en je werkgever het contract makkelijk beëindigen.", en: "During those two months, you and your employer can end the contract easily.", ur: "ان دو ماہ میں آپ اور آپ کا آجر معاہدہ آسانی سے ختم کر سکتے ہیں۔", correct: true },
        { nl: "Je moet twee maanden gratis werken.", en: "You have to work for free for two months.", ur: "آپ کو دو ماہ مفت کام کرنا پڑتا ہے۔" },
        { nl: "Je mag twee maanden niet ziek worden.", en: "You are not allowed to get sick for two months.", ur: "آپ دو ماہ بیمار نہیں ہو سکتے۔" },
        { nl: "Je krijgt twee maanden extra vakantie.", en: "You get two months of extra holiday.", ur: "آپ کو دو ماہ کی اضافی چھٹی ملتی ہے۔" }
      ],
      explain: {
        nl: "Een proeftijd is een korte periode aan het begin van een contract. In die periode mogen jij en je werkgever het contract zonder opzegtermijn beëindigen. Een proeftijd mag maximaal twee maanden duren.",
        en: "A probation period is a short period at the start of a contract. During that period, you and your employer may end the contract without a notice period. A probation period may last at most two months.",
        ur: "آزمائشی عرصہ معاہدے کے آغاز کا مختصر دورانیہ ہوتا ہے۔ اس میں آپ اور آپ کا آجر بغیر نوٹس مدت کے معاہدہ ختم کر سکتے ہیں۔ یہ عرصہ زیادہ سے زیادہ دو ماہ کا ہو سکتا ہے۔"
      }
    },
    {
      id: "knm-werk-7",
      theme: "werk",
      q: "Je werkt in Nederland. Waar heb je als werknemer wettelijk recht op?",
      en: "You work in the Netherlands. What are you legally entitled to as an employee?",
      ur: "آپ نیدرلینڈز میں کام کرتے ہیں۔ بطور ملازم آپ کو قانوناً کس چیز کا حق ہے؟",
      options: [
        { nl: "Vakantiedagen en vakantiegeld.", en: "Holiday days and holiday pay.", ur: "چھٹیوں کے دن اور چھٹیوں کا اضافی معاوضہ (vakantiegeld)۔", correct: true },
        { nl: "Een auto van de zaak.", en: "A company car.", ur: "کمپنی کی گاڑی۔" },
        { nl: "Een gratis lunch elke dag.", en: "A free lunch every day.", ur: "ہر روز مفت دوپہر کا کھانا۔" },
        { nl: "Een eigen kantoor.", en: "Your own office.", ur: "اپنا الگ دفتر۔" }
      ],
      explain: {
        nl: "In Nederland heb je wettelijk recht op betaalde vakantiedagen en meestal ook op vakantiegeld. Dat is een extra bedrag dat je een keer per jaar krijgt, bovenop je salaris.",
        en: "In the Netherlands you are legally entitled to paid holiday days and usually also to holiday pay. That is an extra amount you receive once a year, on top of your salary.",
        ur: "نیدرلینڈز میں آپ کو قانوناً تنخواہ کے ساتھ چھٹیوں کے دن اور عموماً vakantiegeld کا بھی حق ہے۔ یہ ایک اضافی رقم ہے جو سال میں ایک بار تنخواہ کے علاوہ ملتی ہے۔"
      }
    },
    {
      id: "knm-werk-8",
      theme: "werk",
      q: "Je bent ziek en kunt niet werken. Wat moet je doen?",
      en: "You are ill and cannot work. What should you do?",
      ur: "آپ بیمار ہیں اور کام نہیں کر سکتے۔ آپ کو کیا کرنا چاہیے؟",
      options: [
        { nl: "Je meldt je ziek bij je werkgever, liefst zo snel mogelijk.", en: "You report sick to your employer, preferably as soon as possible.", ur: "آپ اپنے آجر کو جلد از جلد بیمار ہونے کی اطلاع دیتے ہیں۔", correct: true },
        { nl: "Je blijft thuis en zegt niets tegen je werkgever.", en: "You stay home and tell your employer nothing.", ur: "آپ گھر رہتے ہیں اور آجر کو کچھ نہیں بتاتے۔" },
        { nl: "Je gaat toch werken, ook al voel je je heel ziek.", en: "You go to work anyway, even if you feel very ill.", ur: "آپ بیماری کے باوجود کام پر جاتے ہیں۔" },
        { nl: "Je belt de politie om te zeggen dat je ziek bent.", en: "You call the police to say that you are ill.", ur: "آپ پولیس کو فون کر کے بتاتے ہیں کہ آپ بیمار ہیں۔" }
      ],
      explain: {
        nl: "Als je ziek bent, meld je je zo snel mogelijk ziek bij je werkgever. Je werkgever kan vragen wat er aan de hand is en wanneer je weer denkt te kunnen werken. Ben je lang ziek, dan helpt de bedrijfsarts.",
        en: "If you are ill, report sick to your employer as soon as possible. Your employer may ask what is wrong and when you expect to be able to work again. If you are ill for a long time, the company doctor helps.",
        ur: "بیمار ہونے پر آپ جلد از جلد آجر کو اطلاع دیتے ہیں۔ آجر پوچھ سکتا ہے کہ کیا مسئلہ ہے اور آپ دوبارہ کب کام کر سکیں گے۔ طویل بیماری میں کمپنی کا ڈاکٹر مدد کرتا ہے۔"
      }
    },
    {
      id: "knm-werk-9",
      theme: "werk",
      q: "Je krijgt elke maand een loonstrookje van je werkgever. Wat kun je daarop zien?",
      en: "You receive a payslip (loonstrookje) from your employer every month. What can you see on it?",
      ur: "آپ کو ہر ماہ آجر کی طرف سے تنخواہ کی پرچی (loonstrookje) ملتی ہے۔ اس پر آپ کیا دیکھ سکتے ہیں؟",
      options: [
        { nl: "Hoeveel loon je hebt gekregen en hoeveel belasting je betaalt.", en: "How much wages you received and how much tax you pay.", ur: "آپ کو کتنی تنخواہ ملی اور آپ کتنا ٹیکس ادا کرتے ہیں۔", correct: true },
        { nl: "Hoeveel vakantiedagen je collega heeft.", en: "How many holiday days your colleague has.", ur: "آپ کے ساتھی کے کتنے چھٹی کے دن ہیں۔" },
        { nl: "Welke bloedgroep je hebt.", en: "What blood type you have.", ur: "آپ کا بلڈ گروپ کیا ہے۔" },
        { nl: "De naam van je huisarts.", en: "The name of your GP.", ur: "آپ کے ڈاکٹر کا نام۔" }
      ],
      explain: {
        nl: "Op je loonstrookje staan je brutoloon, je nettoloon en de belasting en premies die je werkgever inhoudt. Controleer het goed: zo zie je of je genoeg betaald krijgt.",
        en: "Your payslip shows your gross pay, your net pay and the tax and contributions your employer deducts. Check it carefully so you know whether you are paid correctly.",
        ur: "تنخواہ کی پرچی پر آپ کی مجموعی تنخواہ، خالص تنخواہ اور وہ ٹیکس و کٹوتیاں لکھی ہوتی ہیں جو آجر روکتا ہے۔ اسے غور سے دیکھیں تاکہ معلوم ہو کہ آپ کو صحیح تنخواہ مل رہی ہے۔"
      }
    },
    {
      id: "knm-werk-10",
      theme: "werk",
      q: "Je hebt een sollicitatiegesprek voor een baan. Welke vraag kun je het beste stellen aan je werkgever?",
      en: "You have a job interview. Which question is best to ask your employer?",
      ur: "آپ کا نوکری کے لیے انٹرویو ہے۔ آپ آجر سے کون سا سوال پوچھیں تو بہتر ہے؟",
      options: [
        { nl: "Wat zijn de werktijden en wat gaat u mij leren?", en: "What are the working hours and what will you teach me?", ur: "کام کے اوقات کیا ہیں اور آپ مجھے کیا سکھائیں گے؟", correct: true },
        { nl: "Hoeveel verdient mijn baas?", en: "How much does my boss earn?", ur: "میرا باس کتنا کماتا ہے؟" },
        { nl: "Mag ik altijd thuisblijven?", en: "Am I allowed to stay home whenever I want?", ur: "کیا میں جب چاہوں گھر رہ سکتا ہوں؟" },
        { nl: "Waarom is uw bedrijf zo saai?", en: "Why is your company so boring?", ur: "آپ کی کمپنی اتنی بورنگ کیوں ہے؟" }
      ],
      explain: {
        nl: "In een sollicitatiegesprek laat je zien dat je geïnteresseerd bent in de baan. Goede vragen gaan over de taken, de werktijden, het salaris en je ontwikkeling. Zo maak je een goede indruk.",
        en: "In a job interview you show that you are interested in the job. Good questions are about the tasks, working hours, salary and your development. That makes a good impression.",
        ur: "انٹرویو میں آپ اپنی دلچسپی ظاہر کرتے ہیں۔ اچھے سوالات کام کے فرائض، اوقات، تنخواہ اور ترقی کے بارے میں ہوتے ہیں۔ اس سے اچھا تاثر بنتا ہے۔"
      }
    },
    {
      id: "knm-werk-11",
      theme: "werk",
      q: "Je wilt stoppen met je baan en ontslag nemen. Wat is verstandig?",
      en: "You want to quit your job and resign. What is wise?",
      ur: "آپ نوکری چھوڑنا چاہتے ہیں اور استعفیٰ دینا چاہتے ہیں۔ کیا کرنا دانشمندی ہے؟",
      options: [
        { nl: "Je zegt het op tijd en netjes tegen je werkgever, volgens je contract.", en: "You tell your employer on time and politely, following your contract.", ur: "آپ معاہدے کے مطابق وقت پر اور شائستگی سے آجر کو بتاتے ہیں۔", correct: true },
        { nl: "Je komt gewoon niet meer naar je werk.", en: "You simply stop coming to work.", ur: "آپ بس کام پر آنا بند کر دیتے ہیں۔" },
        { nl: "Je gaat weg zonder iets te zeggen.", en: "You leave without saying anything.", ur: "آپ کچھ کہے بغیر چلے جاتے ہیں۔" },
        { nl: "Je wacht tot je werkgever het zelf vraagt.", en: "You wait until your employer asks you yourself.", ur: "آپ انتظار کرتے ہیں کہ آجر خود پوچھے۔" }
      ],
      explain: {
        nl: "Als je ontslag neemt, houd je je aan de opzegtermijn in je contract of cao. Je zegt het netjes en op tijd. Dan krijg je je laatste salaris en je vakantiegeld goed uitbetaald.",
        en: "When you resign, follow the notice period in your contract or collective agreement (cao). Say it politely and on time. Then you receive your final salary and holiday pay properly.",
        ur: "استعفیٰ دیتے وقت معاہدے یا cao میں دی گئی نوٹس مدت کی پابندی کریں۔ شائستگی سے اور وقت پر بتائیں۔ تب آپ کو آخری تنخواہ اور vakantiegeld صحیح طریقے سے ملے گا۔"
      }
    },
    {
      id: "knm-werk-12",
      theme: "werk",
      q: "Je krijgt een uitkering van de gemeente. Je gaat samenwonen met je partner. Wat moet je doen?",
      en: "You receive a benefit (uitkering) from the municipality. You are going to live together with your partner. What must you do?",
      ur: "آپ کو میونسپلٹی سے امداد (uitkering) ملتی ہے۔ آپ اپنے ساتھی کے ساتھ رہنے لگتے ہیں۔ آپ کو کیا کرنا چاہیے؟",
      options: [
        { nl: "Je geeft de verandering meteen door aan de gemeente.", en: "You report the change to the municipality immediately.", ur: "آپ فوراً میونسپلٹی کو تبدیلی کی اطلاع دیتے ہیں۔", correct: true },
        { nl: "Je zegt niets, want het is niet belangrijk.", en: "You say nothing, because it is not important.", ur: "آپ کچھ نہیں بتاتے، کیونکہ یہ اہم نہیں ہے۔" },
        { nl: "Je wacht tot de gemeente zelf belt.", en: "You wait until the municipality calls you.", ur: "آپ انتظار کرتے ہیں کہ میونسپلٹی خود فون کرے۔" },
        { nl: "Je verhuist zonder iets te zeggen.", en: "You move without saying anything.", ur: "آپ کچھ بتائے بغیر منتقل ہو جاتے ہیں۔" }
      ],
      explain: {
        nl: "De gemeente kijkt naar je inkomen en je gezinssituatie als je een uitkering krijgt. Verandert er iets, bijvoorbeeld samenwonen of meer werken? Dan moet je dat meteen doorgeven. Anders moet je misschien geld terugbetalen.",
        en: "The municipality looks at your income and household situation when you receive a benefit. If something changes, for example living together or working more, you must report it immediately. Otherwise you may have to pay money back.",
        ur: "امدادی رقم ملنے پر میونسپلٹی آپ کی آمدنی اور گھریلو حیثیت دیکھتی ہے۔ اگر کچھ بدلے، مثلاً ساتھ رہنا شروع کریں یا زیادہ کام کریں، تو فوراً اطلاع دینی ہوگی۔ ورنہ پیسے واپس کرنے پڑ سکتے ہیں۔"
      }
    },
    // ---------- omgang: manners, values & norms ----------
    {
      id: "knm-omgang-1",
      theme: "omgang",
      q: "Je hebt een afspraak bij de huisarts om 10.00 uur. Je komt te laat. Wat doe je?",
      en: "You have an appointment with the GP at 10:00. You are running late. What do you do?",
      ur: "آپ کا 10 بجے ڈاکٹر (huisarts) سے وقت ہے۔ آپ کو دیر ہو رہی ہے۔ آپ کیا کرتے ہیں؟",
      options: [
        { nl: "Je belt van tevoren om te zeggen dat je later komt.", en: "You call ahead to say you will be late.", ur: "آپ پہلے سے فون کر کے بتاتے ہیں کہ آپ دیر سے آئیں گے۔", correct: true },
        { nl: "Je komt te laat en zegt niets.", en: "You arrive late and say nothing.", ur: "آپ دیر سے پہنچتے ہیں اور کچھ نہیں کہتے۔" },
        { nl: "Je gaat niet en je belt ook niet.", en: "You do not go and you do not call.", ur: "آپ جاتے ہی نہیں اور فون بھی نہیں کرتے۔" },
        { nl: "Je wacht thuis tot de dokter jou belt.", en: "You wait at home until the doctor calls you.", ur: "آپ گھر پر انتظار کرتے ہیں کہ ڈاکٹر آپ کو فون کرے۔" }
      ],
      explain: {
        nl: "In Nederland is het belangrijk om op tijd te komen. Als je te laat komt of niet kunt komen, bel je van tevoren.",
        en: "In the Netherlands it is important to be on time. If you are late or cannot come, you call ahead.",
        ur: "نیدرلینڈز میں وقت پر پہنچنا اہم ہے۔ اگر دیر ہو یا آپ نہ آ سکیں تو پہلے سے فون کریں۔"
      }
    },
    {
      id: "knm-omgang-2",
      theme: "omgang",
      q: "Wat betekent zelfbeschikking voor vrouwen in Nederland?",
      en: "What does self-determination (zelfbeschikking) mean for women in the Netherlands?",
      ur: "نیدرلینڈز میں خواتین کے لیے خود مختاری (zelfbeschikking) کا کیا مطلب ہے؟",
      options: [
        { nl: "Vrouwen beslissen zelf over hun leven, relaties, opleiding en werk.", en: "Women decide for themselves about their life, relationships, education and work.", ur: "خواتین اپنی زندگی، تعلقات، تعلیم اور کام کے بارے میں خود فیصلہ کرتی ہیں۔", correct: true },
        { nl: "Vrouwen mogen niet werken zonder toestemming.", en: "Women may not work without permission.", ur: "خواتین اجازت کے بغیر کام نہیں کر سکتیں۔" },
        { nl: "Vrouwen moeten altijd thuis blijven.", en: "Women must always stay at home.", ur: "خواتین کو ہمیشہ گھر پر رہنا چاہیے۔" },
        { nl: "Alleen mannen beslissen over het gezin.", en: "Only men decide about the family.", ur: "خاندان کے بارے میں صرف مرد فیصلہ کرتے ہیں۔" }
      ],
      explain: {
        nl: "In Nederland beslissen vrouwen zelf over hun leven en hun lichaam. De wet staat boven religie en traditie.",
        en: "In the Netherlands women decide for themselves about their life and their body. The law is above religion and tradition.",
        ur: "نیدرلینڈز میں خواتین اپنی زندگی اور اپنے جسم کے بارے میں خود فیصلہ کرتی ہیں۔ قانون مذہب اور روایت سے بالاتر ہے۔"
      }
    },
    {
      id: "knm-omgang-3",
      theme: "omgang",
      q: "Wat geldt in Nederland als religie of traditie iets anders zegt dan de wet?",
      en: "In the Netherlands, what applies when religion or tradition says something different from the law?",
      ur: "نیدرلینڈز میں جب مذہب یا روایت قانون سے مختلف بات کہے تو کیا لاگو ہوتا ہے؟",
      options: [
        { nl: "De wet gaat altijd boven religie en traditie.", en: "The law always comes before religion and tradition.", ur: "قانون ہمیشہ مذہب اور روایت سے مقدم ہے۔", correct: true },
        { nl: "Religie gaat altijd boven de wet.", en: "Religion always comes before the law.", ur: "مذہب ہمیشہ قانون سے مقدم ہے۔" },
        { nl: "Traditie gaat altijd boven de wet.", en: "Tradition always comes before the law.", ur: "روایت ہمیشہ قانون سے مقدم ہے۔" },
        { nl: "De wet geldt alleen voor mensen zonder religie.", en: "The law only applies to people without a religion.", ur: "قانون صرف غیر مذہبی لوگوں پر لاگو ہوتا ہے۔" }
      ],
      explain: {
        nl: "In Nederland geldt de wet voor iedereen. Religie en traditie mogen niet ingaan tegen de wet.",
        en: "In the Netherlands the law applies to everyone. Religion and tradition may not go against the law.",
        ur: "نیدرلینڈز میں قانون سب پر لاگو ہوتا ہے۔ مذہب اور روایت قانون کے خلاف نہیں جا سکتے۔"
      }
    },
    {
      id: "knm-omgang-4",
      theme: "omgang",
      q: "Je komt op een Nederlandse verjaardag. Wat doe je meestal?",
      en: "You arrive at a Dutch birthday party. What do you usually do?",
      ur: "آپ ڈچ سالگرہ کی تقریب میں پہنچتے ہیں۔ آپ عموماً کیا کرتے ہیں؟",
      options: [
        { nl: "Je feliciteert de jarige en geeft een hand.", en: "You congratulate the birthday person and shake hands.", ur: "آپ سالگرہ والے کو مبارکباد دیتے ہیں اور ہاتھ ملاتے ہیں۔", correct: true },
        { nl: "Je zegt niets en gaat meteen zitten.", en: "You say nothing and sit down straight away.", ur: "آپ کچھ نہیں کہتے اور فوراً بیٹھ جاتے ہیں۔" },
        { nl: "Je geeft alleen de kinderen een cadeau.", en: "You only give the children a present.", ur: "آپ صرف بچوں کو تحفہ دیتے ہیں۔" },
        { nl: "Je geeft de jarige een hand en gaat direct weg.", en: "You shake hands with the birthday person and leave at once.", ur: "آپ سالگرہ والے سے ہاتھ ملاتے ہیں اور فوراً چلے جاتے ہیں۔" }
      ],
      explain: {
        nl: "Bij een verjaardag feliciteer je de jarige en geef je een hand. Je zegt bijvoorbeeld: 'Gefeliciteerd!'",
        en: "At a birthday you congratulate the birthday person and shake hands. For example, you say: 'Gefeliciteerd!' (Congratulations!)",
        ur: "سالگرہ پر آپ سالگرہ والے کو مبارکباد دیتے ہیں اور ہاتھ ملاتے ہیں۔ مثلاً آپ کہتے ہیں: 'Gefeliciteerd!' (مبارک ہو!)"
      }
    },
    {
      id: "knm-omgang-5",
      theme: "omgang",
      q: "Je hebt een afspraak met een vriend om 14.00 uur. Wat is in Nederland normaal?",
      en: "You have an appointment with a friend at 14:00. What is normal in the Netherlands?",
      ur: "آپ کا دوست کے ساتھ 14:00 بجے کا وعدہ ہے۔ نیدرلینڈز میں کیا رواج ہے؟",
      options: [
        { nl: "Je bent op tijd, of je belt als je te laat bent.", en: "You are on time, or you call if you will be late.", ur: "آپ وقت پر پہنچتے ہیں، یا دیر ہونے کی صورت میں فون کرتے ہیں۔", correct: true },
        { nl: "Je komt altijd een half uur later.", en: "You always arrive half an hour later.", ur: "آپ ہمیشہ آدھا گھنٹہ دیر سے آتے ہیں۔" },
        { nl: "Je komt niet als je geen zin hebt.", en: "You do not come if you do not feel like it.", ur: "اگر جی نہ چاہے تو آپ نہیں آتے۔" },
        { nl: "Te laat komen is heel normaal.", en: "Being late is completely normal.", ur: "دیر سے آنا بالکل معمول ہے۔" }
      ],
      explain: {
        nl: "In Nederland vinden mensen het belangrijk dat je op tijd komt. Ben je toch te laat? Bel dan van tevoren. Afspraken nakomen hoort bij goed samenleven.",
        en: "In the Netherlands people find it important that you arrive on time. If you are going to be late, call in advance. Keeping appointments is part of living well together.",
        ur: "نیدرلینڈز میں وقت پر آنا اہم سمجھا جاتا ہے۔ دیر ہونے والی ہو تو پہلے فون کریں۔ وعدے پورا کرنا اچھے سماجی رویے کا حصہ ہے۔"
      }
    },
    {
      id: "knm-omgang-6",
      theme: "omgang",
      q: "Je kunt niet naar een afspraak komen. Wat doe je?",
      en: "You cannot make it to an appointment. What do you do?",
      ur: "آپ کسی ملاقات پر نہیں جا سکتے۔ آپ کیا کرتے ہیں؟",
      options: [
        { nl: "Je belt op tijd om de afspraak af te zeggen.", en: "You call in time to cancel the appointment.", ur: "آپ وقت پر فون کر کے ملاقات منسوخ کرتے ہیں۔", correct: true },
        { nl: "Je zegt niets en komt niet.", en: "You say nothing and do not come.", ur: "آپ کچھ نہیں کہتے اور نہیں آتے۔" },
        { nl: "Je komt een uur te laat.", en: "You arrive an hour late.", ur: "آپ ایک گھنٹہ دیر سے آتے ہیں۔" },
        { nl: "Je stuurt na een maand een brief.", en: "You send a letter after a month.", ur: "آپ ایک ماہ بعد خط بھیجتے ہیں۔" }
      ],
      explain: {
        nl: "Als je een afspraak niet kunt nakomen, bel je op tijd om af te zeggen of te verzetten. Dat is netjes en de ander kan zijn tijd anders plannen.",
        en: "If you cannot keep an appointment, call in time to cancel or reschedule it. That is polite and lets the other person plan their time differently.",
        ur: "ملاقات پر نہ آ سکیں تو وقت پر فون کر کے منسوخ یا ملتوی کرائیں۔ یہ شائستگی ہے اور دوسرے کو اپنا وقت ترتیب دینے کا موقع ملتا ہے۔"
      }
    },
    {
      id: "knm-omgang-7",
      theme: "omgang",
      q: "Je buren maken elke avond veel lawaai en je kunt niet slapen. Wat is een goede eerste stap?",
      en: "Your neighbours make a lot of noise every evening and you cannot sleep. What is a good first step?",
      ur: "آپ کے پڑوسی ہر شام بہت شور کرتے ہیں اور آپ سو نہیں سکتے۔ پہلا اچھا قدم کیا ہے؟",
      options: [
        { nl: "Je gaat rustig met je buren praten.", en: "You calmly talk to your neighbours.", ur: "آپ پرسکون ہو کر پڑوسیوں سے بات کرتے ہیں۔", correct: true },
        { nl: "Je gaat direct naar de rechter.", en: "You go straight to court.", ur: "آپ سیدھا عدالت جاتے ہیں۔" },
        { nl: "Je breekt hun deur open.", en: "You break open their door.", ur: "آپ ان کا دروازہ توڑ دیتے ہیں۔" },
        { nl: "Je doet niets en wordt elke nacht wakker.", en: "You do nothing and wake up every night.", ur: "آپ کچھ نہیں کرتے اور ہر رات جاگتے رہتے ہیں۔" }
      ],
      explain: {
        nl: "Probeer eerst rustig te praten en samen een oplossing te vinden. Helpt dat niet, dan kun je naar de woningcorporatie of de gemeente gaan. Bij ernstige overlast kun je ook de politie bellen.",
        en: "First try to talk calmly and find a solution together. If that does not help, you can go to the housing corporation or the municipality. In case of serious nuisance you can also call the police.",
        ur: "پہلے پرسکون ہو کر بات کریں اور مل کر حل تلاش کریں۔ اس سے فائدہ نہ ہو تو ہاؤسنگ کارپوریشن یا میونسپلٹی سے رجوع کریں۔ شدید پریشانی کی صورت میں پولیس کو بھی فون کر سکتے ہیں۔"
      }
    },
    {
      id: "knm-omgang-8",
      theme: "omgang",
      q: "Wat betekent gelijkwaardigheid van mannen en vrouwen in Nederland?",
      en: "What does equality between men and women mean in the Netherlands?",
      ur: "نیدرلینڈز میں مردوں اور عورتوں کی برابری کا کیا مطلب ہے؟",
      options: [
        { nl: "Mannen en vrouwen hebben dezelfde rechten en kansen.", en: "Men and women have the same rights and opportunities.", ur: "مردوں اور عورتوں کے حقوق اور مواقع ایک جیسے ہیں۔", correct: true },
        { nl: "Mannen hebben meer rechten dan vrouwen.", en: "Men have more rights than women.", ur: "مردوں کو عورتوں سے زیادہ حقوق حاصل ہیں۔" },
        { nl: "Vrouwen mogen niet werken.", en: "Women are not allowed to work.", ur: "عورتوں کو کام کرنے کی اجازت نہیں ہے۔" },
        { nl: "Vrouwen moeten altijd thuisblijven.", en: "Women must always stay at home.", ur: "عورتوں کو ہمیشہ گھر میں رہنا چاہیے۔" }
      ],
      explain: {
        nl: "In Nederland zijn mannen en vrouwen gelijk voor de wet. Iedereen mag zelf kiezen welk werk je doet, of je trouwt en of je kinderen krijgt. Discriminatie op grond van geslacht is verboden.",
        en: "In the Netherlands men and women are equal before the law. Everyone may choose their own work, whether to marry and whether to have children. Discrimination based on sex is forbidden.",
        ur: "نیدرلینڈز میں قانون کی نظر میں مرد اور عورت برابر ہیں۔ ہر شخص اپنا کام، شادی اور بچے خود چن سکتا ہے۔ جنس کی بنیاد پر امتیاز ممنوع ہے۔"
      }
    },
    {
      id: "knm-omgang-9",
      theme: "omgang",
      q: "Een collega zegt op je werk iets onaardigs over je afkomst. Wat is dat?",
      en: "A colleague says something unkind about your origin at work. What is that?",
      ur: "کام کی جگہ پر ایک ساتھی آپ کی اصل و نسب کے بارے میں ناخوشگوار بات کہتا ہے۔ یہ کیا ہے؟",
      options: [
        { nl: "Discriminatie, en dat is verboden.", en: "Discrimination, and it is forbidden.", ur: "امتیاز (discriminatie)، اور یہ ممنوع ہے۔", correct: true },
        { nl: "Een grapje dat altijd mag.", en: "A joke that is always allowed.", ur: "ایک مذاق جو ہمیشہ جائز ہے۔" },
        { nl: "Heel normaal in Nederland.", en: "Very normal in the Netherlands.", ur: "نیدرلینڈز میں بالکل معمول کی بات۔" },
        { nl: "Alleen erg als het op straat gebeurt.", en: "Only serious if it happens in the street.", ur: "صرف اس صورت میں برا ہے جب گلی میں ہو۔" }
      ],
      explain: {
        nl: "Discriminatie betekent dat iemand anders wordt behandeld of beledigd vanwege afkomst, geloof, geslacht, leeftijd of seksuele gerichtheid. In Nederland is discriminatie verboden, ook op het werk.",
        en: "Discrimination means that someone is treated differently or insulted because of origin, religion, sex, age or sexual orientation. In the Netherlands discrimination is forbidden, also at work.",
        ur: "امتیاز کا مطلب ہے کسی کے ساتھ اصل، مذہب، جنس، عمر یا جنسی رجحان کی بنیاد پر مختلف سلوک یا توہین کرنا۔ نیدرلینڈز میں امتیاز ممنوع ہے، کام کی جگہ پر بھی۔"
      }
    },
    {
      id: "knm-omgang-10",
      theme: "omgang",
      q: "Wat betekent vrijheid van meningsuiting in Nederland?",
      en: "What does freedom of expression mean in the Netherlands?",
      ur: "نیدرلینڈز میں اظہارِ رائے کی آزادی کا کیا مطلب ہے؟",
      options: [
        { nl: "Je mag je mening geven, maar je mag niet discrimineren of aanzetten tot haat.", en: "You may give your opinion, but you may not discriminate or incite hatred.", ur: "آپ اپنی رائے دے سکتے ہیں، مگر آپ امتیاز یا نفرت پھیلا نہیں سکتے۔", correct: true },
        { nl: "Je mag alles zeggen, ook als je mensen uitscheldt om hun afkomst.", en: "You may say anything, even if you insult people because of their origin.", ur: "آپ کچھ بھی کہہ سکتے ہیں، چاہے آپ لوگوں کو ان کی اصل کے سبب گالیاں دیں۔" },
        { nl: "Je mag alleen zeggen wat de regering zegt.", en: "You may only say what the government says.", ur: "آپ صرف وہی کہہ سکتے ہیں جو حکومت کہتی ہے۔" },
        { nl: "Je mag nooit je mening geven.", en: "You may never give your opinion.", ur: "آپ کبھی اپنی رائے نہیں دے سکتے۔" }
      ],
      explain: {
        nl: "Vrijheid van meningsuiting is een grondrecht: je mag je mening geven en kritiek hebben op de overheid. Maar er zijn grenzen: beledigen, discrimineren en aanzetten tot haat of geweld zijn verboden.",
        en: "Freedom of expression is a fundamental right: you may give your opinion and criticise the government. But there are limits: insulting, discriminating and inciting hatred or violence are forbidden.",
        ur: "اظہارِ رائے کی آزادی بنیادی حق ہے: آپ اپنی رائے دے سکتے ہیں اور حکومت پر تنقید کر سکتے ہیں۔ مگر حدود ہیں: گالی دینا، امتیاز کرنا اور نفرت یا تشدد پر اکسانا ممنوع ہے۔"
      }
    },
    {
      id: "knm-omgang-11",
      theme: "omgang",
      q: "Twee mannen houden hand in hand van elkaar. Mag dat in Nederland?",
      en: "Two men love each other and hold hands. Is that allowed in the Netherlands?",
      ur: "دو مرد ایک دوسرے سے محبت کرتے ہیں اور ہاتھ تھامے ہوئے ہیں۔ کیا یہ نیدرلینڈز میں جائز ہے؟",
      options: [
        { nl: "Ja, iedereen mag zelf bepalen van wie hij houdt.", en: "Yes, everyone may decide for themselves whom they love.", ur: "ہاں، ہر شخص خود فیصلہ کر سکتا ہے کہ وہ کس سے محبت کرے۔", correct: true },
        { nl: "Nee, dat is verboden.", en: "No, that is forbidden.", ur: "نہیں، یہ ممنوع ہے۔" },
        { nl: "Alleen thuis, niet op straat.", en: "Only at home, not in the street.", ur: "صرف گھر میں، گلی میں نہیں۔" },
        { nl: "Alleen als de politie het goedkeurt.", en: "Only if the police approve it.", ur: "صرف اس صورت میں جب پولیس اجازت دے۔" }
      ],
      explain: {
        nl: "In Nederland mogen twee mannen of twee vrouwen met elkaar trouwen en samenleven. Iedereen mag zelf bepalen van wie hij of zij houdt. Discriminatie vanwege seksuele gerichtheid is verboden.",
        en: "In the Netherlands two men or two women may marry and live together. Everyone may decide for themselves whom they love. Discrimination because of sexual orientation is forbidden.",
        ur: "نیدرلینڈز میں دو مرد یا دو عورتیں آپس میں شادی کر کے رہ سکتے ہیں۔ ہر شخص خود فیصلہ کر سکتا ہے کہ کس سے محبت کرے۔ جنسی رجحان کی بنیاد پر امتیاز ممنوع ہے۔"
      }
    },
    {
      id: "knm-omgang-12",
      theme: "omgang",
      q: "Iemand valt op straat en kan niet opstaan. Wat doe je?",
      en: "Someone falls in the street and cannot get up. What do you do?",
      ur: "کوئی شخص گلی میں گر جاتا ہے اور اٹھ نہیں سکتا۔ آپ کیا کرتے ہیں؟",
      options: [
        { nl: "Je vraagt of je kunt helpen en belt zo nodig 112.", en: "You ask if you can help and call 112 if necessary.", ur: "آپ پوچھتے ہیں کہ کیا مدد کر سکتے ہیں اور ضرورت ہو تو 112 پر فون کرتے ہیں۔", correct: true },
        { nl: "Je loopt door zonder te kijken.", en: "You walk on without looking.", ur: "آپ دیکھے بغیر آگے بڑھ جاتے ہیں۔" },
        { nl: "Je lacht en maakt een foto.", en: "You laugh and take a photo.", ur: "آپ ہنستے ہیں اور تصویر کھینچتے ہیں۔" },
        { nl: "Je doet niets, want het is niet jouw probleem.", en: "You do nothing, because it is not your problem.", ur: "آپ کچھ نہیں کرتے، کیونکہ یہ آپ کا مسئلہ نہیں۔" }
      ],
      explain: {
        nl: "In Nederland helpen mensen elkaar als er iets ergs gebeurt. Vraag eerst of de persoon hulp nodig heeft. Bij ernstig letsel of gevaar bel je 112.",
        en: "In the Netherlands people help each other when something bad happens. First ask whether the person needs help. In case of serious injury or danger, call 112.",
        ur: "نیدرلینڈز میں لوگ مشکل وقت میں ایک دوسرے کی مدد کرتے ہیں۔ پہلے پوچھیں کہ کیا مدد چاہیے۔ شدید چوٹ یا خطرے کی صورت میں 112 پر فون کریں۔"
      }
    },
    // ---------- wonen: housing ----------
    {
      id: "knm-wonen-1",
      theme: "wonen",
      q: "Je huurt een woning. Wat is een recht van een huurder?",
      en: "You rent a home. What is a right of a tenant?",
      ur: "آپ ایک گھر کرائے پر لیتے ہیں۔ کرایہ دار کا کون سا حق ہے؟",
      options: [
        { nl: "De verhuurder mag de huur niet zomaar verhogen.", en: "The landlord may not just increase the rent.", ur: "مالک مکان بغیر وجہ کرایہ نہیں بڑھا سکتا۔", correct: true },
        { nl: "De verhuurder mag je zonder reden uit huis zetten.", en: "The landlord may evict you without a reason.", ur: "مالک مکان بغیر کسی وجہ کے آپ کو گھر سے نکال سکتا ہے۔" },
        { nl: "De verhuurder hoeft niets te repareren.", en: "The landlord does not have to repair anything.", ur: "مالک مکان کو کچھ ٹھیک کرنے کی ضرورت نہیں۔" },
        { nl: "De verhuurder mag je sleutels afpakken.", en: "The landlord may take away your keys.", ur: "مالک مکان آپ کی چابیاں چھین سکتا ہے۔" }
      ],
      explain: {
        nl: "Huurders hebben rechten. De verhuurder mag de huur niet zomaar verhogen en je niet zonder reden uit huis zetten. Bij een probleem kan de Huurcommissie helpen.",
        en: "Tenants have rights. The landlord may not simply raise the rent or evict you without a reason. The rent tribunal (Huurcommissie) can help with a dispute.",
        ur: "کرایہ داروں کے حقوق ہوتے ہیں۔ مالک مکان بغیر وجہ کرایہ نہیں بڑھا سکتا اور نہ آپ کو گھر سے نکال سکتا ہے۔ تنازعے میں Huurcommissie مدد کر سکتی ہے۔"
      }
    },
    {
      id: "knm-wonen-2",
      theme: "wonen",
      q: "Je huurt een woning en hebt een laag inkomen. Waar vraag je huurtoeslag aan?",
      en: "You rent a home and have a low income. Where do you apply for rent benefit (huurtoeslag)?",
      ur: "آپ کرائے کے گھر میں رہتے ہیں اور آپ کی آمدنی کم ہے۔ کرایہ میں امداد (huurtoeslag) آپ کہاں سے مانگتے ہیں؟",
      options: [
        { nl: "Bij de Belastingdienst (Toeslagen)", en: "At the tax administration (Toeslagen)", ur: "ٹیکس محکمے (Toeslagen) میں", correct: true },
        { nl: "Bij de woningcorporatie", en: "At the housing corporation", ur: "ہاؤسنگ کارپوریشن میں" },
        { nl: "Bij de huisarts", en: "At the GP", ur: "ڈاکٹر کے پاس" },
        { nl: "Bij de politie", en: "At the police", ur: "پولیس کے پاس" }
      ],
      explain: {
        nl: "Huurtoeslag vraag je aan bij de Belastingdienst (Toeslagen). Je logt in met je DigiD. De woningcorporatie verhuurt huizen, maar geeft geen toeslag.",
        en: "You apply for huurtoeslag at the Belastingdienst (Toeslagen). You log in with your DigiD. A housing corporation rents out homes but does not pay the benefit.",
        ur: "huurtoeslag کی درخواست آپ Belastingdienst (Toeslagen) میں کرتے ہیں۔ آپ DigiD سے لاگ اِن ہوتے ہیں۔ ہاؤسنگ کارپوریشن گھر کرائے پر دیتی ہے، امداد نہیں۔"
      }
    },
    {
      id: "knm-wonen-3",
      theme: "wonen",
      q: "In Nederland scheiden we thuis ons afval. Waar hoort een lege glazen fles?",
      en: "In the Netherlands we separate household waste. Where does an empty glass bottle go?",
      ur: "نیدرلینڈز میں ہم گھر کا کچرا الگ کرتے ہیں۔ خالی شیشے کی بوتل کہاں جاتی ہے؟",
      options: [
        { nl: "In de glasbak", en: "In the glass recycling bin", ur: "شیشے کے ری سائیکلنگ ڈبے (glasbak) میں", correct: true },
        { nl: "Bij het gft-afval", en: "In the organic (garden, fruit and vegetable) waste", ur: "نامیاتی کچرے (gft) میں" },
        { nl: "In de papierbak", en: "In the paper recycling bin", ur: "کاغذ کے ڈبے میں" },
        { nl: "Bij het restafval", en: "In the general (residual) waste", ur: "عام کچرے (restafval) میں" }
      ],
      explain: {
        nl: "Glas gaat in de glasbak. Gft-afval is groente-, fruit- en tuinafval. Papier en karton gaan in de papierbak en de rest gaat bij het restafval.",
        en: "Glass goes in the glass bank. Gft waste is vegetable, fruit and garden waste. Paper and cardboard go in the paper bin, and the rest goes in the residual waste.",
        ur: "شیشہ glasbak میں جاتا ہے۔ gft کچرہ سبزیوں، پھلوں اور باغ کے فضلے کا ہوتا ہے۔ کاغذ اور گتہ papierbak میں اور باقی restafval میں جاتا ہے۔"
      }
    },
    {
      id: "knm-wonen-4",
      theme: "wonen",
      q: "Je wilt energie besparen in huis. Wat helpt daarbij?",
      en: "You want to save energy at home. What helps?",
      ur: "آپ گھر میں توانائی بچانا چاہتے ہیں۔ اس میں کیا مدد کرتا ہے؟",
      options: [
        { nl: "De verwarming lager zetten en korter douchen.", en: "Turning the heating down and taking shorter showers.", ur: "ہیٹر کم کرنا اور کم وقت تک شاور لینا۔", correct: true },
        { nl: "Alle lampen de hele dag aan laten.", en: "Leaving all the lights on all day.", ur: "سارے بتیاں سارا دن آن رکھنا۔" },
        { nl: "De deur openlaten als de verwarming aan staat.", en: "Leaving the door open when the heating is on.", ur: "ہیٹر آن ہونے پر دروازہ کھلا چھوڑنا۔" },
        { nl: "De wasmachine altijd op 90 graden wassen.", en: "Always washing at 90 degrees.", ur: "کپڑے ہمیشہ 90 ڈگری پر دھونا۔" }
      ],
      explain: {
        nl: "Je kunt energie besparen door de verwarming lager te zetten, korter te douchen, lampen uit te doen en de was op een lagere temperatuur te wassen.",
        en: "You can save energy by turning the heating down, showering for less time, switching lights off and washing clothes at a lower temperature.",
        ur: "آپ ہیٹر کم کر کے، کم وقت شاور لے کر، بتیاں بند کر کے اور کپڑے کم درجہ حرارت پر دھو کر توانائی بچا سکتے ہیں۔"
      }
    },
    {
      id: "knm-wonen-5",
      theme: "wonen",
      q: "Je huurt een woning. Je wilt weten hoeveel huur je moet betalen en voor hoe lang. Waar staat dat in?",
      en: "You rent a home. You want to know how much rent you pay and for how long. Where is that written?",
      ur: "آپ نے گھر کرائے پر لیا ہے۔ آپ جاننا چاہتے ہیں کہ کتنا کرایہ دینا ہے اور کتنے عرصے کے لیے۔ یہ کہاں لکھا ہوتا ہے؟",
      options: [
        { nl: "In het huurcontract.", en: "In the rental contract.", ur: "کرائے کے معاہدے میں۔", correct: true },
        { nl: "In je paspoort.", en: "In your passport.", ur: "آپ کے پاسپورٹ میں۔" },
        { nl: "In de krant.", en: "In the newspaper.", ur: "اخبار میں۔" },
        { nl: "Op je bankpas.", en: "On your bank card.", ur: "آپ کے بینک کارڈ پر۔" }
      ],
      explain: {
        nl: "In het huurcontract staan de afspraken tussen huurder en verhuurder: de huurprijs, de duur van het contract en bijvoorbeeld wie het onderhoud doet. Bewaar het contract goed.",
        en: "The rental contract contains the agreements between tenant and landlord: the rent, the length of the contract and for example who does the maintenance. Keep the contract in a safe place.",
        ur: "کرائے کے معاہدے میں کرایہ دار اور مالک کے درمیان شرائط ہوتی ہیں: کرایہ، معاہدے کی مدت اور دیکھ بھال کون کرے گا وغیرہ۔ معاہدہ سنبھال کر رکھیں۔"
      }
    },
    {
      id: "knm-wonen-6",
      theme: "wonen",
      q: "Je huurt een woning van een woningcorporatie. Wat is een woningcorporatie?",
      en: "You rent a home from a housing corporation (woningcorporatie). What is a housing corporation?",
      ur: "آپ ہاؤسنگ کارپوریشن (woningcorporatie) سے گھر کرائے پر لیتے ہیں۔ ہاؤسنگ کارپوریشن کیا ہے؟",
      options: [
        { nl: "Een organisatie die betaalbare huurwoningen verhuurt.", en: "An organisation that rents out affordable homes.", ur: "ایک ادارہ جو سستے کرائے کے گھر کرائے پر دیتا ہے۔", correct: true },
        { nl: "Een winkel waar je meubels koopt.", en: "A shop where you buy furniture.", ur: "ایک دکان جہاں آپ فرنیچر خریدتے ہیں۔" },
        { nl: "Een bedrijf dat huizen aan toeristen verkoopt.", en: "A company that sells houses to tourists.", ur: "ایک کمپنی جو سیاحوں کو گھر بیچتی ہے۔" },
        { nl: "Een instantie die je energierekening betaalt.", en: "An organisation that pays your energy bill.", ur: "ایک ادارہ جو آپ کا بجلی کا بل ادا کرتا ہے۔" }
      ],
      explain: {
        nl: "Woningcorporaties zijn organisaties die veel sociale huurwoningen bezitten en verhuren. Heb je een woning van een corporatie, dan meld je reparaties en problemen bij hen.",
        en: "Housing corporations are organisations that own and rent out many social housing homes. If you rent from a corporation, you report repairs and problems to them.",
        ur: "ہاؤسنگ کارپوریشنز ایسے ادارے ہیں جن کے پاس بہت سے سماجی کرائے کے گھر ہوتے ہیں۔ ان سے کرائے پر لینے والے مرمت اور مسائل کی اطلاع انہی کو دیتے ہیں۔"
      }
    },
    {
      id: "knm-wonen-7",
      theme: "wonen",
      q: "De kraan in je huurwoning is kapot. Wat doe je?",
      en: "The tap in your rented home is broken. What do you do?",
      ur: "آپ کے کرائے کے گھر کا نل خراب ہے۔ آپ کیا کرتے ہیں؟",
      options: [
        { nl: "Je meldt het bij je verhuurder of woningcorporatie.", en: "You report it to your landlord or housing corporation.", ur: "آپ اس کی اطلاع گھر کے مالک یا ہاؤسنگ کارپوریشن کو دیتے ہیں۔", correct: true },
        { nl: "Je doet niets en laat het water lopen.", en: "You do nothing and let the water run.", ur: "آپ کچھ نہیں کرتے اور پانی بہنے دیتے ہیں۔" },
        { nl: "Je belt direct 112.", en: "You call 112 immediately.", ur: "آپ فوراً 112 پر فون کرتے ہیں۔" },
        { nl: "Je breekt de muur open om te kijken.", en: "You break open the wall to take a look.", ur: "آپ دیکھنے کے لیے دیوار توڑ دیتے ہیں۔" }
      ],
      explain: {
        nl: "Kleine reparaties in een huurwoning meld je bij de verhuurder of woningcorporatie. Zij zorgen meestal voor een monteur. Maak eerst een afspraak en gooi niets kapot.",
        en: "Report small repairs in a rented home to the landlord or housing corporation. They usually arrange a mechanic. Make an appointment first and do not break anything.",
        ur: "کرائے کے گھر کی چھوٹی مرمت کی اطلاع مالک یا ہاؤسنگ کارپوریشن کو دیں۔ وہ عموماً مستری کا انتظام کرتے ہیں۔ پہلے وقت طے کریں اور کچھ توڑ پھوڑ نہ کریں۔"
      }
    },
    {
      id: "knm-wonen-8",
      theme: "wonen",
      q: "Je hebt oud papier en karton. Waar gooi je dat meestal?",
      en: "You have old paper and cardboard. Where do you usually put it?",
      ur: "آپ کے پاس پرانا کاغذ اور گتہ ہے۔ آپ اسے عموماً کہاں ڈالتے ہیں؟",
      options: [
        { nl: "Bij het oud papier of in de papiercontainer.", en: "With the waste paper or in the paper container.", ur: "پرانا کاغذ والے ڈبے یا کاغذ کے کنٹینر میں۔", correct: true },
        { nl: "Bij het restafval.", en: "With the general waste.", ur: "عام کچرے میں۔" },
        { nl: "In de glasbak.", en: "In the glass container.", ur: "شیشے والے ڈبے میں۔" },
        { nl: "Op straat.", en: "In the street.", ur: "گلی میں۔" }
      ],
      explain: {
        nl: "In Nederland scheiden we afval. Papier en karton gaan bij het oud papier of in de papiercontainer. Glas gaat in de glasbak en etensresten en tuinafval gaan bij het gft-afval.",
        en: "In the Netherlands we separate waste. Paper and cardboard go with the waste paper or in the paper container. Glass goes in the glass container, and food scraps and garden waste go in the organic (gft) waste.",
        ur: "نیدرلینڈز میں کچرا الگ الگ کیا جاتا ہے۔ کاغذ اور گتہ پرانے کاغذ یا اس کے کنٹینر میں جاتا ہے۔ شیشہ شیشے والے ڈبے میں اور کھانے کے بچے کھچے اور باغیچے کا کچرا گیلے کچرے (gft) میں ڈالا جاتا ہے۔"
      }
    },
    {
      id: "knm-wonen-9",
      theme: "wonen",
      q: "Je gaat op jezelf wonen. Welke kosten moet je betalen naast de huur?",
      en: "You are going to live on your own. Which costs do you have to pay besides the rent?",
      ur: "آپ خود الگ رہنے لگتے ہیں۔ کرائے کے علاوہ آپ کو کون سے اخراجات ادا کرنے ہوں گے؟",
      options: [
        { nl: "Gas, water, licht en vaak ook internet.", en: "Gas, water, electricity and often also internet.", ur: "گیس، پانی، بجلی اور اکثر انٹرنیٹ بھی۔", correct: true },
        { nl: "Alleen de huur, verder niets.", en: "Only the rent, nothing else.", ur: "صرف کرایہ، اور کچھ نہیں۔" },
        { nl: "Geen enkele rekening.", en: "No bills at all.", ur: "کوئی بل نہیں۔" },
        { nl: "Alleen de telefoon van je buurman.", en: "Only your neighbour's phone.", ur: "صرف پڑوسی کا فون۔" }
      ],
      explain: {
        nl: "Naast de huur betaal je meestal ook voor gas, water, elektriciteit en internet. Soms zit een deel daarvan in de huur (servicekosten). Kijk goed in je contract wat je zelf moet regelen.",
        en: "Besides the rent you usually also pay for gas, water, electricity and internet. Sometimes part of this is included in the rent (service costs). Check your contract carefully to see what you must arrange yourself.",
        ur: "کرائے کے علاوہ عموماً گیس، پانی، بجلی اور انٹرنیٹ کا بل بھی دینا ہوتا ہے۔ کبھی ان کا کچھ حصہ کرائے (servicekosten) میں شامل ہوتا ہے۔ معاہدے میں دیکھیں کہ آپ کو خود کیا انتظام کرنا ہے۔"
      }
    },
    {
      id: "knm-wonen-10",
      theme: "wonen",
      q: "Je wilt je huis beveiligen tegen inbraak. Wat helpt?",
      en: "You want to protect your home against burglary. What helps?",
      ur: "آپ اپنا گھر چوری سے محفوظ رکھنا چاہتے ہیں۔ کس چیز سے مدد ملتی ہے؟",
      options: [
        { nl: "Je doet de deur altijd op slot en sluit ramen als je weg bent.", en: "You always lock the door and close windows when you leave.", ur: "آپ جاتے وقت دروازہ ہمیشہ بند اور کھڑکیاں بند کرتے ہیں۔", correct: true },
        { nl: "Je laat de deur open en het licht aan.", en: "You leave the door open and the light on.", ur: "آپ دروازہ کھلا اور بتی جلی چھوڑ دیتے ہیں۔" },
        { nl: "Je verstopt je sleutel onder de deurmat.", en: "You hide your key under the doormat.", ur: "آپ چابی دروازے کے قالین کے نیچے چھپاتے ہیں۔" },
        { nl: "Je zet de radio heel hard aan.", en: "You turn the radio on very loud.", ur: "آپ ریڈیو بہت تیز چلاتے ہیں۔" }
      ],
      explain: {
        nl: "Sluit altijd je deur en ramen als je weg bent. Berg je sleutel niet buiten op. Zo maak je het inbrekers moeilijk.",
        en: "Always lock your door and close windows when you leave. Do not leave your key outside. That makes it difficult for burglars.",
        ur: "جاتے وقت دروازہ اور کھڑکیاں ہمیشہ بند کریں۔ چابی باہر نہ چھپائیں۔ اس طرح چوروں کے لیے مشکل پیدا ہوتی ہے۔"
      }
    },
    {
      id: "knm-wonen-11",
      theme: "wonen",
      q: "Je koopt een huis. Je hebt niet genoeg geld om het huis direct te betalen. Je leent geld bij de bank. Hoe heet dat?",
      en: "You buy a house. You do not have enough money to pay for it directly. You borrow money from the bank. What is that called?",
      ur: "آپ گھر خریدتے ہیں۔ آپ کے پاس گھر کی پوری قیمت ادا کرنے کے لیے کافی پیسے نہیں۔ آپ بینک سے قرض لیتے ہیں۔ اسے کیا کہتے ہیں؟",
      options: [
        { nl: "Een hypotheek.", en: "A mortgage (hypotheek).", ur: "ہاؤسنگ قرض (hypotheek)۔", correct: true },
        { nl: "Huurtoeslag.", en: "Rent benefit.", ur: "کرایہ بھتہ (huurtoeslag)۔" },
        { nl: "Een uitkering.", en: "A benefit.", ur: "امدادی رقم (uitkering)۔" },
        { nl: "Een borgsom.", en: "A deposit.", ur: "ضمانت کی رقم۔" }
      ],
      explain: {
        nl: "Met een hypotheek leen je geld van de bank om een koopwoning te kopen. Je betaalt de lening in veel jaren terug. De bank zet het huis als onderpand.",
        en: "With a mortgage you borrow money from the bank to buy a home. You repay the loan over many years. The bank uses the house as collateral.",
        ur: "hypotheek کے ذریعے آپ گھر خریدنے کے لیے بینک سے قرض لیتے ہیں۔ قرض کئی سالوں میں واپس کرتے ہیں۔ بینک گھر کو ضمانت کے طور پر رکھتا ہے۔"
      }
    },
    {
      id: "knm-wonen-12",
      theme: "wonen",
      q: "Je huurt een woning en je wilt een muur in de keuken slopen. Wat doe je eerst?",
      en: "You rent a home and you want to knock down a wall in the kitchen. What do you do first?",
      ur: "آپ کرائے کے گھر میں رہتے ہیں اور باورچی خانے کی ایک دیوار گرانا چاہتے ہیں۔ آپ پہلے کیا کرتے ہیں؟",
      options: [
        { nl: "Je vraagt toestemming aan je verhuurder.", en: "You ask your landlord for permission.", ur: "آپ گھر کے مالک سے اجازت مانگتے ہیں۔", correct: true },
        { nl: "Je begint gewoon en sloopt de muur.", en: "You just start and knock down the wall.", ur: "آپ بس شروع کر کے دیوار توڑ دیتے ہیں۔" },
        { nl: "Je belt 112 om toestemming te vragen.", en: "You call 112 to ask for permission.", ur: "آپ اجازت مانگنے کے لیے 112 پر فون کرتے ہیں۔" },
        { nl: "Je doet het 's nachts zodat niemand het ziet.", en: "You do it at night so nobody sees it.", ur: "آپ رات کو کرتے ہیں تاکہ کوئی نہ دیکھے۔" }
      ],
      explain: {
        nl: "In een huurwoning mag je niet zomaar muren slopen of verbouwen. Vraag altijd eerst toestemming aan je verhuurder. Doe je het zonder toestemming, dan moet je de schade misschien betalen.",
        en: "In a rented home you may not simply knock down walls or renovate. Always ask your landlord for permission first. If you do it without permission, you may have to pay for the damage.",
        ur: "کرائے کے گھر میں اجازت کے بغیر دیواریں گرانا یا تعمیراتی تبدیلی کرنا جائز نہیں۔ پہلے مالک سے اجازت لیں۔ بغیر اجازت کرنے پر نقصان کا معاوضہ دینا پڑ سکتا ہے۔"
      }
    },
    // ---------- zorg: health & healthcare ----------
    {
      id: "knm-zorg-1",
      theme: "zorg",
      q: "Je voelt je ziek en je wilt naar het ziekenhuis. Wat moet je meestal eerst doen?",
      en: "You feel ill and want to go to the hospital. What must you usually do first?",
      ur: "آپ خود کو بیمار محسوس کرتے ہیں اور ہسپتال جانا چاہتے ہیں۔ عموماً آپ کو پہلے کیا کرنا چاہیے؟",
      options: [
        { nl: "Eerst naar de huisarts gaan.", en: "First go to the GP (huisarts).", ur: "پہلے ڈاکٹر (huisarts) کے پاس جانا۔", correct: true },
        { nl: "Direct naar een specialist in het ziekenhuis gaan.", en: "Go straight to a specialist in the hospital.", ur: "سیدھا ہسپتال کے ماہر ڈاکٹر کے پاس جانا۔" },
        { nl: "Eerst naar de apotheek gaan.", en: "First go to the pharmacy.", ur: "پہلے میڈیکل اسٹور (apotheek) جانا۔" },
        { nl: "Niets doen en wachten.", en: "Do nothing and wait.", ur: "کچھ نہ کرنا اور انتظار کرنا۔" }
      ],
      explain: {
        nl: "De huisarts is je eerste contactpersoon voor gezondheidszorg. Voor een specialist in het ziekenhuis heb je meestal een verwijzing van de huisarts nodig. Bij een noodgeval bel je 112.",
        en: "The GP is your first point of contact for healthcare. To see a hospital specialist you usually need a referral from the GP. In an emergency, call 112.",
        ur: "صحت کے معاملے میں آپ کا پہلا رابطہ ڈاکٹر (huisarts) ہوتا ہے۔ ہسپتال کے ماہر ڈاکٹر کے لیے عموماً huisarts کا ریفرل درکار ہوتا ہے۔ ہنگامی صورت میں 112 پر کال کریں۔"
      }
    },
    {
      id: "knm-zorg-2",
      theme: "zorg",
      q: "Er is een ernstig ongeluk gebeurd. Iemand heeft snel hulp nodig. Welk nummer bel je?",
      en: "A serious accident has happened. Someone needs help quickly. Which number do you call?",
      ur: "ایک سنگین حادثہ پیش آیا ہے۔ کسی کو فوری مدد کی ضرورت ہے۔ آپ کون سا نمبر ملائیں گے؟",
      options: [
        { nl: "112", en: "112 (emergency services)", ur: "112 (ہنگامی خدمات)", correct: true },
        { nl: "0900-8844", en: "0900-8844 (police, non-urgent)", ur: "0900-8844 (پولیس، غیر ہنگامی)" },
        { nl: "1400", en: "1400 (municipality)", ur: "1400 (میونسپلٹی)" },
        { nl: "144", en: "144 (animal ambulance)", ur: "144 (جانوروں کی ایمبولینس)" }
      ],
      explain: {
        nl: "112 is het alarmnummer voor politie, brandweer en ambulance. Alleen bij spoed en gevaar. Voor een niet-dringende vraag bel je de politie op 0900-8844.",
        en: "112 is the emergency number for police, fire brigade and ambulance, only for emergencies and danger. For a non-urgent police question, call 0900-8844.",
        ur: "112 پولیس، فائر بریگیڈ اور ایمبولینس کا ہنگامی نمبر ہے، صرف ہنگامی صورت اور خطرے میں۔ غیر ہنگامی سوال کے لیے پولیس کو 0900-8844 پر کال کریں۔"
      }
    },
    {
      id: "knm-zorg-3",
      theme: "zorg",
      q: "Het is zaterdagavond en je huisarts is dicht. Je hebt dringend hulp nodig. Waar bel je?",
      en: "It is Saturday evening and your GP's practice is closed. You need urgent help. Who do you call?",
      ur: "ہفتہ کی شام ہے اور آپ کے ڈاکٹر کا کلینک بند ہے۔ آپ کو فوری مدد کی ضرورت ہے۔ آپ کس کو کال کرتے ہیں؟",
      options: [
        { nl: "De huisartsenpost", en: "The out-of-hours GP service (huisartsenpost)", ur: "ہنگامی ڈاکٹری خدمت (huisartsenpost)", correct: true },
        { nl: "Het consultatiebureau", en: "The child health clinic", ur: "بچوں کے صحت مرکز (consultatiebureau)" },
        { nl: "De woningcorporatie", en: "The housing corporation", ur: "ہاؤسنگ کارپوریشن" },
        { nl: "De Kamer van Koophandel", en: "The Chamber of Commerce", ur: "چیمبر آف کامرس" }
      ],
      explain: {
        nl: "Buiten de openingstijden van de huisarts bel je de huisartsenpost. Bij levensgevaar bel je altijd 112.",
        en: "Outside your GP's opening hours you call the huisartsenpost (out-of-hours GP service). If a life is in danger, always call 112.",
        ur: "ڈاکٹر کے اوقاتِ کار کے بعد آپ huisartsenpost کو کال کرتے ہیں۔ جان کا خطرہ ہو تو ہمیشہ 112 پر کال کریں۔"
      }
    },
    {
      id: "knm-zorg-4",
      theme: "zorg",
      q: "Je woont in Nederland. Wat moet je regelen voor je gezondheidszorg?",
      en: "You live in the Netherlands. What must you arrange for your healthcare?",
      ur: "آپ نیدرلینڈز میں رہتے ہیں۔ اپنی صحت کی دیکھ بھال کے لیے آپ کو کیا انتظام کرنا ہوتا ہے؟",
      options: [
        { nl: "Een zorgverzekering afsluiten.", en: "Take out health insurance (zorgverzekering).", ur: "صحت کی بیمہ (zorgverzekering) کرانا۔", correct: true },
        { nl: "Een rijbewijs halen.", en: "Get a driving licence.", ur: "ڈرائیونگ لائسنس بنوانا۔" },
        { nl: "Lid worden van een woningcorporatie.", en: "Become a member of a housing corporation.", ur: "ہاؤسنگ کارپوریشن کی رکنیت لینا۔" },
        { nl: "Een eigen bedrijf beginnen.", en: "Start your own business.", ur: "اپنا کاروبار شروع کرنا۔" }
      ],
      explain: {
        nl: "In Nederland moet je een zorgverzekering hebben. Je betaalt elke maand premie. Heb je een laag inkomen, dan kun je zorgtoeslag aanvragen bij de Belastingdienst.",
        en: "In the Netherlands you must have health insurance. You pay a monthly premium. If your income is low, you can apply for healthcare benefit (zorgtoeslag) at the Belastingdienst.",
        ur: "نیدرلینڈز میں صحت کی بیمہ (zorgverzekering) لازمی ہے۔ آپ ہر ماہ پریمیم ادا کرتے ہیں۔ آمدنی کم ہو تو آپ Belastingdienst سے zorgtoeslag مانگ سکتے ہیں۔"
      }
    },
    {
      id: "knm-zorg-5",
      theme: "zorg",
      q: "Je bent nieuw in de buurt en je hebt een huisarts nodig. Wat doe je?",
      en: "You are new in the neighbourhood and you need a GP (huisarts). What do you do?",
      ur: "آپ محلے میں نئے ہیں اور آپ کو ڈاکٹر (huisarts) کی ضرورت ہے۔ آپ کیا کرتے ہیں؟",
      options: [
        { nl: "Je schrijft je in bij een huisarts in de buurt.", en: "You register with a GP in the neighbourhood.", ur: "آپ محلے کے ڈاکٹر کے پاس اپنا اندراج کراتے ہیں۔", correct: true },
        { nl: "Je gaat zonder afspraak naar het ziekenhuis.", en: "You go to the hospital without an appointment.", ur: "آپ بغیر وقت لیے ہسپتال جاتے ہیں۔" },
        { nl: "Je belt direct 112.", en: "You call 112 immediately.", ur: "آپ فوراً 112 پر فون کرتے ہیں۔" },
        { nl: "Je wacht tot de dokter naar je toe komt.", en: "You wait until the doctor comes to you.", ur: "آپ انتظار کرتے ہیں کہ ڈاکٹر خود آپ کے پاس آئے۔" }
      ],
      explain: {
        nl: "In Nederland heb je meestal eerst een vaste huisarts. Je schrijft je in bij een praktijk in de buurt. De huisarts is je eerste aanspreekpunt voor gezondheidsproblemen.",
        en: "In the Netherlands you usually have a regular GP first. You register with a practice in the neighbourhood. The GP is your first point of contact for health problems.",
        ur: "نیدرلینڈز میں عموماً آپ کا اپنا مقررہ ڈاکٹر ہوتا ہے۔ آپ محلے کے کلینک میں اندراج کراتے ہیں۔ صحت کے مسائل میں ڈاکٹر آپ کا پہلا رابطہ ہوتا ہے۔"
      }
    },
    {
      id: "knm-zorg-6",
      theme: "zorg",
      q: "Je huisarts schrijft een recept voor medicijnen. Waar haal je de medicijnen?",
      en: "Your GP writes a prescription (recept) for medicine. Where do you get the medicine?",
      ur: "آپ کا ڈاکٹر دوا کا نسخہ (recept) لکھتا ہے۔ آپ دوا کہاں سے لیتے ہیں؟",
      options: [
        { nl: "Bij de apotheek.", en: "At the pharmacy.", ur: "فارمسی (apotheek) سے۔", correct: true },
        { nl: "Bij de bakker.", en: "At the bakery.", ur: "بیکری سے۔" },
        { nl: "Bij de gemeente.", en: "At the municipality.", ur: "میونسپلٹی سے۔" },
        { nl: "Bij de bibliotheek.", en: "At the library.", ur: "لائبریری سے۔" }
      ],
      explain: {
        nl: "Medicijnen op recept haal je bij de apotheek. De apotheek controleert het recept en geeft uitleg over hoe je de medicijnen moet gebruiken. Je zorgverzekering betaalt vaak een deel.",
        en: "You get prescription medicines at the pharmacy. The pharmacy checks the prescription and explains how to use the medicine. Your health insurance often pays part of the cost.",
        ur: "نسخے کی دوائیں فارمسی سے ملتی ہیں۔ فارمسی نسخہ چیک کرتی ہے اور دوا استعمال کرنے کا طریقہ بتاتی ہے۔ صحت کا بیمہ اکثر کچھ خرچ ادا کرتا ہے۔"
      }
    },
    {
      id: "knm-zorg-7",
      theme: "zorg",
      q: "Je hebt een zorgverzekering. Wat is het eigen risico?",
      en: "You have health insurance. What is the deductible (eigen risico)?",
      ur: "آپ کے پاس صحت کا بیمہ (zorgverzekering) ہے۔ اپنا رسک (eigen risico) کیا ہے؟",
      options: [
        { nl: "Het bedrag dat je zelf moet betalen voordat de verzekering de kosten betaalt.", en: "The amount you pay yourself before the insurance pays the costs.", ur: "وہ رقم جو آپ کو خود ادا کرنی ہوتی ہے، اس سے پہلے کہ بیمہ اخراجات ادا کرے۔", correct: true },
        { nl: "Het geld dat je van de verzekering terugkrijgt.", en: "The money you get back from the insurance.", ur: "وہ پیسے جو آپ کو بیمے سے واپس ملتے ہیں۔" },
        { nl: "De premie die je elke maand betaalt.", en: "The monthly premium you pay.", ur: "ماہانہ قسط جو آپ ادا کرتے ہیں۔" },
        { nl: "Een boete als je niet naar de dokter gaat.", en: "A fine if you do not go to the doctor.", ur: "جرمانہ اگر آپ ڈاکٹر کے پاس نہ جائیں۔" }
      ],
      explain: {
        nl: "Het eigen risico is het bedrag dat je per jaar zelf betaalt aan sommige zorgkosten, zoals medicijnen en ziekenhuisbehandelingen. Pas daarboven betaalt je zorgverzekering de kosten.",
        en: "The deductible is the amount you pay yourself each year for certain healthcare costs, such as medicines and hospital treatment. Above that amount, your health insurance pays the costs.",
        ur: "اپنا رسک وہ رقم ہے جو آپ سال میں کچھ طبی اخراجات، مثلاً دوائیں اور ہسپتال کا علاج، خود ادا کرتے ہیں۔ اس سے اوپر کا خرچ آپ کا بیمہ ادا کرتا ہے۔"
      }
    },
    {
      id: "knm-zorg-8",
      theme: "zorg",
      q: "Je hebt een baby. Waar kun je terecht voor controle, groei en vaccinaties?",
      en: "You have a baby. Where can you go for check-ups, growth and vaccinations?",
      ur: "آپ کا بچہ ہے۔ آپ معائنے، نشوونما اور حفاظتی ٹیکوں کے لیے کہاں جا سکتے ہیں؟",
      options: [
        { nl: "Bij het consultatiebureau.", en: "At the child health clinic (consultatiebureau).", ur: "بچوں کے صحت مرکز (consultatiebureau) میں۔", correct: true },
        { nl: "Bij de woningcorporatie.", en: "At the housing corporation.", ur: "ہاؤسنگ کارپوریشن میں۔" },
        { nl: "Bij het UWV.", en: "At the UWV.", ur: "UWV میں۔" },
        { nl: "Bij de Kamer van Koophandel.", en: "At the Chamber of Commerce.", ur: "چیمبر آف کامرس میں۔" }
      ],
      explain: {
        nl: "Het consultatiebureau controleert de gezondheid en groei van baby's en jonge kinderen. Je kunt er vragen stellen over voeding, slapen en opvoeding. De controles en vaccinaties zijn gratis.",
        en: "The child health clinic checks the health and growth of babies and young children. You can ask questions about feeding, sleep and parenting. The check-ups and vaccinations are free.",
        ur: "consultatiebureau بچوں اور چھوٹے بچوں کی صحت اور نشوونما کا معائنہ کرتا ہے۔ آپ خوراک، نیند اور پرورش کے بارے میں پوچھ سکتے ہیں۔ معائنے اور ٹیکے مفت ہوتے ہیں۔"
      }
    },
    {
      id: "knm-zorg-9",
      theme: "zorg",
      q: "Je hebt een operatie nodig in het ziekenhuis. Wat heb je meestal nodig?",
      en: "You need surgery in the hospital. What do you usually need?",
      ur: "آپ کو ہسپتال میں آپریشن کی ضرورت ہے۔ آپ کو عموماً کیا چیز درکار ہوتی ہے؟",
      options: [
        { nl: "Een verwijsbrief van je huisarts.", en: "A referral letter from your GP.", ur: "اپنے ڈاکٹر کا ریفرل خط (verwijsbrief)۔", correct: true },
        { nl: "Een brief van de gemeente.", en: "A letter from the municipality.", ur: "میونسپلٹی کا خط۔" },
        { nl: "Niets, je kunt altijd binnenlopen.", en: "Nothing, you can always walk in.", ur: "کچھ نہیں، آپ کبھی بھی جا سکتے ہیں۔" },
        { nl: "Alleen je pinpas.", en: "Only your bank card.", ur: "صرف آپ کا بینک کارڈ۔" }
      ],
      explain: {
        nl: "Voor een ziekenhuis of specialist heb je meestal een verwijsbrief van je huisarts nodig. De huisarts bepaalt of je doorverwezen moet worden. Daarna maak je een afspraak.",
        en: "For a hospital or specialist you usually need a referral letter from your GP. The GP decides whether you should be referred. After that you make an appointment.",
        ur: "ہسپتال یا ماہر ڈاکٹر کے لیے عموماً اپنے ڈاکٹر کا ریفرل خط درکار ہوتا ہے۔ ڈاکٹر طے کرتا ہے کہ آپ کو بھیجنا ضروری ہے یا نہیں۔ پھر آپ وقت لیتے ہیں۔"
      }
    },
    {
      id: "knm-zorg-10",
      theme: "zorg",
      q: "Je bent zwanger. Waar kun je terecht voor hulp bij de zwangerschap en de bevalling?",
      en: "You are pregnant. Where can you go for help with the pregnancy and the birth?",
      ur: "آپ حاملہ ہیں۔ حمل اور زچگی میں مدد کے لیے آپ کہاں جا سکتے ہیں؟",
      options: [
        { nl: "Bij de verloskundige of je huisarts.", en: "At the midwife (verloskundige) or your GP.", ur: "دائی (verloskundige) یا اپنے ڈاکٹر کے پاس۔", correct: true },
        { nl: "Bij de politie.", en: "At the police.", ur: "پولیس کے پاس۔" },
        { nl: "Bij het UWV.", en: "At the UWV.", ur: "UWV کے پاس۔" },
        { nl: "Bij de gemeente.", en: "At the municipality.", ur: "میونسپلٹی کے پاس۔" }
      ],
      explain: {
        nl: "In Nederland begeleidt de verloskundige de zwangerschap en de bevalling. Je kunt ook je huisarts om advies vragen. In het ziekenhuis bevallen kan als dat medisch nodig is.",
        en: "In the Netherlands the midwife supports the pregnancy and the birth. You can also ask your GP for advice. Giving birth in hospital is possible if medically necessary.",
        ur: "نیدرلینڈز میں verloskundige حمل اور زچگی میں دیکھ بھال کرتی ہے۔ آپ اپنے ڈاکٹر سے بھی مشورہ لے سکتے ہیں۔ طبی ضرورت ہو تو ہسپتال میں بچہ ہو سکتا ہے۔"
      }
    },
    {
      id: "knm-zorg-11",
      theme: "zorg",
      q: "Je zorgt langdurig en onbetaald voor je zieke moeder. Hoe heet dat?",
      en: "You take care of your sick mother for a long time without pay. What is that called?",
      ur: "آپ اپنی بیمار ماں کی طویل عرصے تک بلا معاوضہ دیکھ بھال کرتے ہیں۔ اسے کیا کہتے ہیں؟",
      options: [
        { nl: "Mantelzorg.", en: "Informal care (mantelzorg).", ur: "گھریلو دیکھ بھال (mantelzorg)۔", correct: true },
        { nl: "Kinderopvang.", en: "Childcare.", ur: "بچوں کی دیکھ بھال۔" },
        { nl: "Huurtoeslag.", en: "Rent benefit.", ur: "کرایہ بھتہ۔" },
        { nl: "Pensioen.", en: "Pension.", ur: "پنشن۔" }
      ],
      explain: {
        nl: "Mantelzorg is langdurige, onbetaalde zorg voor een ziek of gehandicapt familielid, vriend of buur. De gemeente kan mantelzorgers ondersteunen, bijvoorbeeld met respijtzorg of een financiële bijdrage.",
        en: "Mantelzorg is long-term, unpaid care for a sick or disabled relative, friend or neighbour. The municipality can support informal carers, for example with respite care or a financial contribution.",
        ur: "mantelzorg کسی بیمار یا معذور رشتہ دار، دوست یا پڑوسی کی طویل المدتی بلا معاوضہ دیکھ بھال ہے۔ میونسپلٹی دیکھ بھال کرنے والوں کی مدد کر سکتی ہے، مثلاً عارضی آرام یا مالی امداد سے۔"
      }
    },
    {
      id: "knm-zorg-12",
      theme: "zorg",
      q: "Je hebt veel stress en je slaapt slecht. Wat is een goede eerste stap?",
      en: "You have a lot of stress and you sleep badly. What is a good first step?",
      ur: "آپ کو بہت ذہنی دباؤ ہے اور نیند اچھی نہیں آتی۔ پہلا اچھا قدم کیا ہے؟",
      options: [
        { nl: "Je gaat naar je huisarts en vertelt wat er aan de hand is.", en: "You go to your GP and tell them what is going on.", ur: "آپ اپنے ڈاکٹر کے پاس جاتے ہیں اور بتاتے ہیں کہ کیا مسئلہ ہے۔", correct: true },
        { nl: "Je drinkt elke avond veel alcohol.", en: "You drink a lot of alcohol every evening.", ur: "آپ ہر شام بہت شراب پیتے ہیں۔" },
        { nl: "Je stopt met eten.", en: "You stop eating.", ur: "آپ کھانا چھوڑ دیتے ہیں۔" },
        { nl: "Je doet alsof er niets aan de hand is.", en: "You pretend nothing is wrong.", ur: "آپ ظاہر کرتے ہیں کہ کچھ نہیں ہوا۔" }
      ],
      explain: {
        nl: "Bij stress en slecht slapen kan je huisarts je helpen. Soms is een gesprek of uitleg al genoeg. De huisarts kan je ook doorverwijzen naar iemand die je verder helpt.",
        en: "With stress and poor sleep, your GP can help. Sometimes a conversation or explanation is enough. The GP can also refer you to someone who can help you further.",
        ur: "ذہنی دباؤ اور نیند کے مسائل میں آپ کا ڈاکٹر مدد کر سکتا ہے۔ کبھی بات چیت یا مشورہ ہی کافی ہوتا ہے۔ ڈاکٹر آپ کو مزید مدد کے لیے کسی ماہر کے پاس بھی بھیج سکتا ہے۔"
      }
    },
    // ---------- historie: history & geography ----------
    {
      id: "knm-historie-1",
      theme: "historie",
      q: "Hoeveel provincies heeft Nederland?",
      en: "How many provinces does the Netherlands have?",
      ur: "نیدرلینڈز میں کتنے صوبے ہیں؟",
      options: [
        { nl: "12", en: "12", ur: "12", correct: true },
        { nl: "8", en: "8", ur: "8" },
        { nl: "10", en: "10", ur: "10" },
        { nl: "15", en: "15", ur: "15" }
      ],
      explain: {
        nl: "Nederland heeft 12 provincies, zoals Noord-Holland, Zuid-Holland en Utrecht. Elke provincie heeft een eigen hoofdstad.",
        en: "The Netherlands has 12 provinces, such as Noord-Holland, Zuid-Holland and Utrecht. Each province has its own capital.",
        ur: "نیدرلینڈز میں 12 صوبے ہیں، جیسے Noord-Holland، Zuid-Holland اور Utrecht۔ ہر صوبے کا اپنا دارالحکومت ہے۔"
      }
    },
    {
      id: "knm-historie-2",
      theme: "historie",
      q: "Wat herdenken we in Nederland elk jaar op 4 mei?",
      en: "What do we commemorate in the Netherlands every year on 4 May?",
      ur: "ہم نیدرلینڈز میں ہر سال 4 مئی کو کس کی یاد مناتے ہیں؟",
      options: [
        { nl: "De slachtoffers van de Tweede Wereldoorlog en andere oorlogen.", en: "The victims of the Second World War and other wars.", ur: "دوسری جنگِ عظیم اور دیگر جنگوں کے متاثرین۔", correct: true },
        { nl: "De bevrijding van Nederland in 1945.", en: "The liberation of the Netherlands in 1945.", ur: "1945 میں نیدرلینڈز کی آزادی۔" },
        { nl: "De verjaardag van de koning.", en: "The King's birthday.", ur: "بادشاہ کی سالگرہ۔" },
        { nl: "Het begin van het nieuwe jaar.", en: "The start of the new year.", ur: "نئے سال کا آغاز۔" }
      ],
      explain: {
        nl: "Op 4 mei is de Nationale Herdenking: we herdenken de slachtoffers van de Tweede Wereldoorlog en andere oorlogen. Op 5 mei vieren we de bevrijding (Bevrijdingsdag).",
        en: "On 4 May is the National Remembrance: we commemorate the victims of the Second World War and other wars. On 5 May we celebrate liberation (Bevrijdingsdag).",
        ur: "4 مئی کو قومی یادگاری دن ہے: ہم دوسری جنگِ عظیم اور دیگر جنگوں کے متاثرین کو یاد کرتے ہیں۔ 5 مئی کو ہم آزادی کا جشن مناتے ہیں (Bevrijdingsdag)۔"
      }
    },
    {
      id: "knm-historie-3",
      theme: "historie",
      q: "Wat gebeurde er tijdens de Holocaust in de Tweede Wereldoorlog?",
      en: "What happened during the Holocaust in the Second World War?",
      ur: "دوسری جنگِ عظیم کے دوران ہولوکاسٹ میں کیا ہوا؟",
      options: [
        { nl: "De nazi's vermoordden miljoenen Joden en andere mensen.", en: "The Nazis murdered millions of Jews and other people.", ur: "نازیوں نے لاکھوں یہودیوں اور دیگر لوگوں کو قتل کیا۔", correct: true },
        { nl: "Nederland werd onafhankelijk van Spanje.", en: "The Netherlands became independent from Spain.", ur: "نیدرلینڈز سپین سے آزاد ہوا۔" },
        { nl: "De eerste trein reed in Nederland.", en: "The first train ran in the Netherlands.", ur: "نیدرلینڈز میں پہلی ٹرین چلی۔" },
        { nl: "Het water werd uit de polders gepompt.", en: "Water was pumped out of the polders.", ur: "پولڈرز سے پانی نکالا گیا۔" }
      ],
      explain: {
        nl: "Tijdens de Tweede Wereldoorlog vermoordden de nazi's ongeveer zes miljoen Joden en vele anderen. Ook veel Nederlandse Joden zijn omgekomen. Antisemitisme en discriminatie zijn verboden.",
        en: "During the Second World War the Nazis murdered about six million Jews and many others. Many Dutch Jews also died. Antisemitism and discrimination are forbidden.",
        ur: "دوسری جنگِ عظیم کے دوران نازیوں نے تقریباً 60 لاکھ یہودیوں اور بہت سے دوسرے لوگوں کو قتل کیا۔ بہت سے ڈچ یہودی بھی ہلاک ہوئے۔ یہود دشمنی اور امتیاز ممنوع ہیں۔"
      }
    },
    {
      id: "knm-historie-4",
      theme: "historie",
      q: "Waarom zijn er dijken en duinen in Nederland?",
      en: "Why are there dikes and dunes in the Netherlands?",
      ur: "نیدرلینڈز میں ڈائیک (بند) اور ریت کے ٹیلے کیوں ہیں؟",
      options: [
        { nl: "Om Nederland te beschermen tegen het water.", en: "To protect the Netherlands against the water.", ur: "نیدرلینڈز کو پانی سے بچانے کے لیے۔", correct: true },
        { nl: "Om de wegen breder te maken.", en: "To make the roads wider.", ur: "سڑکیں چوڑی کرنے کے لیے۔" },
        { nl: "Om meer huizen te bouwen.", en: "To build more houses.", ur: "زیادہ گھر بنانے کے لیے۔" },
        { nl: "Om de treinen sneller te laten rijden.", en: "To make the trains go faster.", ur: "ٹرینوں کو تیز چلانے کے لیے۔" }
      ],
      explain: {
        nl: "Een groot deel van Nederland ligt laag en onder de zeespiegel. Dijken en duinen beschermen het land tegen de zee en tegen overstromingen.",
        en: "A large part of the Netherlands is low-lying and below sea level. Dikes and dunes protect the land against the sea and against flooding.",
        ur: "نیدرلینڈز کا بڑا حصہ نشیبی ہے اور سطح سمندر سے نیچے ہے۔ ڈائیک اور ریت کے ٹیلے ملک کو سمندر اور سیلاب سے بچاتے ہیں۔"
      }
    },
    {
      id: "knm-historie-5",
      theme: "historie",
      q: "Wat vieren we in Nederland op 5 mei?",
      en: "What do we celebrate in the Netherlands on 5 May?",
      ur: "نیدرلینڈز میں 5 مئی کو ہم کیا مناتے ہیں؟",
      options: [
        { nl: "De bevrijding van Nederland in 1945.", en: "The liberation of the Netherlands in 1945.", ur: "1945 میں نیدرلینڈز کی آزادی۔", correct: true },
        { nl: "De verjaardag van de koning.", en: "The king's birthday.", ur: "بادشاہ کی سالگرہ۔" },
        { nl: "De oprichting van de Europese Unie.", en: "The founding of the European Union.", ur: "یورپی یونین کا قیام۔" },
        { nl: "Het begin van de zomer.", en: "The beginning of summer.", ur: "گرمیوں کا آغاز۔" }
      ],
      explain: {
        nl: "Op 5 mei vieren we dat Nederland in 1945 bevrijd werd aan het einde van de Tweede Wereldoorlog. Het is een nationale feestdag. Op 4 mei herdenken we juist de slachtoffers.",
        en: "On 5 May we celebrate that the Netherlands was liberated in 1945 at the end of the Second World War. It is a national holiday. On 4 May we commemorate the victims.",
        ur: "5 مئی کو ہم مناتے ہیں کہ دوسری جنگ عظیم کے اختتام پر 1945 میں نیدرلینڈز آزاد ہوا۔ یہ قومی تہوار ہے۔ 4 مئی کو ہم متاثرین کی یاد مناتے ہیں۔"
      }
    },
    {
      id: "knm-historie-6",
      theme: "historie",
      q: "In welk jaar begon de bezetting van Nederland door Duitsland in de Tweede Wereldoorlog?",
      en: "In which year did the German occupation of the Netherlands begin during the Second World War?",
      ur: "دوسری جنگ عظیم میں جرمنی نے نیدرلینڈز پر قبضہ کس سال شروع کیا؟",
      options: [
        { nl: "In 1940.", en: "In 1940.", ur: "1940 میں۔", correct: true },
        { nl: "In 1600.", en: "In 1600.", ur: "1600 میں۔" },
        { nl: "In 1815.", en: "In 1815.", ur: "1815 میں۔" },
        { nl: "In 1990.", en: "In 1990.", ur: "1990 میں۔" }
      ],
      explain: {
        nl: "Duitsland viel Nederland binnen op 10 mei 1940. De bezetting duurde tot 5 mei 1945. In die jaren werden veel Joden, Roma en Sinti en andere mensen vervolgd en vermoord.",
        en: "Germany invaded the Netherlands on 10 May 1940. The occupation lasted until 5 May 1945. During those years many Jews, Roma and Sinti and other people were persecuted and murdered.",
        ur: "جرمنی نے 10 مئی 1940 کو نیدرلینڈز پر حملہ کیا۔ قبضہ 5 مئی 1945 تک جاری رہا۔ ان سالوں میں بہت سے یہودی، روما اور سنٹی اور دیگر لوگوں کو ستایا اور قتل کیا گیا۔"
      }
    },
    {
      id: "knm-historie-7",
      theme: "historie",
      q: "Wat is de hoofdstad van Nederland?",
      en: "What is the capital of the Netherlands?",
      ur: "نیدرلینڈز کا دارالحکومت کیا ہے؟",
      options: [
        { nl: "Amsterdam.", en: "Amsterdam.", ur: "ایمسٹرڈیم۔", correct: true },
        { nl: "Den Haag.", en: "The Hague.", ur: "دی ہیگ۔" },
        { nl: "Rotterdam.", en: "Rotterdam.", ur: "روٹرڈیم۔" },
        { nl: "Utrecht.", en: "Utrecht.", ur: "یوٹریخت۔" }
      ],
      explain: {
        nl: "Amsterdam is de hoofdstad van Nederland. De regering, het parlement en de koning zitten in Den Haag. Rotterdam is de grootste haven van Nederland.",
        en: "Amsterdam is the capital of the Netherlands. The government, parliament and the king are based in The Hague. Rotterdam is the largest port in the Netherlands.",
        ur: "ایمسٹرڈیم نیدرلینڈز کا دارالحکومت ہے۔ حکومت، پارلیمنٹ اور بادشاہ دی ہیگ میں ہیں۔ روٹرڈیم نیدرلینڈز کی سب سے بڑی بندرگاہ ہے۔"
      }
    },
    {
      id: "knm-historie-8",
      theme: "historie",
      q: "Waar zitten de regering en het parlement van Nederland?",
      en: "Where are the Dutch government and parliament located?",
      ur: "نیدرلینڈز کی حکومت اور پارلیمنٹ کہاں ہیں؟",
      options: [
        { nl: "In Den Haag.", en: "In The Hague.", ur: "دی ہیگ میں۔", correct: true },
        { nl: "In Amsterdam.", en: "In Amsterdam.", ur: "ایمسٹرڈیم میں۔" },
        { nl: "In Brussel.", en: "In Brussels.", ur: "برسلز میں۔" },
        { nl: "In Eindhoven.", en: "In Eindhoven.", ur: "آئنڈہوفن میں۔" }
      ],
      explain: {
        nl: "Den Haag is de regeringsstad. De Tweede Kamer, de Eerste Kamer, de regering en de koning zitten daar. Amsterdam is officieel de hoofdstad.",
        en: "The Hague is the seat of government. The House of Representatives, the Senate, the government and the king are based there. Amsterdam is officially the capital.",
        ur: "دی ہیگ حکومت کا شہر ہے۔ ایوانِ زیریں، ایوانِ بالا، حکومت اور بادشاہ وہیں ہیں۔ ایمسٹرڈیم باضابطہ دارالحکومت ہے۔"
      }
    },
    {
      id: "knm-historie-9",
      theme: "historie",
      q: "Wat is de Europese Unie (EU)?",
      en: "What is the European Union (EU)?",
      ur: "یورپی یونین (EU) کیا ہے؟",
      options: [
        { nl: "Een samenwerking van Europese landen, waarvan Nederland lid is.", en: "A partnership of European countries, of which the Netherlands is a member.", ur: "یورپی ممالک کی ایک تنظیم، جس کا نیدرلینڈز رکن ہے۔", correct: true },
        { nl: "Een land in Azië.", en: "A country in Asia.", ur: "ایشیا کا ایک ملک۔" },
        { nl: "Een Nederlandse bank.", en: "A Dutch bank.", ur: "ایک ڈچ بینک۔" },
        { nl: "Een politieke partij in Nederland.", en: "A political party in the Netherlands.", ur: "نیدرلینڈز کی ایک سیاسی جماعت۔" }
      ],
      explain: {
        nl: "De Europese Unie is een samenwerking van Europese landen. Nederland is lid sinds 1958. Burgers van de EU mogen in andere EU-landen wonen, werken en reizen.",
        en: "The European Union is a partnership of European countries. The Netherlands has been a member since 1958. EU citizens may live, work and travel in other EU countries.",
        ur: "یورپی یونین یورپی ممالک کی ایک تنظیم ہے۔ نیدرلینڈز 1958 سے اس کا رکن ہے۔ یورپی یونین کے شہری دوسرے رکن ممالک میں رہ سکتے، کام کر سکتے اور سفر کر سکتے ہیں۔"
      }
    },
    {
      id: "knm-historie-10",
      theme: "historie",
      q: "Wat was de watersnoodramp van 1953?",
      en: "What was the North Sea flood (watersnoodramp) of 1953?",
      ur: "1953 کی سیلاب آفت (watersnoodramp) کیا تھی؟",
      options: [
        { nl: "Een grote overstroming in Zeeland en Zuid-Holland waarbij veel mensen omkwamen.", en: "A major flood in Zeeland and South Holland in which many people died.", ur: "زی لینڈ اور جنوبی ہالینڈ میں بڑا سیلاب جس میں بہت سے لوگ ہلاک ہوئے۔", correct: true },
        { nl: "Een storm in Amsterdam.", en: "A storm in Amsterdam.", ur: "ایمسٹرڈیم میں طوفان۔" },
        { nl: "Een brand in Rotterdam.", en: "A fire in Rotterdam.", ur: "روٹرڈیم میں آگ۔" },
        { nl: "Een oorlog met België.", en: "A war with Belgium.", ur: "بیلجیم کے ساتھ جنگ۔" }
      ],
      explain: {
        nl: "In de nacht van 31 januari op 1 februari 1953 braken dijken door tijdens een zware storm. Grote delen van Zeeland en Zuid-Holland liepen onder water. Meer dan 1800 mensen stierven. Daarna werden de Deltawerken gebouwd.",
        en: "On the night of 31 January to 1 February 1953, dikes broke during a heavy storm. Large parts of Zeeland and South Holland flooded. More than 1,800 people died. After that, the Delta Works were built.",
        ur: "31 جنوری اور 1 فروری 1953 کی رات تیز طوفان میں بند ٹوٹ گئے۔ زی لینڈ اور جنوبی ہالینڈ کے بڑے حصے پانی میں ڈوب گئے۔ 1800 سے زیادہ لوگ ہلاک ہوئے۔ اس کے بعد ڈیلٹا ورکس بنائے گئے۔"
      }
    },
    {
      id: "knm-historie-11",
      theme: "historie",
      q: "Willem van Oranje is belangrijk in de Nederlandse geschiedenis. Waarom?",
      en: "William of Orange (Willem van Oranje) is important in Dutch history. Why?",
      ur: "ولیم آف اورنج (Willem van Oranje) ڈچ تاریخ میں اہم کیوں ہیں؟",
      options: [
        { nl: "Hij leidde de opstand tegen Spanje in de Tachtigjarige Oorlog.", en: "He led the revolt against Spain in the Eighty Years' War.", ur: "انہوں نے اسّی سالہ جنگ میں سپین کے خلاف بغاوت کی قیادت کی۔", correct: true },
        { nl: "Hij was de eerste koning van Nederland in 1945.", en: "He was the first king of the Netherlands in 1945.", ur: "وہ 1945 میں نیدرلینڈز کے پہلے بادشاہ تھے۔" },
        { nl: "Hij ontdekte Amerika.", en: "He discovered America.", ur: "انہوں نے امریکہ دریافت کیا۔" },
        { nl: "Hij bouwde de Afsluitdijk.", en: "He built the Afsluitdijk.", ur: "انہوں نے Afsluitdijk بنایا۔" }
      ],
      explain: {
        nl: "Willem van Oranje leidde in de zestiende eeuw het verzet tegen de Spaanse koning. Uit die strijd ontstond de Republiek der Zeven Verenigde Nederlanden. Nederland is sinds 1815 een koninkrijk.",
        en: "In the sixteenth century Willem van Oranje led the resistance against the Spanish king. That struggle led to the Republic of the Seven United Netherlands. The Netherlands has been a kingdom since 1815.",
        ur: "سولہویں صدی میں ولیم آف اورنج نے ہسپانوی بادشاہ کے خلاف مزاحمت کی قیادت کی۔ اسی جدوجہد سے جمہوریہ سات متحدہ نیدرلینڈز قائم ہوا۔ نیدرلینڈز 1815 سے بادشاہت ہے۔"
      }
    },
    {
      id: "knm-historie-12",
      theme: "historie",
      q: "Wie is de koning van Nederland?",
      en: "Who is the king of the Netherlands?",
      ur: "نیدرلینڈز کا بادشاہ کون ہے؟",
      options: [
        { nl: "Koning Willem-Alexander.", en: "King Willem-Alexander.", ur: "بادشاہ ولیم الیگزینڈر۔", correct: true },
        { nl: "Koning Willem I.", en: "King William I.", ur: "بادشاہ ولیم اول۔" },
        { nl: "Koningin Beatrix.", en: "Queen Beatrix.", ur: "ملکہ بیٹرکس۔" },
        { nl: "Koningin Juliana.", en: "Queen Juliana.", ur: "ملکہ جولیانا۔" }
      ],
      explain: {
        nl: "Willem-Alexander is sinds 2013 koning van Nederland. Zijn vrouw is koningin Máxima. Op 27 april vieren we Koningsdag, de verjaardag van de koning.",
        en: "Willem-Alexander has been king of the Netherlands since 2013. His wife is Queen Máxima. On 27 April we celebrate King's Day, the king's birthday.",
        ur: "ولیم الیگزینڈر 2013 سے نیدرلینڈز کے بادشاہ ہیں۔ ان کی اہلیہ ملکہ میگزیما ہیں۔ 27 اپریل کو کنگز ڈے، بادشاہ کی سالگرہ منائی جاتی ہے۔"
      }
    },
    // ---------- instanties: authorities & services ----------
    {
      id: "knm-instanties-1",
      theme: "instanties",
      q: "Waarvoor gebruik je DigiD?",
      en: "What do you use DigiD for?",
      ur: "آپ DigiD کس لیے استعمال کرتے ہیں؟",
      options: [
        { nl: "Om veilig in te loggen bij de overheid, bijvoorbeeld bij de Belastingdienst of de gemeente.", en: "To log in safely to government websites, for example the tax administration or the municipality.", ur: "حکومتی ویب سائٹس پر محفوظ لاگ اِن کے لیے، مثلاً ٹیکس محکمہ یا میونسپلٹی۔", correct: true },
        { nl: "Om boodschappen mee te betalen in de supermarkt.", en: "To pay for groceries in the supermarket.", ur: "سپر مارکیٹ میں سودا سلف ادا کرنے کے لیے۔" },
        { nl: "Om de deur van je huis mee open te maken.", en: "To open the door of your house.", ur: "گھر کا دروازہ کھولنے کے لیے۔" },
        { nl: "Om mee in te checken in de trein.", en: "To check in on the train.", ur: "ٹرین میں چیک اِن کرنے کے لیے۔" }
      ],
      explain: {
        nl: "Met DigiD log je veilig in bij websites van de overheid, zoals de Belastingdienst, de gemeente en Mijn Inburgering.",
        en: "With DigiD you log in safely to government websites, such as the Belastingdienst, your municipality and Mijn Inburgering.",
        ur: "DigiD سے آپ حکومتی ویب سائٹس پر محفوظ لاگ اِن ہوتے ہیں، جیسے Belastingdienst، میونسپلٹی اور Mijn Inburgering۔"
      }
    },
    {
      id: "knm-instanties-2",
      theme: "instanties",
      q: "Wat is een BSN?",
      en: "What is a BSN?",
      ur: "BSN کیا ہے؟",
      options: [
        { nl: "Je burgerservicenummer: een persoonlijk nummer dat de overheid gebruikt.", en: "Your citizen service number: a personal number used by the government.", ur: "آپ کا شہری خدماتی نمبر: ایک ذاتی نمبر جو حکومت استعمال کرتی ہے۔", correct: true },
        { nl: "Het nummer van je bankrekening.", en: "Your bank account number.", ur: "آپ کے بینک اکاؤنٹ کا نمبر۔" },
        { nl: "Het huisnummer van je woning.", en: "The house number of your home.", ur: "آپ کے گھر کا مکان نمبر۔" },
        { nl: "Het nummer van je zorgverzekering.", en: "Your health insurance number.", ur: "آپ کی صحت بیمہ کا نمبر۔" }
      ],
      explain: {
        nl: "Je BSN (burgerservicenummer) staat op je paspoort of ID-kaart. De overheid gebruikt het om jou te herkennen, bijvoorbeeld bij de huisarts, de Belastingdienst en je werkgever.",
        en: "Your BSN (burgerservicenummer) is on your passport or ID card. The government uses it to identify you, for example at the GP, the Belastingdienst and your employer.",
        ur: "آپ کا BSN (burgerservicenummer) پاسپورٹ یا شناختی کارڈ پر لکھا ہوتا ہے۔ حکومت اس سے آپ کی شناخت کرتی ہے، مثلاً ڈاکٹر، Belastingdienst اور آجر کے پاس۔"
      }
    },
    {
      id: "knm-instanties-3",
      theme: "instanties",
      q: "Je verhuist naar een nieuw adres. Waar schrijf je je in?",
      en: "You are moving to a new address. Where do you register?",
      ur: "آپ نئے پتے پر منتقل ہو رہے ہیں۔ آپ اپنا اندراج کہاں کرواتے ہیں؟",
      options: [
        { nl: "Bij de gemeente", en: "At the municipality", ur: "میونسپلٹی میں", correct: true },
        { nl: "Bij de politie", en: "At the police", ur: "پولیس میں" },
        { nl: "Bij het UWV", en: "At the UWV", ur: "UWV میں" },
        { nl: "Bij de Belastingdienst", en: "At the tax administration", ur: "ٹیکس محکمے میں" }
      ],
      explain: {
        nl: "Als je verhuist, schrijf je je in bij de gemeente. Bij de gemeente regel je ook zaken zoals een paspoort, een rijbewijs of een vergunning.",
        en: "When you move, you register with the municipality (gemeente). You also arrange things like a passport, a driving licence or a permit at the municipality.",
        ur: "منتقلی پر آپ میونسپلٹی (gemeente) میں اندراج کرواتے ہیں۔ میونسپلٹی سے آپ پاسپورٹ، ڈرائیونگ لائسنس یا اجازت نامہ جیسی چیزیں بھی حاصل کرتے ہیں۔"
      }
    },
    {
      id: "knm-instanties-4",
      theme: "instanties",
      q: "Je fiets is gestolen. Waar kun je aangifte doen?",
      en: "Your bicycle has been stolen. Where can you report the theft?",
      ur: "آپ کی سائیکل چوری ہو گئی ہے۔ آپ کہاں رپورٹ (aangifte) درج کروا سکتے ہیں؟",
      options: [
        { nl: "Bij de politie", en: "At the police", ur: "پولیس میں", correct: true },
        { nl: "Bij de gemeente", en: "At the municipality", ur: "میونسپلٹی میں" },
        { nl: "Bij het UWV", en: "At the UWV", ur: "UWV میں" },
        { nl: "Bij de woningcorporatie", en: "At the housing corporation", ur: "ہاؤسنگ کارپوریشن میں" }
      ],
      explain: {
        nl: "Voor diefstal of andere misdrijven doe je aangifte bij de politie. Bij spoed of gevaar bel je 112. Voor een niet-dringende vraag bel je 0900-8844.",
        en: "To report theft or another crime, go to the police. In an emergency or danger, call 112. For a non-urgent question, call 0900-8844.",
        ur: "چوری یا دیگر جرائم کی رپورٹ پولیس میں درج کرواتے ہیں۔ ہنگامی صورت یا خطرے میں 112 پر کال کریں۔ غیر ہنگامی سوال کے لیے 0900-8844 پر کال کریں۔"
      }
    },
    {
      id: "knm-instanties-5",
      theme: "instanties",
      q: "Je paspoort is verlopen. Waar vraag je een nieuw paspoort aan?",
      en: "Your passport has expired. Where do you apply for a new passport?",
      ur: "آپ کے پاسپورٹ کی مدت ختم ہو گئی ہے۔ نیا پاسپورٹ آپ کہاں سے بنواتے ہیں؟",
      options: [
        { nl: "Bij de gemeente.", en: "At the municipality.", ur: "میونسپلٹی میں۔", correct: true },
        { nl: "Bij de politie.", en: "At the police.", ur: "پولیس میں۔" },
        { nl: "Bij het UWV.", en: "At the UWV.", ur: "UWV میں۔" },
        { nl: "Bij de Belastingdienst.", en: "At the tax administration.", ur: "ٹیکس محکمے میں۔" }
      ],
      explain: {
        nl: "Een paspoort of identiteitskaart vraag je aan bij de gemeente waar je woont. Je maakt een afspraak en neemt een pasfoto en je oude document mee.",
        en: "You apply for a passport or identity card at the municipality where you live. You make an appointment and bring a passport photo and your old document.",
        ur: "پاسپورٹ یا شناختی کارڈ اسی میونسپلٹی سے بنواتے ہیں جہاں آپ رہتے ہیں۔ وقت لے کر جائیں اور پاسپورٹ سائز تصویر اور پرانا دستاویز ساتھ لے جائیں۔"
      }
    },
    {
      id: "knm-instanties-6",
      theme: "instanties",
      q: "Je werkt en betaalt belasting. Welke instantie int de belastingen in Nederland?",
      en: "You work and pay tax. Which organisation collects taxes in the Netherlands?",
      ur: "آپ کام کرتے ہیں اور ٹیکس ادا کرتے ہیں۔ نیدرلینڈز میں ٹیکس کون سا ادارہ وصول کرتا ہے؟",
      options: [
        { nl: "De Belastingdienst.", en: "The tax administration (Belastingdienst).", ur: "ٹیکس کا محکمہ (Belastingdienst)۔", correct: true },
        { nl: "Het UWV.", en: "The UWV.", ur: "UWV۔" },
        { nl: "De GGD.", en: "The GGD (public health service).", ur: "GGD (عوامی صحت کا ادارہ)۔" },
        { nl: "De woningcorporatie.", en: "The housing corporation.", ur: "ہاؤسنگ کارپوریشن۔" }
      ],
      explain: {
        nl: "De Belastingdienst int belastingen en premies en betaalt toeslagen uit. Je doet meestal elk jaar belastingaangifte. Daarbij kun je hulp krijgen of gebruikmaken van DigiD.",
        en: "The Belastingdienst collects taxes and contributions and pays out benefits (toeslagen). You usually file a tax return every year. You can get help with it or use DigiD.",
        ur: "Belastingdienst ٹیکس اور کٹوتیاں وصول کرتا ہے اور toeslagen ادا کرتا ہے۔ عموماً ہر سال ٹیکس گوشوارہ جمع کرنا ہوتا ہے۔ اس میں مدد مل سکتی ہے یا DigiD استعمال کیا جا سکتا ہے۔"
      }
    },
    {
      id: "knm-instanties-7",
      theme: "instanties",
      q: "Wat is een toeslag van de Belastingdienst?",
      en: "What is a toeslag (benefit) from the tax administration?",
      ur: "ٹیکس محکمے کی طرف سے toeslag کیا ہوتی ہے؟",
      options: [
        { nl: "Geld dat je van de overheid krijgt om extra kosten te betalen, bijvoorbeeld voor huur of kinderen.", en: "Money you receive from the government to help pay extra costs, for example for rent or children.", ur: "وہ رقم جو حکومت آپ کو اضافی اخراجات، مثلاً کرایہ یا بچوں کے لیے دیتی ہے۔", correct: true },
        { nl: "Een boete die je moet betalen als je te laat bent.", en: "A fine you must pay if you are late.", ur: "جرمانہ جو دیر ہونے پر ادا کرنا پڑتا ہے۔" },
        { nl: "Een lening die je bij de bank afsluit.", en: "A loan you take from the bank.", ur: "قرض جو آپ بینک سے لیتے ہیں۔" },
        { nl: "Het salaris dat je van je werkgever krijgt.", en: "The salary you receive from your employer.", ur: "تنخواہ جو آپ کو آجر سے ملتی ہے۔" }
      ],
      explain: {
        nl: "Toeslagen zijn financiële bijdragen van de overheid, zoals huurtoeslag, zorgtoeslag en kinderopvangtoeslag. Je vraagt ze aan bij de Belastingdienst (Toeslagen). Klopt je inkomen niet meer, geef het dan door.",
        en: "Toeslagen are financial contributions from the government, such as rent benefit, healthcare benefit and childcare benefit. You apply for them at the Belastingdienst (Toeslagen). If your income changes, report it.",
        ur: "toeslagen حکومت کی مالی امداد ہیں، جیسے کرایہ بھتہ، صحت کا بھتہ اور بچوں کی دیکھ بھال کا بھتہ۔ ان کی درخواست Belastingdienst (Toeslagen) میں دی جاتی ہے۔ آمدنی بدلے تو اطلاع دیں۔"
      }
    },
    {
      id: "knm-instanties-8",
      theme: "instanties",
      q: "Je hebt een juridisch probleem en je hebt weinig geld. Waar kun je gratis advies krijgen?",
      en: "You have a legal problem and little money. Where can you get free advice?",
      ur: "آپ کو ایک قانونی مسئلہ ہے اور آپ کے پاس پیسے کم ہیں۔ مفت مشورہ آپ کہاں سے لے سکتے ہیں؟",
      options: [
        { nl: "Bij het Juridisch Loket.", en: "At the Juridisch Loket (legal advice centre).", ur: "Juridisch Loket (قانونی مشورے کا مرکز) میں۔", correct: true },
        { nl: "Bij de bakker.", en: "At the bakery.", ur: "بیکری میں۔" },
        { nl: "Bij het UWV.", en: "At the UWV.", ur: "UWV میں۔" },
        { nl: "Bij de bibliotheek.", en: "At the library.", ur: "لائبریری میں۔" }
      ],
      explain: {
        nl: "Het Juridisch Loket geeft gratis juridisch advies aan mensen met een laag inkomen. Je kunt er terecht met vragen over bijvoorbeeld huur, werk of een conflict.",
        en: "The Juridisch Loket gives free legal advice to people with a low income. You can go there with questions about, for example, rent, work or a conflict.",
        ur: "Juridisch Loket کم آمدنی والے لوگوں کو مفت قانونی مشورہ دیتا ہے۔ آپ کرایہ، کام یا کسی تنازعے جیسے معاملات میں وہاں جا سکتے ہیں۔"
      }
    },
    {
      id: "knm-instanties-9",
      theme: "instanties",
      q: "Je bent slachtoffer geworden van een misdrijf. Waar kun je hulp en steun krijgen?",
      en: "You have become the victim of a crime. Where can you get help and support?",
      ur: "آپ کسی جرم کا شکار ہوئے ہیں۔ آپ کو مدد اور سہارا کہاں سے مل سکتا ہے؟",
      options: [
        { nl: "Bij Slachtofferhulp Nederland.", en: "At Victim Support Netherlands (Slachtofferhulp Nederland).", ur: "Slachtofferhulp Nederland (متاثرین کی مدد) میں۔", correct: true },
        { nl: "Bij de Kamer van Koophandel.", en: "At the Chamber of Commerce.", ur: "چیمبر آف کامرس میں۔" },
        { nl: "Bij het consultatiebureau.", en: "At the child health clinic.", ur: "بچوں کے صحت مرکز میں۔" },
        { nl: "Bij DUO.", en: "At DUO.", ur: "DUO میں۔" }
      ],
      explain: {
        nl: "Slachtofferhulp Nederland helpt slachtoffers en getuigen van een misdrijf of ongeluk. Je kunt er terecht voor emotionele steun, praktische hulp en uitleg over het proces.",
        en: "Slachtofferhulp Nederland helps victims and witnesses of a crime or accident. You can go there for emotional support, practical help and information about the legal process.",
        ur: "Slachtofferhulp Nederland جرم یا حادثے کے متاثرین اور گواہوں کی مدد کرتا ہے۔ آپ وہاں جذباتی سہارا، عملی مدد اور قانونی کارروائی کی معلومات کے لیے جا سکتے ہیں۔"
      }
    },
    {
      id: "knm-instanties-10",
      theme: "instanties",
      q: "Je ziet rook en brand in een gebouw. Welke hulpdienst komt er?",
      en: "You see smoke and fire in a building. Which emergency service comes?",
      ur: "آپ کسی عمارت میں دھواں اور آگ دیکھتے ہیں۔ کون سی ہنگامی خدمت آتی ہے؟",
      options: [
        { nl: "De brandweer.", en: "The fire brigade.", ur: "فائر بریگیڈ۔", correct: true },
        { nl: "De gemeente.", en: "The municipality.", ur: "میونسپلٹی۔" },
        { nl: "Het UWV.", en: "The UWV.", ur: "UWV۔" },
        { nl: "De apotheek.", en: "The pharmacy.", ur: "فارمسی۔" }
      ],
      explain: {
        nl: "Bij brand bel je 112. De brandweer komt dan om te blussen en mensen te redden. De politie en de ambulance werken samen met de brandweer bij ongelukken.",
        en: "In case of fire, call 112. The fire brigade comes to put out the fire and rescue people. The police and ambulance work together with the fire brigade at accidents.",
        ur: "آگ لگنے پر 112 پر فون کریں۔ فائر بریگیڈ آگ بجھانے اور لوگوں کو بچانے آتی ہے۔ حادثات میں پولیس اور ایمبولینس فائر بریگیڈ کے ساتھ مل کر کام کرتی ہیں۔"
      }
    },
    {
      id: "knm-instanties-11",
      theme: "instanties",
      q: "Wat kun je bij de gemeente regelen?",
      en: "What can you arrange at the municipality?",
      ur: "میونسپلٹی میں آپ کیا کیا کام کروا سکتے ہیں؟",
      options: [
        { nl: "Je paspoort, je rijbewijs en je verhuizing.", en: "Your passport, your driving licence and your move.", ur: "پاسپورٹ، ڈرائیونگ لائسنس اور پتہ تبدیل کرنا۔", correct: true },
        { nl: "Je zorgverzekering afsluiten.", en: "Taking out health insurance.", ur: "صحت کا بیمہ لینا۔" },
        { nl: "Je belastingaangifte voor je bedrijf.", en: "Your business tax return.", ur: "کاروبار کا ٹیکس گوشوارہ۔" },
        { nl: "Je inschrijving aan de universiteit.", en: "Your university registration.", ur: "یونیورسٹی میں داخلہ۔" }
      ],
      explain: {
        nl: "De gemeente regelt veel praktische zaken, zoals paspoorten, rijbewijzen, geboorteaangifte en verhuizingen. Ook voor hulp bij werk, inkomen of zorg kun je bij de gemeente terecht.",
        en: "The municipality handles many practical matters, such as passports, driving licences, birth registration and moves. You can also go to the municipality for help with work, income or care.",
        ur: "میونسپلٹی بہت سے عملی کام دیکھتی ہے، جیسے پاسپورٹ، ڈرائیونگ لائسنس، پیدائش کا اندراج اور پتہ تبدیلی۔ کام، آمدنی یا دیکھ بھال میں مدد کے لیے بھی میونسپلٹی سے رجوع کیا جا سکتا ہے۔"
      }
    },
    {
      id: "knm-instanties-12",
      theme: "instanties",
      q: "Je wilt Nederlander worden door naturalisatie. Bij welke instantie vraag je dat aan?",
      en: "You want to become a Dutch citizen through naturalisation. Which organisation do you apply to?",
      ur: "آپ نیچرلائزیشن کے ذریعے ڈچ شہری بننا چاہتے ہیں۔ آپ کس ادارے میں درخواست دیتے ہیں؟",
      options: [
        { nl: "Bij de IND.", en: "At the IND (Immigration and Naturalisation Service).", ur: "IND (امیگریشن اینڈ نیچرلائزیشن سروس) میں۔", correct: true },
        { nl: "Bij de gemeente.", en: "At the municipality.", ur: "میونسپلٹی میں۔" },
        { nl: "Bij DUO.", en: "At DUO.", ur: "DUO میں۔" },
        { nl: "Bij het UWV.", en: "At the UWV.", ur: "UWV میں۔" }
      ],
      explain: {
        nl: "De IND beslist over naturalisatie en verblijfsvergunningen. Je vraagt naturalisatie aan bij de IND. Als het wordt goedgekeurd, krijg je de naturalisatieceremonie bij de gemeente.",
        en: "The IND decides on naturalisation and residence permits. You apply for naturalisation at the IND. If it is approved, you have the naturalisation ceremony at the municipality.",
        ur: "IND نیچرلائزیشن اور رہائشی اجازت ناموں کا فیصلہ کرتا ہے۔ نیچرلائزیشن کی درخواست IND میں دی جاتی ہے۔ منظوری کے بعد میونسپلٹی میں تقریب ہوتی ہے۔"
      }
    },
    // ---------- staat: government & rule of law ----------
    {
      id: "knm-staat-1",
      theme: "staat",
      q: "Vanaf welke leeftijd mag je in Nederland stemmen voor de Tweede Kamer?",
      en: "From what age may you vote for the House of Representatives (Tweede Kamer) in the Netherlands?",
      ur: "نیدرلینڈز میں آپ کس عمر سے ایوانِ نمائندگان (Tweede Kamer) کے انتخابات میں ووٹ دے سکتے ہیں؟",
      options: [
        { nl: "Vanaf 18 jaar", en: "From 18 years", ur: "18 سال سے", correct: true },
        { nl: "Vanaf 16 jaar", en: "From 16 years", ur: "16 سال سے" },
        { nl: "Vanaf 21 jaar", en: "From 21 years", ur: "21 سال سے" },
        { nl: "Vanaf 25 jaar", en: "From 25 years", ur: "25 سال سے" }
      ],
      explain: {
        nl: "In Nederland mag je vanaf je 18e stemmen. Je krijgt dan een stempas voor de verkiezingen. De Tweede Kamer wordt in principe elke vier jaar gekozen.",
        en: "In the Netherlands you may vote from the age of 18. You then receive a voting pass (stempas) for the elections. The Tweede Kamer is in principle elected every four years.",
        ur: "نیدرلینڈز میں آپ 18 سال کی عمر سے ووٹ دے سکتے ہیں۔ پھر آپ کو انتخابات کے لیے ووٹنگ پاس (stempas) ملتا ہے۔ ایوانِ نمائندگان کا انتخاب اصولی طور پر ہر چار سال بعد ہوتا ہے۔"
      }
    },
    {
      id: "knm-staat-2",
      theme: "staat",
      q: "Wat is een taak van de Tweede Kamer?",
      en: "What is a task of the House of Representatives (Tweede Kamer)?",
      ur: "ایوانِ نمائندگان (Tweede Kamer) کا ایک کام کیا ہے؟",
      options: [
        { nl: "Wetten maken en de regering controleren.", en: "Making laws and scrutinising the government.", ur: "قانون بنانا اور حکومت کی نگرانی کرنا۔", correct: true },
        { nl: "Paspoorten uitgeven aan inwoners.", en: "Issuing passports to residents.", ur: "رہائشیوں کو پاسپورٹ جاری کرنا۔" },
        { nl: "Beslissen over de prijs van brood.", en: "Deciding the price of bread.", ur: "روٹی کی قیمت کا فیصلہ کرنا۔" },
        { nl: "Huizen verhuren aan gezinnen.", en: "Renting out houses to families.", ur: "خاندانوں کو گھر کرائے پر دینا۔" }
      ],
      explain: {
        nl: "Nederland is een parlementaire democratie. Het parlement bestaat uit de Eerste en Tweede Kamer. De Tweede Kamer maakt samen met de regering wetten en controleert de regering.",
        en: "The Netherlands is a parliamentary democracy. Parliament consists of the Senate (Eerste Kamer) and the House of Representatives (Tweede Kamer). The Tweede Kamer makes laws together with the government and scrutinises the government.",
        ur: "نیدرلینڈز ایک پارلیمانی جمہوریت ہے۔ پارلیمنٹ ایوانِ اول (Eerste Kamer) اور ایوانِ دوم (Tweede Kamer) پر مشتمل ہے۔ ایوانِ دوم حکومت کے ساتھ مل کر قانون بناتا ہے اور حکومت کی نگرانی کرتا ہے۔"
      }
    },
    {
      id: "knm-staat-3",
      theme: "staat",
      q: "Wat is een voorbeeld van een grondrecht?",
      en: "What is an example of a fundamental right (grondrecht)?",
      ur: "بنیادی حق (grondrecht) کی ایک مثال کیا ہے؟",
      options: [
        { nl: "Vrijheid van meningsuiting", en: "Freedom of speech", ur: "آزادیٔ اظہارِ رائے", correct: true },
        { nl: "Het recht om je huur niet te betalen", en: "The right not to pay your rent", ur: "کرایہ نہ دینے کا حق" },
        { nl: "Het recht om altijd te laat te komen", en: "The right to always be late", ur: "ہمیشہ دیر سے آنے کا حق" },
        { nl: "Het recht om zonder rijbewijs te rijden", en: "The right to drive without a licence", ur: "بغیر لائسنس گاڑی چلانے کا حق" }
      ],
      explain: {
        nl: "Grondrechten zijn belangrijke rechten voor iedereen in Nederland. Bijvoorbeeld vrijheid van meningsuiting, vrijheid van godsdienst en het recht op bescherming van je privacy.",
        en: "Fundamental rights are important rights for everyone in the Netherlands. For example freedom of speech, freedom of religion and the right to protection of your privacy.",
        ur: "بنیادی حقوق نیدرلینڈز میں ہر شخص کے اہم حقوق ہیں۔ مثلاً آزادیٔ اظہارِ رائے، مذہب کی آزادی اور نجی زندگی کے تحفظ کا حق۔"
      }
    },
    {
      id: "knm-staat-4",
      theme: "staat",
      q: "Nederland is een rechtsstaat met een scheiding der machten. Wie hoort bij de rechterlijke macht?",
      en: "The Netherlands is a constitutional state with a separation of powers. Who is part of the judiciary (rechterlijke macht)?",
      ur: "نیدرلینڈز ایک قانون کی حکمرانی والا ملک ہے جہاں اختیارات تقسیم ہیں۔ عدلیہ (rechterlijke macht) میں کون شامل ہے؟",
      options: [
        { nl: "De rechters die beslissen in rechtszaken.", en: "The judges who decide in court cases.", ur: "وہ جج جو مقدمات میں فیصلہ کرتے ہیں۔", correct: true },
        { nl: "De leden van de Tweede Kamer.", en: "The members of the Tweede Kamer.", ur: "ایوانِ نمائندگان کے ارکان۔" },
        { nl: "De burgemeesters van de gemeenten.", en: "The mayors of the municipalities.", ur: "میونسپلٹیوں کے میئر۔" },
        { nl: "De ministers van de regering.", en: "The ministers of the government.", ur: "حکومت کے وزراء۔" }
      ],
      explain: {
        nl: "De rechterlijke macht bestaat uit rechters en het Openbaar Ministerie. De regering en het parlement maken de wetten, de regering voert ze uit en de rechters beslissen of mensen zich aan de wet houden.",
        en: "The judiciary consists of judges and the Public Prosecution Service. The government and parliament make the laws, the government carries them out, and judges decide whether people obey the law.",
        ur: "عدلیہ ججوں اور پبلک پراسیکیوشن سروس پر مشتمل ہے۔ حکومت اور پارلیمنٹ قانون بناتے ہیں، حکومت ان پر عمل درآمد کراتی ہے اور جج فیصلہ کرتے ہیں کہ لوگ قانون کی پاسداری کر رہے ہیں یا نہیں۔"
      }
    },
    {
      id: "knm-staat-5",
      theme: "staat",
      q: "Hoe vaak zijn er in Nederland verkiezingen voor de Tweede Kamer?",
      en: "How often are there elections for the House of Representatives (Tweede Kamer) in the Netherlands?",
      ur: "نیدرلینڈز میں ایوانِ نمائندگان (Tweede Kamer) کے انتخابات کتنے عرصے بعد ہوتے ہیں؟",
      options: [
        { nl: "Elke vier jaar, of eerder als het kabinet valt.", en: "Every four years, or earlier if the government falls.", ur: "ہر چار سال بعد، یا جلد اگر حکومت گر جائے۔", correct: true },
        { nl: "Elke maand.", en: "Every month.", ur: "ہر ماہ۔" },
        { nl: "Elke tien jaar.", en: "Every ten years.", ur: "ہر دس سال۔" },
        { nl: "Nooit.", en: "Never.", ur: "کبھی نہیں۔" }
      ],
      explain: {
        nl: "In Nederland zijn er meestal elke vier jaar verkiezingen voor de Tweede Kamer. Als een kabinet voortijdig valt, kunnen er eerder verkiezingen zijn. Iedereen van 18 jaar en ouder met de Nederlandse nationaliteit mag stemmen.",
        en: "In the Netherlands there are usually elections for the House of Representatives every four years. If a government falls early, elections can be held sooner. Everyone aged 18 and over with Dutch nationality may vote.",
        ur: "نیدرلینڈز میں عموماً ہر چار سال بعد ایوانِ زیریں کے انتخابات ہوتے ہیں۔ حکومت وقت سے پہلے گر جائے تو انتخابات جلدی بھی ہو سکتے ہیں۔ 18 سال یا زیادہ عمر کے تمام ڈچ شہری ووٹ ڈال سکتے ہیں۔"
      }
    },
    {
      id: "knm-staat-6",
      theme: "staat",
      q: "Je woont in een gemeente en je mag stemmen voor de gemeenteraad. Wie kies je dan?",
      en: "You live in a municipality and you may vote for the municipal council. Who do you elect?",
      ur: "آپ کسی میونسپلٹی میں رہتے ہیں اور بلدیاتی کونسل کے انتخاب میں ووٹ ڈال سکتے ہیں۔ آپ کسے منتخب کرتے ہیں؟",
      options: [
        { nl: "De leden van de gemeenteraad.", en: "The members of the municipal council.", ur: "بلدیاتی کونسل (gemeenteraad) کے ارکان۔", correct: true },
        { nl: "De minister-president.", en: "The prime minister.", ur: "وزیرِ اعظم۔" },
        { nl: "De leden van de Eerste Kamer.", en: "The members of the Senate.", ur: "سینیٹ (Eerste Kamer) کے ارکان۔" },
        { nl: "De rechters.", en: "The judges.", ur: "جج۔" }
      ],
      explain: {
        nl: "Met de gemeenteraadsverkiezingen kies je de leden van de gemeenteraad van je gemeente. De gemeenteraad controleert het college van burgemeester en wethouders en maakt plannen voor de stad of het dorp.",
        en: "In the municipal elections you choose the members of your municipality's council. The council checks the board of mayor and aldermen and makes plans for the town or village.",
        ur: "بلدیاتی انتخابات میں آپ اپنی میونسپلٹی کی کونسل کے ارکان چنتے ہیں۔ کونسل میئر اور ایلڈرمین کے بورڈ کی نگرانی کرتی ہے اور شہر یا گاؤں کے منصوبے بناتی ہے۔"
      }
    },
    {
      id: "knm-staat-7",
      theme: "staat",
      q: "Wie maken samen de wetten in Nederland?",
      en: "Who make the laws together in the Netherlands?",
      ur: "نیدرلینڈز میں قوانین مل کر کون بناتا ہے؟",
      options: [
        { nl: "De regering en het parlement (Eerste en Tweede Kamer).", en: "The government and parliament (Senate and House of Representatives).", ur: "حکومت اور پارلیمنٹ (ایوانِ بالا اور ایوانِ زیریں)۔", correct: true },
        { nl: "Alleen de koning.", en: "Only the king.", ur: "صرف بادشاہ۔" },
        { nl: "Alleen de rechters.", en: "Only the judges.", ur: "صرف جج۔" },
        { nl: "Alleen de politie.", en: "Only the police.", ur: "صرف پولیس۔" }
      ],
      explain: {
        nl: "De regering maakt wetsvoorstellen en het parlement (Eerste en Tweede Kamer) bespreekt en keurt ze goed. Daarna ondertekent de koning de wet. De rechter controleert of mensen zich aan de wet houden.",
        en: "The government drafts bills and parliament (Senate and House of Representatives) debates and approves them. Then the king signs the law. The courts check that people obey the law.",
        ur: "حکومت قانون کے مسودے تیار کرتی ہے اور پارلیمنٹ (ایوانِ بالا و زیریں) بحث کر کے منظوری دیتی ہے۔ پھر بادشاہ دستخط کرتا ہے۔ عدالت دیکھتی ہے کہ لوگ قانون کی پابندی کرتے ہیں یا نہیں۔"
      }
    },
    {
      id: "knm-staat-8",
      theme: "staat",
      q: "Wat is de taak van de koning in Nederland?",
      en: "What is the role of the king in the Netherlands?",
      ur: "نیدرلینڈز میں بادشاہ کا کردار کیا ہے؟",
      options: [
        { nl: "Hij is het staatshoofd en ondertekent wetten, maar hij maakt ze niet zelf.", en: "He is the head of state and signs laws, but he does not make them himself.", ur: "وہ ریاست کا سربراہ ہے اور قوانین پر دستخط کرتا ہے، مگر خود قوانین نہیں بناتا۔", correct: true },
        { nl: "Hij maakt alle wetten alleen.", en: "He makes all laws alone.", ur: "وہ اکیلے تمام قوانین بناتا ہے۔" },
        { nl: "Hij kiest de regering.", en: "He chooses the government.", ur: "وہ حکومت چنتا ہے۔" },
        { nl: "Hij geeft bevelen aan het leger.", en: "He gives orders to the army.", ur: "وہ فوج کو حکم دیتا ہے۔" }
      ],
      explain: {
        nl: "Nederland is een constitutionele monarchie: de koning is staatshoofd, maar de regering en het parlement maken de wetten. De koning ondertekent wetten en vertegenwoordigt het land.",
        en: "The Netherlands is a constitutional monarchy: the king is head of state, but the government and parliament make the laws. The king signs laws and represents the country.",
        ur: "نیدرلینڈز آئینی بادشاہت ہے: بادشاہ ریاست کا سربراہ ہے، مگر قوانین حکومت اور پارلیمنٹ بناتے ہیں۔ بادشاہ قوانین پر دستخط کرتا ہے اور ملک کی نمائندگی کرتا ہے۔"
      }
    },
    {
      id: "knm-staat-9",
      theme: "staat",
      q: "Wat betekent het dat Nederland een democratie is?",
      en: "What does it mean that the Netherlands is a democracy?",
      ur: "نیدرلینڈز کے جمہوری ملک ہونے کا کیا مطلب ہے؟",
      options: [
        { nl: "Het volk kiest vertegenwoordigers die beslissingen nemen.", en: "The people elect representatives who make decisions.", ur: "عوام ایسے نمائندے چنتے ہیں جو فیصلے کرتے ہیں۔", correct: true },
        { nl: "De koning beslist alles alleen.", en: "The king decides everything alone.", ur: "بادشاہ سب کچھ اکیلا طے کرتا ہے۔" },
        { nl: "Alleen rijke mensen mogen iets zeggen.", en: "Only rich people are allowed to speak.", ur: "صرف امیر لوگ بول سکتے ہیں۔" },
        { nl: "Er zijn nooit verkiezingen.", en: "There are never elections.", ur: "کبھی انتخابات نہیں ہوتے۔" }
      ],
      explain: {
        nl: "In een democratie heeft het volk de macht. Mensen stemmen op vertegenwoordigers in de Tweede Kamer, de gemeenteraad en andere besturen. Iedereen mag meepraten en demonstreren.",
        en: "In a democracy the people hold the power. People vote for representatives in the House of Representatives, the municipal council and other boards. Everyone may have their say and demonstrate.",
        ur: "جمہوریت میں طاقت عوام کے پاس ہوتی ہے۔ لوگ ایوانِ زیریں، بلدیاتی کونسل اور دیگر اداروں میں نمائندوں کو ووٹ دیتے ہیں۔ ہر شخص اپنی رائے دے سکتا ہے اور مظاہرہ کر سکتا ہے۔"
      }
    },
    {
      id: "knm-staat-10",
      theme: "staat",
      q: "Wat is persvrijheid?",
      en: "What is freedom of the press (persvrijheid)?",
      ur: "پریس کی آزادی (persvrijheid) کیا ہے؟",
      options: [
        { nl: "Journalisten mogen vrij schrijven over nieuws en kritiek geven op de regering.", en: "Journalists may write freely about the news and criticise the government.", ur: "صحافی آزادی سے خبریں لکھ سکتے ہیں اور حکومت پر تنقید کر سکتے ہیں۔", correct: true },
        { nl: "De regering bepaalt wat de kranten schrijven.", en: "The government decides what newspapers write.", ur: "حکومت طے کرتی ہے کہ اخبارات کیا لکھیں۔" },
        { nl: "Journalisten mogen nooit kritiek geven.", en: "Journalists may never criticise.", ur: "صحافی کبھی تنقید نہیں کر سکتے۔" },
        { nl: "Alleen de koning mag in de krant.", en: "Only the king may appear in the newspaper.", ur: "اخبار میں صرف بادشاہ آ سکتا ہے۔" }
      ],
      explain: {
        nl: "Persvrijheid betekent dat journalisten zonder toestemming van de overheid nieuws mogen verzamelen en publiceren. Het is een belangrijk grondrecht in een democratie.",
        en: "Freedom of the press means that journalists may gather and publish news without permission from the government. It is an important fundamental right in a democracy.",
        ur: "پریس کی آزادی کا مطلب ہے کہ صحافی حکومت کی اجازت کے بغیر خبریں جمع اور شائع کر سکتے ہیں۔ یہ جمہوریت میں ایک اہم بنیادی حق ہے۔"
      }
    },
    {
      id: "knm-staat-11",
      theme: "staat",
      q: "Mag je in Nederland demonstreren?",
      en: "Are you allowed to demonstrate in the Netherlands?",
      ur: "کیا آپ نیدرلینڈز میں مظاہرہ کر سکتے ہیں؟",
      options: [
        { nl: "Ja, dat mag, maar je moet het meestal vooraf melden bij de gemeente.", en: "Yes, you may, but you usually have to notify the municipality in advance.", ur: "ہاں، جائز ہے، مگر عموماً پہلے میونسپلٹی کو اطلاع دینی ہوتی ہے۔", correct: true },
        { nl: "Nee, demonstreren is verboden.", en: "No, demonstrating is forbidden.", ur: "نہیں، مظاہرہ ممنوع ہے۔" },
        { nl: "Ja, je mag altijd alles kapotmaken.", en: "Yes, you may always destroy everything.", ur: "ہاں، آپ ہمیشہ سب کچھ توڑ سکتے ہیں۔" },
        { nl: "Alleen op het strand.", en: "Only on the beach.", ur: "صرف ساحل پر۔" }
      ],
      explain: {
        nl: "Demonstreren is een grondrecht: je mag vreedzaam laten zien wat je vindt. Een openbare demonstratie meld je meestal vooraf bij de gemeente. Geweld of het blokkeren van alles is niet toegestaan.",
        en: "Demonstrating is a fundamental right: you may peacefully show what you think. You usually notify the municipality of a public demonstration in advance. Violence or blocking everything is not allowed.",
        ur: "مظاہرہ ایک بنیادی حق ہے: آپ پرامن طریقے سے اپنی بات ظاہر کر سکتے ہیں۔ عوامی مظاہرے کی عموماً پہلے میونسپلٹی کو اطلاع دی جاتی ہے۔ تشدد یا سب کچھ بند کر دینا جائز نہیں۔"
      }
    },
    {
      id: "knm-staat-12",
      theme: "staat",
      q: "Waarom betalen mensen in Nederland belasting?",
      en: "Why do people pay tax in the Netherlands?",
      ur: "نیدرلینڈز میں لوگ ٹیکس کیوں ادا کرتے ہیں؟",
      options: [
        { nl: "Om openbare voorzieningen te betalen, zoals scholen, wegen en de zorg.", en: "To pay for public services such as schools, roads and healthcare.", ur: "عوامی سہولتوں جیسے اسکولوں، سڑکوں اور صحت کی دیکھ بھال کے لیے۔", correct: true },
        { nl: "Om de vakantie van de minister-president te betalen.", en: "To pay for the prime minister's holiday.", ur: "وزیرِ اعظم کی چھٹیوں کے لیے۔" },
        { nl: "Omdat de politie het vraagt.", en: "Because the police ask for it.", ur: "کیونکہ پولیس مانگتی ہے۔" },
        { nl: "Om de koning rijk te maken.", en: "To make the king rich.", ur: "بادشاہ کو امیر بنانے کے لیے۔" }
      ],
      explain: {
        nl: "Met belastinggeld betaalt de overheid scholen, ziekenhuizen, wegen, de politie en uitkeringen. Daarom betaalt bijna iedereen die werkt belasting.",
        en: "With tax money the government pays for schools, hospitals, roads, the police and benefits. That is why almost everyone who works pays tax.",
        ur: "ٹیکس کے پیسوں سے حکومت اسکول، ہسپتال، سڑکیں، پولیس اور امدادی رقوم ادا کرتی ہے۔ اسی لیے کام کرنے والا تقریباً ہر شخص ٹیکس دیتا ہے۔"
      }
    },
    // ---------- onderwijs: education & upbringing ----------
    {
      id: "knm-onderwijs-1",
      theme: "onderwijs",
      q: "Vanaf welke leeftijd begint in Nederland de leerplicht?",
      en: "From what age does compulsory education (leerplicht) start in the Netherlands?",
      ur: "نیدرلینڈز میں لازمی تعلیم (leerplicht) کس عمر سے شروع ہوتی ہے؟",
      options: [
        { nl: "Vanaf 5 jaar", en: "From 5 years", ur: "5 سال سے", correct: true },
        { nl: "Vanaf 4 jaar", en: "From 4 years", ur: "4 سال سے" },
        { nl: "Vanaf 3 jaar", en: "From 3 years", ur: "3 سال سے" },
        { nl: "Vanaf 7 jaar", en: "From 7 years", ur: "7 سال سے" }
      ],
      explain: {
        nl: "Kinderen gaan meestal vanaf 4 jaar naar de basisschool, maar de leerplicht begint officieel op 5 jaar. De leerplicht duurt tot 16 jaar; daarna geldt tot 18 jaar de kwalificatieplicht.",
        en: "Children usually start primary school at 4, but compulsory education officially begins at 5. It lasts until 16; after that, the qualification requirement applies until 18.",
        ur: "بچے عموماً 4 سال کی عمر میں پرائمری اسکول جاتے ہیں، مگر لازمی تعلیم سرکاری طور پر 5 سال سے شروع ہوتی ہے۔ یہ 16 سال تک رہتی ہے؛ اس کے بعد 18 سال تک kwalificatieplicht لاگو ہوتی ہے۔"
      }
    },
    {
      id: "knm-onderwijs-2",
      theme: "onderwijs",
      q: "Je kind gaat naar het voortgezet onderwijs. De school vraagt om een vrijwillige ouderbijdrage. Wat klopt?",
      en: "Your child goes to secondary school. The school asks for a voluntary parental contribution (ouderbijdrage). What is true?",
      ur: "آپ کا بچہ سیکنڈری اسکول جاتا ہے۔ اسکول رضاکارانہ والدینانی چندہ (ouderbijdrage) مانگتا ہے۔ درست بات کون سی ہے؟",
      options: [
        { nl: "De bijdrage is vrijwillig; als je niet betaalt, mag je kind gewoon meedoen.", en: "The contribution is voluntary; if you do not pay, your child can still take part.", ur: "یہ چندہ رضاکارانہ ہے؛ نہ دینے پر بھی آپ کا بچہ سرگرمیوں میں شریک رہ سکتا ہے۔", correct: true },
        { nl: "Je moet altijd betalen, anders wordt je kind weggestuurd.", en: "You must always pay, otherwise your child is sent away.", ur: "آپ کو ہمیشہ ادا کرنا ہوتا ہے، ورنہ بچے کو نکال دیا جاتا ہے۔" },
        { nl: "Alleen rijke ouders hoeven te betalen.", en: "Only rich parents have to pay.", ur: "صرف امیر والدین کو ادا کرنا ہوتا ہے۔" },
        { nl: "De bijdrage is verplicht en wordt door de overheid geïnd.", en: "The contribution is compulsory and collected by the government.", ur: "یہ چندہ لازمی ہے اور حکومت وصول کرتی ہے۔" }
      ],
      explain: {
        nl: "De ouderbijdrage is vrijwillig. Scholen mogen een kind niet uitsluiten van activiteiten als ouders niet betalen. Voor sommige schoolkosten kan de gemeente helpen.",
        en: "The parental contribution is voluntary. Schools may not exclude a child from activities if parents do not pay. The municipality can help with some school costs.",
        ur: "والدینانی چندہ رضاکارانہ ہے۔ والدین کے نہ دینے پر اسکول بچے کو سرگرمیوں سے محروم نہیں کر سکتا۔ کچھ اسکولی اخراجات میں میونسپلٹی مدد کر سکتی ہے۔"
      }
    },
    {
      id: "knm-onderwijs-3",
      theme: "onderwijs",
      q: "Je kind is 16 en gaat naar het mbo. Waar kun je studiefinanciering aanvragen?",
      en: "Your child is 16 and goes to mbo (vocational education). Where can you apply for student finance (studiefinanciering)?",
      ur: "آپ کا بچہ 16 سال کا ہے اور mbo (پیشہ ورانہ تعلیم) میں پڑھتا ہے۔ طالب علمی مالی امداد (studiefinanciering) آپ کہاں سے مانگ سکتے ہیں؟",
      options: [
        { nl: "Bij DUO", en: "At DUO (the education executive agency)", ur: "DUO میں", correct: true },
        { nl: "Bij het UWV", en: "At the UWV", ur: "UWV میں" },
        { nl: "Bij de woningcorporatie", en: "At the housing corporation", ur: "ہاؤسنگ کارپوریشن میں" },
        { nl: "Bij de politie", en: "At the police", ur: "پولیس میں" }
      ],
      explain: {
        nl: "DUO regelt studiefinanciering en leningen voor jongeren in het mbo en het hoger onderwijs. DUO regelt ook de aanmelding voor het inburgeringsexamen.",
        en: "DUO arranges student finance and loans for young people in mbo and higher education. DUO also handles registration for the inburgeringsexamen.",
        ur: "DUO mbo اور اعلیٰ تعلیم کے طلبہ کے لیے مالی امداد اور قرض کا انتظام کرتا ہے۔ DUO انضمام کے امتحان (inburgeringsexamen) کے اندراج کا بھی ذمہ دار ہے۔"
      }
    },
    {
      id: "knm-onderwijs-4",
      theme: "onderwijs",
      q: "In Nederland is het verboden om kinderen te slaan. Wat betekent dat?",
      en: "In the Netherlands it is forbidden to hit children. What does that mean?",
      ur: "نیدرلینڈز میں بچوں کو مارنا ممنوع ہے۔ اس کا کیا مطلب ہے؟",
      options: [
        { nl: "Ouders mogen hun kinderen niet slaan, ook niet als straf.", en: "Parents may not hit their children, not even as punishment.", ur: "والدین بچوں کو نہیں مار سکتے، سزا کے طور پر بھی نہیں۔", correct: true },
        { nl: "Ouders mogen kinderen alleen op hun hand slaan.", en: "Parents may only hit children on their hand.", ur: "والدین بچوں کو صرف ہاتھ پر مار سکتے ہیں۔" },
        { nl: "Alleen leraren mogen kinderen slaan.", en: "Only teachers may hit children.", ur: "صرف اساتذہ بچوں کو مار سکتے ہیں۔" },
        { nl: "Het is alleen verboden op school.", en: "It is only forbidden at school.", ur: "یہ صرف اسکول میں ممنوع ہے۔" }
      ],
      explain: {
        nl: "Kinderen in Nederland hebben recht op bescherming. Geweld in de opvoeding, waaronder slaan, is verboden. Heb je hulp nodig bij de opvoeding, dan kun je terecht bij de gemeente of het consultatiebureau.",
        en: "Children in the Netherlands have a right to protection. Violence in upbringing, including hitting, is forbidden. If you need help with parenting, you can go to the municipality or the child health clinic (consultatiebureau).",
        ur: "نیدرلینڈز میں بچوں کو تحفظ کا حق حاصل ہے۔ پرورش میں تشدد بشمول مارنا ممنوع ہے۔ پرورش میں مدد چاہیے تو میونسپلٹی یا consultatiebureau سے رجوع کریں۔"
      }
    },
    {
      id: "knm-onderwijs-5",
      theme: "onderwijs",
      q: "Vanaf welke leeftijd gaat een kind in Nederland meestal naar de basisschool?",
      en: "From what age do children in the Netherlands usually go to primary school?",
      ur: "نیدرلینڈز میں بچے عموماً کس عمر سے پرائمری اسکول جاتے ہیں؟",
      options: [
        { nl: "Vanaf 4 jaar.", en: "From 4 years old.", ur: "4 سال کی عمر سے۔", correct: true },
        { nl: "Vanaf 2 jaar.", en: "From 2 years old.", ur: "2 سال کی عمر سے۔" },
        { nl: "Vanaf 7 jaar.", en: "From 7 years old.", ur: "7 سال کی عمر سے۔" },
        { nl: "Vanaf 12 jaar.", en: "From 12 years old.", ur: "12 سال کی عمر سے۔" }
      ],
      explain: {
        nl: "Kinderen mogen vanaf hun vierde verjaardag naar de basisschool. De leerplicht begint op 5 jaar. De basisschool duurt meestal acht jaar, tot het kind 12 is.",
        en: "Children may start primary school from their fourth birthday. Compulsory education starts at age 5. Primary school usually lasts eight years, until the child is 12.",
        ur: "بچے چوتھی سالگرہ سے پرائمری اسکول جا سکتے ہیں۔ لازمی تعلیم 5 سال کی عمر سے شروع ہوتی ہے۔ پرائمری اسکول عموماً آٹھ سال چلتا ہے، یعنی 12 سال کی عمر تک۔"
      }
    },
    {
      id: "knm-onderwijs-6",
      theme: "onderwijs",
      q: "Na de basisschool gaan kinderen naar het voortgezet onderwijs. Welke niveaus zijn er?",
      en: "After primary school, children go to secondary education. Which levels are there?",
      ur: "پرائمری اسکول کے بعد بچے سیکنڈری تعلیم میں جاتے ہیں۔ اس کی کون سی سطحیں ہیں؟",
      options: [
        { nl: "vmbo, havo en vwo.", en: "vmbo, havo and vwo.", ur: "vmbo، havo اور vwo۔", correct: true },
        { nl: "Alleen vmbo.", en: "Only vmbo.", ur: "صرف vmbo۔" },
        { nl: "Basisschool en peuterspeelzaal.", en: "Primary school and playgroup.", ur: "پرائمری اسکول اور پلے گروپ۔" },
        { nl: "mbo en universiteit.", en: "mbo and university.", ur: "mbo اور یونیورسٹی۔" }
      ],
      explain: {
        nl: "Het voortgezet onderwijs heeft drie niveaus: vmbo (4 jaar), havo (5 jaar) en vwo (6 jaar). Daarna kun je naar het mbo, hbo of de universiteit.",
        en: "Secondary education has three levels: vmbo (4 years), havo (5 years) and vwo (6 years). After that you can go to mbo, hbo or university.",
        ur: "سیکنڈری تعلیم کی تین سطحیں ہیں: vmbo (4 سال)، havo (5 سال) اور vwo (6 سال)۔ اس کے بعد آپ mbo، hbo یا یونیورسٹی جا سکتے ہیں۔"
      }
    },
    {
      id: "knm-onderwijs-7",
      theme: "onderwijs",
      q: "Tot welke leeftijd moeten jongeren in Nederland naar school of een opleiding volgen?",
      en: "Until what age must young people in the Netherlands attend school or follow a course?",
      ur: "نیدرلینڈز میں نوجوانوں کو کس عمر تک اسکول یا تعلیمی ادارے میں جانا ہوتا ہے؟",
      options: [
        { nl: "In principe tot hun 18e.", en: "In principle until they are 18.", ur: "اصولی طور پر 18 سال کی عمر تک۔", correct: true },
        { nl: "Tot hun 10e.", en: "Until they are 10.", ur: "10 سال کی عمر تک۔" },
        { nl: "Tot hun 14e.", en: "Until they are 14.", ur: "14 سال کی عمر تک۔" },
        { nl: "Tot hun 30e.", en: "Until they are 30.", ur: "30 سال کی عمر تک۔" }
      ],
      explain: {
        nl: "De leerplicht geldt van 5 tot 16 jaar. Daarna geldt de kwalificatieplicht: jongeren tot 18 jaar moeten naar school blijven of een mbo-opleiding niveau 2 volgen, tenzij ze een diploma hebben.",
        en: "Compulsory education applies from 5 to 16 years. After that the qualification duty applies: young people up to 18 must stay in school or follow an mbo level 2 course, unless they have a diploma.",
        ur: "لازمی تعلیم 5 سے 16 سال تک ہوتی ہے۔ اس کے بعد کوالیفکیشن ڈیوٹی لاگو ہوتی ہے: 18 سال تک نوجوانوں کو اسکول یا mbo لیول 2 کورس جاری رکھنا ہوتا ہے، جب تک ڈپلومہ نہ ہو۔"
      }
    },
    {
      id: "knm-onderwijs-8",
      theme: "onderwijs",
      q: "De school nodigt je uit voor een ouderavond. Wat kun je daar doen?",
      en: "The school invites you to a parents' evening. What can you do there?",
      ur: "اسکول آپ کو والدین کی شام (ouderavond) کی دعوت دیتا ہے۔ آپ وہاں کیا کر سکتے ہیں؟",
      options: [
        { nl: "Praten met de leraar over hoe het met je kind gaat.", en: "Talk with the teacher about how your child is doing.", ur: "استاد سے بات کرنا کہ آپ کے بچے کا حال کیسا ہے۔", correct: true },
        { nl: "Je kind laten onderzoeken door de dokter.", en: "Have your child examined by the doctor.", ur: "بچے کا ڈاکٹر سے معائنہ کرانا۔" },
        { nl: "Je schoolgeld betalen.", en: "Pay your school fees.", ur: "اسکول کی فیس ادا کرنا۔" },
        { nl: "Je inschrijven voor de universiteit.", en: "Register for university.", ur: "یونیورسٹی میں داخلہ لینا۔" }
      ],
      explain: {
        nl: "Op een ouderavond praat je met de leraar over de resultaten en het gedrag van je kind. Je kunt er ook vragen stellen. Meedenken over de school helpt je kind vooruit.",
        en: "At a parents' evening you talk with the teacher about your child's results and behaviour. You can also ask questions. Being involved in the school helps your child move forward.",
        ur: "والدین کی شام میں آپ استاد سے بچے کے نتائج اور رویے کے بارے میں بات کرتے ہیں۔ سوالات بھی پوچھ سکتے ہیں۔ اسکول میں دلچسپی لینا بچے کی ترقی میں مددگار ہوتا ہے۔"
      }
    },
    {
      id: "knm-onderwijs-9",
      theme: "onderwijs",
      q: "Je kind is 12 en gaat naar de middelbare school. Wie kiest de school?",
      en: "Your child is 12 and is going to secondary school. Who chooses the school?",
      ur: "آپ کا بچہ 12 سال کا ہے اور سیکنڈری اسکول جا رہا ہے۔ اسکول کون چنتا ہے؟",
      options: [
        { nl: "Ouders en kind kiezen samen, met advies van de basisschool.", en: "Parents and child choose together, with advice from the primary school.", ur: "والدین اور بچہ مل کر چنتے ہیں، پرائمری اسکول کے مشورے کے ساتھ۔", correct: true },
        { nl: "De gemeente beslist voor alle kinderen.", en: "The municipality decides for all children.", ur: "میونسپلٹی تمام بچوں کے لیے فیصلہ کرتی ہے۔" },
        { nl: "De politie beslist.", en: "The police decides.", ur: "پولیس فیصلہ کرتی ہے۔" },
        { nl: "Het kind moet naar de dichtstbijzijnde school, zonder keuze.", en: "The child must go to the nearest school, no choice.", ur: "بچے کو قریبی اسکول جانا پڑتا ہے، کوئی انتخاب نہیں۔" }
      ],
      explain: {
        nl: "De basisschool geeft een schooladvies. Ouders en kind kiezen daarna samen een middelbare school die past. Scholen mogen niet zomaar leerlingen weigeren.",
        en: "The primary school gives a school recommendation. Parents and child then choose a suitable secondary school together. Schools may not simply refuse pupils.",
        ur: "پرائمری اسکول اسکول کے بارے میں مشورہ دیتا ہے۔ اس کے بعد والدین اور بچہ مل کر مناسب سیکنڈری اسکول چنتے ہیں۔ اسکول بغیر وجہ طلبہ کو داخلہ دینے سے انکار نہیں کر سکتے۔"
      }
    },
    {
      id: "knm-onderwijs-10",
      theme: "onderwijs",
      q: "Je werkt en je hebt een jong kind. Waar kan je kind overdag terecht?",
      en: "You work and you have a young child. Where can your child go during the day?",
      ur: "آپ کام کرتے ہیں اور آپ کا چھوٹا بچہ ہے۔ دن میں آپ کا بچہ کہاں رہ سکتا ہے؟",
      options: [
        { nl: "Bij een kinderdagverblijf of gastouder.", en: "At a day-care centre or with a childminder (gastouder).", ur: "ڈے کیئر سنٹر یا چائلڈ مائنڈر (gastouder) کے پاس۔", correct: true },
        { nl: "Bij de basisschool in de avond.", en: "At the primary school in the evening.", ur: "شام کو پرائمری اسکول میں۔" },
        { nl: "Bij het consultatiebureau.", en: "At the child health clinic.", ur: "بچوں کے صحت مرکز میں۔" },
        { nl: "Bij de gemeente.", en: "At the municipality.", ur: "میونسپلٹی میں۔" }
      ],
      explain: {
        nl: "Jonge kinderen kunnen overdag naar een kinderdagverblijf, peuterspeelzaal of gastouder. Je kunt soms kinderopvangtoeslag krijgen van de Belastingdienst om de kosten te betalen.",
        en: "Young children can go to a day-care centre, playgroup or childminder during the day. You can sometimes get childcare benefit from the Belastingdienst to help pay the costs.",
        ur: "چھوٹے بچے دن میں ڈے کیئر، پلے گروپ یا چائلڈ مائنڈر کے پاس جا سکتے ہیں۔ اخراجات کے لیے کبھی Belastingdienst سے kinderopvangtoeslag بھی مل سکتی ہے۔"
      }
    },
    {
      id: "knm-onderwijs-11",
      theme: "onderwijs",
      q: "Wie is verantwoordelijk voor de opvoeding van een kind?",
      en: "Who is responsible for raising a child?",
      ur: "بچے کی پرورش کا ذمہ دار کون ہے؟",
      options: [
        { nl: "De ouders of verzorgers.", en: "The parents or caregivers.", ur: "والدین یا سرپرست۔", correct: true },
        { nl: "Alleen de school.", en: "Only the school.", ur: "صرف اسکول۔" },
        { nl: "Alleen de gemeente.", en: "Only the municipality.", ur: "صرف میونسپلٹی۔" },
        { nl: "De politie.", en: "The police.", ur: "پولیس۔" }
      ],
      explain: {
        nl: "Ouders of verzorgers zijn als eerste verantwoordelijk voor de opvoeding en verzorging van hun kind. De school en de gemeente helpen daarbij, bijvoorbeeld met onderwijs en jeugdhulp.",
        en: "Parents or caregivers are primarily responsible for raising and caring for their child. The school and municipality help, for example with education and youth care.",
        ur: "والدین یا سرپرست سب سے پہلے اپنے بچے کی پرورش اور دیکھ بھال کے ذمہ دار ہیں۔ اسکول اور میونسپلٹی اس میں مدد کرتے ہیں، مثلاً تعلیم اور نوجوانوں کی مدد کے ذریعے۔"
      }
    },
    {
      id: "knm-onderwijs-12",
      theme: "onderwijs",
      q: "Je kind wordt gepest op school. Wat is een goede eerste stap?",
      en: "Your child is being bullied at school. What is a good first step?",
      ur: "آپ کے بچے کو اسکول میں تنگ کیا جا رہا ہے۔ پہلا اچھا قدم کیا ہے؟",
      options: [
        { nl: "Je praat met de leraar of mentor van je kind.", en: "You talk to your child's teacher or mentor.", ur: "آپ بچے کے استاد یا مینٹور سے بات کرتے ہیں۔", correct: true },
        { nl: "Je doet niets en hoopt dat het stopt.", en: "You do nothing and hope it stops.", ur: "آپ کچھ نہیں کرتے اور امید کرتے ہیں کہ رک جائے گا۔" },
        { nl: "Je belt direct 112.", en: "You call 112 immediately.", ur: "آپ فوراً 112 پر فون کرتے ہیں۔" },
        { nl: "Je haalt je kind van school zonder te praten.", en: "You take your child out of school without talking.", ur: "آپ بات کیے بغیر بچے کو اسکول سے نکال لیتے ہیں۔" }
      ],
      explain: {
        nl: "Elke school heeft een pestprotocol en een vertrouwenspersoon. Praat eerst met de leraar of mentor. Samen kun je een plan maken om het pesten te stoppen.",
        en: "Every school has an anti-bullying policy and a confidential adviser. First talk to the teacher or mentor. Together you can make a plan to stop the bullying.",
        ur: "ہر اسکول میں بدسلوکی کے خلاف ضابطہ اور ایک معتمد شخص ہوتا ہے۔ پہلے استاد یا مینٹور سے بات کریں۔ مل کر بدسلوکی روکنے کا منصوبہ بنا سکتے ہیں۔"
      }
    }
  ]
};

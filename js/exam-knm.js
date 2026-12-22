// KNM question bank: Kennis van de Nederlandse Maatschappij.
// Themes follow the 8 KNM themes (eindtermen in force since 1 July 2025).
// Each question: { id, theme, q, en, ur, options: [{ nl, en, ur, correct }], explain: { nl, en, ur } }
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
    }
  ]
};

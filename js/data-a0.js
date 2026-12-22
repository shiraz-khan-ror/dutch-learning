// A0 — Absolute beginner. 7 units, 86 words.
window.DUTCH_LEVELS = window.DUTCH_LEVELS || [];
window.DUTCH_LEVELS.push({
  id: "A0",
  title: { en: "Absolute beginner", ur: "بالکل ابتدائی" },
  blurb: { en: "First words: greetings, family, numbers, food and everyday things.", ur: "پہلے الفاظ: ملاقات، خاندان، گنتی، کھانا اور روزمرہ کی چیزیں۔" },
  units: [
    { id: "a0-greetings", emoji: "👋", title: { en: "Greetings & politeness", ur: "ملاقات اور آداب" }, words: [
      { nl: "hallo", en: "hello", ur: "ہیلو", pos: "phrase", xNl: "Hallo, ik ben Anna.", xEn: "Hello, I am Anna.", xUr: "ہیلو، میں اینا ہوں۔" },
      { nl: "goedemorgen", en: "good morning", ur: "صبح بخیر", pos: "phrase", xNl: "Goedemorgen, mevrouw De Vries.", xEn: "Good morning, Mrs De Vries.", xUr: "صبح بخیر، محترمہ ڈی فریز۔" },
      { nl: "goedemiddag", en: "good afternoon", ur: "دوپہر بخیر", pos: "phrase", xNl: "Goedemiddag, hoe gaat het?", xEn: "Good afternoon, how are you?", xUr: "دوپہر بخیر، آپ کیسے ہیں؟" },
      { nl: "goedenavond", en: "good evening", ur: "شام بخیر", pos: "phrase", xNl: "Goedenavond, komt u binnen.", xEn: "Good evening, please come in.", xUr: "شام بخیر، تشریف لائیے۔" },
      { nl: "welterusten", en: "good night", ur: "شب بخیر", pos: "phrase", xNl: "Welterusten, slaap lekker.", xEn: "Good night, sleep well.", xUr: "شب بخیر، اچھی نیند آئے۔" },
      { nl: "tot ziens", en: "goodbye", ur: "پھر ملیں گے", pos: "phrase", xNl: "Tot ziens, mevrouw!", xEn: "Goodbye, madam!", xUr: "پھر ملیں گے، محترمہ!" },
      { nl: "doei", en: "bye", ur: "بائے", pos: "phrase", xNl: "Doei, tot morgen!", xEn: "Bye, see you tomorrow!", xUr: "بائے، کل ملتے ہیں!" },
      { nl: "alsjeblieft", en: "please / here you are", ur: "براہ کرم / یہ لیں", pos: "phrase", xNl: "Hier is je boek, alsjeblieft.", xEn: "Here is your book, please.", xUr: "یہ تمہاری کتاب، یہ لیں۔" },
      { nl: "dank je wel", en: "thank you", ur: "شکریہ", pos: "phrase", xNl: "Dank je wel voor je hulp.", xEn: "Thank you for your help.", xUr: "مدد کے لیے شکریہ۔" },
      { nl: "sorry", en: "sorry", ur: "معاف کیجیے", pos: "phrase", xNl: "Sorry, dat was mijn fout.", xEn: "Sorry, that was my mistake.", xUr: "معاف کیجیے، یہ میری غلطی تھی۔" },
      { nl: "ja", en: "yes", ur: "ہاں", pos: "other", xNl: "Ja, graag!", xEn: "Yes, please!", xUr: "ہاں، ضرور!" },
      { nl: "nee", en: "no", ur: "نہیں", pos: "other", xNl: "Nee, dank je.", xEn: "No, thank you.", xUr: "نہیں، شکریہ۔" }
    ]},
    { id: "a0-family", emoji: "👨‍👩‍👧", title: { en: "Family & people", ur: "خاندان اور لوگ" }, words: [
      { nl: "moeder", en: "mother", ur: "ماں", pos: "noun", art: "de", pl: "moeders", xNl: "Mijn moeder is lief.", xEn: "My mother is sweet.", xUr: "میری ماں پیاری ہے۔" },
      { nl: "vader", en: "father", ur: "والد", pos: "noun", art: "de", pl: "vaders", xNl: "Mijn vader werkt hier.", xEn: "My father works here.", xUr: "میرے والد یہاں کام کرتے ہیں۔" },
      { nl: "broer", en: "brother", ur: "بھائی", pos: "noun", art: "de", pl: "broers", xNl: "Mijn broer is tien jaar.", xEn: "My brother is ten years old.", xUr: "میرا بھائی دس سال کا ہے۔" },
      { nl: "zus", en: "sister", ur: "بہن", pos: "noun", art: "de", pl: "zussen", xNl: "Mijn zus woont in Utrecht.", xEn: "My sister lives in Utrecht.", xUr: "میری بہن یوٹریخت میں رہتی ہے۔" },
      { nl: "oma", en: "grandmother", ur: "دادی / نانی", pos: "noun", art: "de", pl: "oma's", xNl: "Mijn oma maakt lekkere soep.", xEn: "My grandmother makes tasty soup.", xUr: "میری دادی مزیدار سوپ بناتی ہیں۔" },
      { nl: "opa", en: "grandfather", ur: "دادا / نانا", pos: "noun", art: "de", pl: "opa's", xNl: "Opa leest de krant.", xEn: "Grandfather reads the newspaper.", xUr: "دادا اخبار پڑھتے ہیں۔" },
      { nl: "zoon", en: "son", ur: "بیٹا", pos: "noun", art: "de", pl: "zonen", xNl: "Hun zoon heet Adam.", xEn: "Their son is called Adam.", xUr: "ان کے بیٹے کا نام آدم ہے۔" },
      { nl: "dochter", en: "daughter", ur: "بیٹی", pos: "noun", art: "de", pl: "dochters", xNl: "Onze dochter gaat naar school.", xEn: "Our daughter goes to school.", xUr: "ہماری بیٹی اسکول جاتی ہے۔" },
      { nl: "familie", en: "family", ur: "خاندان", pos: "noun", art: "de", pl: "families", xNl: "Mijn familie is groot.", xEn: "My family is big.", xUr: "میرا خاندان بڑا ہے۔" },
      { nl: "vriend", en: "friend (male)", ur: "دوست", pos: "noun", art: "de", pl: "vrienden", xNl: "Hij is mijn beste vriend.", xEn: "He is my best friend.", xUr: "وہ میرا بہترین دوست ہے۔" },
      { nl: "vriendin", en: "friend (female) / girlfriend", ur: "سہیلی", pos: "noun", art: "de", pl: "vriendinnen", xNl: "Zij is mijn vriendin.", xEn: "She is my friend.", xUr: "وہ میری سہیلی ہے۔" },
      { nl: "kind", en: "child", ur: "بچہ", pos: "noun", art: "het", pl: "kinderen", xNl: "Het kind speelt buiten.", xEn: "The child plays outside.", xUr: "بچہ باہر کھیل رہا ہے۔" }
    ]},
    { id: "a0-numbers", emoji: "🔢", title: { en: "Numbers", ur: "گنتی" }, words: [
      { nl: "nul", en: "zero", ur: "صفر", pos: "num", xNl: "Nul is een getal.", xEn: "Zero is a number.", xUr: "صفر ایک عدد ہے۔" },
      { nl: "een", en: "one", ur: "ایک", pos: "num", xNl: "Een plus een is twee.", xEn: "One plus one is two.", xUr: "ایک جمع ایک دو ہے۔" },
      { nl: "twee", en: "two", ur: "دو", pos: "num", xNl: "Twee koffie, alstublieft.", xEn: "Two coffees, please.", xUr: "دو کافی، براہ کرم۔" },
      { nl: "drie", en: "three", ur: "تین", pos: "num", xNl: "Wij hebben drie kinderen.", xEn: "We have three children.", xUr: "ہمارے تین بچے ہیں۔" },
      { nl: "vier", en: "four", ur: "چار", pos: "num", xNl: "Wij hebben vier stoelen.", xEn: "We have four chairs.", xUr: "ہمارے پاس چار کرسیاں ہیں۔" },
      { nl: "vijf", en: "five", ur: "پانچ", pos: "num", xNl: "Ik werk vijf dagen per week.", xEn: "I work five days a week.", xUr: "میں ہفتے میں پانچ دن کام کرتا ہوں۔" },
      { nl: "zes", en: "six", ur: "چھ", pos: "num", xNl: "De winkel gaat om zes uur dicht.", xEn: "The shop closes at six o'clock.", xUr: "دکان چھ بجے بند ہوتی ہے۔" },
      { nl: "zeven", en: "seven", ur: "سات", pos: "num", xNl: "Een week heeft zeven dagen.", xEn: "A week has seven days.", xUr: "ہفتے میں سات دن ہوتے ہیں۔" },
      { nl: "acht", en: "eight", ur: "آٹھ", pos: "num", xNl: "Mijn zus is acht jaar.", xEn: "My sister is eight years old.", xUr: "میری بہن آٹھ سال کی ہے۔" },
      { nl: "negen", en: "nine", ur: "نو", pos: "num", xNl: "De trein vertrekt om negen uur.", xEn: "The train leaves at nine o'clock.", xUr: "ٹرین نو بجے روانہ ہوتی ہے۔" },
      { nl: "tien", en: "ten", ur: "دس", pos: "num", xNl: "Ik tel tot tien.", xEn: "I count to ten.", xUr: "میں دس تک گنتا ہوں۔" },
      { nl: "elf", en: "eleven", ur: "گیارہ", pos: "num", xNl: "Het is elf uur.", xEn: "It is eleven o'clock.", xUr: "گیارہ بجے ہیں۔" },
      { nl: "twaalf", en: "twelve", ur: "بارہ", pos: "num", xNl: "Het jaar heeft twaalf maanden.", xEn: "The year has twelve months.", xUr: "سال میں بارہ مہینے ہوتے ہیں۔" },
      { nl: "twintig", en: "twenty", ur: "بیس", pos: "num", xNl: "De les kost twintig euro.", xEn: "The lesson costs twenty euros.", xUr: "کلاس کی قیمت بیس یورو ہے۔" }
    ]},
    { id: "a0-food", emoji: "🥖", title: { en: "Food & drink", ur: "کھانا اور مشروبات" }, words: [
      { nl: "brood", en: "bread", ur: "روٹی", pos: "noun", art: "het", pl: "broden", xNl: "Ik eet brood in de ochtend.", xEn: "I eat bread in the morning.", xUr: "میں صبح روٹی کھاتا ہوں۔" },
      { nl: "kaas", en: "cheese", ur: "پنیر", pos: "noun", art: "de", pl: "kazen", xNl: "Kaas is populair in Nederland.", xEn: "Cheese is popular in the Netherlands.", xUr: "پنیر نیدرلینڈز میں مقبول ہے۔" },
      { nl: "melk", en: "milk", ur: "دودھ", pos: "noun", art: "de", pl: "", xNl: "Ik drink melk bij het ontbijt.", xEn: "I drink milk at breakfast.", xUr: "میں ناشتے میں دودھ پیتا ہوں۔" },
      { nl: "koffie", en: "coffee", ur: "کافی", pos: "noun", art: "de", pl: "koffies", xNl: "Wil je koffie?", xEn: "Would you like coffee?", xUr: "کیا تم کافی لو گے؟" },
      { nl: "thee", en: "tea", ur: "چائے", pos: "noun", art: "de", pl: "", xNl: "Zij drinkt thee met suiker.", xEn: "She drinks tea with sugar.", xUr: "وہ چینی کے ساتھ چائے پیتی ہے۔" },
      { nl: "water", en: "water", ur: "پانی", pos: "noun", art: "het", pl: "", xNl: "Mag ik een glas water?", xEn: "May I have a glass of water?", xUr: "کیا مجھے ایک گلاس پانی مل سکتا ہے؟" },
      { nl: "appel", en: "apple", ur: "سیب", pos: "noun", art: "de", pl: "appels", xNl: "De appel is rood.", xEn: "The apple is red.", xUr: "سیب سرخ ہے۔" },
      { nl: "banaan", en: "banana", ur: "کیلا", pos: "noun", art: "de", pl: "bananen", xNl: "Ik eet elke dag een banaan.", xEn: "I eat a banana every day.", xUr: "میں روز ایک کیلا کھاتا ہوں۔" },
      { nl: "ei", en: "egg", ur: "انڈا", pos: "noun", art: "het", pl: "eieren", xNl: "Ik kook een ei.", xEn: "I am boiling an egg.", xUr: "میں ایک انڈا ابال رہا ہوں۔" },
      { nl: "boterham", en: "slice of bread / sandwich", ur: "روٹی کا سلائس", pos: "noun", art: "de", pl: "boterhammen", xNl: "Hij eet een boterham met kaas.", xEn: "He eats a slice of bread with cheese.", xUr: "وہ پنیر والی روٹی کھاتا ہے۔" },
      { nl: "suiker", en: "sugar", ur: "چینی", pos: "noun", art: "de", pl: "suikers", xNl: "Nee, dank je, geen suiker.", xEn: "No, thank you, no sugar.", xUr: "نہیں شکریہ، چینی نہیں۔" },
      { nl: "zout", en: "salt", ur: "نمک", pos: "noun", art: "het", pl: "zouten", xNl: "Het eten heeft meer zout nodig.", xEn: "The food needs more salt.", xUr: "کھانے میں مزید نمک کی ضرورت ہے۔" }
    ]},
    { id: "a0-colours", emoji: "🎨", title: { en: "Colours", ur: "رنگ" }, words: [
      { nl: "rood", en: "red", ur: "سرخ", pos: "adj", xNl: "De auto is rood.", xEn: "The car is red.", xUr: "گاڑی سرخ ہے۔" },
      { nl: "blauw", en: "blue", ur: "نیلا", pos: "adj", xNl: "De lucht is blauw.", xEn: "The sky is blue.", xUr: "آسمان نیلا ہے۔" },
      { nl: "groen", en: "green", ur: "سبز", pos: "adj", xNl: "Het gras is groen.", xEn: "The grass is green.", xUr: "گھاس سبز ہے۔" },
      { nl: "geel", en: "yellow", ur: "پیلا", pos: "adj", xNl: "De banaan is geel.", xEn: "The banana is yellow.", xUr: "کیلا پیلا ہے۔" },
      { nl: "zwart", en: "black", ur: "کالا", pos: "adj", xNl: "Mijn kat is zwart.", xEn: "My cat is black.", xUr: "میری بلی کالی ہے۔" },
      { nl: "wit", en: "white", ur: "سفید", pos: "adj", xNl: "Het brood is wit.", xEn: "The bread is white.", xUr: "روٹی سفید ہے۔" },
      { nl: "oranje", en: "orange", ur: "نارنجی", pos: "adj", xNl: "De sinaasappel is oranje.", xEn: "The orange is orange.", xUr: "مالٹا نارنجی ہے۔" },
      { nl: "paars", en: "purple", ur: "جامنی", pos: "adj", xNl: "De bloem is paars.", xEn: "The flower is purple.", xUr: "پھول جامنی ہے۔" },
      { nl: "bruin", en: "brown", ur: "بھورا", pos: "adj", xNl: "De tafel is bruin.", xEn: "The table is brown.", xUr: "میز بھوری ہے۔" },
      { nl: "roze", en: "pink", ur: "گلابی", pos: "adj", xNl: "De roos is roze.", xEn: "The rose is pink.", xUr: "گلاب گلابی ہے۔" },
      { nl: "grijs", en: "grey", ur: "سرمئی", pos: "adj", xNl: "De wolk is grijs.", xEn: "The cloud is grey.", xUr: "بادل سرمئی ہے۔" },
      { nl: "kleur", en: "colour", ur: "رنگ", pos: "noun", art: "de", pl: "kleuren", xNl: "Wat is je favoriete kleur?", xEn: "What is your favourite colour?", xUr: "تمہارا پسندیدہ رنگ کیا ہے؟" }
    ]},
    { id: "a0-home", emoji: "🏠", title: { en: "Home & everyday things", ur: "گھر اور روزمرہ کی چیزیں" }, words: [
      { nl: "huis", en: "house", ur: "گھر", pos: "noun", art: "het", pl: "huizen", xNl: "Het huis is groot.", xEn: "The house is big.", xUr: "گھر بڑا ہے۔" },
      { nl: "deur", en: "door", ur: "دروازہ", pos: "noun", art: "de", pl: "deuren", xNl: "De deur is open.", xEn: "The door is open.", xUr: "دروازہ کھلا ہے۔" },
      { nl: "raam", en: "window", ur: "کھڑکی", pos: "noun", art: "het", pl: "ramen", xNl: "Het raam is schoon.", xEn: "The window is clean.", xUr: "کھڑکی صاف ہے۔" },
      { nl: "tafel", en: "table", ur: "میز", pos: "noun", art: "de", pl: "tafels", xNl: "Het boek ligt op de tafel.", xEn: "The book is on the table.", xUr: "کتاب میز پر رکھی ہے۔" },
      { nl: "stoel", en: "chair", ur: "کرسی", pos: "noun", art: "de", pl: "stoelen", xNl: "De stoel is van hout.", xEn: "The chair is made of wood.", xUr: "کرسی لکڑی کی ہے۔" },
      { nl: "bed", en: "bed", ur: "بستر", pos: "noun", art: "het", pl: "bedden", xNl: "Ik slaap in mijn bed.", xEn: "I sleep in my bed.", xUr: "میں اپنے بستر پر سوتا ہوں۔" },
      { nl: "keuken", en: "kitchen", ur: "باورچی خانہ", pos: "noun", art: "de", pl: "keukens", xNl: "De keuken is klein.", xEn: "The kitchen is small.", xUr: "باورچی خانہ چھوٹا ہے۔" },
      { nl: "kamer", en: "room", ur: "کمرہ", pos: "noun", art: "de", pl: "kamers", xNl: "Mijn kamer is netjes.", xEn: "My room is tidy.", xUr: "میرا کمرہ صاف ستھرا ہے۔" },
      { nl: "badkamer", en: "bathroom", ur: "غسل خانہ", pos: "noun", art: "de", pl: "badkamers", xNl: "De badkamer heeft een douche.", xEn: "The bathroom has a shower.", xUr: "غسل خانے میں شاور ہے۔" },
      { nl: "sleutel", en: "key", ur: "چابی", pos: "noun", art: "de", pl: "sleutels", xNl: "Waar is mijn sleutel?", xEn: "Where is my key?", xUr: "میری چابی کہاں ہے؟" },
      { nl: "telefoon", en: "telephone", ur: "فون", pos: "noun", art: "de", pl: "telefoons", xNl: "Mijn telefoon is leeg.", xEn: "My phone is out of battery.", xUr: "میرا فون ختم ہو گیا ہے۔" },
      { nl: "boek", en: "book", ur: "کتاب", pos: "noun", art: "het", pl: "boeken", xNl: "Ik lees een boek.", xEn: "I am reading a book.", xUr: "میں ایک کتاب پڑھ رہا ہوں۔" }
    ]},
    { id: "a0-days", emoji: "📅", title: { en: "Days & time basics", ur: "دن اور وقت" }, words: [
      { nl: "maandag", en: "Monday", ur: "پیر", pos: "noun", art: "de", pl: "maandagen", xNl: "Op maandag ga ik naar school.", xEn: "On Monday I go to school.", xUr: "پیر کو میں اسکول جاتا ہوں۔" },
      { nl: "dinsdag", en: "Tuesday", ur: "منگل", pos: "noun", art: "de", pl: "dinsdagen", xNl: "Op dinsdag werk ik thuis.", xEn: "On Tuesday I work from home.", xUr: "منگل کو میں گھر سے کام کرتا ہوں۔" },
      { nl: "woensdag", en: "Wednesday", ur: "بدھ", pos: "noun", art: "de", pl: "woensdagen", xNl: "Op woensdag zie ik mijn vriend.", xEn: "On Wednesday I see my friend.", xUr: "بدھ کو میں اپنے دوست سے ملتا ہوں۔" },
      { nl: "donderdag", en: "Thursday", ur: "جمعرات", pos: "noun", art: "de", pl: "donderdagen", xNl: "Op donderdag hebben we les.", xEn: "On Thursday we have class.", xUr: "جمعرات کو ہمارا سبق ہوتا ہے۔" },
      { nl: "vrijdag", en: "Friday", ur: "جمعہ", pos: "noun", art: "de", pl: "vrijdagen", xNl: "Vrijdag is mijn favoriete dag.", xEn: "Friday is my favourite day.", xUr: "جمعہ میرا پسندیدہ دن ہے۔" },
      { nl: "zaterdag", en: "Saturday", ur: "ہفتہ", pos: "noun", art: "de", pl: "zaterdagen", xNl: "Op zaterdag ga ik naar de markt.", xEn: "On Saturday I go to the market.", xUr: "ہفتے کو میں بازار جاتا ہوں۔" },
      { nl: "zondag", en: "Sunday", ur: "اتوار", pos: "noun", art: "de", pl: "zondagen", xNl: "Op zondag rust ik uit.", xEn: "On Sunday I rest.", xUr: "اتوار کو میں آرام کرتا ہوں۔" },
      { nl: "dag", en: "day", ur: "دن", pos: "noun", art: "de", pl: "dagen", xNl: "Het is een mooie dag.", xEn: "It is a beautiful day.", xUr: "یہ ایک خوبصورت دن ہے۔" },
      { nl: "week", en: "week", ur: "ہفتہ", pos: "noun", art: "de", pl: "weken", xNl: "Ik werk vijf dagen per week.", xEn: "I work five days a week.", xUr: "میں ہفتے میں پانچ دن کام کرتا ہوں۔" },
      { nl: "maand", en: "month", ur: "مہینہ", pos: "noun", art: "de", pl: "maanden", xNl: "Een jaar heeft twaalf maanden.", xEn: "A year has twelve months.", xUr: "سال میں بارہ مہینے ہوتے ہیں۔" },
      { nl: "jaar", en: "year", ur: "سال", pos: "noun", art: "het", pl: "jaren", xNl: "Ik woon hier al een jaar.", xEn: "I have lived here for a year.", xUr: "میں یہاں ایک سال سے رہ رہا ہوں۔" },
      { nl: "vandaag", en: "today", ur: "آج", pos: "adv", xNl: "Vandaag is het mooi weer.", xEn: "The weather is nice today.", xUr: "آج موسم اچھا ہے۔" }
    ]}
  ]
});

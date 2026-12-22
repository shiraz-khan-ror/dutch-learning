// UI strings (English + Urdu) and small string helpers.
(function () {
  const App = (window.App = window.App || {});

  const dict = {
    en: {
      appName: "Taalmaatje", tagline: "Learn Dutch from English & Urdu · A0 to B1",
      nav_home: "Home", nav_words: "Words", nav_practice: "Practice", nav_progress: "Progress",
      ui_lang: "Interface", lang_en: "English", lang_ur: "اردو",
      close: "Close", back: "Back", next: "Next", done: "Done", start: "Start", check: "Check",
      show_answer: "Show answer", continue: "Continue", play_audio: "Play audio", slow: "Slow",
      hero_title: "Learn Dutch, step by step",
      hero_sub: "From your first word to real conversations — with English and Urdu by your side.",
      hero_cta: "Start smart session", hero_cta_due: "Review {n} due words", hero_cta_due_one: "Review 1 due word", hero_cta_new: "Start a smart session",
      stat_mastered: "Mastered", stat_learning: "Learning", stat_due: "Due now", stat_xp: "Total XP",
      streak_days: "{n} day streak", streak_zero: "Start your streak today",
      daily_goal: "Daily goal", daily_xp: "{n} / {goal} XP",
      levels_title: "Your levels", level_open: "Open level", words_count: "{n} words",
      quick_title: "Quick practice", quick_sub: "Jump straight into an interactive session",
      mode_flashcards: "Flashcards", mode_flashcards_desc: "Flip cards, hear the word and rate how well you knew it.",
      mode_quiz: "Quiz", mode_quiz_desc: "Multiple choice both ways, with listening and sentence questions.",
      mode_listening: "Listening", mode_listening_desc: "Hear Dutch words and pick the right meaning or spelling.",
      mode_typing: "Typing", mode_typing_desc: "See English or Urdu and type the Dutch word.",
      mode_match: "Match", mode_match_desc: "Pair Dutch words with their meanings.",
      mode_smart: "Smart session", mode_smart_desc: "New words as flashcards, review words as quiz questions.",
      word_of_day: "Word of the day", recommended: "Recommended for you",
      back_home: "Back to home", practice_level: "Practice this level", study_unit: "Study", quiz_unit: "Quiz",
      words_in_unit: "Words in this unit", mastered_of: "{done} of {total} mastered", expand: "Show words", collapse: "Hide words",
      words_title: "Vocabulary", words_sub: "{n} words from A0 to B1, each with English, Urdu, audio and an example sentence.",
      search_placeholder: "Search Dutch, English or Urdu…", filter_all: "All", filter_level: "Level", filter_unit: "Unit",
      all_units: "All units", no_results: "No words match your search.", load_more: "Show more ({n} left)",
      mastered_badge: "Mastered", learning_badge: "Learning", new_badge: "New", due_badge: "Due",
      example: "Example", plural: "Plural",
      pos_noun: "noun", pos_verb: "verb", pos_adj: "adjective", pos_adv: "adverb", pos_num: "number", pos_phrase: "phrase", pos_other: "word",
      practice_title: "Practice", practice_sub: "Choose a mode and a set of words. Every session updates your progress.",
      choose_words: "Words to practise", scope_due: "Due for review ({n})", scope_level: "Level {level}", scope_all: "All words ({n})", scope_weak: "Smart mix",
      start_session: "Start session", no_due: "Nothing is due right now — this will start with fresh words instead.",
      session_flashcards: "Flashcards", session_quiz: "Quiz", session_listening: "Listening", session_typing: "Typing", session_match: "Match", session_smart: "Smart session",
      tap_to_reveal: "Tap to reveal the answer", grade_again: "Again", grade_hard: "Hard", grade_good: "Good", grade_easy: "Easy",
      prompt_nl_en: "What does this Dutch word mean?", prompt_nl_ur: "What does this Dutch word mean in Urdu?",
      prompt_en_nl: "Which Dutch word means…?", prompt_ur_nl: "Which Dutch word means…?",
      prompt_listen_meaning: "Listen and choose the meaning", prompt_listen_word: "Listen and choose the Dutch word you hear",
      prompt_context: "Complete the sentence", prompt_type_en: "Type the Dutch word for…", prompt_type_ur: "Type the Dutch word for…",
      prompt_type_context: "Type the missing Dutch word", listen_again: "Play again", listen_hint: "Tap the speaker to hear it",
      no_dutch_voice: "No Dutch voice was found on this device, so the word is shown instead.",
      correct: "Correct!", incorrect: "Not quite", correct_answer: "Correct answer", your_answer: "Your answer",
      typing_placeholder: "Type in Dutch…", dont_know: "I don't know",
      match_title: "Match the pairs", match_sub: "Tap a Dutch word, then its meaning.", match_mistakes: "{n} missed",
      session_leave: "Leave this session? Your answers so far are saved.",
      result_title: "Session complete!", result_great: "Goed gedaan! Great work.", result_ok: "Nice effort — keep going!", result_low: "Good start — review these words and try again.",
      result_accuracy: "Accuracy", result_xp: "XP earned", result_review: "Words to review", result_none: "Every answer was correct!",
      practice_again: "Practice again", back_to_home: "Back to home", hint_noun: "include de/het or just the noun",
      progress_title: "Your progress", progress_sub: "Everything is stored on this device in your browser.",
      overall: "Overall", words_mastered_n: "{a} of {b} words mastered", by_level: "By level",
      recent_sessions: "Recent sessions", no_sessions: "No sessions yet — start one from Practice.",
      session_line: "{mode} · {scope} · {correct}/{total}", reset_title: "Reset progress",
      reset_desc: "Clears all XP, streak and word progress on this device.", reset_button: "Reset everything",
      reset_confirm: "Are you sure? This cannot be undone.",
      settings_title: "Settings", setting_ui: "Interface language", setting_speed: "Audio speed", speed_normal: "Normal", speed_slow: "Slow",
      setting_autoplay: "Auto-play audio on new cards", setting_sound: "Sound effects",
      setting_voice: "Dutch voice", voice_found: "{name}", voice_missing: "Not found — install a Dutch voice in your system settings.",
      on: "On", off: "Off", session_empty: "No words available for this session yet.", scope_unit: "Unit: {name}",
      scope_label: "Words", smart_new: "New", smart_review: "Review",
      day_streak: "Day streak", keep_going: "Keep going", start_practice: "Start practice", clear_filters: "Clear filters", smart_hint: "Picks due reviews first, then words from your recommended level.",
      view_words: "View words", goal_done: "Daily goal reached!", words_showing: "{shown} of {total} words",
      units_title: "Units", reset_done: "Progress reset", words_in_level: "{n} words in this level", choose_mode: "Choose how you want to practise",
    },
    ur: {
      appName: "Taalmaatje", tagline: "انگریزی اور اردو سے ڈچ سیکھیں · A0 سے B1 تک",
      nav_home: "ہوم", nav_words: "الفاظ", nav_practice: "مشق", nav_progress: "پیش رفت",
      ui_lang: "زبان", lang_en: "English", lang_ur: "اردو",
      close: "بند کریں", back: "واپس", next: "اگلا", done: "مکمل", start: "شروع کریں", check: "جواب دیں",
      show_answer: "جواب دکھائیں", continue: "جاری رکھیں", play_audio: "آڈیو چلائیں", slow: "آہستہ",
      hero_title: "ڈچ آسانی سے سیکھیں",
      hero_sub: "پہلے لفظ سے حقیقی گفتگو تک — انگریزی اور اردو کے ساتھ۔",
      hero_cta: "سمارٹ سیشن شروع کریں", hero_cta_due: "{n} الفاظ دہرائیں", hero_cta_due_one: "1 لفظ دہرائیں", hero_cta_new: "سمارٹ سیشن شروع کریں",
      stat_mastered: "مکمل یاد", stat_learning: "زیرِ مطالعہ", stat_due: "ابھی دہرائی", stat_xp: "کل پوائنٹس",
      streak_days: "{n} دن کا تسلسل", streak_zero: "آج سے اپنا تسلسل شروع کریں",
      daily_goal: "روزانہ کا ہدف", daily_xp: "{n} / {goal} پوائنٹس",
      levels_title: "آپ کی سطحیں", level_open: "سطح کھولیں", words_count: "{n} الفاظ",
      quick_title: "فوری مشق", quick_sub: "براہِ راست انٹرایکٹو سیشن شروع کریں",
      mode_flashcards: "فلیش کارڈز", mode_flashcards_desc: "کارڈ پلٹیں، لفظ سنیں اور بتائیں کہ آپ کو کتنا آتا تھا۔",
      mode_quiz: "کوئز", mode_quiz_desc: "دونوں طرف سے کثیر الانتخابی سوالات، سننے اور جملے کے سوالات کے ساتھ۔",
      mode_listening: "سننا", mode_listening_desc: "ڈچ الفاظ سنیں اور درست مطلب یا ہجے چنیں۔",
      mode_typing: "ٹائپنگ", mode_typing_desc: "انگریزی یا اردو دیکھ کر ڈچ لفظ ٹائپ کریں۔",
      mode_match: "جوڑ ملائیں", mode_match_desc: "ڈچ الفاظ کو ان کے مطالب سے ملائیں۔",
      mode_smart: "سمارٹ سیشن", mode_smart_desc: "نئے الفاظ فلیش کارڈز کے طور پر، پرانے کوئز کے طور پر۔",
      word_of_day: "آج کا لفظ", recommended: "آپ کے لیے تجویز",
      back_home: "ہوم پر واپس", practice_level: "اس سطح کی مشق", study_unit: "پڑھیں", quiz_unit: "کوئز",
      words_in_unit: "اس یونٹ کے الفاظ", mastered_of: "{total} میں سے {done} مکمل", expand: "الفاظ دکھائیں", collapse: "الفاظ چھپائیں",
      words_title: "الفاظ کا ذخیرہ", words_sub: "A0 سے B1 تک {n} الفاظ، ہر ایک کے ساتھ انگریزی، اردو، آڈیو اور مثال۔",
      search_placeholder: "ڈچ، انگریزی یا اردو میں تلاش کریں…", filter_all: "سب", filter_level: "سطح", filter_unit: "یونٹ",
      all_units: "تمام یونٹس", no_results: "آپ کی تلاش سے کوئی لفظ نہیں ملا۔", load_more: "مزید دکھائیں ({n} باقی)",
      mastered_badge: "مکمل یاد", learning_badge: "زیرِ مطالعہ", new_badge: "نیا", due_badge: "دہرائی",
      example: "مثال", plural: "جمع",
      pos_noun: "اسم", pos_verb: "فعل", pos_adj: "صفت", pos_adv: "فعلِ حال", pos_num: "عدد", pos_phrase: "جملہ", pos_other: "لفظ",
      practice_title: "مشق", practice_sub: "طریقہ اور الفاظ کا انتخاب کریں۔ ہر سیشن آپ کی پیش رفت اپ ڈیٹ کرتا ہے۔",
      choose_words: "مشق کے الفاظ", scope_due: "دہرائی کے لیے ({n})", scope_level: "سطح {level}", scope_all: "تمام الفاظ ({n})", scope_weak: "سمارٹ مکس",
      start_session: "سیشن شروع کریں", no_due: "ابھی کچھ دہرائی کے لیے نہیں ہے — اس کی جگہ نئے الفاظ سے شروعات ہوں گی۔",
      session_flashcards: "فلیش کارڈز", session_quiz: "کوئز", session_listening: "سننا", session_typing: "ٹائپنگ", session_match: "جوڑ ملائیں", session_smart: "سمارٹ سیشن",
      tap_to_reveal: "جواب دیکھنے کے لیے دبائیں", grade_again: "پھر سے", grade_hard: "مشکل", grade_good: "ٹھیک", grade_easy: "آسان",
      prompt_nl_en: "اس ڈچ لفظ کا انگریزی مطلب کیا ہے؟", prompt_nl_ur: "اس ڈچ لفظ کا اردو مطلب کیا ہے؟",
      prompt_en_nl: "کون سا ڈچ لفظ اس کا مطلب ہے؟", prompt_ur_nl: "کون سا ڈچ لفظ اس کا مطلب ہے؟",
      prompt_listen_meaning: "سنیں اور مطلب چنیں", prompt_listen_word: "سنیں اور وہ ڈچ لفظ چنیں جو آپ نے سنا",
      prompt_context: "جملہ مکمل کریں", prompt_type_en: "اس کا ڈچ لفظ ٹائپ کریں…", prompt_type_ur: "اس کا ڈچ لفظ ٹائپ کریں…",
      prompt_type_context: "جملے میں غائب ڈچ لفظ ٹائپ کریں", listen_again: "دوبارہ چلائیں", listen_hint: "سننے کے لیے اسپیکر دبائیں",
      no_dutch_voice: "اس ڈیوائس پر ڈچ آواز نہیں ملی، اس لیے لفظ لکھ کر دکھایا گیا ہے۔",
      correct: "درست!", incorrect: "صحیح نہیں", correct_answer: "درست جواب", your_answer: "آپ کا جواب",
      typing_placeholder: "ڈچ میں لکھیں…", dont_know: "مجھے نہیں آتا",
      match_title: "جوڑے ملائیں", match_sub: "پہلے ڈچ لفظ، پھر اس کا مطلب دبائیں۔", match_mistakes: "{n} غلطیاں",
      session_leave: "کیا آپ یہ سیشن چھوڑنا چاہتے ہیں؟ اب تک کے جواب محفوظ ہیں۔",
      result_title: "سیشن مکمل!", result_great: "بہت خوب! شاندار کام۔", result_ok: "اچھی کوشش — جاری رکھیں!", result_low: "اچھی شروعات — ان الفاظ کو دہرائیں اور پھر کوشش کریں۔",
      result_accuracy: "درستگی", result_xp: "حاصل کردہ پوائنٹس", result_review: "دہرائے جانے والے الفاظ", result_none: "ہر جواب درست تھا!",
      practice_again: "دوبارہ مشق کریں", back_to_home: "ہوم پر واپس", hint_noun: "de/het کے ساتھ یا صرف اسم لکھیں",
      progress_title: "آپ کی پیش رفت", progress_sub: "سب کچھ اسی ڈیوائس کے براؤزر میں محفوظ ہے۔",
      overall: "مجموعی", words_mastered_n: "{b} میں سے {a} الفاظ مکمل", by_level: "سطح کے لحاظ سے",
      recent_sessions: "حالیہ سیشنز", no_sessions: "ابھی کوئی سیشن نہیں — مشق سے شروع کریں۔",
      session_line: "{mode} · {scope} · {correct}/{total}", reset_title: "پیش رفت مٹائیں",
      reset_desc: "اس ڈیوائس سے تمام پوائنٹس، تسلسل اور الفاظ کی پیش رفت مٹا دیتا ہے۔", reset_button: "سب کچھ مٹا دیں",
      reset_confirm: "کیا آپ کو یقین ہے؟ اسے واپس نہیں کیا جا سکتا۔",
      settings_title: "ترتیبات", setting_ui: "انٹرفیس کی زبان", setting_speed: "آڈیو کی رفتار", speed_normal: "نارمل", speed_slow: "آہستہ",
      setting_autoplay: "نئے کارڈ پر آڈیو خود چلے", setting_sound: "صوتی اثرات",
      setting_voice: "ڈچ آواز", voice_found: "{name}", voice_missing: "نہیں ملی — اپنے سسٹم کی ترتیبات میں ڈچ آواز انسٹال کریں۔",
      on: "آن", off: "آف", session_empty: "اس سیشن کے لیے ابھی کوئی لفظ دستیاب نہیں۔", scope_unit: "یونٹ: {name}",
      scope_label: "الفاظ", smart_new: "نیا", smart_review: "دہرائی",
      day_streak: "دن کا تسلسل", keep_going: "جاری رکھیں", start_practice: "مشق شروع کریں", clear_filters: "فلٹر ہٹائیں", smart_hint: "پہلے دہرائی کے الفاظ، پھر آپ کی تجویز کردہ سطح کے الفاظ چنتا ہے۔",
      view_words: "الفاظ دیکھیں", goal_done: "روزانہ کا ہدف مکمل!", words_showing: "{total} میں سے {shown} الفاظ",
      units_title: "یونٹس", reset_done: "پیش رفت مٹا دی گئی", words_in_level: "اس سطح میں {n} الفاظ", choose_mode: "مشق کا طریقہ چنیں",
    }
  };

  App.i18n = dict;
  App.t = function (key, vars) {
    const lang = App.store && App.store.uiLang ? App.store.uiLang() : "en";
    let s = (dict[lang] && dict[lang][key]) || dict.en[key] || key;
    if (vars) {
      for (const k of Object.keys(vars)) s = s.split("{" + k + "}").join(vars[k]);
    }
    return s;
  };

  App.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  };

  // Render a piece of Urdu text right-to-left with the Urdu font class.
  App.ur = function (s) {
    return '<span lang="ur" dir="rtl" class="ur">' + App.esc(s) + "</span>";
  };

  App.isUr = function () {
    return (App.store && App.store.uiLang ? App.store.uiLang() : "en") === "ur";
  };

  // A translation in the current interface language.
  App.meaning = function (word) {
    return App.isUr() ? word.ur : word.en;
  };
})();

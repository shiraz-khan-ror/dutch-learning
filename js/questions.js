// Question builders: multiple choice, listening, sentence context, typing, matching.
(function () {
  const App = (window.App = window.App || {});
  const Q = {};

  function norm(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[\u2019\u2018`]/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  function shuffle(arr, rng) {
    return App.store.shuffle(arr, rng);
  }

  function escapeRe(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function exampleContains(word) {
    if (!word || !word.xNl) return false;
    try {
      return new RegExp("(^|[^\\p{L}])" + escapeRe(word.nl) + "($|[^\\p{L}])", "iu").test(word.xNl);
    } catch (e) {
      return word.xNl.toLowerCase().includes(word.nl.toLowerCase());
    }
  }

  function blankExample(word) {
    if (!exampleContains(word)) return null;
    // Blank the first whole-word match, so "en" never matches inside "een".
    const re = new RegExp("(^|[^\\p{L}])(" + escapeRe(word.nl) + ")(?=$|[^\\p{L}])", "iu");
    const m = re.exec(word.xNl);
    if (!m) return null;
    const start = m.index + m[1].length;
    return {
      before: word.xNl.slice(0, start),
      answer: m[2],
      after: word.xNl.slice(start + m[2].length)
    };
  }

  // Typing accepts the noun with or without its article, ignoring case and accents.
  function checkTyping(word, input) {
    const n = norm(input);
    if (!n) return false;
    return new Set([norm(word.nl), norm(word.full)]).has(n);
  }

  function distractors(target, field, count, rng) {
    const cat = App.store.catalog();
    const used = new Set([norm(field(target))]);
    const out = [];
    const tiers = [
      cat.words.filter((w) => w.unitId === target.unitId && w.id !== target.id),
      cat.words.filter((w) => w.levelId === target.levelId && w.unitId !== target.unitId),
      cat.words.filter((w) => w.levelId !== target.levelId)
    ];
    for (const tier of tiers) {
      if (out.length >= count) break;
      for (const w of shuffle(tier, rng)) {
        if (out.length >= count) break;
        const value = field(w);
        if (!value || used.has(norm(value))) continue;
        used.add(norm(value));
        out.push({ word: w, value });
      }
    }
    return out;
  }

  function buildOptions(correctText, wrongs, lang, rng) {
    const options = [{ text: correctText, lang, correct: true }].concat(
      wrongs.map((w) => ({ text: w.value, lang, correct: false }))
    );
    return shuffle(options, rng);
  }

  function meaningField(uiLang) {
    return uiLang === "ur" ? "ur" : "en";
  }

  // Question types available for a word in a given mode.
  // opts: { quiz: true } | { listening: true } | { typing: true }
  function questionTypes(word, uiLang, hasVoice, opts, rng) {
    opts = opts || {};
    const m = meaningField(uiLang);
    if (opts.listening) {
      if (hasVoice) return ["listen-meaning", "listen-word"];
      return ["nl-" + m, "nl-" + (m === "en" ? "ur" : "en")];
    }
    if (opts.typing) {
      const types = ["type-" + m];
      if (blankExample(word)) types.push("type-context");
      return types;
    }
    const types = ["nl-" + m, m + "-nl"];
    if (hasVoice) types.push("listen-meaning", "listen-word");
    if (blankExample(word)) types.push("context");
    return types;
  }

  function makeQuestion(type, target, uiLang, rng) {
    const m = meaningField(uiLang);
    const base = { wordId: target.id, word: target, qtype: type, lang: uiLang };
    const word = target;

    const meaningPrompt = (meaningLang, qtype) => {
      const field = (w) => w[meaningLang];
      const wrongs = distractors(word, field, 3, rng);
      return Object.assign({}, base, {
        kind: "mcq",
        labelKey: meaningLang === "ur" ? "prompt_nl_ur" : "prompt_nl_en",
        promptText: word.full,
        promptLang: "nl",
        promptAudio: word.full,
        listen: false,
        sentence: null,
        options: buildOptions(word[meaningLang], wrongs, meaningLang, rng)
      });
    };

    const dutchPrompt = (qtype) => {
      const wrongs = distractors(word, (w) => w.full, 3, rng);
      return Object.assign({}, base, {
        kind: "mcq",
        labelKey: m === "ur" ? "prompt_ur_nl" : "prompt_en_nl",
        promptText: word[m],
        promptLang: m,
        promptAudio: null,
        listen: false,
        sentence: null,
        options: buildOptions(word.full, wrongs, "nl", rng)
      });
    };

    switch (type) {
      case "nl-en":
        return meaningPrompt("en", type);
      case "nl-ur":
        return meaningPrompt("ur", type);
      case "en-nl":
      case "ur-nl":
        return dutchPrompt(type);
      case "listen-meaning": {
        const wrongs = distractors(word, (w) => w[m], 3, rng);
        return Object.assign({}, base, {
          kind: "mcq",
          labelKey: "prompt_listen_meaning",
          promptText: null,
          promptLang: null,
          promptAudio: word.full,
          listen: true,
          sentence: null,
          options: buildOptions(word[m], wrongs, m, rng)
        });
      }
      case "listen-word": {
        const wrongs = distractors(word, (w) => w.full, 3, rng);
        return Object.assign({}, base, {
          kind: "mcq",
          labelKey: "prompt_listen_word",
          promptText: null,
          promptLang: null,
          promptAudio: word.full,
          listen: true,
          sentence: null,
          options: buildOptions(word.full, wrongs, "nl", rng)
        });
      }
      case "context": {
        const blank = blankExample(word);
        if (!blank) return meaningPrompt(m, type);
        const wrongs = distractors(word, (w) => w.nl, 3, rng);
        return Object.assign({}, base, {
          kind: "mcq",
          labelKey: "prompt_context",
          promptText: null,
          promptLang: null,
          promptAudio: null,
          listen: false,
          sentence: blank,
          options: buildOptions(blank.answer, wrongs.map((w) => ({ value: w.value })), "nl", rng)
        });
      }
      case "type-en":
      case "type-ur": {
        const lang = type === "type-en" ? "en" : "ur";
        return Object.assign({}, base, {
          kind: "typing",
          labelKey: lang === "ur" ? "prompt_type_ur" : "prompt_type_en",
          promptText: word[lang],
          promptLang: lang,
          promptAudio: null,
          sentence: null,
          hint: word.art ? word.art + " …" : "",
          word
        });
      }
      case "type-context": {
        const blank = blankExample(word);
        if (!blank) {
          const mType = m === "ur" ? "type-ur" : "type-en";
          return makeQuestion(mType, word, uiLang, rng);
        }
        return Object.assign({}, base, {
          kind: "typing",
          labelKey: "prompt_type_context",
          promptText: null,
          promptLang: null,
          promptAudio: null,
          sentence: blank,
          hint: word.art ? word.art + " …" : "",
          word
        });
      }
      default:
        return meaningPrompt(m, type);
    }
  }

  Object.assign(Q, {
    norm,
    shuffle,
    exampleContains,
    blankExample,
    checkTyping,
    distractors,
    questionTypes,
    makeQuestion,
    meaningField
  });

  App.questions = Q;
})();

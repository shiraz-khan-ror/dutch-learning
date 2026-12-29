# Darwaza Dutch

Learn Dutch from **English** and **Urdu**, step by step — CEFR **A0 to B1**.

Darwaza Dutch is a standalone, zero-build web app: plain HTML, CSS and JavaScript with no install step and no backend. Progress is saved in your browser's `localStorage`.

## Run it

Either:

- **Double-click `index.html`** to open it directly in your browser, or
- Serve the folder locally (recommended if your browser restricts local files):

```bash
cd dutch-learning
python3 -m http.server 8080
# then open http://localhost:8080/
```

Everything is static, so it also works on GitHub Pages, Netlify, any static host, or offline.

## What's inside

| Level | Units | Words |
| ----- | ----- | ----- |
| A0 — Absolute beginner | 12 | 150 |
| A1 — Beginner | 14 | 168 |
| A2 — Elementary | 21 | 252 |
| B1 — Intermediate | 8 | 98 |
| **Total** | **55** | **668** |

Every word includes:

- Dutch word with article (`de` / `het`) for nouns, plus the plural where relevant
- English translation
- Urdu translation (Nastaliq)
- Part of speech
- A trilingual example sentence (Dutch + English + Urdu)

### Pages

- **Home** — progress summary, daily goal and streak, level cards with a recommended next level, an exam-prep banner, quick-start tiles for every practice mode, and a "Word of the day".
- **Level** — units in the level, with Study / Quiz / Match shortcuts and an expandable word list per unit.
- **Words** — search all 668 words (Dutch, English, Urdu or example sentences, accent-insensitive), filter by level or unit, and load more results.
- **Practice** — pick a mode and which words to practise (smart mix, due reviews, a level, or all words).
- **Exam** — preparation for the Dutch citizenship / integration exam (*inburgeringsexamen* A2): what each exam part involves, links to A2 practice, and a free KNM quiz.
- **Word hacks** (`#/hacks`) — "instant vocabulary": 12 English→Dutch suffix swaps (*woordvorming*), e.g. -tion → -tie (information → informatie), -ity → -iteit, -ic/-ical → -isch, -ism → -isme, -ous → -eus, -ly → -lijk, with 71 examples (audio + Urdu), watch-out notes for false friends and exceptions, the de/het gender hack (-tie, -teit, -heid, -ing → de; -isme, -je → het) and a 10-question pattern quiz (+5 XP per correct answer). Has its own **Hacks** tab in the menu and is also linked from Home and the Words page.
- **Guide** (`#/guide`) — *Uitspraak* and *zinsbouw*. Pronunciation: the six vowel pairs (ui, eu, ij/ei, oe, ou/au, ie), the short/long spelling rule (man/maan, bom/bomen), tricky consonants (g/ch, sch, v, w, j), all with audio and Urdu sound comparisons, plus a minimal-pairs listening quiz (man or maan?). Sentences: the "sentence train" with the four rules from A0 to B1 (verb second, Time–Manner–Place, the two-verb sandwich, sub-clauses with omdat/dat/als), an animated inversion demo and a tap-to-build sentence builder.
- **Grammar in small steps** (Guide page, section 3) — short lessons on the present tense, the perfectum (hebben/zijn, 't kofschip), separable verbs and plurals, with tables, audio examples and a 10-question drill.
- **Exam plan** (Home) — enter your exam date for a countdown and a daily task list (words, mistakes, a KNM quiz, the skill of the day and a weekly mock exam in the last three weeks) that ticks itself off as you practise.
- **Record yourself** (Spreken) — record your spoken answer, play it back and compare it with the model answer. In Chrome, Edge and Safari the app also shows which Dutch words the computer heard. Recordings stay on your device.
- **Real-life reading** (Lezen) — besides the exam-style texts, six everyday texts: a letter from the Belastingdienst, an energy bill, a bus timetable, a school letter, a flu-jab invitation and a notice about the water being off. Each reading session uses six texts and shows ones you haven't read first.
- **Writing toolkit** (Exam page) — how to start and end a short message (formal and informal), sentence starters with audio, a Dutch form to practise (date, postcode and phone formats are checked) and tips for the writing exam.
- **Survival phrases** (Exam page) — 19 sentences for when you don't understand, need help, or want to give your opinion in the Spreken exam, each with normal and slow audio.
- **Exam-day guide** (Exam page) — what to bring, how the exam day goes, tips for during the exam and what happens after, with a tick-off checklist for the week before.
- **Mistake notebook** (`#/mistakes`) — every word and KNM question you got wrong, with one-tap practice. Words leave the list after two right answers.
- **Progress** — overall mastery, progress by level, recent sessions, settings, installing the app, and backing up/restoring your progress as a file.

### Practice modes

| Mode | Session length | What it does |
| ---- | -------------- | ------------ |
| Flashcards | up to 20 words | See the Dutch word, reveal translations + example, then rate yourself Again / Hard / Good / Easy. |
| Quiz | 10 questions | Mixed multiple choice: meaning both ways, listening, and fill-in-the-blank sentences. |
| Listening | 10 questions | Hear a Dutch word and pick the meaning (or the correct spelling). |
| Typing | 10 questions | See English or Urdu and type the Dutch word (article optional, accents/case ignored). |
| Match | 3 rounds × 6 pairs | Pair Dutch words with their meanings. |
| Smart session | 12 words | Picks due reviews and weak words first, mixing flashcards (new words) and quiz questions (review words). |

Keyboard shortcuts are available in sessions: `1`–`4` to choose options or grade cards, `Enter` to reveal/continue, and `Esc` to exit.

### Exam preparation (inburgeringsexamen A2)

The **Exam** page (`#/exam`) helps you prepare for Dutch citizenship through naturalisation:

- An overview of the five exam parts — **Lezen** (reading), **Luisteren** (listening), **Spreken** (speaking), **Schrijven** (writing) and **KNM** (*Kennis van de Nederlandse Maatschappij*) — with exam durations, plus a note about ONA and the participation declaration (PVT).
- One-click A2 practice for the four language parts: reading → quiz, listening → listening, speaking → flashcards, writing → typing (all scoped to A2).
- A **KNM quiz**: 32 questions covering the 8 KNM themes (work & income, manners/values & norms, housing, health, history & geography, authorities & services, government & rule of law, education & upbringing). Each session gives 10 random questions (or all 4 questions of a chosen theme). Questions are in simple Dutch with an English or Urdu translation, and the answer feedback explains the rule in Dutch, English and Urdu.
- KNM progress is tracked per question (seen / correct) and shown on the exam page, with a per-theme breakdown. KNM sessions earn 10 XP per correct answer and appear in Progress → Recent sessions.

Darwaza Dutch is an unofficial study aid and is not connected to DUO or the IND. Rules, costs and exam formats can change — always check [inburgeren.nl](https://www.inburgeren.nl) and [ind.nl](https://www.ind.nl).

Dutch words and example sentences use the browser's built-in **Web Speech API** (`nl-NL`). No audio files or network calls are needed.

- If your browser/OS has a Dutch voice, words are spoken automatically on flashcards (when autoplay is on) and listening questions.
- If no Dutch voice is installed, the app still works: listening questions fall back to written prompts and a notice explains that no Dutch voice was found.
- You can test your voice and switch between normal and slow (0.6×) speed on the **Progress → Settings** card. On macOS you can add a Dutch voice under System Settings → Accessibility → Spoken Content → System Voice → Manage Voices.

### Spaced repetition & progress

- Each word moves through SRS boxes `0–6` with review intervals of 5 minutes, 1 day, 3 days, 7 days, 14 days, 30 days and 60 days. A word counts as **mastered** from box 4 (14 days).
- Answering correctly moves a word up a box; a wrong answer puts it back in box 0 for a quick review.
- Progress, XP (daily goal 50 XP), streaks, recent sessions, KNM exam progress and settings are stored in `localStorage` under the key `taalmaatje.v1` (kept from the app's original name, Taalmaatje, so saved progress is not lost).
- Reset progress any time from Progress → Settings. The reset keeps your UI language and preferences.

### Interface language

Switch between **English** and **Urdu (اردو)** from the top bar or Settings. In Urdu mode the whole interface is right-to-left, while Dutch words and examples stay left-to-right in a Latin font. Meanings are always shown in both English and Urdu on cards and in the dictionary.

## Add or edit vocabulary

Vocab lives in four files: `js/data-a0.js`, `js/data-a1.js`, `js/data-a2.js`, `js/data-b1.js`.

Each file pushes one level onto `window.DUTCH_LEVELS`:

```js
window.DUTCH_LEVELS.push({
  id: "A0",
  title: { en: "Absolute beginner", ur: "بالکل ابتدائی" },
  blurb: { en: "…", ur: "…" },
  units: [
    {
      id: "a0-greetings",
      emoji: "👋",
      title: { en: "Greetings & politeness", ur: "…" },
      words: [
        {
          nl: "hallo", en: "hello", ur: "ہیلو", pos: "phrase",
          xNl: "Hallo, hoe gaat het?", xEn: "Hello, how are you?", xUr: "ہیلو، آپ کیسے ہیں؟"
        },
        {
          nl: "kaas", en: "cheese", ur: "پنیر", pos: "noun",
          art: "de", pl: "kazen",
          xNl: "Ik eet graag kaas.", xEn: "I like eating cheese.", xUr: "…"
        }
      ]
    }
  ]
});
```

Word IDs are generated automatically as `<unit-id>-<index>`. Keep unit IDs unique and avoid duplicate Dutch headwords (the validator checks this). After editing, run the validator.

## Add or edit KNM questions

KNM exam questions live in `js/exam-knm.js` (`window.EXAM_KNM`). Each question has a unique `id`, a `theme` (one of the 8 theme ids in `EXAM_KNM.themes`), the Dutch question `q`, English and Urdu translations `en`/`ur`, exactly four `options` (`{ nl, en, ur, correct }`), and an `explain` in all three languages:

```js
{
  id: "knm-werk-5",
  theme: "werk",
  q: "…", en: "…", ur: "…",
  options: [
    { nl: "…", en: "…", ur: "…", correct: true },
    { nl: "…", en: "…", ur: "…" },
    { nl: "…", en: "…", ur: "…" },
    { nl: "…", en: "…", ur: "…" }
  ],
  explain: { nl: "…", en: "…", ur: "…" }
}
```

Run `node test/exam.test.js` afterwards to check the bank.

## Project structure

```
dutch-learning/
├── index.html          # entry point (loads fonts, CSS and classic scripts)
├── manifest.webmanifest  # PWA manifest (name, icons, standalone display)
├── sw.js               # service worker: offline support
├── icons/              # app icons (door logo, SVG + PNG sizes)
├── css/styles.css      # full UI, sessions, RTL/Urdu and responsive styles
├── js/
│   ├── data-a0.js … data-b1.js   # vocabulary (668 words)
│   ├── i18n.js         # English/Urdu strings, escaping and number formatting
│   ├── speech.js       # Dutch text-to-speech + small Web Audio sound effects
│   ├── store.js        # catalog, localStorage progress, SRS, XP, word selection
│   ├── questions.js    # question builders, answer checking, distractors
│   ├── session.js      # session engine (flashcards, quiz, listening, typing, match, smart)
│   ├── exam-knm.js     # KNM question bank (8 themes, 32 questions, NL/EN/UR)
│   ├── recorder.js     # microphone recording for speaking practice
│   ├── exam-day.js     # exam-day guide + checklist
│   ├── phrases.js      # survival phrases with audio
│   ├── writing-kit.js  # writing toolkit + form practice
│   ├── exam.js         # exam prep page + KNM quiz engine
│   ├── word-hacks-data.js  # suffix-swap patterns (window.WORD_HACKS)
│   ├── word-hacks.js   # Word hacks page + pattern quiz
│   ├── guide-data.js   # pronunciation + sentence-building content (window.GUIDE)
│   ├── grammar-data.js # grammar lessons + drill bank
│   ├── grammar.js      # grammar section + drill
│   ├── guide.js        # Guide page, minimal-pairs quiz, sentence builder
│   ├── study-plan.js   # exam countdown + daily plan
│   ├── pwa.js          # service worker registration + install button
│   └── app.js          # app shell, routing, pages, settings, session overlay
└── test/
    ├── validate-data.js  # offline vocabulary validator
    ├── logic.test.js     # offline store/question logic tests
    ├── exam.test.js      # offline exam page, KNM bank, store + quiz engine tests
    ├── hacks.test.js     # Word hacks data, quiz builder, page and quiz flow
    ├── guide.test.js     # Guide data, page, minimal-pairs quiz and sentence builder
    ├── study.test.js     # backup, exam date, mistake notebook, daily plan
    └── pwa.test.js       # manifest, icons, service worker file list, install logic
```

## Install it as an app

Darwaza Dutch is an installable web app (PWA). Open the live site, then:

- **Android / Chrome / Edge:** Progress → Settings → **Install the app**, or the browser menu → *Install app*.
- **iPhone / iPad (Safari):** tap **Share** → **Add to Home Screen**.

The installed app opens full-screen and works **offline** (the service worker `sw.js` keeps a copy of every file). Offline mode needs the site to be served over http(s); opening `index.html` from disk still works, just without offline caching.

## Tests

No dependencies are required; the tests run with Node:

```bash
node test/validate-data.js
node test/logic.test.js
node test/exam.test.js
node test/hacks.test.js
node test/guide.test.js
node test/study.test.js
node test/pwa.test.js
```

- `validate-data.js` checks every level, unit and word for required fields, valid articles, unique Dutch headwords, and example sentences containing the headword.
- `logic.test.js` exercises the store (catalog, SRS grading, XP, stats, word selection) and question helpers (typing checks, blanks, distractors).
- `exam.test.js` checks the KNM question bank, question selection, KNM progress persistence/reset, EN/UR i18n key parity, the exam page markup and the KNM quiz flow (answers, keyboard, results, review, XP, sessions).

## Notes

- Routing uses hash URLs (`#/`, `#/level/A0`, `#/words`, `#/practice`, `#/exam`, `#/hacks`, `#/guide`, `#/mistakes`, `#/progress`), with query params such as `#/words?level=A1`, `#/practice?mode=quiz&scope=level=A0`, and `#/progress?focus=settings`.
- Fonts (Plus Jakarta Sans and Noto Nastaliq Urdu) load from Google Fonts when online; offline, the app falls back to system fonts.
- Best experienced in a modern browser (Chrome, Edge, Safari or Firefox) with sound enabled.

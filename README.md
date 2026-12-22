# Taalmaatje

Learn Dutch from **English** and **Urdu**, step by step — CEFR **A0 to B1**.

Taalmaatje is a standalone, zero-build web app: plain HTML, CSS and JavaScript with no install step and no backend. Progress is saved in your browser's `localStorage`.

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
| A0 — Absolute beginner | 7 | 86 |
| A1 — Beginner | 8 | 96 |
| A2 — Elementary | 8 | 96 |
| B1 — Intermediate | 8 | 98 |
| **Total** | **31** | **376** |

Every word includes:

- Dutch word with article (`de` / `het`) for nouns, plus the plural where relevant
- English translation
- Urdu translation (Nastaliq)
- Part of speech
- A trilingual example sentence (Dutch + English + Urdu)

### Pages

- **Home** — progress summary, daily goal and streak, level cards with a recommended next level, quick-start tiles for every practice mode, and a "Word of the day".
- **Level** — units in the level, with Study / Quiz / Match shortcuts and an expandable word list per unit.
- **Words** — search all 376 words (Dutch, English, Urdu or example sentences, accent-insensitive), filter by level or unit, and load more results.
- **Practice** — pick a mode and which words to practise (smart mix, due reviews, a level, or all words).
- **Progress** — overall mastery, progress by level, recent sessions, and settings.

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

### Audio

Dutch words and example sentences use the browser's built-in **Web Speech API** (`nl-NL`). No audio files or network calls are needed.

- If your browser/OS has a Dutch voice, words are spoken automatically on flashcards (when autoplay is on) and listening questions.
- If no Dutch voice is installed, the app still works: listening questions fall back to written prompts and a notice explains that no Dutch voice was found.
- You can test your voice and switch between normal and slow (0.6×) speed on the **Progress → Settings** card. On macOS you can add a Dutch voice under System Settings → Accessibility → Spoken Content → System Voice → Manage Voices.

### Spaced repetition & progress

- Each word moves through SRS boxes `0–6` with review intervals of 5 minutes, 1 day, 3 days, 7 days, 14 days, 30 days and 60 days. A word counts as **mastered** from box 4 (14 days).
- Answering correctly moves a word up a box; a wrong answer puts it back in box 0 for a quick review.
- Progress, XP (daily goal 50 XP), streaks, recent sessions and settings are stored in `localStorage` under the key `taalmaatje.v1`.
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

## Project structure

```
dutch-learning/
├── index.html          # entry point (loads fonts, CSS and classic scripts)
├── css/styles.css      # full UI, sessions, RTL/Urdu and responsive styles
├── js/
│   ├── data-a0.js … data-b1.js   # vocabulary (376 words)
│   ├── i18n.js         # English/Urdu strings, escaping and number formatting
│   ├── speech.js       # Dutch text-to-speech + small Web Audio sound effects
│   ├── store.js        # catalog, localStorage progress, SRS, XP, word selection
│   ├── questions.js    # question builders, answer checking, distractors
│   ├── session.js      # session engine (flashcards, quiz, listening, typing, match, smart)
│   └── app.js          # app shell, routing, pages, settings, session overlay
└── test/
    ├── validate-data.js  # offline vocabulary validator
    └── logic.test.js     # offline store/question logic tests
```

## Tests

No dependencies are required; the tests run with Node:

```bash
node test/validate-data.js
node test/logic.test.js
```

- `validate-data.js` checks every level, unit and word for required fields, valid articles, unique Dutch headwords, and example sentences containing the headword.
- `logic.test.js` exercises the store (catalog, SRS grading, XP, stats, word selection) and question helpers (typing checks, blanks, distractors).

## Notes

- Routing uses hash URLs (`#/`, `#/level/A0`, `#/words`, `#/practice`, `#/progress`), with query params such as `#/words?level=A1`, `#/practice?mode=quiz&scope=level:A0`, and `#/progress?focus=settings`.
- Fonts (Plus Jakarta Sans and Noto Nastaliq Urdu) load from Google Fonts when online; offline, the app falls back to system fonts.
- Best experienced in a modern browser (Chrome, Edge, Safari or Firefox) with sound enabled.

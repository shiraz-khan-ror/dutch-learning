# AGENTS.md — Darwaza Dutch (Dutch-learning app)

Project memory for AI assistants working on this app. Read this first, then `README.md` for the user-facing guide.

## What this is

**Darwaza Dutch** (renamed from *Taalmaatje* on 2026-12-29 because that name is widely used; *darwaza* = دروازہ, door) is a standalone Dutch-learning web app for learning Dutch from **English and Urdu**, CEFR **A0–B1**, with an exam-prep section for Dutch citizenship (*inburgeringsexamen* A2 / KNM). It is fully built and verified (as of 2026-12-22); there is no pending work unless the user asks for changes or additions.

- Location: `/Users/shiraz/projects/dutch-learning`
- Git repo published on GitHub: `shiraz-khan-ror/dutch-learning` (`main`), GitHub Pages auto-deploys on push to https://shiraz-khan-ror.github.io/dutch-learning/.
- No build step, no `package.json`, no dependencies.
- **Installable PWA** (2026-12-29): `manifest.webmanifest` (relative `start_url`/`scope` `./` so it works under `/dutch-learning/`), icons in `icons/` (door logo: `icon.svg` → PNGs rendered with `rsvg-convert`: `icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png` 180), service worker `sw.js` (network-first, cache fallback; fonts cache-first; `VERSION` `dd-vN` — bump when the `PRECACHE` list changes; **add every new js/css/icon file to `PRECACHE`**, `test/pwa.test.js` fails otherwise), `js/pwa.js` (`App.pwa`: registers `sw.js` only on http(s) so `file://` keeps working; `installState()` = installed | prompt | ios | manual; `promptInstall()`; fires `dd:pwa` → progress page re-renders). Settings has an "Install the app" row (`install_*` keys). The brand mark is the same door as an inline SVG.
- Unrelated to `/Users/shiraz/projects/webapp` (the Appical Rails repo) and `/Users/shiraz/projects/translator`. Do not mix changes across these projects.
- User preference: build/change things in **small pieces** (small edits and short responses, not giant rewrites).

## Run it

- Open `index.html` directly (`file://` works, including `localStorage`), or
- From the project folder: `python3 -m http.server 8080` → http://localhost:8080/
- A server was left running on port 8080 in the last session (`pkill -f "http.server 8080"` stops it).

## Features

- **Pages** (hash routes): `#/` home, `#/level/:id` (e.g. `#/level/A0`), `#/words`, `#/practice`, `#/exam`, `#/hacks`, `#/guide`, `#/mistakes`, `#/progress`.
  - Query params: words `?level=A1` / `?unit=a0-food`; practice `?mode=quiz&scope=level:A0`; progress `?focus=settings`.
  - Settings live inline on the Progress page (`#settings` anchor). The top-bar gear goes to `#/progress?focus=settings` or scrolls to settings.
  - Top nav and bottom nav have 7 items: Home, Words, Hacks, Guide, Practice, Exam, Progress (`NAV` in app.js; `nav_hacks` = "Hacks" / "گُر", `nav_guide` = "Guide" / "رہنما"). The topbar is capped at 1120px, so `.brand-tag` is always hidden, `.nav-link` padding is 12px, and top-nav icons hide at ≤1360px; verified ≥25px spare room from 881px up. Bottom nav (≤880px) labels are nowrap/ellipsis, Urdu 11px; ≤420px uses 10px labels (EN + UR) so all 7 fit from 320px up — measure after `document.fonts.ready`, the web fonts are wider than the fallbacks.
- **Exam prep page (`#/exam`)** for Dutch citizenship / `inburgeringsexamen` A2:
  - Hero (intro, fact chips A2 / 5 parts / €50 per part, unofficial disclaimer + real links to inburgeren.nl and ind.nl), 6 part cards (Lezen → quiz, Luisteren → listening, Spreken → flashcards, Schrijven → typing, all `#/practice?mode=...&scope=level:A2`; KNM → starts KNM quiz; ONA & PVT info), KNM section (`#knm`: stats + 10-question start button + 8 theme tiles) and tips.
  - Later additions (see `js/exam.js`, `js/exam-skills.js`, tests in `test/exam.test.js`): KNM bank grew to **96 questions (12 per theme)**; KNM modes = mixed 10, per theme, **40-question timed mock** (`MOCK_TIME` 45 min, pass target `MOCK_TARGET` 26, 5 per theme via `buildMock`) and **weak-question review** (`weakQuestions`, last answer wrong; `recordKnm` stores `lastOk`); **exam-style skill sessions** `App.examSkills` with data in `js/exam-skills-data.js` (`window.EXAM_SKILLS`: Lezen 12 texts/24 MCQs — lz-7…lz-12 are `kind: "real"` real-life texts (Belastingdienst letter, energy bill, bus timetable, school letter, flu-jab invite, water-off notice); a session uses 6 texts (`LEZEN_TEXTS`, `pickTexts`: unread first in data order, then read ones shuffled; `item.txTotal` drives "Text n of 6"), the Lezen card has a 📬 `data-exam-skill="lezen-real"` button (start `{ skill: "lezen-real" }` or `set: "real"` → only real texts, scope `skill_real_scope`), `counts().lezen.real`; readiness Lezen target = all 24 questions; passages use `white-space: pre-line`, so no column alignment with spaces — Luisteren 8 TTS clips, Spreken 10 self-rated prompts, Schrijven 6 self-rated writing tasks with word count + checklist), progress via `store.recordSkill`/`skillProgress`; **readiness dashboard** `App.exam.readiness()` (weights: A2 words 20%, KNM 25%, Lezen 15%, Luisteren 15%, Spreken 12.5%, Schrijven 12.5%; motivational, not official); **exam topic vocabulary** `js/exam-vocab.js` (`window.EXAM_VOCAB`: 7 topics of 32–40 existing headwords — werk, wonen, zorg, instanties, onderwijs, samenleving, dagelijks) rendered as `[data-topic-card]` tiles with quiz/flashcards buttons (`data-topic` + `data-topic-mode`), started by app's `startTopicSession` with scope `{ type: "words", words }` and label `vocab_scope`. Headwords must exist in the vocab data and appear in only one topic (`test/exam.test.js` checks this); when adding vocab, also add the exam-relevant words to a topic.
  - **KNM bank** `js/exam-knm.js` (`window.EXAM_KNM`): 8 themes (werk, omgang, wonen, zorg, historie, instanties, staat, onderwijs) × 12 questions = 96 trilingual questions; each has `{ id, theme, q, en, ur, options: [{ nl, en, ur, correct }] × 4, explain: { nl, en, ur } }`; exactly one correct option per question.
  - **KNM quiz engine** `js/exam.js` (`App.exam`): separate from `session.js`, renders inside `#session-overlay` using `.session[data-mode="knm"]` + session CSS classes. 10 random questions (`buildQuestions(themeId, rng)`), or all 12 for a chosen theme. Dutch question + UI-language translation, options show Dutch + UI-language meaning, feedback shows correct answer + trilingual explanation (`example-box`). Correct = +10 XP, `App.store.recordKnm(id, ok)`; keyboard `1`–`4` select, `Enter` next, `Space` audio, `Esc` exit (confirm via `session_leave` only if ≥1 answered). Results: accuracy ring, XP, wrong-question review with correct Dutch answer + translation, "Practise again" and "Back to exam prep" (exits overlay, exam page re-renders with updated stats). Logs session `{ mode: "knm", scope: "KNM" or "KNM · <theme>", correct, total, xp }`; progress page shows it via `MODE_ICONS.knm = "exam"` and `session_knm`.
- **Word hacks page (`#/hacks`)** — word formation / suffix swaps (*woordvorming*, *achtervoegsels*): data `js/word-hacks-data.js` (`window.WORD_HACKS.patterns`: 12 patterns `{ id, en, nl, suffix, kind: de|het|adj, rule:{en,ur}, note?, examples:[{en,nl,art,ur}] }`, 71 examples), engine `js/word-hacks.js` (`App.wordHacks`: `renderPage`, `quizPool` (only examples ending in the suffix), `distractors`, `buildQuiz(rng)`, inline quiz 10 Qs, +5 XP each, logs `{ mode: "hacks", scope: t("hacks_title") }`, `MODE_ICONS.hacks = "sparkles"`). Includes the de/het gender section (`#gender`) and quiz (`#hacks-quiz-card`). Linked from a purple `.hacks-banner` on Home (after the exam banner) and a button on the Words page head, plus its own nav tab. Urdu text uses `isolateLatin()` (LRI/PDI) so endings like `-tie` don't flip in RTL. Content corrections vs. common cheat sheets: `het station` (not "statie"), `mogelijk` is not an -ly swap, `artiest` is an -ist exception, famous = `beroemd` (not "fameus"), -isme words are het. Keys prefixed `hacks_*`, `home_hacks_*`, `words_hacks_link`, `session_hacks`.
- **Guide page (`#/guide`)** — Section 1 *Uitspraak* (pronunciation) + Section 2 *Zinsbouw* (sentence building). Data `js/guide-data.js` (`window.GUIDE`: `vowels` 6 (ui, eu, ij/ei, oe, ou/au, ie), `lengths` 5 short/long pairs (man/maan, bom/boom, zon/zoon, mannen/manen, bommen/bomen), `consonants` 5 (g/ch, sch, v, w, j), `pairs` 12 real-word minimal pairs (no made-up words like "huus": the TTS reads them badly), `rules` 4 (v2, tmp, sandwich, sub) with sentence-train `slots: [text, role, slotNo?]`, `builder` 14 items A0→B1 `{ chunks (correct order), alt, verbs, lock }`). Urdu tips compare with Urdu sounds (g/ch = خ, w = و in وقت, oe = پھول, ie = تیر). Engine `js/guide.js` (`App.guide`): sound cards with the spelling `<mark>`ed in each example, short/long card, colour-coded `.g-train`/`.g-car.role-*` trains with audio, an inversion FLIP demo in the V2 card (`data-g-demo-toggle`: Ik werk vandaag thuis ↔ Vandaag werk ik thuis, verb car stays in slot 2), **minimal-pairs quiz** (`App.guide.pairs`, 10 rounds, +3 XP, plays the word via `App.speech.dutch` on start/next, refuses to start without a Dutch voice and shows `guide_pairs_novoice`, logs mode `pairs`) and **sentence builder** (`App.guide.builder`, 8 items kept in level order, tap blocks into numbered slots, slot 2 marked `verb-slot` when `lock`, `isCorrectOrder` ignores case/commas and accepts `alt` orders, +6 XP, logs mode `builder`). `MODE_ICONS.pairs = "headphones"`, `builder = "shuffle"`. English inside Urdu pages uses `dir="ltr"` spans. Keys prefixed `guide_*` (incl. `guide_role_*`, `guide_rule_*`), `nav_guide`, `session_pairs`, `session_builder`.
- **Grammar (Guide section 3 `#g-grammar`, 2026-12-29)** — data `js/grammar-data.js` (`window.GRAMMAR`: `lessons` present / perfect ('t kofschip, hebben vs zijn, no ge- after be-/ge-/her-/ont-/ver-) / separable / plural, each `{ id, nl, title, intro, table: [[nl, string (Dutch, gets audio) | {en, ur}]], rules[{en,ur}], examples[{nl,en,ur}] }`; `drill` 24 items `{ id, lesson, q, options (options[0] correct), explain{en,ur} }`), engine `js/grammar.js` (`App.grammar`: `sectionHtml`, `bind(root)`, `buildDrill(rng, n=10)`, inline drill `data-gd` / `data-gd-opt`, +5 XP, logs mode `grammar` (`MODE_ICONS.grammar = "book"`), de/het card links to `#/hacks`). Guide has a 5th jump chip `guide_jump_grammar`. Urdu text with Dutch inside goes through **`App.isoLatin(s)`** (i18n.js: wraps Latin runs in LRI/PDI; call before `esc`) — use it whenever Urdu sentences contain Dutch phrases with spaces/punctuation. Keys `gram_*`, `session_grammar`. Tests in `guide.test.js`.
- **Exam plan (Home card `#plan`, 2026-12-29)** — `js/study-plan.js` (`App.studyPlan`): exam date in `state.plan.examDate` (`store.examDate()/setExamDate()`, kept by reset), `daysLeft` in whole local calendar days, phases none/steady(>60)/build(≤60)/final(≤21)/last(≤7)/today/past, daily tasks = words (smart; due capped 12), mistakes (if any), one KNM quiz, skill of the day (rotates lezen/luisteren/spreken/schrijven by day number), KNM mock when ≤21 days and none in the last 7 days. Tasks tick off from **today's sessions** (word modes without `tag: "mistakes"`, `knm` non-mock, skill mode, mock = knm scope matching /mock/). App's `planAction()` starts sessions; `examday` → `#/exam?focus=examday`.
- **Exam-day guide (Exam page `#examday`, 2026-12-29)** — `js/exam-day.js` (`App.examDay`): `GROUPS` before (6 tick-off items with ids `ed-*`, saved via `store.toggleChecklist`, cleared by reset) / day / during / after, each item `{ en, ur }` (practical tips only, no exam content; "rules can change, follow your invitation + inburgeren.nl"). `sectionHtml(store)` is inserted by `exam.js` before the tips; hero has a `data-examday-jump` button; `#/exam?focus=examday` (from the plan) scrolls there after `document.fonts.ready` (the page uses smooth scrolling, so measure after ~1.5s). Keys `examday_*`. `exam.test.js` doesn't load exam-day.js (its fake root throws on unknown selectors); tests are in `study.test.js`.
- **Speaking recorder (Spreken sessions, 2026-12-29)** — `js/recorder.js` (`App.recorder`: `supported()` = getUserMedia + MediaRecorder, `canTranscribe()` = (webkit)SpeechRecognition, `start()` → Promise (rejects when the mic is blocked), `stop()` → Promise `{ url (blob), transcript }` (nl-NL recognition, waits 600 ms for the last result), `cancel()`, `revoke(url)`, auto-stop after 60 s; nothing leaves the device). `exam-skills.js` `recorderHtml`/`toggleRec`: Spreken only, `data-action="rec"`, `S.recordings[itemId]` (re-record revokes the old blob URL), `S.recording`, `S.recError` → `rec_denied`; unsupported browsers see `rec_unsupported`; recordings are cancelled/revoked on next prompt, restart and exit (`dropRecordings`). Keys `rec_*`. Browser test: launch Chrome with `--use-fake-ui-for-media-stream --use-fake-device-for-media-stream` (fake mic = beep, so no transcript).
- **Writing toolkit (Exam page `#writing`, after the phrases)** — `js/writing-kit.js` (`App.writingKit`): `FRAME` (4 steps greet/why/ask/close, formal u vs informal je), `STARTERS` 6 groups (cancel, ask, invite, complain, thanks, about; `{ nl, en, ur }` + `data-audio`), a practice form `FIELDS` (8 Dutch labels: voornaam, achternaam, geboortedatum dd-mm-jjjj, adres "Straat 12", postcode "1234 AB" (lowercase/no space → `wk_err_postcode_style`), woonplaats, telefoon (10–11 digits, 0 or +31), email) with `checkField(kind, value)` → "" or an error key and `checkForm(values, root?)` → `{ ok, total, errors }`; nothing is saved. Tips `wk_tip_1..5`. Keys `wk_*`. Tests in `study.test.js`.
- **Survival phrases (Exam page `#phrases`, after the part cards)** — `js/phrases.js` (`App.phrases`): `GROUPS` understand (6) / ask (6) / speak (7, opinion + reason with omdat, for Spreken), each `{ nl, en, ur }`; every row has `data-audio` + `data-audio-slow` (🐢) buttons handled by app's global audio click handler; Dutch is `lang="nl" dir="ltr"`. Keys `phrases_*`. Tests in `study.test.js`.
- **Mistake notebook (`#/mistakes`)** — `store.mistakeWordIds()` = words with `wrong > 0` and `box < 2` (leave after two right answers), newest first; plus `App.exam.weakQuestions()` for KNM. Practise buttons start quiz/flashcards/typing with `tag: "mistakes"` (session.js now logs `tag` when given). Linked from the Progress page (`.mistakes-link`) and the plan.
- **Progress backup** — Settings rows "Back up your progress": `store.exportData()` (JSON `{ app: "darwaza-dutch", version, exportedAt, data }`, downloaded as `darwaza-dutch-progress-YYYY-MM-DD.json`) and `store.importData(text)` (accepts the wrapper or a raw state, needs `words` object + numeric `xp`, normalises via `normalize()`, confirm first). Keys `backup_*`, `plan_*`, `mistakes_*`.
  - Home has an `.exam-banner` between the levels grid and the quick tiles (`home_exam_*` keys, links to `#/exam`).
- **Word data**: 668 words, 55 units, 4 levels — A0: 12 units / 150 words, A1: 14 / 168, A2: 21 / 252, B1: 8 / 98. Batch 1 of the vocab expansion (2026-12-22) added `a0-questions` and `a1-key-verbs`, `a1-routine-verbs`, `a1-useful-verbs`; batch 2 added `a0-pronouns`, `a0-little-words`, `a1-prepositions`, `a1-time-words` (`weer` = weather, so "again" is `opnieuw`); batch 3 added `a2-shopping`, `a2-doctor`, `a2-municipality`, `a2-transport`; batch 4 added `a0-numbers-2`, `a0-months`, `a1-clock-dates`, `a2-phone` (headwords drop trailing "?" because typing answers keep punctuation); batch 5 added `a2-neighbours`, `a2-job-search`, `a2-children`, `a2-emergency` (`afval` already exists in B1, so waste uses `glasbak`); batch 6 added `a2-body-2`, `a2-health-2`, `a2-opinions`, `a2-verbs-2` (`haar` = her, so no "hair"). When adding words, update the hard-coded totals in `test/logic.test.js` (catalog test, `overallStats` total, A0 `levelStats` total, `pickWords` all); readiness and recommended-level tests derive their counts; append new units at the end of a level so existing word IDs (and saved progress) stay stable.
  - Each word: Dutch (`nl`), English (`en`), Urdu (`ur`), part of speech (`pos`), optional article `art` (`de`/`het`) and plural `pl`, trilingual example (`xNl`, `xEn`, `xUr`). `full` = `art + " " + nl` for nouns with an article, otherwise `nl`.
  - Data lives in `js/data-a0.js`, `js/data-a1.js`, `js/data-a2.js`, `js/data-b1.js`; each pushes onto `window.DUTCH_LEVELS`. Word IDs are generated as `<unit-id>-<index>`; keep unit IDs unique and Dutch headwords unique.
  - `README.md` documents the vocab entry format.
- **6 practice modes** (`SESSION_LENGTH` in `js/session.js`):
  - `flashcards` (up to 20): reveal both translations + example, grade Again / Hard / Good / Easy.
  - `quiz` (10): mixed multiple choice (meaning both ways, listening, fill-in-the-blank sentence).
  - `listening` (10): hear Dutch, pick meaning or spelling.
  - `typing` (10): see English or Urdu (or a gapped sentence) and type the Dutch; article optional, case/accent-insensitive; "Don't know" works with an empty input.
  - `match` (up to 18 words): rounds of 6 pairs (Dutch ↔ meaning); unit scope (12 words) = 2 rounds; pairs deduplicated by meaning; match has no 1–4 keyboard shortcuts.
  - `smart` (12): due reviews from any level first, then weak learning words and new words from the recommended level; unseen words become flashcards, seen words become quiz questions. If nothing is due, practice "Due for review (0)" falls back to fresh words after a notice.
- **Home quick tiles** start sessions scoped as expected (smart = smart 12, quiz = A0 scoped, etc.).
- **Words page**: search Dutch/English/Urdu + example sentences, accent-insensitive (`carriere` finds `de carrière`), level chips and unit select, load more (12 at a time).
- **Progress page**: overall mastery ring, per-level rows, recent sessions, settings (speech rate 1× / 0.6×, autoplay, sound effects, voice test, reset progress, interface language).

## Interface language (EN / UR)

- `js/i18n.js`: `App.i18n` dictionaries `en` and `ur` — **413 keys each, kept in sync** (including `hero_cta_due_one` for due = 1). `App.t(key, vars)`, `App.esc`, `App.ur`, `App.isUr`.
- Urdu mode sets `<html lang="ur" dir="rtl">`, `body.ui-ur` and Noto Nastaliq Urdu; Dutch text stays LTR in a Latin font. Meanings are always shown in both English and Urdu.
- Dynamic keys: `pos_*` (phrase, other, noun, num, adj, adv, verb), `mode_*` / `mode_*_desc` / `session_*` (flashcards, quiz, listening, typing, match, smart, knm), `grade_*`, `prompt_*` are all present. Exam/KNM keys are prefixed `exam_*`, `home_exam_*`, `knm_*` (+ `nav_exam`).
- If adding i18n keys, add them to **both** `en` and `ur`. `test/exam.test.js` enforces EN/UR key parity and placeholder parity (`{n}`, `{seen}`, `{total}`, `{pct}`, `{theme}`, `{done}`).

## Audio (`js/speech.js`)

- Dutch TTS via Web Speech API, voice preference `nl-NL` → `nl-BE` → any `nl` voice; normal and 0.6× slow; `App.speech.hasDutch()`, `App.speech.init()`, `App.fx` for subtle Web Audio effects.
- If no Dutch voice exists, listening questions drop `listen-*` types, show the word as text, and a notice banner explains why. Test fallback by stubbing `App.speech.hasDutch = () => false` before opening a listening session.
- Headless Chrome on this machine reports a Dutch voice ("Xander"), so listening exercises real `listen-*` questions there.

## Progress / SRS (`js/store.js`)

- Persisted in `localStorage` under `taalmaatje.v1` (old name kept on purpose so existing progress survives the rename — do not change it); `store.resetProgress()` preserves `uiLang` and `settings`; reset from UI shows a toast.
- KNM progress lives in top-level `state.knm` (`{ [questionId]: { seen, correct, last } }`), loaded defensively in `load()` and cleared by reset. `store.knmProgress()` returns the map; `store.recordKnm(id, ok)` increments `seen`/`correct`, updates `last`, saves and returns the record. `App.exam.stats()` = `{ seen, total, attempts, correct, pct }` (unique questions practised / total 32 / accuracy over attempts); `App.exam.themeStats(id)` = `{ done, total }` per theme.
- SRS boxes `0–6`, intervals in minutes `[5, 1d, 3d, 7d, 14d, 30d, 60d]`; mastered = box ≥ 4. `gradeWord(id, grade, now?)`: `good` +1 box, `easy` +2 capped at 6, `hard` stays, `again` (wrong) resets to box 0. In quizzes/typing a wrong answer grades `again`.
- XP: MCQ correct +10, typing correct +12, match pair +3 first try / +1 after a mistake, flashcards again 0 / hard 3 / good 5 / easy 6. Daily goal 50 XP, streak, recent sessions log.
- `catalog()` returns `{ levels, words, units, byId, unitById, levelById }`; `levelById` records carry resolved `units` and `wordIds` (bug fixed once — keep them populated; level cards/statistics and level-scoped `pickWords` depend on them).
- `recommendedLevel()` = first level with < ~90% mastery; smart sessions use it for new words.
- Session results "Back to home" calls `exit()` then sets `location.hash = "#/"` if needed — keep this so sessions started from level/practice pages return home.

## Key files

```
index.html                  # loads fonts, css, then classic scripts in order: data-a0..b1 → i18n → speech → store → questions → session → exam-knm → exam-vocab → exam-skills-data → recorder → exam-skills → exam-day → phrases → writing-kit → exam → word-hacks-data → word-hacks → guide-data → grammar-data → grammar → guide → study-plan → pwa → app
css/styles.css              # all styles incl. exam page/KNM quiz, RTL/Urdu and responsive; .session-progress .bar needs display:block
js/data-a0.js … data-b1.js  # vocabulary
js/i18n.js                  # EN/UR strings + helpers
js/speech.js                # App.speech (nl-NL TTS) + App.fx
js/store.js                 # catalog, localStorage, SRS, XP, selection, KNM progress
js/questions.js             # norm/checkTyping/blankExample/exampleContains/distractors/questionTypes/makeQuestion
js/session.js               # session engine, keyboard shortcuts, results
js/exam-knm.js              # window.EXAM_KNM: 8 themes, 96 trilingual KNM questions
js/exam-vocab.js            # window.EXAM_VOCAB: 7 exam topics (32–40 headwords each)
js/exam-skills-data.js      # window.EXAM_SKILLS: Lezen/Luisteren/Spreken/Schrijven content
js/recorder.js              # App.recorder: microphone recording + nl-NL speech recognition for Spreken
js/exam-skills.js           # App.examSkills: exam-style skill session engine
js/exam-day.js              # App.examDay: exam-day guide + before-exam checklist
js/phrases.js               # App.phrases: survival phrases with audio
js/writing-kit.js           # App.writingKit: Schrijven toolkit (message frame, starters, form practice)
js/exam.js                  # App.exam: #/exam page renderer + KNM quiz engine
js/word-hacks-data.js       # window.WORD_HACKS: 12 English→Dutch suffix patterns, 71 examples
js/word-hacks.js            # App.wordHacks: #/hacks page + pattern quiz
js/guide-data.js            # window.GUIDE: sounds, minimal pairs, sentence rules, builder items
js/grammar-data.js          # window.GRAMMAR: 4 grammar lessons + 24 drill items
js/grammar.js               # App.grammar: grammar section on the Guide page + drill
js/guide.js                 # App.guide: #/guide page, minimal-pairs quiz, sentence builder
js/study-plan.js            # App.studyPlan: exam countdown + daily plan card
js/pwa.js                   # App.pwa: service worker registration + install prompt state
js/app.js                   # shell, icons (App.icons initialized at top — keep `App.icons = App.icons || {}`), routing, pages, settings, overlay
test/validate-data.js       # node test/validate-data.js  → "Data OK" + 12 expected soft warnings
test/logic.test.js          # node test/logic.test.js     → 18 passing tests
test/exam.test.js           # node test/exam.test.js      → 27 passing tests
test/hacks.test.js          # node test/hacks.test.js     → 7 passing tests
test/guide.test.js          # node test/guide.test.js     → 15 passing tests (incl. grammar)
test/study.test.js          # node test/study.test.js     → 15 passing tests (backup, exam date, mistakes, plan, exam-day guide, phrases, writing kit)
test/pwa.test.js            # node test/pwa.test.js       → 5 passing tests (manifest, icon sizes, sw.js PRECACHE ⊇ every file index.html loads, pwa.js)
sw.js / manifest.webmanifest / icons/  # PWA files (see above)
README.md                   # user-facing docs
```

- Scripts are classic IIFEs sharing `window.App` (no ES modules, no bundler) so `file://` works. Keep it that way.
- Escaping user-visible data goes through `App.esc`.

## Tests & verification

- `node test/validate-data.js` → `Data OK`. The 12 warnings are expected: example sentences for some verbs use a conjugated form instead of the infinitive (e.g. "Zij werkt…") and `oog` doesn't literally appear in its example; those words simply fall back to other question types (they don't break fill-in-the-blank). Don't treat them as failures.
- `node test/logic.test.js` → 18 tests passed (catalog, SRS, XP/streak, settings/reset/persistence, `pickWords`, `smartWordIds`, `recommendedLevel`, typing normalization, blank example, distractors, question types, `makeQuestion`, typing prompts).
- `node test/exam.test.js` → 11 tests passed (KNM bank validity, `buildQuestions` selection/determinism, KNM store stats/persistence/reset, EN/UR i18n key + placeholder parity, exam page HTML/Urdu/bind, KNM quiz engine flow/keyboard/Esc confirm/results/XP/session log using a fake DOM). Needs `i18n.js` loaded before `store.js`/`exam.js` in its vm sandbox, plus stubs for `App.speech`, `App.fx`, `App.icons`, `document` and `window.confirm`.
- `node --check js/*.js` for syntax.
- Browser smoke tests were run with headless Google Chrome + `dev-browser` (managed Chromium is broken on this machine):
  - Launch: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --remote-debugging-port=9222 --user-data-dir=<temp dir> --no-first-run --no-default-browser-check --disable-gpu --log-level=3 about:blank` (background), then `dev-browser --connect http://127.0.0.1:9222 --timeout 70 <<'EOF' ... EOF`.
  - Gotchas: native `window.confirm` blocks the page/dev-browser script — stub `window.confirm = () => true` (or capture the message) before triggering exit/Esc/reset. Chrome heuristically caches JS/CSS; restart Chrome with a fresh profile after edits. `fullPage` screenshots misplace fixed/sticky elements (use viewport screenshots for topbar/bottom nav/session overlay). Keep each dev-browser script under ~60s.
  - Tested desktop (1280×900) and mobile (390×844, no horizontal overflow on any page or session), Urdu RTL UI, no-voice fallback, keyboard shortcuts (`1`–`4` select/grade, `Enter` reveal/advance, `Esc` exit with confirm), `file://` loading with working `localStorage`, deep links.
  - Always pick up `session.js`/`app.js`/`store.js` bugs found this way and re-run `node --check` + both test scripts afterwards.

## Verified behaviours / don't regress

- `App.icons` must be initialized before use (`const icons = (App.icons = App.icons || {});`).
- Typing "Don't know" submits blank (`submitTyping(task, "", true)`), and blank Enter alone does nothing.
- Session progress bar has non-zero height (`.session-progress .bar { display: block; height: 10px; ... }`).
- Results "Back to home" returns to `#/` and hides the overlay.
- Hero CTA uses singular `hero_cta_due_one` when due = 1 ("Review 1 due word" / "1 لفظ دہرائیں").
- Exit with 0 answers closes immediately; with ≥1 answer asks `window.confirm` with message from `t("session_leave")`.
- Smart scope hides the scope picker (shows a smart banner); quiz/other modes show 7 scope options; "due" with 0 due shows a notice and falls back to fresh words.
- Reset progress keeps language + settings and shows the toast "Progress reset" / "پیش رفت مٹا دی گئی".
- `index.html` script order matters (data → i18n → speech → store → questions → session → exam-knm → exam-vocab → exam-skills-data → recorder → exam-skills → exam-day → phrases → writing-kit → exam → word-hacks-data → word-hacks → guide-data → grammar-data → grammar → guide → study-plan → pwa → app).
- Exam page links for Lezen/Luisteren/Spreken/Schrijven go to `#/practice?mode=quiz|listening|flashcards|typing&scope=level:A2` and preselect that mode + A2.
- KNM quiz: `data-exam-start=""` starts a mixed 10-question quiz; `data-exam-start="<themeId>"` starts that theme (12 questions); 12 `data-exam-start` buttons total (2 quiz + mock + review + 8 themes). `App.exam.start(config, mount, { onExit })`; results "Back to exam prep" calls `exit()` → `onExit` (app's `closeSession()` hides overlay + re-renders exam page with fresh stats). Theme sessions log scope `"KNM · <English/Urdu theme name>"`; mixed logs `"KNM"`.
- Exam page/KNM quiz verified in headless Chrome: desktop 1280×900 + mobile 390×844 no horizontal overflow, bottom nav fits (EN + UR; now 6 items), Urdu RTL (question stays LTR, Urdu translation/options RTL), full 10-question run (one wrong → 90%, +90 XP, 1 review item, stats "10 of 32 questions practised · 90% correct", theme bars update), theme tile "werk" → 0 / 4, `file://` loading + localStorage works, `#/exam` reload keeps page, Esc confirms only after ≥1 answer.

## Possible next steps (only if asked)

- Add more vocabulary/units/levels or richer example sentences (fix warnings only if the user wants exact-infinitives in examples).
- Any new content/feature work should stay zero-build and be tested with both node tests plus a quick headless browser smoke test.

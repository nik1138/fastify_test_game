# ⚡ Fastify Test Game

A fast IT quiz game about Fastify, built with React + Vite: theory and
practical questions, topic filters, two game modes (Standard and Endless),
a per-question timer and lives, explanations with documentation links,
dark/light themes and full keyboard support.

Fastify questions (500 per language, from the standalone bank) — see the
content contract below.

## What is included

- Two game modes: **Standard** (fixed round, lives) and **Endless** (no lives,
  missed questions return until mastered with 3 correct answers in a row).
- A pure, framework-free engine in `src/game/engine.js`, covered by
  `node --test` (`npm test`).
- Question-type filter (mixed / theoretical / practical) and a collapsible
  topic filter driven by `topics.json` (any-match, collapsed on first render).
- Configurable per-question timer (15s/20s/30s/60s; practical/code questions ×1.5), lives, feedback with an explanation and a docs link,
  mistakes review, results summary.
- Dark / light theme with no flash on first paint, keyboard shortcuts
  (`1-4` / `A-D`, `Enter`, `Escape`), pause menu, reduced-motion support.
- i18n structure ready for more languages: UI strings in
  `src/i18n/locales/<code>.js`, questions in `src/i18n/questions/<code>.js`.
- A header language picker and SVG flags, a happy owl mascot and celebration
  effects.

## Customize for Fastify

- Replace `topics.json`, `src/i18n/questions/en.js` and
  `src/i18n/locales/en.js` with Fastify content (see the content contract).
- Pick an accent colour in `src/styles.css` (`--accent`, `--accent-text` in
  both themes) if this game should differ from the reference blue.

## Content contract

- At least 25 questions, each with exactly four options, one `correctIndex`, an
  `explanation`, documentation links (`docUrl`, or several via
  `docLinks: [{ url, label? }, …]` - different frameworks document in
  different places, and a question may link to more than one) and 1-3 topic
  slugs from `topics.json`.
- Question ids are unique. If you translate the bank, keep ids, option order
  and `correctIndex` identical across languages - translate text only.
- `GAME_CONFIG` in `src/data/questions.js` controls the default (15s) and
  selectable base timer (`TIMER_OPTIONS`: 15/20/30/60s), max lives, questions
  per round, the Endless retry gap and the mastery target. Practical/code
  questions get 1.5× the base; a question may override with its own
  `timeMultiplier`, or an absolute `timeLimit` that beats the multiplier.
- Locale files must keep the same keys as `src/i18n/locales/en.js`.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Test and build

```bash
npm test          # engine + Endless queue tests (Node's built-in runner)
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Layout

```
index.html                     page shell + pre-paint theme script
topics.json                    canonical topic registry (slug, label, group)
src/
├── main.jsx                   React root
├── App.jsx                    screens, controls, timer, round flow
├── styles.css                 tokens, themes, layout, responsive rules
├── storage.js                 preference-only localStorage helpers
├── data/
│   ├── questions.js           GAME_CONFIG and GAME_MODES
│   └── questionTypes.js       topic registry adapter + type/topic filtering
├── game/
│   ├── engine.js              pure round and Endless session logic
│   └── engine.test.js         node --test coverage for the engine
├── i18n/
│   ├── index.js               language registry, loading, format(), plural()
│   ├── locales/<code>.js      UI strings (en/fr/zh/ru)
│   └── questions/<code>.js    question bank (500 per language)
└── components/                LanguagePicker, LanguageFlag, GameMenu,
                               HappyOwl, Celebration
```

## Add a language

1. Copy `src/i18n/locales/en.js` to `locales/<code>.js` and translate it.
2. Copy `src/i18n/questions/en.js` to `questions/<code>.js`, translate the
   texts and keep ids, option order and `correctIndex` unchanged.
3. Register the language in `src/i18n/index.js` (`SUPPORTED_LANGUAGES`,
   `uiByLanguage`, `questionsByLanguage`).

The language picker, plural forms and RTL-ready layout pick it up
automatically. `plural()` handles English/French (2 forms), Russian (3) and
Chinese (1).

## Design and themes

Retro-PC presentation: monospace type, blocky panels, offset shadows and a
subtle CRT texture, with semantic colour tokens (`--bg`, `--card`,
`--text`, `--accent`, `--correct-*`, `--wrong-*`, …) for the light and
dark themes in `src/styles.css`. Keep those token names stable when
restyling; a game's identity comes from its accent colour, title, questions
and mascot, not from a different layout grammar.

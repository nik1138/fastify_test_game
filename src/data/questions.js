// Shared game rules — identical for every language.
// Questions themselves now live in src/i18n/questions/<code>.js
// (en, fr, zh, ru), selected via src/i18n/index.js.
export const GAME_MODES = ['standard', 'endless'];

// Seconds-per-question choices offered on the start screen. The first entry
// is the default for a first visit; the player's choice is remembered.
export const TIMER_OPTIONS = [15, 20, 30, 60];

export const GAME_CONFIG = {
  secondsPerQuestion: TIMER_OPTIONS[0],
  maxLives: 3,
  // Standard mode draws this many questions from the filtered bank.
  questionsPerRound: 20,
  // Endless mode: a missed question returns after this many questions, and is
  // mastered after this many correct answers in a row.
  retryAfter: 3,
  masteryTarget: 3,
};

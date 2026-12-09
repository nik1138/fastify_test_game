// Shared game rules — identical for every language.
// Questions themselves now live in src/i18n/questions/en.js,
// selected via src/i18n/index.js.
export const GAME_MODES = ['standard', 'endless'];

export const GAME_CONFIG = {
  secondsPerQuestion: 15,
  maxLives: 3,
  // Standard mode draws this many questions from the filtered bank.
  questionsPerRound: 20,
  // Endless mode: a missed question returns after this many questions, and is
  // mastered after this many correct answers in a row.
  retryAfter: 3,
  masteryTarget: 3,
};

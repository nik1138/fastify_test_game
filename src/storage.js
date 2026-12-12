// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'fastify-test-game-theme',
  language: 'fastify-test-game-language',
  questionMode: 'fastify-test-game-question-mode',
  questionTopics: 'fastify-test-game-question-topics',
  gameMode: 'fastify-test-game-game-mode',
  timer: 'fastify-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

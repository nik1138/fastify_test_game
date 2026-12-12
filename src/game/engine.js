// Pure game-round logic, kept out of React so it can be tested directly.

export function shuffle(array, random = Math.random) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Shuffle a question's answers and move correctIndex with them.
export function prepareQuestion(question, random = Math.random) {
  const order = shuffle(
    question.options.map((_, index) => index),
    random,
  );
  return {
    ...question,
    options: order.map((index) => question.options[index]),
    correctIndex: order.indexOf(question.correctIndex),
  };
}

// Draw a fresh set of questions and shuffle each one's answers.
export function buildRound(questions, size = questions.length, random = Math.random) {
  return shuffle(questions, random)
    .slice(0, size)
    .map((question) => prepareQuestion(question, random));
}

// A saved timer choice (from localStorage, so usually a string) is only
// honoured when it is one of the offered options; anything else — missing,
// tampered or stale values — falls back to the game default.
export function normalizeTimerOption(value, options, fallback) {
  const parsed = Number(value);
  return options.includes(parsed) ? parsed : fallback;
}

// How much longer than the chosen base time a question may take. An explicit
// `timeMultiplier` always wins; without one, practical questions and any
// question carrying a code fence get extra reading time (the bank has no
// difficulty data, so reading load is the available proxy). An explicitly
// present but invalid multiplier throws, like `timeLimit` below.
export function timeMultiplierFor(question) {
  const raw = question?.timeMultiplier;
  if (raw !== undefined) {
    const value = Number(raw);
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error(
        `Invalid timeMultiplier for question ${question?.id}: ${JSON.stringify(raw)} (expected a positive number).`,
      );
    }
    return value;
  }

  const hasCodeFence =
    typeof question?.question === 'string' && question.question.includes('```');
  return question?.type === 'practical' || hasCodeFence ? 1.5 : 1;
}

// Questions may override the default time with `timeLimit` (seconds) — an
// absolute limit that beats the multiplier. Without one, the limit is the
// chosen default scaled by `timeMultiplierFor`. An explicitly present but
// invalid `timeLimit` throws instead of silently falling back.
export function timeLimitFor(question, defaultSeconds) {
  const raw = question?.timeLimit;
  if (raw === undefined) return defaultSeconds * timeMultiplierFor(question);

  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(
      `Invalid timeLimit for question ${question?.id}: ${JSON.stringify(raw)} (expected a positive number of seconds).`,
    );
  }
  return value;
}

// Endless mode: no lives, unlimited questions, and a missed question returns
// after `retryAfter` other questions. A question is mastered after
// `masteryTarget` correct answers in a row; a wrong answer resets its streak.
export class EndlessSession {
  constructor(questions, { retryAfter = 3, masteryTarget = 3, random = Math.random } = {}) {
    if (!questions.length) throw new Error('EndlessSession needs at least one question');
    this.pool = [...questions];
    this.byId = new Map(questions.map((question) => [question.id, question]));
    this.retryAfter = retryAfter;
    this.masteryTarget = masteryTarget;
    this.random = random;
    this.upcoming = shuffle(
      questions.map((question) => question.id),
      random,
    );
    this.mastery = new Map(); // id -> consecutive correct answers
    this.pending = new Map(); // id -> serve number when it may return
    this.served = 0;
    this.lastId = null;
    this.lastWasRetry = false;
    this.current = null;
  }

  get openCount() {
    return this.mastery.size;
  }

  // null when the current question has never been missed.
  get currentMastery() {
    const id = this.current?.id;
    return id != null && this.mastery.has(id) ? this.mastery.get(id) : null;
  }

  #refill() {
    const blocked = new Set([
      ...this.pending.keys(),
      ...this.mastery.keys(),
      ...this.upcoming,
      this.lastId,
    ]);
    let candidates = this.pool.filter((question) => !blocked.has(question.id));
    if (!candidates.length) {
      candidates = this.pool.filter((question) => question.id !== this.lastId);
    }
    if (!candidates.length) candidates = this.pool;
    this.upcoming = shuffle(
      candidates.map((question) => question.id),
      this.random,
    );
  }

  // The oldest due retry wins, so a missed question comes back after
  // `retryAfter` other questions instead of being pushed further away by a
  // random insertion.
  #takeDue() {
    let dueId = null;
    let dueAt = Infinity;
    for (const [id, at] of this.pending) {
      if (at <= this.served && at < dueAt) {
        dueId = id;
        dueAt = at;
      }
    }
    if (dueId !== null) this.pending.delete(dueId);
    return dueId;
  }

  next() {
    // Retries take priority over fresh questions, but never two in a row, so
    // they stay mixed with other questions.
    const dueId = this.lastWasRetry ? null : this.#takeDue();
    let id = dueId;
    if (id === null) {
      if (!this.upcoming.length) this.#refill();
      id = this.upcoming.shift();
    }
    this.lastWasRetry = dueId !== null;
    this.served += 1;
    this.lastId = id;
    this.current = prepareQuestion(this.byId.get(id), this.random);
    return this.current;
  }

  record(isCorrect) {
    const id = this.current?.id;
    if (id == null) return;

    if (!isCorrect) {
      this.mastery.set(id, 0);
      this.pending.set(id, this.served + this.retryAfter);
      return;
    }

    if (!this.mastery.has(id)) return; // a fresh question is done after one correct answer
    const streak = this.mastery.get(id) + 1;
    if (streak >= this.masteryTarget) {
      this.mastery.delete(id);
      this.pending.delete(id);
    } else {
      this.mastery.set(id, streak);
      this.pending.set(id, this.served + this.retryAfter);
    }
  }
}

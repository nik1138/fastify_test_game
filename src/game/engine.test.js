import assert from 'node:assert/strict';
import test from 'node:test';
import {
  EndlessSession,
  buildRound,
  normalizeTimerOption,
  prepareQuestion,
  shuffle,
  timeLimitFor,
  timeMultiplierFor,
} from './engine.js';

function seeded(seed) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

const makeQuestions = (count) =>
  Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    question: `Question ${index + 1}?`,
    options: ['a', 'b', 'c', 'd'],
    correctIndex: index % 4,
    explanation: 'Because.',
  }));

test('shuffle keeps every item and does not mutate the input', () => {
  const input = [1, 2, 3, 4, 5];
  const output = shuffle(input, seeded(7));
  assert.equal(input.join(','), '1,2,3,4,5');
  assert.deepEqual([...output].sort(), input);
});

test('prepareQuestion keeps the correct answer attached to its option', () => {
  const question = { id: 1, options: ['wrong', 'right', 'other', 'last'], correctIndex: 1 };
  for (let seed = 1; seed <= 20; seed += 1) {
    const prepared = prepareQuestion(question, seeded(seed));
    assert.equal(prepared.options[prepared.correctIndex], 'right');
    assert.deepEqual([...prepared.options].sort(), [...question.options].sort());
  }
});

test('prepareQuestion preserves a markdown question with a fenced snippet', () => {
  const question = {
    id: 1030,
    question:
      'What does this print?\n\n```\nconst limit = 3;\ntry {\n  limit = 4;\n} catch (e) {\n  console.log(e.name);\n}\nconsole.log(limit);\n```',
    options: ['TypeError then 3', 'TypeError then 4', 'SyntaxError then 4', 'no output'],
    correctIndex: 0,
    explanation: 'Because.',
  };
  const prepared = prepareQuestion(question, seeded(5));
  assert.equal(prepared.question, question.question);
});

test('buildRound draws the requested size and prepares answers', () => {
  const questions = makeQuestions(50);
  const round = buildRound(questions, 20, seeded(3));
  assert.equal(round.length, 20);
  assert.equal(new Set(round.map((question) => question.id)).size, 20);
  for (const question of round) {
    const source = questions.find((item) => item.id === question.id);
    assert.equal(question.options[question.correctIndex], source.options[source.correctIndex]);
  }
});

test('normalizeTimerOption accepts offered choices (incl. stored strings)', () => {
  const options = [15, 20, 30, 60];
  for (const choice of options) {
    assert.equal(normalizeTimerOption(choice, options, 15), choice);
    assert.equal(normalizeTimerOption(String(choice), options, 15), choice);
  }
});

test('normalizeTimerOption falls back for missing or unoffered values', () => {
  const options = [15, 20, 30, 60];
  for (const invalid of [null, undefined, '', 'abc', 10, 45, 0, -20, Number.NaN]) {
    assert.equal(normalizeTimerOption(invalid, options, 15), 15);
  }
});

test('timeMultiplierFor scales practical and code questions by default', () => {
  assert.equal(timeMultiplierFor({ type: 'theoretical', question: 'Concept?' }), 1);
  assert.equal(timeMultiplierFor({ type: 'practical', question: 'What prints?' }), 1.5);
  assert.equal(timeMultiplierFor({ type: 'practical', question: '```\n1\n```' }), 1.5);
  assert.equal(timeMultiplierFor({ type: 'theoretical', question: '```\n1\n```' }), 1.5);
  assert.equal(timeMultiplierFor({}), 1);
  assert.equal(timeMultiplierFor(undefined), 1);
  assert.equal(timeMultiplierFor(null), 1);
});

test('timeMultiplierFor prefers an explicit multiplier over the heuristic', () => {
  assert.equal(timeMultiplierFor({ id: 1, type: 'practical', timeMultiplier: 2 }), 2);
  assert.equal(timeMultiplierFor({ id: 1, type: 'theoretical', timeMultiplier: '1.25' }), 1.25);
  assert.equal(timeMultiplierFor({ id: 1, timeMultiplier: 0.5 }), 0.5);
});

test('timeMultiplierFor throws on an explicitly present but invalid multiplier', () => {
  for (const invalid of [0, -1.5, 'abc', null, Number.NaN, Number.POSITIVE_INFINITY, {}]) {
    assert.throws(
      () => timeMultiplierFor({ id: 9, timeMultiplier: invalid }),
      /Invalid timeMultiplier for question 9/,
      `expected a throw for ${JSON.stringify(invalid) ?? String(invalid)}`,
    );
  }
});

test('timeLimitFor scales the chosen base by the multiplier', () => {
  assert.equal(timeLimitFor({ type: 'theoretical', question: 'Concept?' }, 20), 20);
  assert.equal(timeLimitFor({ type: 'practical', question: 'What prints?' }, 20), 30);
  assert.equal(timeLimitFor({ type: 'practical', question: '```\n1\n```' }, 15), 22.5);
  assert.equal(timeLimitFor({ timeMultiplier: 2.5 }, 20), 50);
});

test('timeLimitFor prefers a per-question limit and falls back safely', () => {
  assert.equal(timeLimitFor({ timeLimit: 25 }, 15), 25);
  assert.equal(timeLimitFor({ timeLimit: '30' }, 15), 30);
  assert.equal(timeLimitFor({}, 15), 15);
  assert.equal(timeLimitFor(undefined, 15), 15);
  assert.equal(timeLimitFor(null, 15), 15);
});

test('timeLimitFor ignores the removed legacy `seconds` field', () => {
  assert.equal(timeLimitFor({ seconds: 8 }, 15), 15);
  assert.equal(timeLimitFor({ id: 1, seconds: 8 }, 15), 15);
});

test('timeLimitFor: an absolute timeLimit beats the multiplier', () => {
  assert.equal(timeLimitFor({ type: 'practical', timeMultiplier: 3, timeLimit: 25 }, 20), 25);
  assert.equal(timeLimitFor({ timeMultiplier: 3, timeLimit: '45' }, 20), 45);
});

test('timeLimitFor throws on an explicitly present but invalid timeLimit', () => {
  for (const invalid of [0, -5, 'abc', null, Number.NaN, Number.POSITIVE_INFINITY, {}]) {
    assert.throws(
      () => timeLimitFor({ id: 7, timeLimit: invalid }, 15),
      /Invalid timeLimit for question 7/,
      `expected a throw for ${JSON.stringify(invalid) ?? String(invalid)}`,
    );
  }
});

test('endless: a missed question returns after the retry gap, mixed in', () => {
  const session = new EndlessSession(makeQuestions(12), {
    retryAfter: 3,
    masteryTarget: 3,
    random: seeded(11),
  });
  const first = session.next();
  session.record(false);
  assert.equal(session.openCount, 1);
  assert.notEqual(session.next().id, first.id, 'never repeats immediately');
  assert.notEqual(session.next().id, first.id);
  let returned = false;
  for (let i = 0; i < 4; i += 1) {
    if (session.next().id === first.id) {
      returned = true;
      break;
    }
  }
  assert.equal(returned, true, 'returns after a few other questions');
});

test('endless: three correct answers in a row master a missed question', () => {
  const session = new EndlessSession(makeQuestions(1), {
    retryAfter: 3,
    masteryTarget: 3,
    random: seeded(5),
  });
  session.next();
  session.record(false);
  assert.equal(session.openCount, 1);

  for (let i = 0; i < 3; i += 1) {
    session.next();
    session.record(true);
  }
  assert.equal(session.openCount, 0);
});

test('endless: a later mistake resets the mastery streak', () => {
  const session = new EndlessSession(makeQuestions(1), {
    retryAfter: 2,
    masteryTarget: 3,
    random: seeded(9),
  });
  session.next();
  session.record(false);
  session.next();
  session.record(true);
  assert.equal(session.currentMastery, 1);
  session.next();
  session.record(false);
  assert.equal(session.currentMastery, 0);
  assert.equal(session.openCount, 1);
});

test('endless: a fresh question needs no mastery retries', () => {
  const session = new EndlessSession(makeQuestions(10), {
    retryAfter: 3,
    masteryTarget: 3,
    random: seeded(2),
  });
  session.next();
  session.record(true);
  assert.equal(session.openCount, 0);
});

test('endless: a missed question returns after exactly retryAfter others', () => {
  for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const session = new EndlessSession(makeQuestions(12), {
      retryAfter: 3,
      masteryTarget: 3,
      random: seeded(seed),
    });
    const missed = session.next();
    session.record(false);
    let others = 0;
    let returned = false;
    for (let i = 0; i < 10; i += 1) {
      const question = session.next();
      if (question.id === missed.id) {
        returned = true;
        break;
      }
      others += 1;
      session.record(true);
    }
    assert.equal(returned, true, `seed ${seed}: missed question never returned`);
    assert.equal(others, 3, `seed ${seed}: returned after ${others} other questions`);
  }
});

test('endless: several missed questions all return without starving', () => {
  const session = new EndlessSession(makeQuestions(12), {
    retryAfter: 3,
    masteryTarget: 3,
    random: seeded(5),
  });
  const missed = [];
  for (let i = 0; i < 5; i += 1) {
    missed.push(session.next().id);
    session.record(false);
  }

  const seen = new Set();
  for (let i = 0; i < 10; i += 1) {
    seen.add(session.next().id);
    session.record(true);
  }
  for (const id of missed) {
    assert.ok(seen.has(id), `missed question ${id} never came back`);
  }
});

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GAME_CONFIG, GAME_MODES, TIMER_OPTIONS } from './data/questions';
import {
  QUESTION_MODES,
  QUESTION_TOPICS,
  questionTopicLabel,
  questionTopicLabels,
  questionTopicSlugs,
  questionsForMode,
} from './data/questionTypes.js';
import {
  SUPPORTED_LANGUAGES,
  detectLanguage,
  docLinksFor,
  format,
  getUI,
  loadQuestions,
  plural,
} from './i18n/index.js';
import { readStoredValue, STORAGE_KEYS, writeStoredValue } from './storage.js';
import { EndlessSession, buildRound, normalizeTimerOption, timeLimitFor } from './game/engine.js';
import Celebration, { CELEBRATION_EFFECTS } from './components/Celebration.jsx';
import InlineText from './components/InlineText.jsx';
import QuestionText from './components/QuestionText.jsx';
import GameMenu from './components/GameMenu.jsx';
import HappyOwl from './components/HappyOwl.jsx';
import LanguagePicker from './components/LanguagePicker.jsx';

const ANSWER_KEYS = ['A', 'B', 'C', 'D'];
const QUESTION_MODE_LABEL_KEYS = {
  mixed: 'modeMixed',
  theoretical: 'modeTheoretical',
  practical: 'modePractical',
};
function getInitialTheme() {
  const stored = readStoredValue(STORAGE_KEYS.theme);
  if (stored === 'dark' || stored === 'light') return stored;
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function getInitialQuestionMode() {
  const stored = readStoredValue(STORAGE_KEYS.questionMode);
  return QUESTION_MODES.includes(stored) ? stored : 'mixed';
}

function getInitialQuestionTopics() {
  try {
    const parsed = JSON.parse(readStoredValue(STORAGE_KEYS.questionTopics) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((topic) => QUESTION_TOPICS.includes(topic)))];
  } catch {
    return [];
  }
}

function getInitialGameMode() {
  const saved = readStoredValue(STORAGE_KEYS.gameMode);
  return GAME_MODES.includes(saved) ? saved : 'standard';
}

function getInitialTimer() {
  return normalizeTimerOption(
    readStoredValue(STORAGE_KEYS.timer),
    TIMER_OPTIONS,
    GAME_CONFIG.secondsPerQuestion,
  );
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [language, setLanguage] = useState(() =>
    detectLanguage(readStoredValue(STORAGE_KEYS.language)),
  );
  const [screen, setScreen] = useState('start'); // start | playing | finished
  const [menuOpen, setMenuOpen] = useState(false);
  const [questionMode, setQuestionMode] = useState(getInitialQuestionMode);
  const [questionTopics, setQuestionTopics] = useState(getInitialQuestionTopics);
  const [gameMode, setGameMode] = useState(getInitialGameMode);
  const [timerSeconds, setTimerSeconds] = useState(getInitialTimer);
  const [round, setRound] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState('question'); // question | feedback
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [timeLeft, setTimeLeft] = useState(GAME_CONFIG.secondsPerQuestion);
  const [lives, setLives] = useState(GAME_CONFIG.maxLives);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [openRetries, setOpenRetries] = useState(0);
  const [masteryNote, setMasteryNote] = useState(null);
  const [review, setReview] = useState([]); // Mistakes, with explanation + docs.
  const [celebration, setCelebration] = useState(null);
  const [roundSerial, setRoundSerial] = useState(0);
  const [questions, setQuestions] = useState([]); // Loaded bank for `language`.
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [questionsLoadFailed, setQuestionsLoadFailed] = useState(false);
  const timerRef = useRef(null);
  const timeLeftRef = useRef(GAME_CONFIG.secondsPerQuestion);
  const pendingFocusRef = useRef(null);
  const menuButtonRef = useRef(null);
  const celebrationTimerRef = useRef(null);
  const celebrationIndexRef = useRef(0);
  const endlessRef = useRef(null);

  const tr = useMemo(() => getUI(language), [language]);
  const topicSourceQuestions = useMemo(
    () => questionsForMode(questions, questionMode),
    [questions, questionMode],
  );
  const availableQuestions = useMemo(
    () => questionsForMode(questions, questionMode, questionTopics),
    [questions, questionMode, questionTopics],
  );
  // Endless keeps only the current question in `round` (no unbounded growth);
  // `currentIndex` still counts every served question.
  const current = gameMode === 'endless' ? round[0] : round[currentIndex];
  const isLastQuestion = gameMode !== 'endless' && currentIndex === round.length - 1;
  const isCorrectAnswer = selectedIndex === current?.correctIndex;
  const currentTimeLimit = timeLimitFor(current, timerSeconds);

  // Focus is requested by handlers and applied after the next commit, once the
  // target element actually exists in the DOM.
  const focusAfterRender = useCallback((id) => {
    pendingFocusRef.current = id;
  }, []);

  useEffect(() => {
    const id = pendingFocusRef.current;
    if (!id) return;
    pendingFocusRef.current = null;
    document.getElementById(id)?.focus();
  });

  // Load the question bank for the current language. Out-of-order responses
  // are ignored, and the previous list is dropped so a round can never start
  // from stale or empty questions. A failed load (e.g. the language chunk is
  // unreachable from a stale tab) is reported as its own error with Retry —
  // never as an empty filter result. Retry reloads the page: browsers cache
  // a failed module load for the page's lifetime, so re-importing the same
  // chunk in-page would fail again without ever touching the network.
  useEffect(() => {
    let cancelled = false;
    setQuestionsLoading(true);
    setQuestionsLoadFailed(false);
    setQuestions([]);

    loadQuestions(language)
      .then((loaded) => {
        if (cancelled) return;
        setQuestions(loaded);
        setQuestionsLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setQuestions([]);
        setQuestionsLoading(false);
        setQuestionsLoadFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [language]);

  // Store display + filter preferences only. No round, score or result is stored.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    writeStoredValue(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = tr.pageTitle;
    writeStoredValue(STORAGE_KEYS.language, language);
  }, [language, tr]);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.questionMode, questionMode);
  }, [questionMode]);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.questionTopics, JSON.stringify(questionTopics));
  }, [questionTopics]);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.gameMode, gameMode);
  }, [gameMode]);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.timer, String(timerSeconds));
  }, [timerSeconds]);

  const resetProgress = useCallback(() => {
    setScreen('start');
    setMenuOpen(false);
    setRound([]);
    setCurrentIndex(0);
    setPhase('question');
    setSelectedIndex(null);
    setTimeLeft(timerSeconds);
    setLives(GAME_CONFIG.maxLives);
    setCorrectCount(0);
    setAnsweredCount(0);
    setOpenRetries(0);
    setMasteryNote(null);
    setReview([]);
    setCelebration(null);
    endlessRef.current = null;
    window.clearTimeout(celebrationTimerRef.current);
  }, [timerSeconds]);

  function triggerCelebration(forcedEffect) {
    const effect =
      forcedEffect ?? CELEBRATION_EFFECTS[celebrationIndexRef.current % CELEBRATION_EFFECTS.length];
    celebrationIndexRef.current += 1;
    setCelebration({ id: celebrationIndexRef.current, effect });
    window.clearTimeout(celebrationTimerRef.current);
    celebrationTimerRef.current = window.setTimeout(() => setCelebration(null), 1500);
  }

  const startGame = useCallback(() => {
    if (questionsLoading || questions.length === 0) return;
    const selectedQuestions = questionsForMode(questions, questionMode, questionTopics);
    if (selectedQuestions.length === 0) return;

    resetProgress();
    setRoundSerial((serial) => serial + 1);
    if (gameMode === 'endless') {
      const session = new EndlessSession(selectedQuestions, {
        retryAfter: GAME_CONFIG.retryAfter,
        masteryTarget: GAME_CONFIG.masteryTarget,
      });
      endlessRef.current = session;
      const first = session.next();
      setRound([first]);
      setCurrentIndex(0);
      setTimeLeft(timeLimitFor(first, timerSeconds));
    } else {
      const built = buildRound(selectedQuestions, GAME_CONFIG.questionsPerRound);
      setRound(built);
      setCurrentIndex(0);
      setTimeLeft(timeLimitFor(built[0], timerSeconds));
    }
    setScreen('playing');
    setMenuOpen(false);
    focusAfterRender('question-text');
  }, [questions, questionsLoading, questionMode, questionTopics, gameMode, timerSeconds, resetProgress, focusAfterRender]);

  const resumeGame = useCallback(() => {
    if (round.length === 0) return;
    setMenuOpen(false);
    setScreen('playing');
    focusAfterRender(phase === 'feedback' ? 'next-question' : 'question-text');
  }, [phase, round.length, focusAfterRender]);

  const returnToMenu = useCallback(() => {
    // Keep this in-memory round, correct count and review available; nothing is persisted.
    setMenuOpen(false);
    setScreen('start');
    focusAfterRender(round.length > 0 ? 'resume-round' : 'start-game');
  }, [round.length, focusAfterRender]);

  const returnToMainMenu = useCallback(() => {
    resetProgress();
    focusAfterRender('start-game');
  }, [resetProgress, focusAfterRender]);

  function handleLanguageChange(code) {
    setLanguage(code);
    setMenuOpen(false);
    if (screen !== 'start' || round.length > 0) resetProgress();
  }

  function handleGameModeChange(mode) {
    if (mode === gameMode) return;
    setGameMode(mode);
    // A pending round belongs to the old mode and its rules.
    if (round.length > 0) resetProgress();
  }

  function handleTimerChange(seconds) {
    if (seconds === timerSeconds) return;
    setTimerSeconds(seconds);
    // A pending round was dealt with the old per-question limit.
    if (round.length > 0) resetProgress();
  }

  function toggleQuestionTopic(topic) {
    setQuestionTopics((currentTopics) => {
      if (currentTopics.includes(topic)) return currentTopics.filter((item) => item !== topic);
      return QUESTION_TOPICS.filter((item) => currentTopics.includes(item) || item === topic);
    });
  }

  const finishGame = useCallback(() => {
    setScreen('finished');
    setMenuOpen(false);
    // Celebrate only a genuinely successful round: lives not exhausted (standard
    // mode) and at least half of the answered questions correct. A round with
    // no answered question is never celebrated.
    const roundWasSuccessful =
      answeredCount > 0 &&
      (gameMode === 'endless' || lives > 0) &&
      correctCount / answeredCount >= 0.5;
    if (roundWasSuccessful) triggerCelebration('fireworks');
    focusAfterRender('results-title');
  }, [answeredCount, correctCount, lives, gameMode, focusAfterRender]);

  const answer = useCallback(
    (optionIndex) => {
      if (screen !== 'playing' || phase !== 'question' || !current || menuOpen) return;

      const isCorrect = optionIndex === current.correctIndex; // null timeout is never correct
      setSelectedIndex(optionIndex);
      setPhase('feedback');
      setAnsweredCount((count) => count + 1);

      if (isCorrect) {
        setCorrectCount((count) => count + 1);
        if (gameMode === 'endless' && endlessRef.current) {
          const session = endlessRef.current;
          const before = session.currentMastery;
          session.record(true);
          const after = session.currentMastery;
          setOpenRetries(session.openCount);
          setMasteryNote(
            after !== null
              ? { streak: after, target: GAME_CONFIG.masteryTarget }
              : before !== null
                ? { streak: GAME_CONFIG.masteryTarget, target: GAME_CONFIG.masteryTarget }
                : null,
          );
        }
        triggerCelebration();
      } else {
        if (gameMode === 'endless' && endlessRef.current) {
          const session = endlessRef.current;
          session.record(false);
          setOpenRetries(session.openCount);
          setMasteryNote({ retry: true });
        } else {
          setLives((remaining) => remaining - 1);
        }
        setReview((mistakes) => {
          // A question missed again keeps its place but gets the latest answer
          // and refreshed data, instead of being silently skipped.
          const entry = {
            id: current.id,
            question: current.question,
            correctAnswer: current.options[current.correctIndex],
            yourAnswer: optionIndex === null ? tr.timeoutAnswer : current.options[optionIndex],
            explanation: current.explanation,
            type: current.type,
            topics: questionTopicSlugs(current),
            docUrl: current.docUrl,
            docLinks: docLinksFor(current),
          };
          const existing = mistakes.findIndex((item) => item.id === current.id);
          if (existing === -1) return [...mistakes, entry];
          const updated = [...mistakes];
          updated[existing] = entry;
          return updated;
        });
      }
      focusAfterRender('next-question');
    },
    [screen, phase, current, menuOpen, tr, gameMode, focusAfterRender],
  );

  const nextQuestion = useCallback(() => {
    if (screen !== 'playing' || phase !== 'feedback' || menuOpen) return;

    if (gameMode === 'endless') {
      const session = endlessRef.current;
      if (!session) {
        finishGame();
        return;
      }
      const next = session.next();
      setRound([next]);
      setCurrentIndex((index) => index + 1);
      setPhase('question');
      setSelectedIndex(null);
      setMasteryNote(null);
      setTimeLeft(timeLimitFor(next, timerSeconds));
      focusAfterRender('question-text');
      return;
    }

    if (lives <= 0 || isLastQuestion) {
      finishGame();
      return;
    }
    const next = round[currentIndex + 1];
    setCurrentIndex((index) => index + 1);
    setPhase('question');
    setSelectedIndex(null);
    setTimeLeft(timeLimitFor(next, timerSeconds));
    focusAfterRender('question-text');
  }, [screen, phase, menuOpen, gameMode, lives, isLastQuestion, round, currentIndex, timerSeconds, finishGame, focusAfterRender]);

  // Mirror the committed remaining time so the countdown effect can read the
  // value it must resume from without re-running on every tick.
  useEffect(() => {
    timeLeftRef.current = timeLeft;
  });

  // Paused while the menu is open; no progress checkpoint is written.
  // Wall-clock based: every tick is derived from `performance.now()` and a
  // deadline, so background throttling and interval jitter cannot make the
  // countdown drift. Pausing restarts the effect with the remaining time.
  useEffect(() => {
    if (screen !== 'playing' || phase !== 'question' || menuOpen) return undefined;

    const deadline = performance.now() + timeLeftRef.current * 1000;
    timerRef.current = window.setInterval(() => {
      const remaining = Math.max(0, (deadline - performance.now()) / 1000);
      setTimeLeft(Math.round(remaining * 10) / 10);
    }, 100);
    return () => window.clearInterval(timerRef.current);
  }, [screen, phase, currentIndex, menuOpen, roundSerial]);

  useEffect(() => {
    if (screen === 'playing' && phase === 'question' && !menuOpen && timeLeft <= 0) answer(null);
  }, [timeLeft, screen, phase, menuOpen, answer]);

  useEffect(() => () => window.clearTimeout(celebrationTimerRef.current), []);

  // Keyboard shortcuts do not intercept typing, form controls or native button activation.
  useEffect(() => {
    function onKeyDown(event) {
      if (screen !== 'playing' || event.defaultPrevented) return;
      if (menuOpen) return; // Native <dialog> handles Escape inside the paused menu.
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (target instanceof HTMLElement) {
        if (target.closest('input, select, textarea, [contenteditable="true"]')) return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(true);
        return;
      }

      if (phase === 'question') {
        // Physical key positions (`event.code`), so AZERTY / Cyrillic / CJK
        // layouts can still answer with 1-4 or A-D.
        const indexByCode = {
          Digit1: 0,
          Digit2: 1,
          Digit3: 2,
          Digit4: 3,
          Numpad1: 0,
          Numpad2: 1,
          Numpad3: 2,
          Numpad4: 3,
          KeyA: 0,
          KeyB: 1,
          KeyC: 2,
          KeyD: 3,
        };
        if (event.code in indexByCode) {
          event.preventDefault();
          answer(indexByCode[event.code]);
        }
      } else if (event.key === 'Enter' || event.key === ' ') {
        if (target instanceof HTMLButtonElement) return; // Native button activation.
        event.preventDefault();
        nextQuestion();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, phase, menuOpen, answer, nextQuestion]);

  const timerPercent = useMemo(
    () => (timeLeft / currentTimeLimit) * 100,
    [timeLeft, currentTimeLimit],
  );
  const timerText = format(tr.timerSeconds, { seconds: Math.ceil(timeLeft) });

  const resultMessage = useMemo(() => {
    if (gameMode !== 'endless' && lives <= 0) return tr.resultOutOfLives;
    const ratio = answeredCount ? correctCount / answeredCount : 0;
    if (ratio >= 0.9) return tr.resultOutstanding;
    if (ratio >= 0.7) return tr.resultGreat;
    if (ratio >= 0.5) return tr.resultGood;
    return tr.resultRetry;
  }, [lives, correctCount, answeredCount, gameMode, tr]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {tr.skipToContent}
      </a>

      <header className="app-header">
        <div className="logo brand">
          <HappyOwl
            cheering={Boolean(celebration) || (phase === 'feedback' && isCorrectAnswer)}
            label={tr.mascotLabel}
          />
          <span className="brand-name">{tr.appName}</span>
        </div>

        <div className="header-controls">
          {screen === 'playing' && (
            <button
              id="game-menu-button"
              ref={menuButtonRef}
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
            >
              <span aria-hidden="true">☰</span> {tr.menuButton}
            </button>
          )}

          <a className="theme-toggle more-games-link" href="https://nik1138.github.io/it_test_games/">
            {tr.moreGames}
          </a>
          <div className="control-group language-control">
            <label className="sr-only" htmlFor="language-select">{tr.languageLabel}</label>
            <LanguagePicker
              value={language}
              languages={SUPPORTED_LANGUAGES}
              label={tr.languageLabel}
              onChange={handleLanguageChange}
            />
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
            aria-label={tr.themeToggleLabel}
            aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? tr.themeLight : tr.themeDark}
          </button>
                  <a
            className="theme-toggle github-link"
            href="https://github.com/nik1138/fastify_test_game"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={tr.githubRepo}
          >
            <svg className="github-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
          </a>
  </div>
      </header>

      <main id="main-content" className="card app-main" tabIndex={-1}>
        {screen === 'start' && (
          <section className="screen main-menu" aria-labelledby="start-title">
            <h1 id="start-title">{tr.startTitle}</h1>
            <p className="lead">{tr.startLead}</p>

            <fieldset className="game-mode-picker">
              <legend>{tr.gameModeLabel}</legend>
              <div className="game-mode-options">
                {GAME_MODES.map((mode) => (
                  <div className="game-mode-choice" key={mode}>
                    <label className="game-mode-option">
                      <span className="game-mode-head">
                        <input
                          type="radio"
                          name="game-mode"
                          value={mode}
                          checked={gameMode === mode}
                          onChange={() => handleGameModeChange(mode)}
                        />
                        <span className="game-mode-name">
                          {mode === 'endless' ? tr.gameModeEndless : tr.gameModeStandard}
                        </span>
                      </span>
                    </label>
                    <p className="game-mode-desc">
                      {mode === 'endless' ? tr.gameModeEndlessHelp : tr.gameModeStandardHelp}
                    </p>
                  </div>
                ))}
              </div>
            </fieldset>

            <fieldset className="timer-picker">
              <legend>{tr.timerLabel}</legend>
              <div className="timer-options">
                {TIMER_OPTIONS.map((seconds) => (
                  <label className="timer-option" key={seconds}>
                    <input
                      type="radio"
                      name="timer"
                      value={seconds}
                      checked={timerSeconds === seconds}
                      onChange={() => handleTimerChange(seconds)}
                    />
                    <span>{format(tr.secondsShort, { seconds })}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mode-picker">
              <label htmlFor="question-mode">{tr.questionModeLabel}</label>
              <select
                id="question-mode"
                name="questionMode"
                value={questionMode}
                onChange={(event) => setQuestionMode(event.target.value)}
                aria-describedby="mode-help"
              >
                {QUESTION_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {format(tr.questionModeOption, {
                      label: tr[QUESTION_MODE_LABEL_KEYS[mode]],
                      count: questionsForMode(questions, mode, questionTopics).length,
                    })}
                  </option>
                ))}
              </select>
              <p id="mode-help" className="mode-help">{tr.questionModeHelp}</p>
            </div>

            <details className="topic-picker">
              <summary className="topic-picker-summary">
                <span>{tr.topicFilterLabel}</span>
                <span className="topic-picker-caret" aria-hidden="true">▸</span>
              </summary>
              <fieldset className="topic-picker-body" aria-describedby="topic-filter-help">
                <legend className="sr-only">{tr.topicFilterLabel}</legend>
                <p id="topic-filter-help" className="mode-help">{tr.topicFilterHelp}</p>
                <div className="topic-options">
                  <label className="topic-option all-topics">
                    <input
                      type="checkbox"
                      checked={questionTopics.length === 0}
                      onChange={() => setQuestionTopics([])}
                    />
                    <span>{tr.allTopics}</span>
                    <small>{topicSourceQuestions.length}</small>
                  </label>
                  {QUESTION_TOPICS.map((topic) => {
                    const topicCount = topicSourceQuestions.filter((question) =>
                      questionTopicSlugs(question).includes(topic),
                    ).length;
                    return (
                      <label className="topic-option" key={topic}>
                        <input
                          type="checkbox"
                          checked={questionTopics.includes(topic)}
                          onChange={() => toggleQuestionTopic(topic)}
                        />
                        <span>{questionTopicLabel(topic, language)}</span>
                        <small>{topicCount}</small>
                      </label>
                    );
                  })}
                </div>
                {questionsLoading ? (
                  <p className="mode-help filter-empty" role="status">{tr.loadingQuestions}</p>
                ) : (
                  !questionsLoadFailed &&
                  availableQuestions.length === 0 && (
                    <p className="mode-help filter-empty" role="status">{tr.noQuestionsForFilter}</p>
                  )
                )}
              </fieldset>
            </details>

            {questionsLoadFailed && (
              <div className="questions-load-error" role="alert">
                <p className="mode-help filter-empty">{tr.questionsLoadError}</p>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => window.location.reload()}
                >
                  {tr.retryButton}
                </button>
              </div>
            )}

            <ul className="rules">
              <li className="rule">
                <span className="rule-icon" aria-hidden="true">❓</span>
                <span className="rule-value">{availableQuestions.length}</span>
                <span className="rule-label">{tr.ruleQuestionsLabel}</span>
              </li>
              <li className="rule">
                <span className="rule-icon" aria-hidden="true">⏱️</span>
                <span className="rule-value">{format(tr.secondsShort, { seconds: timerSeconds })}</span>
                <span className="rule-label">{tr.ruleTimerLabel}</span>
              </li>
              <li className="rule">
                <span className="rule-icon" aria-hidden="true">❤️</span>
                <span className="rule-value">
                  {gameMode === 'endless' ? '∞' : GAME_CONFIG.maxLives}
                </span>
                <span className="rule-label">{tr.ruleLivesLabel}</span>
              </li>
              <li className="rule">
                <span className="rule-icon" aria-hidden="true">🎲</span>
                <span className="rule-value">
                  {gameMode === 'endless'
                    ? '∞'
                    : Math.min(GAME_CONFIG.questionsPerRound, availableQuestions.length)}
                </span>
                <span className="rule-label">{tr.ruleRoundLabel}</span>
              </li>
            </ul>

            <div className="menu-actions">
              {round.length > 0 && (
                <button id="resume-round" type="button" className="primary-button" onClick={resumeGame}>
                  {tr.resumeRound}
                </button>
              )}
              <button
                id="start-game"
                type="button"
                className={round.length > 0 ? 'secondary-button' : 'primary-button'}
                onClick={startGame}
                disabled={questionsLoading || availableQuestions.length === 0}
              >
                {round.length > 0 ? tr.startNewRound : tr.startButton}
              </button>
            </div>
          </section>
        )}

        {screen === 'playing' && current && (
          <section className="screen playing-screen" aria-labelledby="question-text">
            <div className="hud" aria-label={tr.questionLabel}>
              <span className="hud-item">
                <span className="hud-label">
                  {gameMode === 'endless' ? tr.endlessOpenLabel : tr.ruleLivesLabel}
                </span>
                {gameMode === 'endless' ? (
                  <output>{openRetries}</output>
                ) : (
                  <>
                    <span className="lives" aria-hidden="true">
                      {Array.from({ length: GAME_CONFIG.maxLives }).map((_, i) => (
                        <span key={i} className={i < lives ? '' : 'lost'}>❤️</span>
                      ))}
                    </span>
                    <span className="sr-only">{plural(tr.livesLeftAria, language, lives, { lives })}</span>
                  </>
                )}
              </span>
              <span className="hud-item">
                <span className="hud-label">{tr.statCorrectLabel}</span>
                <output>{correctCount}</output>
              </span>
              <span className="hud-item">
                <span className="hud-label">{tr.questionLabel}</span>
                {gameMode === 'endless' ? currentIndex + 1 : `${currentIndex + 1}/${round.length}`}
              </span>
            </div>

            <div className="timer">
              <div
                id="timer-progress"
                className="timer-track"
                role="progressbar"
                aria-label={timerText}
                aria-valuemin={0}
                aria-valuemax={currentTimeLimit}
                aria-valuenow={timeLeft}
                aria-valuetext={timerText}
                aria-live="off"
              >
                <div
                  className={`timer-fill${timeLeft <= 5 && phase === 'question' ? ' low' : ''}`}
                  style={{ width: `${timerPercent}%` }}
                />
              </div>
              <output className="timer-text" aria-live="off">{timerText}</output>
            </div>

            <p className="progress-text">
              {format(tr.questionOf, {
                current: currentIndex + 1,
                total: gameMode === 'endless' ? '∞' : round.length,
              })}
            </p>

            <div className="question-meta">
              <p className={`question-type is-${current.type === 'practical' ? 'practical' : 'theoretical'}`}>
                <span className="hud-label">{tr.questionTypeLabel}</span>
                <span>{current.type === 'practical' ? tr.modePractical : tr.modeTheoretical}</span>
              </p>
              <p className="question-topic">
                <span className="hud-label">{tr.questionTopicLabel}</span>
                <span>{questionTopicLabels(current, language).join(' · ')}</span>
              </p>
            </div>

            <QuestionText text={current.question} codeLabel={tr.codeLabel} variant="main" />

            <fieldset className="answers" disabled={phase === 'feedback'} aria-describedby="keyboard-hint">
              <legend className="sr-only">{tr.answerLegend}</legend>
              {current.options.map((option, i) => {
                let className = 'answer-button';
                if (phase === 'feedback') {
                  if (i === current.correctIndex) className += ' is-correct';
                  else if (i === selectedIndex) className += ' is-wrong';
                }
                return (
                  <button
                    key={i}
                    type="button"
                    className={className}
                    onClick={() => answer(i)}
                    aria-keyshortcuts={`${i + 1} ${ANSWER_KEYS[i]}`}
                  >
                    <span className="key" aria-hidden="true">[{ANSWER_KEYS[i]}]</span>
                    <span className="answer-text"><InlineText text={option} /></span>
                  </button>
                );
              })}
            </fieldset>

            {phase === 'feedback' && (
              <section
                className={`feedback ${isCorrectAnswer ? 'is-correct' : 'is-wrong'}`}
                aria-labelledby="feedback-title"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                <h2 id="feedback-title" className="feedback-title">
                  {isCorrectAnswer
                    ? tr.correctFeedback
                    : selectedIndex === null
                      ? gameMode === 'endless'
                        ? tr.timeoutFeedbackEndless
                        : tr.timeoutFeedback
                      : gameMode === 'endless'
                        ? tr.wrongFeedbackEndless
                        : tr.wrongFeedback}
                </h2>
                {!isCorrectAnswer && (
                  <p className="correct-answer">
                    <InlineText text={format(tr.reviewCorrect, { answer: current.options[current.correctIndex] })} />
                  </p>
                )}
                <p className="feedback-text"><InlineText text={current.explanation} /></p>
                {masteryNote && (
                  <p className="mastery-note">
                    {masteryNote.retry
                      ? plural(tr.retryNotice, language, GAME_CONFIG.retryAfter)
                      : format(tr.masteryProgress, masteryNote)}
                  </p>
                )}
                {docLinksFor(current).length > 0 && (
                  <p className="doc-link">
                    {docLinksFor(current).map((link, index) => (
                      <span key={link.url}>
                        {index > 0 && ' · '}
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          {link.label || tr.learnMoreLink}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
                <button id="next-question" type="button" className="primary-button" onClick={nextQuestion}>
                  {gameMode === 'endless'
                    ? tr.nextButton
                    : lives <= 0
                      ? tr.resultsButton
                      : isLastQuestion
                        ? tr.finishButton
                        : tr.nextButton}
                </button>
              </section>
            )}

            <p id="keyboard-hint" className="kbd-hint">{tr.keyboardHint}</p>

            {menuOpen && (
              <GameMenu
                tr={tr}
                onResume={resumeGame}
                onRestart={startGame}
                onMainMenu={returnToMenu}
                onFinish={gameMode === 'endless' ? finishGame : undefined}
                onClose={() => setMenuOpen(false)}
              />
            )}
          </section>
        )}

        {screen === 'finished' && (
          <section className="screen results" aria-labelledby="results-title">
            <h1 id="results-title" className="result-title" tabIndex={-1}>{resultMessage}</h1>
            <p className="correct-summary">
              {format(tr.correctSummary, { correct: correctCount, total: answeredCount })}
            </p>

            <dl className="stats">
              <div className="stat">
                <dt className="stat-label">{tr.statCorrectLabel}</dt>
                <dd className="stat-value">{correctCount}/{answeredCount}</dd>
              </div>
              <div className="stat">
                <dt className="stat-label">{tr.statAccuracyLabel}</dt>
                <dd className="stat-value">
                  {answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0}%
                </dd>
              </div>
              <div className="stat">
                <dt className="stat-label">
                  {gameMode === 'endless' ? tr.endlessOpenLabel : tr.statLivesLabel}
                </dt>
                <dd className="stat-value">
                  {gameMode === 'endless'
                    ? openRetries
                    : lives > 0
                      ? '❤️'.repeat(lives)
                      : '💔'}
                </dd>
              </div>
            </dl>

            <div className="menu-actions">
              <button type="button" className="primary-button" onClick={startGame}>
                {tr.playAgain}
              </button>
              <button type="button" className="secondary-button" onClick={returnToMainMenu}>
                {tr.menuMainMenu}
              </button>
            </div>

            {review.length > 0 && (
              <section className="review" aria-labelledby="review-title">
                <h2 id="review-title">{format(tr.reviewTitle, { count: review.length })}</h2>
                <ol className="review-list">
                  {review.map((item, i) => (
                    <li key={item.id ?? i}>
                      <article className="review-item">
                        <p className="review-type">
                          <span>{item.type === 'practical' ? tr.modePractical : tr.modeTheoretical}</span>
                          <span className="review-topic">
                            {(item.topics ?? [])
                              .map((topic) => questionTopicLabel(topic, language))
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                        </p>
                        <QuestionText text={item.question} codeLabel={tr.codeLabel} variant="review" />
                        <p className="review-meta">
                          <span className="review-answer"><InlineText text={format(tr.reviewCorrect, { answer: item.correctAnswer })} /></span>
                          <br />
                          <InlineText text={format(tr.reviewYourAnswer, { answer: item.yourAnswer })} />
                          <br />
                          <span className="review-explanation"><InlineText text={item.explanation} /></span>
                        </p>
                        {docLinksFor(item).length > 0 && (
                          <p className="doc-link review-doc">
                            {docLinksFor(item).map((link, linkIndex) => (
                              <span key={link.url}>
                                {linkIndex > 0 && ' · '}
                                <a href={link.url} target="_blank" rel="noopener noreferrer">
                                  {link.label || tr.learnMoreLink}
                                </a>
                              </span>
                            ))}
                          </p>
                        )}
                      </article>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </section>
        )}
      </main>

      {celebration && <Celebration key={celebration.id} effect={celebration.effect} />}
    </>
  );
}

import { en as enUI } from './locales/en.js';
import { fr as frUI } from './locales/fr.js';
import { ru as ruUI } from './locales/ru.js';
import { zh as zhUI } from './locales/zh.js';
import { questionType, questionTopicSlugs } from '../data/questionTypes.js';

// Question banks live in questions/<code>.js and are loaded on demand so each
// language is its own chunk. UI strings stay statically imported: they are
// tiny and needed synchronously to render the first paint.
export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
];

export const DEFAULT_LANGUAGE = 'en';

const uiByLanguage = { en: enUI, fr: frUI, ru: ruUI, zh: zhUI };

const questionLoaders = {
  en: () => import('./questions/en.js'),
  fr: () => import('./questions/fr.js'),
  ru: () => import('./questions/ru.js'),
  zh: () => import('./questions/zh.js'),
};

const questionsCache = new Map(); // language -> Promise<question[]>

export function isSupportedLanguage(code) {
  return SUPPORTED_LANGUAGES.some((lang) => lang.code === code);
}

export function getUI(language) {
  return uiByLanguage[language] ?? enUI;
}

export function docLinksFor(source) {
  const entries = Array.isArray(source?.docLinks) ? source.docLinks : [];
  const normalized = entries
    .map((entry) => {
      if (typeof entry === 'string') return entry ? { url: entry } : null;
      const url = entry?.url || entry?.href;
      return url ? { url, label: entry.label || entry.title || undefined } : null;
    })
    .filter(Boolean);
  if (normalized.length) return normalized;
  return source?.docUrl ? [{ url: source.docUrl }] : [];
}

function mapQuestions(sourceQuestions) {
  return sourceQuestions.map((question) => {
    const docLinks = docLinksFor(question);
    return {
      ...question,
      type: questionType(question),
      topics: questionTopicSlugs(question),
      docUrl: docLinks[0]?.url ?? '',
      docLinks,
    };
  });
}

// Async, cached per language. Resolves to the mapped question list (type,
// topics and doc links added to every question).
export function loadQuestions(language) {
  const sourceLanguage = questionLoaders[language] ? language : DEFAULT_LANGUAGE;
  const cached = questionsCache.get(sourceLanguage);
  if (cached) return cached;

  const pending = questionLoaders[sourceLanguage]()
    .then((module) => mapQuestions(module.questions))
    .catch((error) => {
      questionsCache.delete(sourceLanguage);
      throw error;
    });

  questionsCache.set(sourceLanguage, pending);
  return pending;
}

// Pick a language: explicit stored choice first, then the browser language
// (e.g. "en-GB" -> "en"), then the default.
export function detectLanguage(storedLanguage) {
  if (isSupportedLanguage(storedLanguage)) return storedLanguage;
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const raw of browserLanguages) {
    const browserLanguage = (raw || '').toLowerCase();
    const match = SUPPORTED_LANGUAGES.find((lang) => browserLanguage.startsWith(lang.code));
    if (match) return match.code;
  }
  return DEFAULT_LANGUAGE;
}

// Replace "{name}" placeholders: format('Hi {name}', { name: 'Sam' }) -> "Hi Sam"
export function format(template, params = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    String(params[key] ?? `{${key}}`),
  );
}

// Plural form index for a count. English and French need two forms,
// Russian three, Chinese a single one.
export function pluralIndex(language, count) {
  if (language === 'zh') return 0;
  if (language === 'ru') {
    const n = Math.abs(count) % 100;
    const last = n % 10;
    if (n > 10 && n < 20) return 2;
    if (last > 1 && last < 5) return 1;
    if (last === 1) return 0;
    return 2;
  }
  return count === 1 ? 0 : 1;
}

// Locale entry may be a single string (no plural) or an array of forms;
// `{count}`/`{lives}` are filled in after the right form is picked.
export function plural(entry, language, count, params = {}) {
  const forms = Array.isArray(entry) ? entry : [entry];
  const form = forms[Math.min(pluralIndex(language, count), forms.length - 1)];
  return format(form, { count, ...params });
}

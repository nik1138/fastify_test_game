import { en as enUI } from './locales/en.js';
import { questions as enQuestions } from './questions/en.js';
import { questionType, questionTopicSlugs } from '../data/questionTypes.js';

// To add a language: create locales/<code>.js + questions/<code>.js
// (same question ids/options order/correctIndex as en.js), then register
// the language here. The rest of the app picks it up automatically.
export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
];

export const DEFAULT_LANGUAGE = 'en';

const uiByLanguage = { en: enUI };
const questionsByLanguage = { en: enQuestions };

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

export function getQuestions(language) {
  const sourceLanguage = questionsByLanguage[language] ? language : DEFAULT_LANGUAGE;
  const sourceQuestions = questionsByLanguage[sourceLanguage];
  return sourceQuestions.map((question) => {
    const docLinks = docLinksFor(question);
    return {
      ...question,
      type: questionType(question),
      topics: questionTopicSlugs(question),
      // Single-link shortcut stays for simple banks; `docLinks` (one or more
      // { url, label? } entries) is the normalized form the UI renders, so a
      // question can link to several docs (e.g. framework + MDN + spec).
      docUrl: docLinks[0]?.url ?? '',
      docLinks,
    };
  });
}

// Same async contract as the JavaScript game: the App loads its bank through
// this promise, so a language with a lazy or remote bank can be added later
// without changing the component.
export async function loadQuestions(language) {
  return getQuestions(language);
}

// Pick a language: explicit stored choice first, then the browser language
// (e.g. "en-GB" -> "en"), then the default.
export function detectLanguage(storedLanguage) {
  if (isSupportedLanguage(storedLanguage)) return storedLanguage;
  const browserLanguage = (navigator.language || '').toLowerCase();
  const match = SUPPORTED_LANGUAGES.find((lang) =>
    browserLanguage.startsWith(lang.code),
  );
  return match ? match.code : DEFAULT_LANGUAGE;
}

// Replace "{name}" placeholders: format('Hi {name}', { name: 'Sam' }) -> "Hi Sam"
export function format(template, params = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    String(params[key] ?? `{${key}}`),
  );
}

// Plural form index for a count. English needs two forms, Russian three,
// Chinese a single one.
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

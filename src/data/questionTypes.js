import topicRegistry from '../../topics.json' with { type: 'json' };

export const QUESTION_TYPES = ['theoretical', 'practical'];
export const QUESTION_MODES = ['mixed', ...QUESTION_TYPES];

// Canonical topic registry: stable slugs and display labels come from
// topics.json. Filters never accept free-text topics.
export const QUESTION_TOPIC_REGISTRY = topicRegistry;
export const QUESTION_TOPICS = topicRegistry.map((topic) => topic.slug);
export const QUESTION_TOPIC_BY_SLUG = Object.fromEntries(
  topicRegistry.map((topic) => [topic.slug, topic]),
);
const validTopicSlugs = new Set(QUESTION_TOPICS);

// A question carries its own `type`; unknown or missing types fall back to
// theoretical so a half-filled bank never crashes a round.
export function questionType(question) {
  return QUESTION_TYPES.includes(question?.type) ? question.type : 'theoretical';
}

// Questions carry `topics` arrays. Only registry slugs are kept, at most three.
export function questionTopicSlugs(question) {
  if (!Array.isArray(question?.topics)) return [];
  const validTopics = question.topics.filter((topic) => validTopicSlugs.has(topic));
  return [...new Set(validTopics)].slice(0, 3);
}

export function questionTopicLabel(slug, language = 'en') {
  const topic = QUESTION_TOPIC_BY_SLUG[slug];
  if (!topic) return null;
  return topic.labels?.[language] ?? topic.label ?? slug;
}

export function questionTopicLabels(question) {
  return questionTopicSlugs(question)
    .map((topic) => questionTopicLabel(topic))
    .filter(Boolean);
}

export function questionsForMode(questions, mode, selectedTopics = []) {
  const typeFiltered =
    mode === 'mixed' ? questions : questions.filter((question) => questionType(question) === mode);
  if (selectedTopics.length === 0) return typeFiltered;

  // Registry slugs only; callers cannot inject arbitrary topic strings.
  const selected = [...new Set(selectedTopics)];
  if (!selected.every((topic) => validTopicSlugs.has(topic))) return [];

  // A question matches when it has any of the selected topics.
  return typeFiltered.filter((question) => {
    const questionTopics = new Set(questionTopicSlugs(question));
    return selected.some((topic) => questionTopics.has(topic));
  });
}

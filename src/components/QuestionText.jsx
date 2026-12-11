import CodeBlock from './CodeBlock.jsx';
import InlineText from './InlineText.jsx';

// Renders a markdown-subset question: blank-line paragraphs are text,
// triple-backtick fences are code blocks, in source order — so text before
// one snippet, between two snippets, or after the last one all work.
// Segments are React text only (never innerHTML), so literal markup such
// as <div> examples inside fences stays inert.
//
// variant "main": first text paragraph is the <h1 id="question-text"> the
// game focuses after each question; later paragraphs are .question-after.
// variant "review": same, but first paragraph is <h3 class="review-q">.
function parseSegments(text) {
  const segments = [];
  const fenceRe = /```[^\n]*\n([\s\S]*?)```/g;
  let last = 0;
  let match;
  while ((match = fenceRe.exec(text)) !== null) {
    if (match.index > last) segments.push({ type: 'text', value: text.slice(last, match.index) });
    segments.push({ type: 'code', value: match[1].replace(/\n$/, '') });
    last = match.index + match[0].length;
  }
  if (last < text.length) segments.push({ type: 'text', value: text.slice(last) });
  return segments;
}

export default function QuestionText({ text, codeLabel, variant = 'main' }) {
  const nodes = [];
  let headingUsed = false;
  parseSegments(String(text ?? '')).forEach((segment, si) => {
    if (segment.type === 'code') {
      nodes.push(<CodeBlock key={`c${si}`} code={segment.value} label={codeLabel} />);
      return;
    }
    segment.value
      .split(/\n\n+/)
      .map((para) => para.trim())
      .filter(Boolean)
      .forEach((para, pi) => {
        const key = `t${si}-${pi}`;
        if (!headingUsed) {
          headingUsed = true;
          nodes.push(
            variant === 'review' ? (
              <h3 key={key} className="review-q">
                <InlineText text={para} />
              </h3>
            ) : (
              <h1 key={key} id="question-text" className="question-text" tabIndex={-1}>
                <InlineText text={para} />
              </h1>
            ),
          );
        } else {
          nodes.push(
            <p key={key} className={variant === 'review' ? 'review-after' : 'question-after'}>
              <InlineText text={para} />
            </p>,
          );
        }
      });
  });
  if (!headingUsed && variant !== 'review') {
    nodes.push(<h1 key="empty" id="question-text" className="question-text" tabIndex={-1} />);
  }
  return <>{nodes}</>;
}

import { Fragment } from 'react';

// Renders prose with `backtick` spans as inline <code> chips. Segments are
// React text nodes only (auto-escaped, never innerHTML), so markup-looking
// content stays literal. Unbalanced backticks render the whole string
// verbatim: in options a backtick can be literal answer content being
// tested (id 1343: a`b), and that must never be swallowed as markup.
export default function InlineText({ text }) {
  if (text === null || text === undefined || text === '') return null;
  const parts = String(text).split('`');
  if (parts.length === 1 || parts.length % 2 === 0) return <>{text}</>;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="inline-code">
        {part}
      </code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

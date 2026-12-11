// Renders a fenced code snippet from a markdown question as a mono <pre> block.
// Returns nothing when the question has no snippet, so callers can drop it
// in unconditionally. Focusable so keyboard users can scroll long lines.
export default function CodeBlock({ code, label }) {
  if (!code) return null;
  return (
    <pre className="code-block" tabIndex={0} role="group" aria-label={label}>
      <code>{code}</code>
    </pre>
  );
}

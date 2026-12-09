export const CELEBRATION_EFFECTS = [
  'confetti-blast',
  'fireworks',
  'sparkle-shower',
  'balloon-pop',
  'star-burst',
  'heart-burst',
  'sunburst',
];

const COLORS = ['#f59e0b', '#ef4444', '#3b82f6', '#22c55e', '#a855f7', '#ec4899', '#eab308'];
const PIECE_COUNT = 24;

function pieceStyle(index) {
  const angle = (index / PIECE_COUNT) * Math.PI * 2;
  const distance = 55 + (index % 5) * 18;
  const horizontal = Math.cos(angle) * distance;
  const vertical = Math.sin(angle) * distance;
  return {
    '--x': `${horizontal}px`,
    '--y': `${vertical - (index % 3) * 12}px`,
    '--fall-x': `${(index % 7) - 3}rem`,
    '--left': `${(index * 37 + 11) % 100}%`,
    '--r': `${(index * 47) % 360}deg`,
    '--delay': `${(index % 6) * 45}ms`,
    '--color': COLORS[index % COLORS.length],
    '--shape': `${6 + (index % 4) * 2}px`,
  };
}

export default function Celebration({ effect = CELEBRATION_EFFECTS[0] }) {
  return (
    <div className={`celebration celebration--${effect}`} aria-hidden="true">
      {Array.from({ length: PIECE_COUNT }, (_, index) => (
        <span key={index} className="piece" style={pieceStyle(index)} />
      ))}
    </div>
  );
}

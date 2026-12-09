// Small, self-contained SVG flags. No external image downloads, which also
// keeps language labels available when remote assets are blocked.
const STAR_PATH =
  'M0 -1 L.221 -.309 L.951 -.309 L.357 .118 L.588 .809 L0 .382 L-.588 .809 L-.357 .118 L-.951 -.309 L-.221 -.309 Z';

function Star({ x, y, scale, rotate = 0 }) {
  return (
    <path
      d={STAR_PATH}
      fill="#FFDE00"
      transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`}
    />
  );
}

function FrenchFlag() {
  return (
    <>
      <rect width="12" height="24" fill="#0055A4" />
      <rect x="12" width="12" height="24" fill="#FFFFFF" />
      <rect x="24" width="12" height="24" fill="#EF4135" />
    </>
  );
}

function RussianFlag() {
  return (
    <>
      <rect width="36" height="8" fill="#FFFFFF" />
      <rect y="8" width="36" height="8" fill="#0039A6" />
      <rect y="16" width="36" height="8" fill="#D52B1E" />
    </>
  );
}

function ChineseFlag() {
  return (
    <>
      <rect width="30" height="20" fill="#EE1C25" />
      <Star x={5} y={5} scale={1.6} />
      <Star x={10} y={1.5} scale={0.5} rotate={-30} />
      <Star x={12} y={3.8} scale={0.5} rotate={-10} />
      <Star x={12} y={6.8} scale={0.5} rotate={10} />
      <Star x={10} y={9.2} scale={0.5} rotate={30} />
    </>
  );
}

function EnglishFlag() {
  // Union Jack, rendered inline for English without relying on emoji support.
  return (
    <>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 60,30 M60,0 0,30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M0,0 60,30 M60,0 0,30" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0V30M0,15H60" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M30,0V30M0,15H60" stroke="#C8102E" strokeWidth="6" />
    </>
  );
}

export default function LanguageFlag({ code }) {
  const viewBox =
    code === 'fr'
      ? '0 0 36 24'
      : code === 'zh'
        ? '0 0 30 20'
        : code === 'ru'
          ? '0 0 36 24'
          : '0 0 60 30';

  return (
    <svg
      className="language-flag"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {code === 'fr' ? (
        <FrenchFlag />
      ) : code === 'zh' ? (
        <ChineseFlag />
      ) : code === 'ru' ? (
        <RussianFlag />
      ) : (
        <EnglishFlag />
      )}
    </svg>
  );
}

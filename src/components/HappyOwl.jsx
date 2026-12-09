export default function HappyOwl({ cheering = false, label = 'Happy owl mascot' }) {
  return (
    <svg
      className={`happy-owl${cheering ? ' is-cheering' : ''}`}
      viewBox="0 0 100 112"
      role="img"
      aria-label={label}
      focusable="false"
    >
      {/* Ear tufts + rounded body */}
      <path d="M22 30 29 8l18 16z" fill="#8b5a3c" />
      <path d="M78 30 71 8 53 24z" fill="#8b5a3c" />
      <path d="M22 30 29 8l18 16z" fill="#a56c43" opacity=".55" />
      <path d="M78 30 71 8 53 24z" fill="#a56c43" opacity=".55" />
      <ellipse cx="50" cy="59" rx="35" ry="42" fill="#9b6744" />
      <ellipse cx="50" cy="66" rx="24" ry="29" fill="#f3dfbd" />

      {/* Wings */}
      <path d="M16 55c-5 14 2 30 13 33-7-10-6-23 1-34z" fill="#794f35" />
      <path d="M84 55c5 14-2 30-13 33 7-10 6-23-1-34z" fill="#794f35" />
      <circle cx="50" cy="55" r="23" fill="#f8edd7" />
      <circle cx="50" cy="55" r="23" fill="#fff" opacity=".15" />

      {/* Happy eyes, brows and beak */}
      <path d="M33 51q7-8 14 0" fill="none" stroke="#241b18" strokeWidth="4" strokeLinecap="round" />
      <path d="M53 51q7-8 14 0" fill="none" stroke="#241b18" strokeWidth="4" strokeLinecap="round" />
      <path d="M36 42q4-4 8 0" fill="none" stroke="#5b3725" strokeWidth="2" strokeLinecap="round" />
      <path d="M56 42q4-4 8 0" fill="none" stroke="#5b3725" strokeWidth="2" strokeLinecap="round" />
      <path d="M47 55h6l-3 7z" fill="#ef9f35" />
      <path d="M50 62q-4 4-8 2" fill="none" stroke="#241b18" strokeWidth="3" strokeLinecap="round" />

      {/* Blush + feet */}
      <circle cx="34" cy="59" r="4" fill="#e88f79" opacity=".45" />
      <circle cx="66" cy="59" r="4" fill="#e88f79" opacity=".45" />
      <path d="M39 98h8v8h-8zM53 98h8v8h-8z" fill="#ef9f35" />
      <circle className="owl-sparkle" cx="82" cy="23" r="4" fill="#f4c95d" />
      <circle className="owl-sparkle owl-sparkle-2" cx="17" cy="29" r="3" fill="#f4c95d" />
    </svg>
  );
}

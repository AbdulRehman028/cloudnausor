export function Bust({
  tone,
}: {
  tone: "sky" | "lilac" | "mint" | "peach" | "navy";
}) {
  return (
    <svg className={`bust bust-${tone}`} viewBox="0 0 64 64">
      <defs>
        <radialGradient id={`bust-${tone}`} cx=".35" cy=".25" r=".95">
          <stop className="bust-light" />
          <stop className="bust-dark" offset="1" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="22" r="12" fill={`url(#bust-${tone})`} />
      <path
        d="M10 60c0-14 9-22 22-22s22 8 22 22c0 3-44 3-44 0Z"
        fill={`url(#bust-${tone})`}
      />
    </svg>
  );
}

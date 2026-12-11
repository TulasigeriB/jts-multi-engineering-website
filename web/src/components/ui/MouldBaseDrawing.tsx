/** Schematic of a mould base (plan view). Fallback when WebGL is unavailable. No dimensions claimed. */
export function MouldBaseDrawing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 520" fill="none" aria-hidden className={className}>
      <g stroke="currentColor" strokeWidth="1.2">
        <rect x="70" y="60" width="460" height="400" />
        <rect x="95" y="85" width="410" height="350" />
        <rect x="175" y="150" width="250" height="220" />
        <circle cx="300" cy="260" r="70" />
        <circle cx="300" cy="260" r="36" />
        <circle cx="300" cy="260" r="12" />
        {[
          [125, 115],
          [475, 115],
          [125, 405],
          [475, 405],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="20" />
            <circle cx={x} cy={y} r="9" />
          </g>
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="0.6" strokeDasharray="14 5 3 5" opacity="0.7">
        <path d="M300 30v460M40 260h520" />
      </g>
      <g fill="currentColor" fontFamily="JetBrains Mono Variable, monospace" fontSize="12" letterSpacing="2">
        <text x="70" y="500">PLAN · MOULD BASE · SCHEMATIC</text>
      </g>
    </svg>
  );
}

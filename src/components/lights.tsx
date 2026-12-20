const COLORS = ["#e3bd7a", "#c98a4b", "#f2e6d1", "#8a2a3a"];

/** A garland of warm lights across the top of the hero. */
export function Lights() {
  const n = 22;
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 90" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full md:h-20">
      <path d="M0 8 Q 300 70 600 8 T 1200 8" fill="none" stroke="#4a2e1c" strokeWidth="2" />
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        const x = Math.round(t * 1200);
        const y = Math.round(8 + 40 * Math.abs(Math.sin(t * Math.PI * 2)));
        const c = COLORS[i % COLORS.length];
        return (
          <g key={i} style={{ animation: `twinkle ${2 + (i % 4) * 0.6}s ease-in-out ${(i % 5) * 0.4}s infinite` }}>
            <circle cx={x} cy={y + 8} r="9" fill={c} opacity="0.25" />
            <circle cx={x} cy={y + 8} r="4" fill={c} />
          </g>
        );
      })}
    </svg>
  );
}

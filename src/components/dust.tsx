/** Slow falling specks of gold. Positions are fixed so server and client markup match. */
const SPECKS = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + (i % 3),
  dur: 14 + ((i * 7) % 14),
  delay: -((i * 5) % 20),
  op: 0.25 + ((i % 4) * 0.12),
}));

export function Dust() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {SPECKS.map((s, i) => (
        <span
          key={i}
          className="absolute top-0 rounded-full bg-gold"
          style={{ left: `${s.left}%`, width: s.size, height: s.size, opacity: s.op, animation: `drift ${s.dur}s linear ${s.delay}s infinite` }}
        />
      ))}
    </div>
  );
}

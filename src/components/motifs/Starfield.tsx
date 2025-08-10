import clsx from "clsx";

// Lightweight starfield of subtle, slowly twinkling dots
export default function Starfield({ count = 60, className }: { count?: number; className?: string }) {
  const stars = Array.from({ length: count }, (_, i) => ({
    cx: Math.random() * 100,
    cy: Math.random() * 100,
    r: Math.random() * 0.6 + 0.2,
    d: 4 + Math.random() * 6,
  }));
  return (
    <svg
      className={clsx("pointer-events-none absolute inset-0", className)}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.cx}
          cy={s.cy}
          r={s.r}
          fill="white"
          opacity="0.35"
          style={{ animation: `twinkle ${s.d}s ease-in-out ${i % 7 * 0.2}s infinite alternate` }}
        />
      ))}
    </svg>
  );
}



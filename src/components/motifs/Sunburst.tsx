import clsx from "clsx";

type SunburstProps = {
  className?: string;
  rays?: number;
  innerRadius?: number; // in viewBox units
  outerRadius?: number;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  spinSeconds?: number;
};

export default function Sunburst({
  className,
  rays = 32,
  innerRadius = 260,
  outerRadius = 420,
  stroke = "#E3B765",
  strokeWidth = 0.6,
  opacity = 0.25,
  spinSeconds,
}: SunburstProps) {
  const lines = Array.from({ length: rays });
  const angleStep = (Math.PI * 2) / rays;
  const center = 400; // viewBox 800x800
  const round = (n: number) => Math.round(n * 1000) / 1000; // stabilize SSR/CSR floats

  return (
    <svg
      className={clsx("pointer-events-none select-none", className)}
      viewBox="0 0 800 800"
      aria-hidden
    >
      <g style={{ opacity, animation: spinSeconds ? `sunburstSpin ${spinSeconds}s linear infinite` : undefined }} className="sunburst-spin">
        {lines.map((_, i) => {
          const angle = i * angleStep;
          const x1 = round(center + Math.cos(angle) * innerRadius);
          const y1 = round(center + Math.sin(angle) * innerRadius);
          const x2 = round(center + Math.cos(angle) * outerRadius);
          const y2 = round(center + Math.sin(angle) * outerRadius);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          );
        })}
        <circle
          cx={center}
          cy={center}
          r={innerRadius - 8}
          fill="none"
          stroke={stroke}
          strokeOpacity={0.35}
          strokeWidth={0.8}
        />
      </g>
    </svg>
  );
}




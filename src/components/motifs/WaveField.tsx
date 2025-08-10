import clsx from "clsx";

// Large, crisp, gently moving wave field motif
export default function WaveField({ className }: { className?: string }) {
  return (
    <svg
      className={clsx("pointer-events-none select-none wave-field", className)}
      viewBox="0 0 1200 300"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="fadeEdges" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.0" />
          <stop offset="20%" stopColor="white" stopOpacity="0.6" />
          <stop offset="80%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="white" stopOpacity="0.0" />
        </linearGradient>
        <mask id="edgeMask">
          <rect width="1200" height="300" fill="url(#fadeEdges)" />
        </mask>
      </defs>
      <g mask="url(#edgeMask)">
        <g className="wave-layer wave-layer-1">
          <path d="M0,160 C200,120 400,200 600,160 C800,120 1000,200 1200,160" fill="none" />
        </g>
        <g className="wave-layer wave-layer-2">
          <path d="M0,190 C220,150 420,230 620,190 C820,150 1020,230 1200,190" fill="none" />
        </g>
        <g className="wave-layer wave-layer-3">
          <path d="M0,220 C240,180 440,260 640,220 C840,180 1040,260 1200,220" fill="none" />
        </g>
      </g>
    </svg>
  );
}



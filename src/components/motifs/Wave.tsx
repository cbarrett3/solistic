import clsx from "clsx";

export default function Wave({ className }: { className?: string }) {
  return (
    <svg
      className={clsx("pointer-events-none select-none wave-stroke", className)}
      viewBox="0 0 1200 120"
      aria-hidden
      preserveAspectRatio="none"
    >
      <path d="M0,60 C150,20 300,100 450,60 C600,20 750,100 900,60 C1050,20 1200,100 1200,100" fill="none" />
      <path d="M0,80 C160,40 320,110 480,70 C640,30 800,110 960,70 C1120,30 1200,90 1200,90" fill="none" />
    </svg>
  );
}



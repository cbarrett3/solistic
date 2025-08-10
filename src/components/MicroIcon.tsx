import clsx from "clsx";

type MicroIconName = "attention" | "grit" | "recovery" | "reset";

export default function MicroIcon({ name, className }: { name: MicroIconName; className?: string }) {
  const stroke = "currentColor";
  const props = { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (name === "attention") {
    // eye
    return (
      <svg {...props} className={clsx(className)}>
        <path d="M1 12c2.7-4.3 6.3-6.5 11-6.5S20.3 7.7 23 12c-2.7 4.3-6.3 6.5-11 6.5S3.7 16.3 1 12Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    );
  }
  if (name === "grit") {
    // lightning bolt
    return (
      <svg {...props} className={clsx(className)}>
        <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
      </svg>
    );
  }
  if (name === "recovery") {
    // heart rate
    return (
      <svg {...props} className={clsx(className)}>
        <path d="M4.5 13.5 8 10l3 6 3-5 2 2.5" />
        <path d="M12 21S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12Z" />
      </svg>
    );
  }
  // reset
  return (
    <svg {...props} className={clsx(className)}>
      <path d="M3 3v6h6" />
      <path d="M3 9a9 9 0 1 0 3-6" />
    </svg>
  );
}



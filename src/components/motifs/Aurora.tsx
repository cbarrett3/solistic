import clsx from "clsx";

type AuroraProps = {
  className?: string;
};

export default function Aurora({ className }: AuroraProps) {
  return (
    <div className={clsx("absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div className="aurora-layer aurora-1" />
      <div className="aurora-layer aurora-2" />
      <div className="aurora-layer aurora-3" />
    </div>
  );
}



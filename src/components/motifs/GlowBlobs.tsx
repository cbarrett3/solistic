import clsx from "clsx";

type GlowVariant = "therapy" | "coaching" | "neutral";

interface GlowBlobsProps {
  variant?: GlowVariant;
  className?: string;
}

export default function GlowBlobs({ variant = "neutral", className }: GlowBlobsProps) {
  return (
    <div
      aria-hidden
      className={clsx(
        "absolute inset-0 pointer-events-none overflow-hidden glow-blobs",
        className
      )}
    >
      {/* We keep three very soft radial blobs that drift slowly. */}
      <div className={clsx("blob-layer", variant === "therapy" && "blob-therapy-1", variant === "coaching" && "blob-coaching-1", variant === "neutral" && "blob-neutral-1")} />
      <div className={clsx("blob-layer", variant === "therapy" && "blob-therapy-2", variant === "coaching" && "blob-coaching-2", variant === "neutral" && "blob-neutral-2")} />
      <div className={clsx("blob-layer", variant === "therapy" && "blob-therapy-3", variant === "coaching" && "blob-coaching-3", variant === "neutral" && "blob-neutral-3")} />
    </div>
  );
}



import Image from "next/image";
import Link from "next/link";

export type Video = {
  id: string; // YouTube id
  title?: string;
};

export default function VideoGrid({
  videos,
  baseUrl = "https://www.youtube.com/watch?v=",
  variant = "compact",
}: {
  videos: Video[];
  baseUrl?: string;
  variant?: "compact" | "grid";
}) {
  if (variant === "compact") {
    return (
      <div className="grid sm:grid-cols-2 gap-4">
        {videos.map((v) => (
          <Link
            key={v.id}
            href={`${baseUrl}${v.id}`}
            target="_blank"
            className="group flex items-center gap-3 rounded-[var(--radius-md)] border border-black/10 bg-white/90 hover:bg-white transition-colors p-3"
          >
            <div className="relative w-36 aspect-video rounded-md overflow-hidden">
              <Image
                src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                alt={v.title ?? "YouTube video thumbnail"}
                fill
                className="object-cover transition-all duration-300 filter saturate-0 brightness-95 group-hover:saturate-100 group-hover:brightness-100"
              />
            </div>
            <div className="text-sm font-medium on-light line-clamp-2">
              {v.title ?? "Watch video"}
            </div>
          </Link>
        ))}
      </div>
    );
  }

  // grid variant (less intrusive styling)
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((v) => (
        <Link
          key={v.id}
          href={`${baseUrl}${v.id}`}
          target="_blank"
          className="group block rounded-[var(--radius-lg)] overflow-hidden border border-black/10 bg-white"
        >
          <div className="relative aspect-video">
            <Image
              src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
              alt={v.title ?? "YouTube video thumbnail"}
              fill
              className="object-cover transition-all duration-300 filter saturate-0 brightness-95 group-hover:saturate-100 group-hover:brightness-100"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 group-hover:bg-white transition-colors shadow-md">
                ▶
              </span>
            </div>
          </div>
          <div className="p-3 text-sm on-light">
            <p className="line-clamp-2">{v.title ?? "Watch video"}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}



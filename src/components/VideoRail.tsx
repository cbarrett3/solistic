import Image from "next/image";
import Link from "next/link";
import { useYouTubeTitles } from "@/hooks/useYouTubeTitles";

export type VideoRailItem = { id: string; title?: string };

export default function VideoRail({
  videos,
  baseUrl = "https://www.youtube.com/watch?v=",
}: {
  videos: VideoRailItem[];
  baseUrl?: string;
}) {
  const titles = useYouTubeTitles(videos.map((v) => v.id));
  return (
    <div className="overflow-x-auto no-scrollbar">
      <div className="flex gap-4 min-w-full snap-x">
        {videos.map((v) => (
          <Link
            key={v.id}
            href={`${baseUrl}${v.id}`}
            target="_blank"
            className="group block w-48 flex-none snap-start"
            aria-label={v.title ?? "Watch video"}
          >
            <div className="relative aspect-video rounded-lg overflow-hidden border border-black/10 bg-white">
              <Image
                src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                alt={titles[v.id] ?? v.title ?? "YouTube video thumbnail"}
                fill
                className="object-cover transition-transform duration-300"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 group-hover:bg-white transition-colors shadow-md text-sm">
                  ▶
                </span>
              </div>
            </div>
            <div className="mt-2 text-xs text-center on-light opacity-80 line-clamp-2">
              {titles[v.id] ?? v.title ?? "Watch video"}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}



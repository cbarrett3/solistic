"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import VideoRail from "@/components/VideoRail";
import type { Video } from "@/components/VideoGrid";

type Props = {
  videos: Video[];
  label?: string;
};

export default function VideosChip({ videos, label = "Videos", id }: Props & { id?: string }) {
  const [open, setOpen] = useState(false);
  const count = videos.length;
  // Open if URL hash matches this chip's id
  useEffect(() => {
    if (!id) return;
    if (typeof window !== "undefined" && window.location.hash === `#${id}`) {
      setOpen(true);
    }
  }, [id]);
  return (
    <div className="stack-md" id={id}>
      <button
        className="badge hover:opacity-100 opacity-90"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {label} ({count})
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="videos"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 24 }}
            className="overflow-hidden"
          >
            <div className="mt-3">
              <VideoRail videos={videos} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}



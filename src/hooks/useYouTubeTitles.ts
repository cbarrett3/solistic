"use client";

import { useEffect, useState } from "react";

export function useYouTubeTitles(ids: string[]) {
  const [titles, setTitles] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const entries = await Promise.all(
        ids.map(async (id) => {
          try {
            const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`;
            const res = await fetch(url);
            if (!res.ok) throw new Error("oembed failed");
            const data = await res.json();
            return [id, String(data.title)] as const;
          } catch (_) {
            return [id, "Watch video"] as const;
          }
        })
      );
      if (!cancelled) {
        const next: Record<string, string> = {};
        for (const [id, title] of entries) next[id] = title;
        setTitles(next);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [ids.join(",")]);

  return titles;
}



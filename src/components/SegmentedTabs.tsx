"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = { label: string; href: string };

export default function SegmentedTabs({ tabs }: { tabs: Tab[] }) {
  const pathname = usePathname();
  return (
    <div className="inline-flex items-center rounded-full border border-black/10 bg-white/70 backdrop-blur p-1">
      {tabs.map((t) => {
        const active = pathname === t.href;
        return (
          <Link
            key={t.href}
            href={t.href}
            className={
              "px-3 h-8 inline-flex items-center justify-center rounded-full text-sm transition-colors " +
              (active ? "bg-[var(--color-ink)] text-white" : "text-black/70 hover:text-black")
            }
            aria-current={active ? "page" : undefined}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}



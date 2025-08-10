"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

type Option = { label: string; value: string };

export default function SegmentedToggle({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string;
  onChange: (val: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useMemo(() => options.map(() => ({ current: null as HTMLButtonElement | null })), [options]);
  const activeIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  useEffect(() => {
    const btn = btnRefs[activeIndex]?.current;
    const cont = containerRef.current;
    if (!btn || !cont) return;
    const b = btn.getBoundingClientRect();
    const c = cont.getBoundingClientRect();
    setIndicator({ left: b.left - c.left, width: b.width });
  }, [activeIndex, btnRefs, options]);

  useEffect(() => {
    const handler = () => {
      const btn = btnRefs[activeIndex]?.current;
      const cont = containerRef.current;
      if (!btn || !cont) return;
      const b = btn.getBoundingClientRect();
      const c = cont.getBoundingClientRect();
      setIndicator({ left: b.left - c.left, width: b.width });
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [activeIndex, btnRefs]);

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (activeIndex + dir + options.length) % options.length;
      onChange(options[nextIndex].value);
      btnRefs[nextIndex].current?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      onChange(options[0].value);
      btnRefs[0].current?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      const last = options.length - 1;
      onChange(options[last].value);
      btnRefs[last].current?.focus();
    }
  }

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label="Resources sections"
      onKeyDown={onKeyDown}
      className="relative inline-flex items-center rounded-full border border-black/10 bg-white/70 backdrop-blur p-1 max-w-full overflow-x-auto no-scrollbar"
    >
      <motion.div
        aria-hidden
        className="absolute bottom-1 top-1 rounded-full bg-[var(--color-ink)]/10"
        animate={{ left: indicator.left, width: indicator.width }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
      {options.map((opt, i) => {
        const active = i === activeIndex;
        return (
          <button
            key={opt.value}
            ref={(el: HTMLButtonElement | null) => {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              btnRefs[i].current = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            id={`seg-${opt.value}`}
            aria-controls={`panel-${opt.value}`}
            className={
              "relative z-10 px-3 h-8 inline-flex items-center justify-center rounded-full text-sm whitespace-nowrap transition-colors " +
              (active ? "text-black" : "text-black/70 hover:text-black")
            }
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}



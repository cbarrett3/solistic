"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function ShimmerOverlay({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <motion.div
      style={{ x }}
      aria-hidden
      className={
        "pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] " +
        className
      }
    >
      <div className="absolute -inset-20 opacity-25 blur-2xl bg-[radial-gradient(600px_200px_at_10%_20%,rgba(227,183,101,.65),transparent_60%)]" />
    </motion.div>
  );
}



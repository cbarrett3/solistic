"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const height = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.2 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleY: height, transformOrigin: "top" }}
      className="fixed left-0 top-0 z-[60] h-screen w-[3px] bg-[var(--color-gold)]/85"
    />
  );
}



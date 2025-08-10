"use client";

import { PropsWithChildren, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type ParallaxLayerProps = PropsWithChildren<{
  speed?: number; // positive moves slower than scroll
  className?: string;
}>;

export function ParallaxLayer({ children, speed = 0.4, className }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100 * speed]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}



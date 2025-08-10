"use client";

import { PropsWithChildren } from "react";
import { motion } from "framer-motion";

type FadeInProps = PropsWithChildren<{
  y?: number;
  delay?: number;
  duration?: number;
  className?: string;
}>;

export function FadeIn({ children, y = 12, delay = 0, duration = 0.6, className }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}



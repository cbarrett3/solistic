"use client";

import { PropsWithChildren } from "react";
import { motion } from "framer-motion";

type RevealOnScrollProps = PropsWithChildren<{
  delay?: number;
  amount?: number;
  className?: string;
}>;

export function RevealOnScroll({ children, delay = 0, amount = 0.2, className }: RevealOnScrollProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}



"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function FAQChip({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="stack-md">
      <button className="badge" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {question}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 24 }}
            className="overflow-hidden"
          >
            <div className="text-sm opacity-85 p-3 rounded-md bg-white/70 border border-black/10">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}



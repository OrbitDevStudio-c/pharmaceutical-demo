"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimatedHeadlineProps {
  /** Each entry renders on its own masked line. */
  lines: React.ReactNode[];
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
}

/** Headline whose lines rise out of a mask one after another, on page load. */
export default function AnimatedHeadline({ lines, as = "h1", className = "", delay = 0.1 }: AnimatedHeadlineProps) {
  const Heading = as;
  return (
    <Heading className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.95, delay: delay + i * 0.11, ease: [0.16, 1, 0.3, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Heading>
  );
}

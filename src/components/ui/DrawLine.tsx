"use client";

import React from "react";
import { motion } from "framer-motion";

/** A connecting line that draws itself in when scrolled into view. */
export default function DrawLine({
  className = "",
  direction = "horizontal",
  duration = 1.6,
}: {
  className?: string;
  direction?: "horizontal" | "vertical";
  duration?: number;
}) {
  const horizontal = direction === "horizontal";
  return (
    <motion.span
      aria-hidden="true"
      className={`${horizontal ? "origin-left" : "origin-top"} ${className}`}
      initial={horizontal ? { scaleX: 0 } : { scaleY: 0 }}
      whileInView={horizontal ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}

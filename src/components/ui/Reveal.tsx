"use client";

import React from "react";
import { motion, type TargetAndTransition } from "framer-motion";

type RevealVariant = "up" | "fade" | "left" | "right" | "scale" | "clip";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  variant?: RevealVariant;
  duration?: number;
  as?: "div" | "li" | "span";
}

const EASE = [0.16, 1, 0.3, 1] as const;

function hiddenState(variant: RevealVariant, y: number): TargetAndTransition {
  switch (variant) {
    case "fade":
      return { opacity: 0 };
    case "left":
      return { opacity: 0, x: -32 };
    case "right":
      return { opacity: 0, x: 32 };
    case "scale":
      return { opacity: 0, scale: 0.96 };
    case "clip":
      return { opacity: 1, clipPath: "inset(0 0 100% 0)" };
    default:
      return { opacity: 0, y };
  }
}

function shownState(variant: RevealVariant): TargetAndTransition {
  return variant === "clip" ? { opacity: 1, clipPath: "inset(0 0 0% 0)" } : { opacity: 1, x: 0, y: 0, scale: 1 };
}

/** Scroll-triggered entrance. Choose a variant that suits the content rather than animating everything the same way. */
export default function Reveal({ children, delay = 0, className, y = 24, variant = "up", duration, as = "div" }: RevealProps) {
  const Comp = as === "li" ? motion.li : as === "span" ? motion.span : motion.div;
  return (
    <Comp
      initial={hiddenState(variant, y)}
      whileInView={shownState(variant)}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: duration ?? (variant === "clip" ? 1 : 0.7), delay, ease: EASE }}
      className={className}
    >
      {children}
    </Comp>
  );
}

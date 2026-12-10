"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface RevealImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  /** Subtle vertical drift while scrolling. */
  parallax?: boolean;
  /** Direction the clip reveal opens from. */
  from?: "bottom" | "left";
  children?: React.ReactNode;
}

/** Image that unveils with a clip-path wipe and settles from a slight zoom. */
export default function RevealImage({
  src,
  alt,
  sizes,
  className = "",
  imageClassName = "",
  priority = false,
  parallax = false,
  from = "bottom",
  children,
}: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const hidden = from === "left" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: hidden }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative "}overflow-hidden ${className}`}
    >
      <motion.div
        className={`absolute ${parallax && !reduce ? "-inset-y-[8%] inset-x-0" : "inset-0"}`}
        style={parallax && !reduce ? { y } : undefined}
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imageClassName}`} />
      </motion.div>
      {children}
    </motion.div>
  );
}

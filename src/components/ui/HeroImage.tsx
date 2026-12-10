"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/** Full-bleed hero photograph that settles from a gentle zoom on load. */
export default function HeroImage({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ scale: 1.08, opacity: 0.4 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <Image src={src} alt={alt} fill priority sizes="100vw" className="object-cover" />
    </motion.div>
  );
}

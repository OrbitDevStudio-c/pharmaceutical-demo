import React from "react";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  /** Optional section number shown in the eyebrow, e.g. "01". */
  index?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Kept for backwards compatibility; the editorial eyebrow uses the brand gradient. */
  accent?: "primary" | "teal";
  size?: "md" | "lg";
  className?: string;
  as?: "h1" | "h2";
}

export default function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "left",
  tone = "light",
  size = "md",
  className = "",
  as: Heading = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <Reveal y={18} className={`flex flex-col ${centered ? "items-center text-center mx-auto" : "items-start"} max-w-3xl ${className}`}>
      {eyebrow && (
        <Eyebrow index={index} tone={tone} className="mb-5">
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        className={`font-extrabold tracking-[-0.03em] ${
          size === "lg" ? "text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.02]" : "text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem] leading-[1.06]"
        } ${dark ? "text-white" : "text-navy"}`}
      >
        {title}
      </Heading>
      {description && (
        <p className={`mt-6 text-[17px] sm:text-lg leading-[1.7] max-w-2xl ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

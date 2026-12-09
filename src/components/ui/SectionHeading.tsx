import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  accent?: "primary" | "teal";
  className?: string;
  as?: "h1" | "h2";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  accent = "primary",
  className = "",
  as: Heading = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  const eyebrowClass =
    tone === "dark"
      ? "text-teal-300 bg-white/5 border border-white/10"
      : accent === "teal"
        ? "text-teal-dark bg-teal-light"
        : "text-primary bg-primary-light";

  return (
    <div className={`flex flex-col ${centered ? "items-center text-center mx-auto" : "items-start"} max-w-3xl ${className}`}>
      {eyebrow && (
        <span className={`text-[11px] font-bold uppercase tracking-[0.14em] mb-4 px-3.5 py-1.5 rounded-full ${eyebrowClass}`}>
          {eyebrow}
        </span>
      )}
      <Heading
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12] ${
          tone === "dark" ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </Heading>
      {description && (
        <p className={`mt-5 text-base leading-relaxed ${tone === "dark" ? "text-slate-300" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

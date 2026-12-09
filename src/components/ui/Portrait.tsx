import React from "react";
import Image from "next/image";

interface PortraitProps {
  name: string;
  image?: string;
  className?: string;
  sizes?: string;
  tone?: "blue" | "teal" | "slate";
}

const tones = {
  blue: "from-[#0A3D73] via-[#0A66C2] to-[#3B8FDB]",
  teal: "from-[#0B4F4A] via-[#0F766E] to-[#14B8A6]",
  slate: "from-[#0F172A] via-[#1E293B] to-[#475569]",
};

function initials(name: string) {
  return name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

/**
 * Portrait frame. Renders the photograph when `image` is provided; otherwise a
 * monogram portrait card that keeps the layout ready for real photography.
 */
export default function Portrait({ name, image, className = "", sizes = "(max-width: 768px) 50vw, 25vw", tone = "blue" }: PortraitProps) {
  return (
    <span className={`relative block overflow-hidden bg-slate-100 ${className}`}>
      {image ? (
        <Image src={image} alt={`Portrait of ${name}`} fill sizes={sizes} className="object-cover" />
      ) : (
        <span
          role="img"
          aria-label={`Portrait placeholder for ${name}`}
          className={`absolute inset-0 bg-gradient-to-br ${tones[tone]} flex items-center justify-center`}
        >
          <span className="absolute inset-0 bg-dot-grid-dark opacity-60" />
          <span className="absolute -bottom-1/4 left-1/2 -translate-x-1/2 w-[70%] aspect-square rounded-full bg-white/10" />
          <span className="absolute top-[22%] left-1/2 -translate-x-1/2 w-[30%] aspect-square rounded-full bg-white/10" />
          <span className="relative text-white/95 font-extrabold tracking-tight text-4xl sm:text-5xl drop-shadow-sm">
            {initials(name)}
          </span>
        </span>
      )}
    </span>
  );
}

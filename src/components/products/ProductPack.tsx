import React from "react";
import type { Product } from "@/data/products";

/** Colour per therapeutic area: main colour + soft background. */
export const areaColors: Record<Product["therapeuticArea"], { main: string; soft: string; deep: string }> = {
  cardiovascular: { main: "#E11D48", soft: "#FFF1F2", deep: "#9F1239" },
  "diabetes-metabolic": { main: "#D97706", soft: "#FFFBEB", deep: "#92400E" },
  respiratory: { main: "#0284C7", soft: "#F0F9FF", deep: "#075985" },
  gastrointestinal: { main: "#0D9488", soft: "#F0FDFA", deep: "#115E59" },
  dermatology: { main: "#7C3AED", soft: "#F5F3FF", deep: "#5B21B6" },
  neurological: { main: "#4F46E5", soft: "#EEF2FF", deep: "#3730A3" },
  "nutrition-wellness": { main: "#059669", soft: "#ECFDF5", deep: "#065F46" },
};

const INTERMEDIATE = { main: "#475569", soft: "#F8FAFC", deep: "#1E293B" };

export function productColors(product: Product) {
  return product.category === "intermediates" ? INTERMEDIATE : areaColors[product.therapeuticArea];
}

interface ProductPackProps {
  product: Product;
  className?: string;
  /** Omit the built-in tinted background so the parent can provide its own stage. */
  transparent?: boolean;
}

/**
 * Illustrative packaging mockup drawn in SVG. Intentionally generic: it shows a
 * pack style and brand, not real artwork.
 */
export default function ProductPack({ product, className = "", transparent = false }: ProductPackProps) {
  const c = productColors(product);
  const id = `pk-${product.slug}`;
  const strength = product.strengths[0];
  const brandFit = (max: number) => (product.brand.length > max ? { textLength: max * 7.2, lengthAdjust: "spacingAndGlyphs" as const } : {});

  return (
    <svg
      viewBox="0 0 240 180"
      className={className}
      role="img"
      aria-label={`Illustrative packaging mockup for ${product.brand}`}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c.soft} />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#F1F5F9" />
        </linearGradient>
        <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="50%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id={`${id}-amber`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="45%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>

      {!transparent && <rect width="240" height="180" fill={`url(#${id}-bg)`} />}
      <ellipse cx="120" cy="160" rx="80" ry="7" fill="#0F172A" opacity="0.08" />

      {product.packStyle === "carton" && (
        <g>
          {/* top */}
          <path d="M62 44 L82 30 L190 30 L170 44 Z" fill="#F8FAFC" stroke="#E2E8F0" />
          {/* side */}
          <path d="M170 44 L190 30 L190 138 L170 152 Z" fill={`url(#${id}-side)`} />
          {/* front */}
          <rect x="62" y="44" width="108" height="108" fill={`url(#${id}-face)`} stroke="#E2E8F0" />
          <rect x="62" y="44" width="108" height="10" fill={c.main} />
          <path d="M62 128 Q116 112 170 128 L170 152 L62 152 Z" fill={c.main} opacity="0.92" />
          <text x="70" y="76" fontSize="15" fontWeight="800" fill="#0F172A" {...brandFit(12)}>
            {product.brand}
          </text>
          <text x="70" y="90" fontSize="7" fontWeight="600" fill="#475569">
            {product.dosageForm}
          </text>
          <text x="70" y="108" fontSize="10" fontWeight="800" fill={c.deep}>
            {strength.split(" (")[0]}
          </text>
          <text x="70" y="145" fontSize="7" fontWeight="700" fill="#ffffff" letterSpacing="1">
            NOVACURE
          </text>
          {/* blister peeking out */}
          <rect x="176" y="118" width="44" height="30" rx="3" fill={`url(#${id}-metal)`} stroke="#94A3B8" strokeWidth="0.5" />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={185 + i * 13} cy={133} rx="4.5" ry="6" fill="#ffffff" stroke="#CBD5E1" />
          ))}
        </g>
      )}

      {(product.packStyle === "bottle" || product.packStyle === "softgel") && (
        <g>
          {product.category === "oral-liquids" ? (
            <>
              <rect x="94" y="22" width="52" height="18" rx="3" fill="#F8FAFC" stroke="#CBD5E1" />
              <path d="M100 40 L140 40 L146 54 L146 150 Q146 156 140 156 L100 156 Q94 156 94 150 L94 54 Z" fill={`url(#${id}-amber)`} />
            </>
          ) : (
            <>
              <rect x="96" y="26" width="48" height="20" rx="4" fill={c.main} />
              <path d="M92 46 L148 46 Q154 46 154 54 L154 148 Q154 156 146 156 L94 156 Q86 156 86 148 L86 54 Q86 46 92 46 Z" fill="#ffffff" stroke="#E2E8F0" />
            </>
          )}
          <rect x="88" y="78" width="64" height="58" fill="#ffffff" stroke="#E2E8F0" />
          <rect x="88" y="78" width="64" height="8" fill={c.main} />
          <text x="94" y="102" fontSize="11" fontWeight="800" fill="#0F172A" {...brandFit(8)}>
            {product.brand}
          </text>
          <text x="94" y="116" fontSize="7.5" fontWeight="800" fill={c.deep}>
            {strength.length > 14 ? strength.slice(0, 14) + "…" : strength}
          </text>
          <text x="94" y="129" fontSize="5.5" fontWeight="700" fill="#64748B" letterSpacing="0.8">
            NOVACURE PHARMA
          </text>
          {product.packStyle === "softgel" &&
            [0, 1, 2].map((i) => (
              <ellipse
                key={i}
                cx={176 + i * 12}
                cy={146 - (i % 2) * 6}
                rx="9"
                ry="5.5"
                fill={product.slug === "omegacore" ? "#F59E0B" : "#FCD34D"}
                opacity="0.9"
                stroke="#B45309"
                strokeWidth="0.5"
              />
            ))}
          {product.category === "oral-liquids" && (
            <path d="M166 120 L196 120 L192 150 L170 150 Z" fill="#ffffff" opacity="0.85" stroke="#CBD5E1" />
          )}
        </g>
      )}

      {product.packStyle === "tube" && (
        <g>
          <path d="M44 82 L172 66 L172 122 L44 106 Z" fill={`url(#${id}-face)`} stroke="#CBD5E1" />
          <rect x="34" y="78" width="12" height="32" rx="2" fill="#E2E8F0" stroke="#CBD5E1" />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="36" x2="44" y1={83 + i * 7} y2={83 + i * 7} stroke="#94A3B8" strokeWidth="0.8" />
          ))}
          <rect x="172" y="76" width="10" height="36" fill="#E2E8F0" stroke="#CBD5E1" />
          <rect x="182" y="70" width="26" height="48" rx="5" fill={c.main} />
          <path d="M120 72 L172 66 L172 122 L120 116 Z" fill={c.main} opacity="0.9" />
          <text x="56" y="96" fontSize="12" fontWeight="800" fill="#0F172A" {...brandFit(9)}>
            {product.brand}
          </text>
          <text x="56" y="108" fontSize="7" fontWeight="700" fill={c.deep}>
            {strength}
          </text>
          <text x="128" y="98" fontSize="5.5" fontWeight="700" fill="#ffffff" letterSpacing="0.8">
            NOVACURE
          </text>
        </g>
      )}

      {product.packStyle === "vial" && (
        <g>
          {[0, 1].map((i) => {
            const x = 78 + i * 50;
            return (
              <g key={i} opacity={i === 0 ? 1 : 0.85}>
                <rect x={x + 6} y="38" width="28" height="12" rx="2" fill={i === 0 ? c.main : "#94A3B8"} />
                <rect x={x + 10} y="50" width="20" height="8" fill="#CBD5E1" />
                <path
                  d={`M${x} 64 Q${x} 58 ${x + 8} 58 L${x + 32} 58 Q${x + 40} 58 ${x + 40} 64 L${x + 40} 150 Q${x + 40} 156 ${x + 34} 156 L${x + 6} 156 Q${x} 156 ${x} 150 Z`}
                  fill={product.slug === "cobanova" ? `url(#${id}-amber)` : "#E0F2FE"}
                  stroke="#94A3B8"
                  strokeWidth="0.8"
                  opacity="0.95"
                />
                <rect x={x} y="92" width="40" height="40" fill="#ffffff" />
                <rect x={x} y="92" width="40" height="5" fill={c.main} />
                <text x={x + 4} y="110" fontSize="6.5" fontWeight="800" fill="#0F172A">
                  {product.brand.split(" ")[0]}
                </text>
                <text x={x + 4} y="121" fontSize="5" fontWeight="700" fill={c.deep}>
                  {strength.split(" (")[0]}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {product.packStyle === "drum" && (
        <g>
          <ellipse cx="120" cy="40" rx="46" ry="12" fill="#CBD5E1" />
          <rect x="74" y="40" width="92" height="110" fill={`url(#${id}-metal)`} />
          <ellipse cx="120" cy="150" rx="46" ry="12" fill="#94A3B8" />
          <ellipse cx="120" cy="40" rx="46" ry="12" fill="#E2E8F0" stroke="#94A3B8" />
          <ellipse cx="120" cy="40" rx="14" ry="4" fill="#64748B" />
          <rect x="84" y="70" width="72" height="56" fill="#ffffff" stroke="#E2E8F0" />
          <rect x="84" y="70" width="72" height="8" fill={c.main} />
          <text x="90" y="92" fontSize="8.5" fontWeight="800" fill="#0F172A" {...brandFit(9)}>
            {product.brand.replace("NovaCure ", "")}
          </text>
          <text x="90" y="104" fontSize="6" fontWeight="700" fill="#475569">
            {product.code}
          </text>
          <text x="90" y="118" fontSize="5.5" fontWeight="700" fill="#64748B" letterSpacing="0.6">
            NET WT 25 KG
          </text>
        </g>
      )}
    </svg>
  );
}

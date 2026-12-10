"use client";

import React from "react";
import { motion } from "framer-motion";

/** Axial positions of the fused six-membered rings in the structure. */
const RINGS: [number, number][] = [
  [0, 0],
  [1, 0],
  [1, -1],
  [2, -1],
  [0, 1],
  [3, -2],
];

const R = 34; // ring radius
const SQ3 = Math.sqrt(3);

function ringCenter([q, r]: [number, number]) {
  return { x: R * SQ3 * (q + r / 2), y: R * 1.5 * r };
}

function ringVertices(center: { x: number; y: number }) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30);
    return { x: +(center.x + R * Math.cos(a)).toFixed(2), y: +(center.y + R * Math.sin(a)).toFixed(2) };
  });
}

const key = (p: { x: number; y: number }) => `${Math.round(p.x)},${Math.round(p.y)}`;

// Build unique bonds and atoms once at module load.
const bondMap = new Map<string, [{ x: number; y: number }, { x: number; y: number }]>();
const atomMap = new Map<string, { x: number; y: number }>();
for (const ring of RINGS) {
  const v = ringVertices(ringCenter(ring));
  v.forEach((p, i) => {
    const q = v[(i + 1) % 6];
    atomMap.set(key(p), p);
    const k = [key(p), key(q)].sort().join("|");
    if (!bondMap.has(k)) bondMap.set(k, [p, q]);
  });
}
// A few substituent side chains.
const atomsList = [...atomMap.values()];
const extremes = [
  atomsList.reduce((a, b) => (b.x < a.x ? b : a)),
  atomsList.reduce((a, b) => (b.y > a.y ? b : a)),
  atomsList.reduce((a, b) => (b.x > a.x ? b : a)),
];
const sideChains = extremes.map((p, i) => {
  const dir = [
    { x: -1, y: 0.2 },
    { x: 0.3, y: 1 },
    { x: 1, y: -0.35 },
  ][i];
  const end = { x: +(p.x + dir.x * 40).toFixed(2), y: +(p.y + dir.y * 40).toFixed(2) };
  return [p, end] as const;
});
const bonds = [...bondMap.values(), ...sideChains];
const accentAtoms = [...sideChains.map(([, end]) => end), atomsList[3], atomsList[11]].filter(Boolean);

const xs = bonds.flatMap(([a, b]) => [a.x, b.x]);
const ys = bonds.flatMap(([a, b]) => [a.y, b.y]);
const PAD = 16;
const VIEW = `${Math.min(...xs) - PAD} ${Math.min(...ys) - PAD} ${Math.max(...xs) - Math.min(...xs) + PAD * 2} ${Math.max(...ys) - Math.min(...ys) + PAD * 2}`;

interface MoleculeArtProps {
  className?: string;
  tone?: "light" | "dark";
}

/** Abstract fused-ring molecular structure that draws itself in. Decorative only. */
export default function MoleculeArt({ className = "", tone = "light" }: MoleculeArtProps) {
  const dark = tone === "dark";
  const stroke = dark ? "rgba(255,255,255,0.22)" : "rgba(10,102,194,0.28)";
  const atom = dark ? "rgba(255,255,255,0.55)" : "rgba(10,102,194,0.55)";
  return (
    <svg viewBox={VIEW} className={className} fill="none" aria-hidden="true">
      {bonds.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          stroke={stroke}
          strokeWidth={1.4}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 + i * 0.03, ease: "easeOut" }}
        />
      ))}
      {atomsList.map((p, i) => (
        <motion.circle
          key={`a${i}`}
          cx={p.x}
          cy={p.y}
          r={2.6}
          fill={atom}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.6 + i * 0.02 }}
        />
      ))}
      {accentAtoms.map((p, i) => (
        <motion.circle
          key={`x${i}`}
          cx={p.x}
          cy={p.y}
          r={5.5}
          fill={dark ? "#2DD4BF" : "#0D9488"}
          fillOpacity={0.85}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </svg>
  );
}

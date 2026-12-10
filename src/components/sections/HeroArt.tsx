"use client";

import React from "react";
import { motion } from "framer-motion";

/* Decorative, purely presentational artwork for the homepage hero. Everything here is aria-hidden. */

const float = (distance: number, duration: number, delay = 0) => ({
  animate: { y: [0, -distance, 0] },
  transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const },
});

/** Ball-and-stick molecule drawn with shaded spheres. */
export function Molecule({ className = "", id, variant = 0 }: { className?: string; id: string; variant?: 0 | 1 }) {
  const atoms =
    variant === 0
      ? [
          [70, 70, 24],
          [160, 46, 16],
          [140, 150, 30],
          [46, 196, 18],
          [236, 128, 20],
          [214, 236, 14],
          [92, 270, 22],
        ]
      : [
          [60, 60, 18],
          [140, 96, 26],
          [96, 190, 20],
          [214, 60, 14],
          [210, 196, 16],
        ];
  const bonds =
    variant === 0
      ? [
          [0, 1],
          [0, 2],
          [2, 3],
          [2, 4],
          [4, 5],
          [3, 6],
        ]
      : [
          [0, 1],
          [1, 2],
          [1, 3],
          [2, 4],
        ];
  return (
    <motion.svg viewBox="0 0 300 320" className={className} aria-hidden="true" {...float(14, 9)}>
      <defs>
        <radialGradient id={`${id}-atom`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F2FAFF" />
          <stop offset="45%" stopColor="#8CCBF0" />
          <stop offset="100%" stopColor="#2C7FC4" />
        </radialGradient>
      </defs>
      {bonds.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={atoms[a][0]}
          y1={atoms[a][1]}
          x2={atoms[b][0]}
          y2={atoms[b][1]}
          stroke="#A9D4F0"
          strokeWidth="7"
          strokeLinecap="round"
        />
      ))}
      {atoms.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={`url(#${id}-atom)`} />
      ))}
    </motion.svg>
  );
}

/** Double helix generated from two phase-shifted sine strands. */
export function Helix({ className = "" }: { className?: string }) {
  const H = 640;
  const W = 170;
  const turns = 2.6;
  const n = 104;
  const strand = (phase: number) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n;
      const angle = t * turns * Math.PI * 2 + phase;
      return { x: W / 2 + (W / 2 - 16) * Math.sin(angle), y: t * H, z: Math.cos(angle) };
    });
  const a = strand(0);
  const b = strand(Math.PI);
  const path = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const rungs = a.map((_, i) => i).filter((i) => i % 4 === 2);

  return (
    <motion.svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" {...float(18, 11, 1)}>
      <defs>
        <linearGradient id="helix-strand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B9DDF6" stopOpacity="0" />
          <stop offset="20%" stopColor="#7FBFEB" />
          <stop offset="100%" stopColor="#3D93D6" />
        </linearGradient>
        <radialGradient id="helix-bead" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#8FCDF2" />
          <stop offset="100%" stopColor="#2F86CC" />
        </radialGradient>
      </defs>
      {rungs.map((i) => (
        <line key={i} x1={a[i].x} y1={a[i].y} x2={b[i].x} y2={b[i].y} stroke="#A9D4F0" strokeWidth="2.5" opacity="0.7" />
      ))}
      <path d={path(a)} fill="none" stroke="url(#helix-strand)" strokeWidth="4" strokeLinecap="round" />
      <path d={path(b)} fill="none" stroke="url(#helix-strand)" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
      {rungs.flatMap((i) =>
        [a[i], b[i]].map((p, k) => (
          <circle key={`${i}-${k}`} cx={p.x} cy={p.y} r={p.z > 0 ? 6.5 : 4.5} fill="url(#helix-bead)" opacity={p.z > 0 ? 1 : 0.65} />
        )),
      )}
    </motion.svg>
  );
}

/** Layered soft waves that close the hero and fade into the next (white) section. */
export function Waves({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="wave-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCEBFA" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <path d="M0 96 C 260 40 520 170 800 118 S 1260 46 1440 92 L1440 220 L0 220 Z" fill="url(#wave-a)" />
      <path d="M0 96 C 260 40 520 170 800 118 S 1260 46 1440 92" fill="none" stroke="#BCDCF4" strokeWidth="1.5" />
      <path d="M0 150 C 320 100 640 200 960 150 S 1320 110 1440 140 L1440 220 L0 220 Z" fill="#FFFFFF" opacity="0.9" />
      <path d="M0 150 C 320 100 640 200 960 150 S 1320 110 1440 140" fill="none" stroke="#D4E8F8" strokeWidth="1.2" />
    </svg>
  );
}

const ORBIT = { cx: 318, cy: 318, rx: 330, ry: 165, tilt: -24 };

const onOrbit = (deg: number) => {
  const t = (deg * Math.PI) / 180;
  return { x: ORBIT.cx + ORBIT.rx * Math.cos(t), y: ORBIT.cy + ORBIT.ry * Math.sin(t) };
};

/** Tilted orbit ring around the image composition. `layer` splits it so the lower arc passes in front of the photo. */
export function Orbit({ className = "", layer }: { className?: string; layer: "back" | "front" }) {
  const start = onOrbit(18);
  const end = onOrbit(150);
  const dots = [onOrbit(36), onOrbit(104), onOrbit(176)];
  return (
    <svg viewBox="0 0 636 636" className={className} aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id={`orbit-${layer}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.15" />
          <stop offset="45%" stopColor="#14B8A6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1677D8" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id={`orbit-glow-${layer}`}>
          <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`rotate(${ORBIT.tilt} ${ORBIT.cx} ${ORBIT.cy})`}>
        {layer === "back" ? (
          <motion.ellipse
            cx={ORBIT.cx}
            cy={ORBIT.cy}
            rx={ORBIT.rx}
            ry={ORBIT.ry}
            fill="none"
            stroke={`url(#orbit-${layer})`}
            strokeWidth="1.6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        ) : (
          <>
            <motion.path
              d={`M${start.x} ${start.y} A ${ORBIT.rx} ${ORBIT.ry} 0 0 1 ${end.x} ${end.y}`}
              fill="none"
              stroke={`url(#orbit-${layer})`}
              strokeWidth="1.8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            />
            {dots.map((d, i) => (
              <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.8 + i * 0.15 }}>
                <motion.circle
                  cx={d.x}
                  cy={d.y}
                  r="14"
                  fill={`url(#orbit-glow-${layer})`}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.9, 0.4, 0.9] }}
                  transition={{ duration: 2.8, delay: i * 0.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: `${d.x}px ${d.y}px` }}
                />
                <circle cx={d.x} cy={d.y} r="4" fill="#FFFFFF" stroke="#14B8A6" strokeWidth="2" />
              </motion.g>
            ))}
          </>
        )}
      </g>
    </svg>
  );
}

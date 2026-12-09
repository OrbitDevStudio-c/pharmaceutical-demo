"use client";

import React, { useEffect, useState } from "react";
import { Building2, Globe, MapPin } from "lucide-react";
import { mapLocations, partnerMarketCodes, type MapLocation } from "@/data/company";

const presenceCodes = ["in", "gb", "us"];

interface PresenceMapProps {
  /** Show the toggle between offices and partner markets. */
  showMarketsToggle?: boolean;
}

export default function PresenceMap({ showMarketsToggle = true }: PresenceMapProps) {
  const [svgText, setSvgText] = useState("");
  const [view, setView] = useState<"presence" | "markets">("presence");
  const [active, setActive] = useState<MapLocation>(mapLocations[0]);

  useEffect(() => {
    let cancelled = false;
    fetch("/images/world-map.svg")
      .then((res) => res.text())
      .then((text) => {
        if (!cancelled) setSvgText(text);
      })
      .catch(() => {
        /* The pins and details panel still work without the base map. */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const highlighted = view === "presence" ? presenceCodes : partnerMarketCodes;
  const highlightCss = highlighted.map((c) => `#presence-map svg [id="${c}"]`).join(",\n");

  return (
    <div className="rounded-[32px] bg-slate-900 border border-slate-800 p-4 sm:p-8 shadow-2xl overflow-hidden">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            #presence-map svg { width: 100%; height: auto; }
            #presence-map svg path, #presence-map svg polygon { fill: #1e293b; stroke: #0f172a; stroke-width: 0.6px; transition: fill .4s ease; }
            ${highlightCss} { fill: ${view === "presence" ? "#1d4ed8" : "#0f766e"} !important; stroke: ${view === "presence" ? "#60a5fa" : "#2dd4bf"} !important; }
            @keyframes presence-dash { to { stroke-dashoffset: -40; } }
            .presence-route { stroke-dasharray: 3 2; animation: presence-dash 6s linear infinite; }
            @media (prefers-reduced-motion: reduce) { .presence-route { animation: none; } }
          `,
        }}
      />

      {showMarketsToggle && (
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div role="tablist" aria-label="Map view" className="inline-flex bg-slate-800/80 p-1 rounded-full border border-slate-700">
            {(
              [
                { key: "presence", label: "Offices & facilities", icon: Building2 },
                { key: "markets", label: "Partner markets", icon: Globe },
              ] as const
            ).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                role="tab"
                aria-selected={view === key}
                onClick={() => setView(key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  view === key ? "bg-white text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {label}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-300/90">
            Fictional demonstration locations
          </span>
        </div>
      )}

      <div className="relative">
        <div id="presence-map" className="relative w-full aspect-[784/459]">
          <div className="absolute inset-0 select-none pointer-events-none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svgText }} />

          {view === "presence" && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {mapLocations.slice(1).map((loc) => {
                const [x0, y0] = [parseFloat(mapLocations[0].coords.left), parseFloat(mapLocations[0].coords.top)];
                const [x1, y1] = [parseFloat(loc.coords.left), parseFloat(loc.coords.top)];
                const d = `M ${x0},${y0} Q ${(x0 + x1) / 2},${Math.min(y0, y1) - 14} ${x1},${y1}`;
                return (
                  <g key={loc.id}>
                    <path d={d} fill="none" stroke="rgba(96,165,250,0.25)" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
                    <path d={d} fill="none" stroke="#2dd4bf" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="presence-route" />
                  </g>
                );
              })}
            </svg>
          )}

          {mapLocations.map((loc) => {
            const isActive = active.id === loc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onMouseEnter={() => setActive(loc)}
                onFocus={() => setActive(loc)}
                onClick={() => setActive(loc)}
                aria-label={`${loc.name}: ${loc.type}`}
                aria-pressed={isActive}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none group"
                style={{ left: loc.coords.left, top: loc.coords.top }}
              >
                <span
                  className={`absolute inset-0 m-auto w-7 h-7 sm:w-9 sm:h-9 rounded-full animate-ping motion-reduce:animate-none ${
                    loc.role === "headquarters" ? "bg-teal-400/40" : "bg-blue-400/40"
                  }`}
                />
                <span
                  className={`relative flex items-center justify-center w-5 h-5 sm:w-7 sm:h-7 rounded-full border-2 border-slate-900 shadow-lg transition-transform group-focus-visible:ring-4 group-focus-visible:ring-white/40 ${
                    loc.role === "headquarters" ? "bg-teal-accent" : "bg-primary"
                  } ${isActive ? "scale-125" : "group-hover:scale-110"}`}
                >
                  <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-white" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Details panel */}
        <div className="mt-6 lg:mt-0 lg:absolute lg:left-0 lg:bottom-0 lg:max-w-sm rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-700/60 p-5 shadow-xl" aria-live="polite">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal-300">{active.type}</p>
          <p className="mt-1.5 text-base font-extrabold text-white">{active.name}</p>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">{active.details}</p>
          {active.sites && (
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-400">
              {active.sites.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-teal-400" /> {s}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500">
        <div className="flex flex-wrap gap-4">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-teal-accent" /> Headquarters, manufacturing & R&D</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary" /> International offices</span>
          {view === "markets" && <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-teal-700" /> Partner markets (illustrative)</span>}
        </div>
        <span>
          Base map: &ldquo;Simple World Map&rdquo; by Al MacDonald, edited by Fritz Lekschas,{" "}
          <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-300">
            CC BY-SA 3.0
          </a>
        </span>
      </div>
    </div>
  );
}

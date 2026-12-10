"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, GraduationCap, MapPin, X } from "lucide-react";
import type { Person } from "@/data/people";

interface PeopleGridProps {
  people: Person[];
  variant?: "leadership" | "research";
}

export default function PeopleGrid({ people, variant = "leadership" }: PeopleGridProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Person | null>(null);

  const open = (person: Person) => {
    setSelected(person);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <ul
        className={`grid gap-5 ${
          variant === "leadership" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {people.map((person, i) => (
          <li key={person.slug} className="h-full">
            <button
              type="button"
              onClick={() => open(person)}
              className="group relative h-full w-full text-left rounded-[28px] bg-white border border-slate-200/70 overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-34px_rgba(7,27,54,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <span className="absolute inset-0 bg-navy-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-teal-accent" aria-hidden="true" />
              <span className="relative flex flex-col h-full p-7">
                <span className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-dark group-hover:text-teal-300 transition-colors">
                    {person.nationality}
                  </span>
                  <span className="text-4xl font-extrabold tracking-[-0.05em] text-slate-100 group-hover:text-white/10 transition-colors tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="mt-6 block text-[1.35rem] font-extrabold tracking-[-0.02em] leading-tight text-navy group-hover:text-white transition-colors">
                  {person.name}
                </span>
                <span className="mt-2 block text-sm font-semibold text-primary group-hover:text-[#7CC0FF] transition-colors leading-snug">{person.role}</span>
                <span className="mt-4 block text-sm text-slate-500 group-hover:text-slate-300 transition-colors leading-relaxed line-clamp-3">
                  {person.summary}
                </span>
                <span className="mt-auto pt-6 flex items-center justify-between border-t border-slate-100 group-hover:border-white/10 transition-colors">
                  <span className="flex items-center gap-1.5 pt-4 text-xs text-slate-400 group-hover:text-slate-300 transition-colors">
                    <MapPin className="w-3.5 h-3.5" /> {person.location}
                  </span>
                  <span className="mt-4 w-9 h-9 rounded-full border border-slate-200 group-hover:border-white/20 group-hover:bg-white flex items-center justify-center text-primary transition-all duration-500">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-labelledby="person-dialog-title"
        className="m-auto w-[min(92vw,760px)] max-h-[88vh] rounded-[28px] p-0 shadow-2xl backdrop:bg-navy/70 backdrop:backdrop-blur-sm overflow-hidden"
      >
        {selected && (
          <div>
            <div className="h-1.5 bg-gradient-to-r from-primary to-teal-accent" aria-hidden="true" />
            <div className="p-6 sm:p-10 overflow-y-auto max-h-[calc(88vh-6px)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">
                    {selected.nationality} · Fictional profile
                  </p>
                  <h3 id="person-dialog-title" className="mt-1.5 text-2xl font-extrabold text-slate-950 tracking-tight">
                    {selected.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-primary">{selected.role}</p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="w-9 h-9 shrink-0 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                  aria-label="Close profile"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="w-3.5 h-3.5" /> {selected.location}
              </p>

              <div className="mt-5 space-y-3 text-sm text-slate-700 leading-relaxed">
                {selected.bio.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-2">Expertise</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.expertise.map((e) => (
                      <span key={e} className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary-light text-primary">
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-2">Responsibilities</p>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {selected.responsibilities.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="mt-2 w-1 h-1 rounded-full bg-teal-accent shrink-0" /> {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                <GraduationCap className="w-4 h-4" /> {selected.education}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

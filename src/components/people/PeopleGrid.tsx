"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, GraduationCap, MapPin, X } from "lucide-react";
import Portrait from "../ui/Portrait";
import type { Person } from "@/data/people";

interface PeopleGridProps {
  people: Person[];
  variant?: "leadership" | "research";
}

const toneFor = (index: number) => (["blue", "teal", "slate"] as const)[index % 3];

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
        className={`grid gap-6 ${
          variant === "leadership" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {people.map((person, i) => (
          <li key={person.slug}>
            <button
              type="button"
              onClick={() => open(person)}
              className="group w-full text-left rounded-3xl bg-white border border-slate-200/70 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <Portrait
                name={person.name}
                image={person.image}
                tone={toneFor(i)}
                className={variant === "leadership" ? "aspect-[4/4.4]" : "aspect-[16/10]"}
              />
              <span className="block p-5">
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">{person.nationality}</span>
                <span className="mt-1.5 block text-lg font-extrabold text-slate-950 tracking-tight">{person.name}</span>
                <span className="mt-1 block text-sm font-medium text-slate-600 leading-snug">{person.role}</span>
                {variant === "research" && <span className="mt-3 block text-sm text-slate-500 leading-relaxed">{person.summary}</span>}
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  View profile <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
        className="m-auto w-[min(92vw,760px)] max-h-[88vh] rounded-3xl p-0 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr]">
            <Portrait name={selected.name} image={selected.image} className="aspect-[4/3] md:aspect-auto md:min-h-full" />
            <div className="p-6 sm:p-8 overflow-y-auto">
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

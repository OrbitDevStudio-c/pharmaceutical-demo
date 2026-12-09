import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface DemoNoticeProps {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
  showLink?: boolean;
}

/** Consistent notice that marks fictional / illustrative content. */
export default function DemoNotice({ children, tone = "light", className = "", showLink = true }: DemoNoticeProps) {
  const styles =
    tone === "dark"
      ? "bg-white/5 border-white/10 text-slate-300"
      : "bg-amber-50/80 border-amber-200/70 text-amber-900";
  return (
    <div className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm leading-relaxed ${styles} ${className}`}>
      <Info className={`w-4 h-4 mt-0.5 shrink-0 ${tone === "dark" ? "text-amber-300" : "text-amber-600"}`} aria-hidden="true" />
      <p>
        {children}
        {showLink && (
          <>
            {" "}
            <Link
              href="/legal/demonstration-disclaimer"
              className={`font-semibold underline underline-offset-2 ${tone === "dark" ? "text-white" : "text-amber-950"}`}
            >
              Read the disclaimer
            </Link>
          </>
        )}
      </p>
    </div>
  );
}

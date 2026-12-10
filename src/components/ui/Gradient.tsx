import React from "react";

/** Blue-to-teal gradient phrase. Use sparingly, on one key phrase per heading. */
export default function Gradient({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return <span className={tone === "dark" ? "text-gradient-light" : "text-gradient"}>{children}</span>;
}

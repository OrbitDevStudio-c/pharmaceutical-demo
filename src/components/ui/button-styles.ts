export type ButtonVariant = "primary" | "secondary" | "outline" | "glass" | "light" | "ghost-light";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark shadow-md hover:shadow-lg shadow-primary/15",
  secondary: "bg-teal-accent text-white hover:bg-teal-dark shadow-md hover:shadow-lg shadow-teal-accent/15",
  outline: "border border-slate-300 text-slate-800 bg-white/60 hover:bg-white hover:border-slate-400",
  glass: "glass text-slate-800 hover:bg-white/80 shadow-sm",
  light: "bg-white text-slate-900 hover:bg-slate-100 shadow-md",
  "ghost-light": "border border-white/25 text-white hover:bg-white/10",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
}

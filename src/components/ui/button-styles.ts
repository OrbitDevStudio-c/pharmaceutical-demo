export type ButtonVariant = "primary" | "gradient" | "secondary" | "outline" | "glass" | "light" | "ghost-light";
export type ButtonSize = "sm" | "md" | "lg";

// The last icon inside a button (usually an arrow) nudges right on hover.
const base =
  "group/btn relative inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed [&_svg:last-child]:transition-transform [&_svg:last-child]:duration-300 hover:[&_svg:last-child]:translate-x-0.5";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-[#0858A8] shadow-[0_10px_30px_-12px_rgba(10,102,194,0.65)] hover:shadow-[0_16px_36px_-12px_rgba(10,102,194,0.7)]",
  gradient:
    "bg-brand-gradient bg-[length:160%_100%] bg-left hover:bg-right text-white shadow-[0_12px_32px_-12px_rgba(10,102,194,0.7)] [transition-property:background-position,box-shadow,transform]",
  secondary: "bg-teal-accent text-white hover:bg-teal-dark shadow-[0_10px_30px_-12px_rgba(13,148,136,0.6)]",
  outline: "border border-slate-300/90 text-navy bg-white/70 hover:bg-white hover:border-navy/40",
  glass: "glass text-navy hover:bg-white/85 shadow-sm",
  light: "bg-white text-navy hover:bg-primary-light shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]",
  "ghost-light": "border border-white/25 text-white hover:bg-white/10 hover:border-white/40",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-[15px]",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
}

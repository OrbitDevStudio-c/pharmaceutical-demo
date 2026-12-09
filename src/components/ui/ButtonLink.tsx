import React from "react";
import Link from "next/link";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./button-styles";

interface ButtonLinkProps extends Omit<React.ComponentProps<typeof Link>, "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/** A link styled as a button. Use instead of wrapping <Button> in <a>. */
export default function ButtonLink({ variant = "primary", size = "md", className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, `hover:-translate-y-0.5 ${className}`)} {...props}>
      {children}
    </Link>
  );
}

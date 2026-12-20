import Link from "next/link";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "ghost";
type Size = "md" | "lg";

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-[2px] font-sans font-semibold tracking-[0.01em] transition-[color,background-color,border-color,transform] duration-150 ease-out enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-navy-900 text-white border border-navy-900 hover:bg-navy-800 hover:border-navy-800",
  secondary:
    "bg-transparent text-navy-900 border border-navy-900 hover:bg-navy-900/[0.06]",
  light:
    "bg-white text-navy-950 border border-white hover:bg-canvas hover:border-canvas",
  ghost:
    "bg-transparent text-navy-900 border border-transparent hover:bg-stone/70",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "min-h-[44px] px-6 py-2.5 text-[0.9375rem]",
  lg: "min-h-[48px] px-7 py-3 text-base",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

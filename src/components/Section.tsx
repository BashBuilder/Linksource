import type { ReactNode } from "react";

type Surface = "canvas" | "paper" | "stone" | "navy";

const SURFACE_MAP: Record<Surface, string> = {
  canvas: "bg-canvas text-ink-primary",
  paper: "bg-paper text-ink-primary",
  stone: "bg-stone text-ink-primary",
  navy: "bg-navy-950 text-white dark-surface",
};

interface SectionProps {
  id?: string;
  surface?: Surface;
  bordered?: boolean;
  compact?: boolean;
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  surface = "canvas",
  bordered = false,
  compact = false,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${SURFACE_MAP[surface]} ${
        bordered
          ? surface === "navy"
            ? "border-t border-white/10"
            : "border-t border-border-subtle"
          : ""
      } ${compact ? "py-12 md:py-16" : "py-16 md:py-24"} ${className}`}
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        {children}
      </div>
    </section>
  );
}

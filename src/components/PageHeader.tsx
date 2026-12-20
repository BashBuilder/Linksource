import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  tone?: "light" | "navy";
  aside?: ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  tone = "light",
  aside,
}: PageHeaderProps) {
  const isNavy = tone === "navy";

  return (
    <header
      className={`border-b ${
        isNavy
          ? "border-white/10 bg-navy-950 text-white dark-surface"
          : "border-border-subtle bg-paper text-ink-primary"
      }`}
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 md:py-16 lg:px-12">
        <div className="animate-page-settle grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className={aside ? "lg:col-span-8" : "lg:col-span-10"}>
            <Breadcrumbs items={breadcrumbs} tone={isNavy ? "dark" : "light"} />
            <h1
              className={`font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.02em] ${
                isNavy ? "text-white" : "text-navy-900"
              }`}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                className={`mt-4 max-w-[66ch] text-[1.125rem] leading-[1.6] ${
                  isNavy ? "text-white/80" : "text-ink-secondary"
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
          {aside && <div className="lg:col-span-4 lg:justify-self-end">{aside}</div>}
        </div>
      </div>
    </header>
  );
}

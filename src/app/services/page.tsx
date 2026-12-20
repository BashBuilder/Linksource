import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  SERVICES_CONTENT,
  SERVICE_CATEGORIES,
  SITE_INFO,
} from "@/data/site-content";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { LinkButton } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: SERVICES_CONTENT.pageHeading,
  description:
    "Explore LinkSource Consultants' eleven consulting, commercial credit investigation, procurement, investment, energy management, and real estate services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title={SERVICES_CONTENT.pageHeading}
        subtitle={`${SITE_INFO.legalName} — ${SERVICES_CONTENT.originalHeading}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products & Services" },
        ]}
        aside={
          <LinkButton href="/services/energy-efficiency-projects" variant="secondary">
            Energy Efficiency Projects
          </LinkButton>
        }
      />

      <Section surface="canvas">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Left Category Index */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <div className="rounded-[2px] border border-border-subtle bg-paper p-6">
                <h2 className="font-serif text-[1.25rem] font-medium text-navy-900">
                  Practice Groups
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted">
                  All {SERVICES_CONTENT.services.length} services offered by{" "}
                  {SITE_INFO.organizationName}.
                </p>

                <nav aria-label="Service categories" className="mt-5 border-t border-border-subtle pt-4">
                  <ul className="space-y-3">
                    {SERVICE_CATEGORIES.map((category) => {
                      const items = SERVICES_CONTENT.services.filter(
                        (s) => s.category === category.id
                      );
                      return (
                        <li key={category.id}>
                          <a
                            href={`#${category.id}`}
                            className="flex items-baseline justify-between gap-3 py-1 text-[0.9375rem] font-semibold text-navy-900 transition-[color] duration-150 hover:text-navy-700 hover:underline underline-offset-4"
                          >
                            <span>{category.label}</span>
                            <span className="shrink-0 text-xs font-medium text-ink-muted tabular-nums">
                              {items.length}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="mt-6 border-t border-border-subtle pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-bronze-dark">
                    Related Portfolio
                  </p>
                  <Link
                    href="/services/energy-efficiency-projects"
                    className="mt-2 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-navy-900 underline decoration-bronze underline-offset-4 transition-[color] duration-150 hover:text-navy-700"
                  >
                    <span>LinkSource Energy Efficiency Projects</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Grouped Service Ledger — 100% Verbatim Descriptions */}
          <div className="space-y-14 lg:col-span-8">
            {SERVICE_CATEGORIES.map((category) => {
              const items = SERVICES_CONTENT.services.filter(
                (s) => s.category === category.id
              );

              return (
                <section
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-32"
                >
                  <div className="border-b-2 border-navy-900 pb-3">
                    <h2 className="font-serif text-[clamp(1.5rem,2.2vw,1.875rem)] font-medium text-navy-900">
                      {category.label}
                    </h2>
                  </div>

                  <div className="divide-y divide-border-subtle">
                    {items.map((service) => (
                      <article
                        key={service.id}
                        id={service.id}
                        className="scroll-mt-32 py-8"
                      >
                        <h3 className="font-serif text-[1.375rem] font-medium leading-[1.3] text-navy-900">
                          {service.heading}
                        </h3>
                        <p className="mt-3.5 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-ink-primary">
                          {service.description}
                        </p>
                        {service.relatedHref && service.relatedLabel && (
                          <div className="mt-4">
                            <Link
                              href={service.relatedHref}
                              className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-navy-900 underline decoration-bronze underline-offset-4 transition-[color] duration-150 hover:text-navy-700"
                            >
                              <span>{service.relatedLabel}</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { ENERGY_PROJECTS_CONTENT } from "@/data/site-content";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { EnergyProjectsDirectory } from "@/components/EnergyProjectsDirectory";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: ENERGY_PROJECTS_CONTENT.pageHeading,
  description: ENERGY_PROJECTS_CONTENT.overviewParagraph,
};

export default function EnergyEfficiencyProjectsPage() {
  return (
    <>
      <PageHeader
        title={ENERGY_PROJECTS_CONTENT.pageHeading}
        subtitle={ENERGY_PROJECTS_CONTENT.subHeading}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products & Services", href: "/services" },
          { label: "LinkSource Energy Efficiency Projects" },
        ]}
        tone="navy"
      />

      {/* Project Overview & Historical Achievements */}
      <Section surface="paper">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[clamp(1.5rem,2.3vw,2rem)] font-medium leading-[1.24] text-navy-900">
              {ENERGY_PROJECTS_CONTENT.subHeading}
            </h2>
            <div className="mt-4 h-[2px] w-12 bg-bronze" aria-hidden="true" />
            <p className="mt-5 max-w-[66ch] text-[1.0625rem] leading-[1.75] text-ink-primary">
              {ENERGY_PROJECTS_CONTENT.overviewParagraph}
            </p>

            {/* Verified Historical Milestones from Verbatim Overview */}
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Program Partner Since
                </dt>
                <dd className="mt-1 font-serif text-[1.5rem] font-medium text-navy-900">
                  May 2015
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Clients Served
                </dt>
                <dd className="mt-1 font-serif text-[1.5rem] font-medium text-navy-900 tabular-nums">
                  Over 109 (101)
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Lighting Rebates Received
                </dt>
                <dd className="mt-1 font-serif text-[1.5rem] font-medium text-navy-900 tabular-nums">
                  Over $315,000.00
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-[2px] border border-border-subtle bg-canvas">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/energy-architecture.jpg"
                  alt="Contemporary commercial atrium with energy-efficient linear LED lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-border-subtle px-4 py-3 text-[0.8125rem] text-ink-muted">
                Maryland BGE Service Provider &amp; Georgia Power Trade Ally
              </figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* Portfolio Directory (All 15 Maryland + 4 Georgia Projects) */}
      <Section surface="canvas" bordered>
        <div className="mb-8">
          <h2 className="font-serif text-[clamp(1.625rem,2.4vw,2.125rem)] font-medium text-navy-900">
            {ENERGY_PROJECTS_CONTENT.completedHeading}
          </h2>
          <p className="mt-2 max-w-[64ch] text-[0.9375rem] text-ink-secondary">
            Browse completed commercial, institutional, hospitality, and community lighting retrofit and replacement engagements across Maryland and Georgia.
          </p>
        </div>

        <EnergyProjectsDirectory />
      </Section>

      <CtaBand />
    </>
  );
}

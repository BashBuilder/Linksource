import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  HOME_CONTENT,
  SITE_INFO,
  SERVICES_CONTENT,
  ABOUT_CONTENT,
} from "@/data/site-content";
import { Section } from "@/components/Section";
import { LinkButton } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: `${SITE_INFO.organizationName} — ${HOME_CONTENT.tagline}`,
  description: HOME_CONTENT.introParagraph,
};

export default function HomePage() {
  return (
    <>
      {/* Editorial Split Hero */}
      <section className="border-b border-border-subtle bg-paper">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 md:py-20 lg:px-12 lg:py-24">
          <div className="animate-page-settle grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold tracking-[0.04em] text-bronze-dark">
                {HOME_CONTENT.companyHeading}
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.02em] text-navy-900">
                {HOME_CONTENT.tagline}
              </h1>
              <p className="mt-6 max-w-[60ch] text-[1.125rem] leading-[1.68] text-ink-secondary sm:text-[1.1875rem]">
                {HOME_CONTENT.introParagraph}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <LinkButton href="/services" variant="primary" size="lg">
                  Explore Products &amp; Services
                </LinkButton>
                <LinkButton href="/contact" variant="secondary" size="lg">
                  Contact Us
                </LinkButton>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 text-sm sm:grid-cols-3">
                <div>
                  <p className="font-semibold text-navy-900">Headquarters</p>
                  <p className="mt-0.5 text-ink-secondary">
                    {SITE_INFO.address.city}, {SITE_INFO.address.state}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-navy-900">Markets Served</p>
                  <p className="mt-0.5 text-ink-secondary">United States &amp; Africa</p>
                </div>
                <div>
                  <p className="font-semibold text-navy-900">Utility Programs</p>
                  <p className="mt-0.5 text-ink-secondary">BGE &amp; Georgia Power</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-[2px] border border-border-subtle bg-canvas">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/hero-bridge.jpg"
                    alt="Suspension bridge spanning calm coastal waters toward a modern financial district skyline"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-border-subtle bg-canvas px-4 py-3 text-[0.8125rem] text-ink-muted">
                  <span>{SITE_INFO.brandTagline}</span>
                  <span>Baltimore, Maryland</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Brief Of What We Do */}
      <Section surface="canvas">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-[clamp(1.625rem,2.4vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.015em] text-navy-900">
              {HOME_CONTENT.briefHeading}
            </h2>
            <div className="mt-4 h-[2px] w-12 bg-bronze" aria-hidden="true" />
          </div>
          <div className="lg:col-span-8">
            <p className="max-w-[66ch] text-[1.125rem] leading-[1.75] text-ink-primary">
              {HOME_CONTENT.briefParagraph}
            </p>
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-navy-900 underline decoration-bronze underline-offset-4 transition-[color] duration-150 hover:text-navy-700"
              >
                <span>Read Our Vision, Mission &amp; Leadership</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Two Core Operating Divisions */}
      <Section surface="paper" bordered>
        <div className="mb-10 max-w-[62ch]">
          <h2 className="font-serif text-[clamp(1.625rem,2.4vw,2.125rem)] font-medium leading-[1.22] text-navy-900">
            Operating Divisions
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-border-subtle border-y border-border-subtle lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {HOME_CONTENT.divisions.map((division) => (
            <article key={division.id} className="py-8 lg:px-10 lg:first:pl-0 lg:last:pr-0">
              <h3 className="font-serif text-[1.375rem] font-medium leading-[1.3] text-navy-900">
                {division.rawPrefix}
              </h3>
              <p className="mt-4 max-w-[58ch] text-[1.0625rem] leading-[1.7] text-ink-secondary">
                {division.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Practice Areas Index & Energy Efficiency Track Record */}
      <Section surface="stone" bordered>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Practice Areas Index (all 11 real services) */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[clamp(1.625rem,2.4vw,2.125rem)] font-medium leading-[1.22] text-navy-900">
              Products &amp; Services
            </h2>
            <p className="mt-3 max-w-[58ch] text-[1rem] text-ink-secondary">
              Explore our eleven consulting, investigation, procurement, energy management, and real estate practice areas.
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-x-8 gap-y-0 border-t border-border-subtle sm:grid-cols-2">
              {SERVICES_CONTENT.services.map((service) => (
                <li
                  key={service.id}
                  className="border-b border-border-subtle"
                >
                  <Link
                    href={`/services#${service.id}`}
                    className="group flex items-center justify-between gap-3 py-3.5 text-[0.9375rem] font-medium text-navy-900 transition-[color] duration-150 hover:text-navy-700"
                  >
                    <span>{service.heading.replace(/:$/, "")}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-ink-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze-dark"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <LinkButton href="/services" variant="primary">
                View All Products &amp; Services
              </LinkButton>
            </div>
          </div>

          {/* Energy Efficiency Feature Panel */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[2px] border border-border-subtle bg-paper">
              <div className="relative aspect-[16/9] w-full border-b border-border-subtle">
                <Image
                  src="/images/energy-architecture.jpg"
                  alt="Modern commercial building lobby with efficient linear LED architectural lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <h3 className="font-serif text-[1.5rem] font-medium leading-[1.25] text-navy-900">
                    LinkSource Energy Efficiency Projects
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.65] text-ink-secondary">
                    State of Maryland Baltimore Gas Electric (BGE) Service Provider and Trade Ally to the State of Georgia, Georgia Power since May 2015.
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-border-subtle py-4">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.05em] text-ink-muted">
                        Rebates Secured
                      </dt>
                      <dd className="mt-1 font-serif text-[1.375rem] font-medium text-navy-900 tabular-nums">
                        Over $315,000.00
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.05em] text-ink-muted">
                        Utility Partners
                      </dt>
                      <dd className="mt-1 font-serif text-[1.375rem] font-medium text-navy-900">
                        BGE &amp; Georgia Power
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6">
                  <Link
                    href="/services/energy-efficiency-projects"
                    className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-navy-900 underline decoration-bronze underline-offset-4 transition-[color] duration-150 hover:text-navy-700"
                  >
                    <span>Review Completed Projects in Maryland &amp; Georgia</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Leadership Overview Bridge */}
      <Section surface="canvas" bordered compact>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[clamp(1.5rem,2.2vw,2rem)] font-medium text-navy-900">
              {ABOUT_CONTENT.whoWeAreHeading}
            </h2>
            <p className="mt-3 text-[1rem] text-ink-secondary">
              Guided by our Management Board and Advisory Board with legal, financial, real estate, and energy industry experience across the United States and Nigeria.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            {ABOUT_CONTENT.profiles.map((leader) => (
              <Link
                key={leader.id}
                href={`/about#${leader.id}`}
                className="group rounded-[2px] border border-border-subtle bg-paper p-5 transition-[border-color] duration-150 hover:border-navy-900"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-navy-900 font-serif text-sm font-medium text-white">
                  {leader.initials}
                </span>
                <p className="mt-4 font-serif text-[1.0625rem] font-medium text-navy-900 group-hover:text-navy-700">
                  {leader.rosterName}
                </p>
                <p className="mt-1 text-[0.8125rem] text-ink-muted">{leader.board}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Call Us Today! */}
      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import { ABOUT_CONTENT, SITE_INFO } from "@/data/site-content";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: ABOUT_CONTENT.pageHeading,
  description: ABOUT_CONTENT.vision.body,
};

export default function AboutPage() {
  const managementBoard = ABOUT_CONTENT.profiles.filter(
    (p) => p.board === "The Management Board"
  );
  const advisoryBoard = ABOUT_CONTENT.profiles.filter(
    (p) => p.board === "The Advisory Board"
  );

  return (
    <>
      <PageHeader
        title={ABOUT_CONTENT.pageHeading}
        subtitle={`${SITE_INFO.legalName} — ${SITE_INFO.heroTagline}`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Vision, Mission, Goal Charter */}
      <Section surface="canvas">
        <div className="grid grid-cols-1 divide-y divide-border-subtle border-y border-border-subtle lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          <article className="py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
            <h2 className="font-serif text-[1.375rem] font-medium tracking-[0.01em] text-navy-900">
              {ABOUT_CONTENT.vision.heading}
            </h2>
            <div className="mt-3 h-[2px] w-10 bg-bronze" aria-hidden="true" />
            <p className="mt-5 text-[1rem] leading-[1.72] text-ink-primary">
              {ABOUT_CONTENT.vision.body}
            </p>
          </article>

          <article className="py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
            <h2 className="font-serif text-[1.375rem] font-medium tracking-[0.01em] text-navy-900">
              {ABOUT_CONTENT.mission.heading}
            </h2>
            <div className="mt-3 h-[2px] w-10 bg-bronze" aria-hidden="true" />
            <p className="mt-5 text-[1rem] leading-[1.72] text-ink-primary">
              {ABOUT_CONTENT.mission.body}
            </p>
          </article>

          <article className="py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
            <h2 className="font-serif text-[1.375rem] font-medium tracking-[0.01em] text-navy-900">
              {ABOUT_CONTENT.goal.heading}
            </h2>
            <div className="mt-3 h-[2px] w-10 bg-bronze" aria-hidden="true" />
            <p className="mt-5 text-[1rem] leading-[1.72] text-ink-primary">
              {ABOUT_CONTENT.goal.body}
            </p>
          </article>
        </div>
      </Section>

      {/* Who We Are — Sticky Roster Index + Editorial Biographies */}
      <Section surface="paper" bordered>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Roster */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="font-serif text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.2] text-navy-900">
                {ABOUT_CONTENT.whoWeAreHeading}
              </h2>
              <div className="mt-4 h-[2px] w-12 bg-bronze" aria-hidden="true" />

              <div className="mt-8 space-y-6 rounded-[2px] border border-border-subtle bg-canvas p-6">
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-bronze-dark">
                    {ABOUT_CONTENT.managementBoardHeading}
                  </h3>
                  <ul className="mt-3 space-y-2 border-l border-border-subtle pl-4">
                    {managementBoard.map((member) => (
                      <li key={member.id}>
                        <a
                          href={`#${member.id}`}
                          className="text-[0.9375rem] font-semibold text-navy-900 transition-[color] duration-150 hover:text-navy-700 hover:underline underline-offset-4"
                        >
                          {member.rosterName}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border-subtle pt-5">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-bronze-dark">
                    {ABOUT_CONTENT.advisoryBoardHeading}
                  </h3>
                  <ul className="mt-3 space-y-2 border-l border-border-subtle pl-4">
                    {advisoryBoard.map((member) => (
                      <li key={member.id}>
                        <a
                          href={`#${member.id}`}
                          className="text-[0.9375rem] font-semibold text-navy-900 transition-[color] duration-150 hover:text-navy-700 hover:underline underline-offset-4"
                        >
                          {member.rosterName}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Full Verbatim Biographies */}
          <div className="divide-y divide-border-subtle lg:col-span-8">
            {ABOUT_CONTENT.profiles.map((profile) => (
              <article
                key={profile.id}
                id={profile.id}
                className="scroll-mt-32 py-10 first:pt-0 last:pb-0"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {/* Editorial monogram plate — no invented photographs */}
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[2px] border border-navy-900 bg-navy-900 font-serif text-xl font-medium tracking-wide text-white"
                    aria-hidden="true"
                  >
                    {profile.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-bronze-dark">
                      {profile.board}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[1.5rem] font-medium leading-[1.28] text-navy-900">
                      {profile.fullHeading}
                    </h3>
                    <p className="mt-5 max-w-[68ch] text-[1.0625rem] leading-[1.78] text-ink-primary">
                      {profile.biography}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

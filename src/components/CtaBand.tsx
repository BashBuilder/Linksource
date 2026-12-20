import Link from "next/link";
import { Phone } from "lucide-react";
import { HOME_CONTENT, SITE_INFO } from "@/data/site-content";
import { LinkButton } from "./Button";

export function CtaBand() {
  return (
    <section className="border-t border-white/10 bg-navy-900 py-16 text-white dark-surface md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-[1.18] tracking-[-0.015em] text-white">
              {HOME_CONTENT.cta.heading}
            </h2>
            <p className="mt-4 max-w-[64ch] text-[1.0625rem] leading-[1.7] text-white/85">
              {HOME_CONTENT.cta.beforeLink}
              <Link
                href="/contact"
                className="font-semibold text-[#E5D3B3] underline decoration-[#E5D3B3]/60 underline-offset-4 transition-[color] duration-150 hover:text-white"
              >
                {HOME_CONTENT.cta.linkText}
              </Link>
              {HOME_CONTENT.cta.afterLink}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
            <LinkButton href="/contact" variant="light" size="lg">
              Contact Us
            </LinkButton>
            <a
              href={SITE_INFO.phone.href}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-white/30 px-5 py-3 text-[0.9375rem] font-semibold text-white tabular-nums transition-[background-color,border-color] duration-150 hover:border-white/60 hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-[#D7C3A1]" aria-hidden="true" />
              <span>{SITE_INFO.phone.raw}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

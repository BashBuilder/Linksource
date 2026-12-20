import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { SITE_INFO } from "@/data/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-white dark-surface">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand & Heritage */}
          <div className="md:col-span-5">
            <BrandMark variant="dark" showTagline />
            <p className="mt-5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-white/75">
              {SITE_INFO.legalName} — {SITE_INFO.heroTagline}.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold tracking-[0.06em] uppercase text-[#D7C3A1]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              <li>
                <Link
                  href="/"
                  className="text-white/80 transition-[color] duration-150 hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-white/80 transition-[color] duration-150 hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-white/80 transition-[color] duration-150 hover:text-white"
                >
                  Products &amp; Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/energy-efficiency-projects"
                  className="text-white/80 transition-[color] duration-150 hover:text-white"
                >
                  LinkSource Energy Efficiency Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/80 transition-[color] duration-150 hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Contact */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-sm font-semibold tracking-[0.06em] uppercase text-[#D7C3A1]">
              Baltimore Office
            </h2>
            <address className="mt-4 space-y-3 not-italic text-[0.9375rem] text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">{SITE_INFO.organizationName}</p>
                  <p>{SITE_INFO.address.street}</p>
                  <p>{SITE_INFO.address.vCardLine2}</p>
                  <p>{SITE_INFO.address.country}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <a
                  href={SITE_INFO.phone.href}
                  className="tabular-nums transition-[color] duration-150 hover:text-white"
                >
                  {SITE_INFO.phone.label}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <a
                  href={SITE_INFO.email.href}
                  className="underline decoration-white/30 underline-offset-4 transition-[color,text-decoration-color] duration-150 hover:text-white hover:decoration-white"
                >
                  {SITE_INFO.email.address}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.8125rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_INFO.copyright}</p>
          <p>{SITE_INFO.address.fullMapAddress}</p>
        </div>
      </div>
    </footer>
  );
}

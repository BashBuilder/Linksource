"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone, Mail } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { NAV_ITEMS, SITE_INFO } from "@/data/site-content";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close on Escape and click outside
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 180);
  };

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Top corporate utility bar */}
      <div className="bg-navy-950 text-white/85 dark-surface">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2 text-[0.8125rem] sm:px-8 lg:px-12">
          <span className="hidden text-white/70 sm:inline">
            {SITE_INFO.brandTagline}
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 ml-auto">
            <a
              href={SITE_INFO.phone.href}
              className="inline-flex items-center gap-1.5 tabular-nums transition-[color] duration-150 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              <span>{SITE_INFO.phone.label}</span>
            </a>
            <a
              href={SITE_INFO.email.href}
              className="inline-flex items-center gap-1.5 transition-[color] duration-150 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              <span>{SITE_INFO.email.address}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <header className="border-b border-border-subtle bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <BrandMark variant="light" />

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="inline-flex items-center">
                      <Link
                        href={item.href}
                        className={`relative px-4 py-2.5 text-[0.9375rem] font-semibold transition-[color] duration-150 ${
                          active
                            ? "text-navy-900"
                            : "text-ink-secondary hover:text-navy-900"
                        }`}
                      >
                        {item.label}
                        {active && (
                          <span
                            className="absolute inset-x-4 bottom-0 h-[2px] bg-bronze"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        aria-expanded={servicesOpen}
                        aria-controls="services-submenu"
                        aria-label="Toggle Products & Services submenu"
                        className="inline-flex h-10 w-8 items-center justify-center rounded-[2px] text-ink-secondary transition-[color,background-color] duration-150 hover:bg-stone/60 hover:text-navy-900"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-[transform] duration-200 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Dropdown panel */}
                    <div
                      id="services-submenu"
                      className={`absolute right-0 top-full mt-1 w-[340px] rounded-[2px] border border-border-subtle bg-paper p-2 shadow-lg transition-[opacity,transform] duration-200 ease-out ${
                        servicesOpen
                          ? "pointer-events-auto translate-y-0 opacity-100"
                          : "pointer-events-none -translate-y-1.5 opacity-0"
                      }`}
                    >
                      <ul className="space-y-1">
                        {item.children.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                tabIndex={servicesOpen ? 0 : -1}
                                className={`block rounded-[2px] px-3.5 py-3 transition-[background-color,color] duration-150 ${
                                  childActive
                                    ? "bg-stone/80 text-navy-900"
                                    : "text-ink-primary hover:bg-canvas"
                                }`}
                              >
                                <span className="block text-[0.9375rem] font-semibold text-navy-900">
                                  {child.label}
                                </span>
                                {child.description && (
                                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-secondary">
                                    {child.description}
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                );
              }

              const isContact = item.href === "/contact";
              if (isContact) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`ml-3 inline-flex min-h-[42px] items-center rounded-[2px] border px-5 py-2 text-[0.9375rem] font-semibold transition-[color,background-color,border-color] duration-150 ${
                      active
                        ? "border-navy-900 bg-navy-900 text-white"
                        : "border-navy-900 bg-transparent text-navy-900 hover:bg-navy-900 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2.5 text-[0.9375rem] font-semibold transition-[color] duration-150 ${
                    active
                      ? "text-navy-900"
                      : "text-ink-secondary hover:text-navy-900"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-4 bottom-0 h-[2px] bg-bronze"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-border-subtle text-navy-900 transition-[background-color,border-color] duration-150 hover:bg-canvas lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-[opacity] duration-200 ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-navy-950/60"
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer panel */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 flex h-full w-full max-w-[340px] flex-col bg-paper shadow-2xl transition-[transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
            <BrandMark variant="light" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-border-subtle text-navy-900 hover:bg-canvas"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile menu" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1">
              <li>
                <Link
                  href="/"
                  tabIndex={mobileOpen ? 0 : -1}
                  className={`block rounded-[2px] px-3 py-3 text-base font-semibold ${
                    pathname === "/"
                      ? "bg-stone text-navy-900"
                      : "text-ink-primary hover:bg-canvas"
                  }`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  tabIndex={mobileOpen ? 0 : -1}
                  className={`block rounded-[2px] px-3 py-3 text-base font-semibold ${
                    pathname === "/about"
                      ? "bg-stone text-navy-900"
                      : "text-ink-primary hover:bg-canvas"
                  }`}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  tabIndex={mobileOpen ? 0 : -1}
                  className={`block rounded-[2px] px-3 py-3 text-base font-semibold ${
                    pathname === "/services"
                      ? "bg-stone text-navy-900"
                      : "text-ink-primary hover:bg-canvas"
                  }`}
                >
                  Products &amp; Services
                </Link>
                <ul className="mt-1 ml-4 border-l border-border-subtle pl-3">
                  <li>
                    <Link
                      href="/services/energy-efficiency-projects"
                      tabIndex={mobileOpen ? 0 : -1}
                      className={`block rounded-[2px] px-3 py-2.5 text-[0.9375rem] font-medium ${
                        pathname === "/services/energy-efficiency-projects"
                          ? "bg-stone text-navy-900"
                          : "text-ink-secondary hover:bg-canvas hover:text-navy-900"
                      }`}
                    >
                      LinkSource Energy Efficiency Projects
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="pt-2">
                <Link
                  href="/contact"
                  tabIndex={mobileOpen ? 0 : -1}
                  className={`block rounded-[2px] px-3 py-3 text-base font-semibold ${
                    pathname === "/contact"
                      ? "bg-navy-900 text-white"
                      : "border border-navy-900 text-center text-navy-900 hover:bg-navy-900 hover:text-white"
                  }`}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          <div className="border-t border-border-subtle bg-canvas px-5 py-5 text-sm text-ink-secondary">
            <p className="font-semibold text-navy-900">{SITE_INFO.organizationName}</p>
            <p className="mt-1">{SITE_INFO.address.street}</p>
            <p>
              {SITE_INFO.address.vCardLine2}, {SITE_INFO.address.country}
            </p>
            <div className="mt-3 space-y-1.5">
              <a
                href={SITE_INFO.phone.href}
                tabIndex={mobileOpen ? 0 : -1}
                className="block font-medium text-navy-900 tabular-nums"
              >
                {SITE_INFO.phone.label}
              </a>
              <a
                href={SITE_INFO.email.href}
                tabIndex={mobileOpen ? 0 : -1}
                className="block font-medium text-navy-900 underline underline-offset-4"
              >
                {SITE_INFO.email.address}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

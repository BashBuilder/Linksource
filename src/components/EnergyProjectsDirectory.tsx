"use client";

import { useState, useMemo } from "react";
import { Search, Phone, MapPin, User, X } from "lucide-react";
import {
  ENERGY_PROJECTS_CONTENT,
  type EnergyProject,
} from "@/data/site-content";

type StateFilter = "All" | "Maryland" | "Georgia";

export function EnergyProjectsDirectory() {
  const [selectedState, setSelectedState] = useState<StateFilter>("All");
  const [query, setQuery] = useState("");

  const allProjects = ENERGY_PROJECTS_CONTENT.projects;
  const marylandCount = allProjects.filter((p) => p.state === "Maryland").length;
  const georgiaCount = allProjects.filter((p) => p.state === "Georgia").length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((project) => {
      if (selectedState !== "All" && project.state !== selectedState) {
        return false;
      }
      if (!q) return true;
      return (
        project.clientName.toLowerCase().includes(q) ||
        (project.contactPerson && project.contactPerson.toLowerCase().includes(q)) ||
        project.address.toLowerCase().includes(q) ||
        project.phoneDisplay.toLowerCase().includes(q) ||
        project.state.toLowerCase().includes(q)
      );
    });
  }, [allProjects, selectedState, query]);

  const marylandFiltered = filtered.filter((p) => p.state === "Maryland");
  const georgiaFiltered = filtered.filter((p) => p.state === "Georgia");

  const tabs: { value: StateFilter; label: string; count: number }[] = [
    { value: "All", label: "All Projects", count: allProjects.length },
    { value: "Maryland", label: "Maryland", count: marylandCount },
    { value: "Georgia", label: "Georgia", count: georgiaCount },
  ];

  return (
    <div>
      {/* Filter Controls Bar */}
      <div className="flex flex-col gap-4 border-y border-border-subtle py-5 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by state"
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map((tab) => {
            const active = selectedState === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedState(tab.value)}
                className={`min-h-[42px] rounded-[2px] border px-4 py-2 text-[0.9375rem] font-semibold transition-[color,background-color,border-color] duration-150 ${
                  active
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-border-subtle bg-paper text-navy-900 hover:border-navy-900"
                }`}
              >
                {tab.label}{" "}
                <span
                  className={`ml-1 text-xs tabular-nums ${
                    active ? "text-[#D7C3A1]" : "text-ink-muted"
                  }`}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-[320px]">
          <label htmlFor="project-search" className="sr-only">
            Search completed projects by client, contact, or city
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by client, contact, or city..."
            className="h-[44px] w-full rounded-[2px] border border-border-strong bg-paper pl-10 pr-9 text-[0.9375rem] text-ink-primary placeholder:text-ink-muted"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear project search"
              className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[2px] text-ink-muted hover:bg-stone hover:text-navy-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-4 text-sm text-ink-muted" aria-live="polite">
        Showing <span className="font-semibold text-navy-900 tabular-nums">{filtered.length}</span> of{" "}
        <span className="tabular-nums">{allProjects.length}</span> listed completed projects
        {selectedState !== "All" ? ` in ${selectedState}` : ""}.
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[2px] border border-border-subtle bg-paper p-8 text-center">
          <p className="font-serif text-lg text-navy-900">
            No projects match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedState("All");
            }}
            className="mt-4 inline-flex min-h-[42px] items-center rounded-[2px] border border-navy-900 px-5 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-14">
          {marylandFiltered.length > 0 && (
            <StateProjectGroup
              heading={ENERGY_PROJECTS_CONTENT.marylandHeading}
              stateLabel="Maryland — BGE Service Provider"
              projects={marylandFiltered}
            />
          )}

          {georgiaFiltered.length > 0 && (
            <StateProjectGroup
              heading={ENERGY_PROJECTS_CONTENT.georgiaHeading}
              stateLabel="Georgia — Georgia Power Trade Ally"
              projects={georgiaFiltered}
            />
          )}
        </div>
      )}
    </div>
  );
}

function StateProjectGroup({
  heading,
  stateLabel,
  projects,
}: {
  heading: string;
  stateLabel: string;
  projects: EnergyProject[];
}) {
  return (
    <section>
      <div className="flex flex-col gap-1 border-b-2 border-navy-900 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-serif text-[clamp(1.375rem,2vw,1.75rem)] font-medium text-navy-900">
          {heading}
        </h3>
        <span className="text-sm font-medium text-bronze-dark">{stateLabel}</span>
      </div>

      <ol className="divide-y divide-border-subtle border-b border-border-subtle bg-paper">
        {projects.map((project) => (
          <li
            key={project.id}
            className="grid grid-cols-1 gap-4 px-5 py-5 transition-[background-color] duration-150 hover:bg-canvas/70 md:grid-cols-12 md:items-start md:px-6"
          >
            {/* Number + Client & Contact */}
            <div className="flex items-start gap-4 md:col-span-5">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border border-border-subtle bg-canvas text-xs font-semibold text-navy-900 tabular-nums">
                {project.index}
              </span>
              <div className="min-w-0">
                <p className="font-sans text-[0.9375rem] font-semibold leading-snug text-navy-900">
                  {project.clientName}
                </p>
                {project.contactPerson && (
                  <p className="mt-1 flex items-start gap-1.5 text-[0.875rem] text-ink-secondary">
                    <User
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze-dark"
                      aria-hidden="true"
                    />
                    <span>{project.contactPerson}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-2 pl-11 text-[0.9rem] leading-snug text-ink-secondary md:col-span-4 md:pl-0">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                aria-hidden="true"
              />
              <span>{project.address}</span>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-2 pl-11 text-[0.9rem] md:col-span-3 md:justify-end md:pl-0">
              <Phone
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze-dark"
                aria-hidden="true"
              />
              <a
                href={project.telHref}
                className="font-medium text-navy-900 tabular-nums underline decoration-border-strong underline-offset-4 transition-[color] duration-150 hover:text-navy-700"
              >
                {project.phoneDisplay}
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import {
  ENGINEERING_CATEGORIES,
  engineeringProjects,
  type EngineeringCategory,
} from "@/data/engineeringProjects";
import { EngineeringCard } from "@/components/engineering/EngineeringCard";

type FilterValue = "All" | EngineeringCategory;

export function EngineeringShowcaseClient() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");

  const filterOptions: FilterValue[] = ["All", ...ENGINEERING_CATEGORIES];

  const featuredProjects = useMemo(() => {
    const base = engineeringProjects.filter((p) => p.featured);
    if (activeCategory === "All") return base;
    return base.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const archiveProjects = useMemo(() => {
    const base = engineeringProjects.filter((p) => !p.featured);
    if (activeCategory === "All") return base;
    return base.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const totalVisible = featuredProjects.length + archiveProjects.length;

  return (
    <div className="space-y-14">
      {/* Category Filter Bar */}
      <div className="flex flex-col gap-4 border-y border-white/[0.08] py-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter engineering projects by category"
        >
          {filterOptions.map((category) => {
            const active = activeCategory === category;
            const count =
              category === "All"
                ? engineeringProjects.length
                : engineeringProjects.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.13em] transition-colors border ${
                  active
                    ? "border-[#3B82F6]/80 bg-[#3B82F6]/15 text-[#60A5FA]"
                    : "border-white/[0.09] bg-[#101012] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                }`}
              >
                {category} <span className="text-zinc-500 ml-1">({count})</span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 shrink-0">
          Showing {totalVisible} / {engineeringProjects.length} Public Repos
        </p>
      </div>

      {/* Featured Systems Band (Prominent Visual Hierarchy) */}
      {featuredProjects.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
              Featured Systems ({featuredProjects.length})
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              Flagship Engineering &amp; Analytics
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <div
                key={project.slug}
                className={`min-w-0 ${
                  featuredProjects.length % 2 === 1 && idx === 0
                    ? "lg:col-span-2"
                    : ""
                }`}
              >
                <EngineeringCard project={project} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Additional Public Repositories Band */}
      {archiveProjects.length > 0 && (
        <section className="space-y-6 border-t border-white/[0.08] pt-12">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
              Additional Public Repositories ({archiveProjects.length})
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
              Full-Stack · IoT Prototypes · Analytics
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {archiveProjects.map((project) => (
              <EngineeringCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

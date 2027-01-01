import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { engineeringProjects } from "@/data/engineeringProjects";
import { EngineeringCard } from "@/components/engineering/EngineeringCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedWorkShowcase() {
  const featured = engineeringProjects.filter((p) => p.featured);

  return (
    <section
      id="featured-work"
      className="border-t border-white/[0.08] bg-[#090909]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 space-y-12">
        <Reveal>
          <SectionHeader
            code="02"
            eyebrow="Selected Engineering Visuals"
            title="FEATURED"
            italicWord="SYSTEMS."
            description="Custom conceptual visuals grounded in each repository's real architecture — paired with verified technical specifications and case studies."
            rightSlot={
              <Link
                href="/engineering"
                className="inline-flex items-center gap-2 border border-white/15 bg-[#101012] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-[#3B82F6]/60 hover:text-[#60A5FA]"
              >
                <span>All 13 Repositories</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((project, idx) => (
            <div
              key={project.slug}
              className={`min-w-0 ${
                featured.length % 2 === 1 && idx === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <EngineeringCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

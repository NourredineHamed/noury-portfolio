import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { EngineeringProject } from "@/data/engineeringProjects";
import { InteractiveTiltCard } from "@/components/ui/InteractiveTiltCard";
import { ProjectVisualArtwork } from "@/components/engineering/ProjectVisualArtwork";

interface EngineeringCardProps {
  project: EngineeringProject;
}

export function EngineeringCard({ project }: EngineeringCardProps) {
  const isFeatured = project.featured;

  return (
    <InteractiveTiltCard accent="teal" maxTilt={isFeatured ? 4 : 3} className="h-full">
      <article
        className={`group flex h-full min-w-0 flex-col justify-between border transition-colors duration-300 ${
          isFeatured
            ? "border-white/[0.14] bg-[#101013] hover:border-[#3B82F6]/65"
            : "border-white/[0.08] bg-[#0D0D10] hover:border-[#3B82F6]/45"
        }`}
      >
        <div>
          {/* Custom Art-Directed Project Visual (or verified real chart preview) */}
          <Link
            href={`/engineering/${project.slug}`}
            className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#07080B]"
            aria-label={`View case study for ${project.title}`}
          >
            <div className="h-full w-full card-media-parallax transition-transform duration-500 group-hover:scale-[1.03]">
              <ProjectVisualArtwork project={project} />
            </div>

            {project.coverImage && (
              <div className="pointer-events-none absolute right-2.5 top-2.5 hidden sm:block h-12 w-20 overflow-hidden border border-white/20 bg-white/95 shadow-lg opacity-90 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={project.coverImage}
                  alt={`${project.title} verified plot preview`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            )}

            {/* Top Left Index & Featured Pill */}
            <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-2">
              <span className="border border-white/15 bg-[#090909]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#60A5FA]">
                {project.indexCode}
              </span>
              {isFeatured && (
                <span className="border border-[#3B82F6]/45 bg-[#3B82F6]/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-100">
                  Featured
                </span>
              )}
            </div>
          </Link>

          {/* Body */}
          <div className="p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA]">
                {project.category}
              </span>
              <span
                className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
                  project.environmentNote === "Verification Required"
                    ? "border-dashed border-white/20 text-zinc-500"
                    : "border-white/10 bg-[#090909] text-zinc-400"
                }`}
              >
                {project.environmentNote}
              </span>
            </div>

            <h2
              className={`font-[family-name:var(--font-space-grotesk)] font-medium tracking-tight text-zinc-100 group-hover:text-white ${
                isFeatured ? "text-2xl" : "text-xl"
              }`}
            >
              <Link
                href={`/engineering/${project.slug}`}
                className="hover:text-[#60A5FA] transition-colors"
              >
                {project.title}
              </Link>
            </h2>

            <p className="text-sm leading-relaxed text-zinc-400">
              {project.shortDescription}
            </p>

            {/* Restrained Main Stack */}
            <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Main technology stack">
              {project.mainStack.slice(0, 6).map((tech) => (
                <li
                  key={tech}
                  className="border border-white/[0.08] bg-[#090909] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-4 sm:px-7">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 hover:text-[#60A5FA] transition-colors"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>GitHub Repo</span>
          </a>

          <Link
            href={`/engineering/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#60A5FA] hover:text-white transition-colors"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </article>
    </InteractiveTiltCard>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FolderGit2,
  Layers,
  ShieldAlert,
  Terminal,
  UserCheck,
} from "lucide-react";
import {
  engineeringProjects,
  getEngineeringProjectBySlug,
} from "@/data/engineeringProjects";
import { ArchitectureDiagram } from "@/components/engineering/ArchitectureDiagram";
import { ProjectVisualArtwork } from "@/components/engineering/ProjectVisualArtwork";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return engineeringProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getEngineeringProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: `${project.title} — Engineering`,
    description: project.shortDescription,
  };
}

export default async function EngineeringCaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getEngineeringProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = engineeringProjects.findIndex((p) => p.slug === slug);
  const prevProject =
    currentIndex > 0 ? engineeringProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < engineeringProjects.length - 1
      ? engineeringProjects[currentIndex + 1]
      : null;

  const { caseStudy } = project;

  return (
    <article className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20 space-y-16">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <Link
          href="/engineering"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:text-[#60A5FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Engineering</span>
        </Link>

        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span className="text-[#60A5FA]">{project.indexCode}</span>
          <span className="text-zinc-600">·</span>
          <span className="border border-white/10 bg-[#101012] px-2.5 py-1 text-zinc-300">
            {project.environmentNote}
          </span>
        </div>
      </div>

      {/* Case Study Hero */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#60A5FA]">
          <span>{project.category}</span>
          <span className="text-zinc-600">·</span>
          <span className="text-zinc-400">{project.year}</span>
        </div>

        <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-[-0.03em] text-zinc-50 sm:text-5xl lg:text-6xl">
          {project.title}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-xl">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#3B82F6] bg-[#3B82F6] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#2563EB] transition-colors"
          >
            <FolderGit2 className="h-4 w-4" />
            <span>View GitHub Repository</span>
          </a>
        </div>

        {/* Art-Directed Conceptual Visual Banner */}
        <figure className="mt-6 border border-white/[0.1] bg-[#07080B] overflow-hidden">
          <div className="aspect-[16/9] w-full">
            <ProjectVisualArtwork project={project} size="hero" />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#0C0C0E] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
            <span>Conceptual System Illustration — {project.title}</span>
            <span className="text-zinc-500">Art Direction (Not a Production Screenshot)</span>
          </figcaption>
        </figure>
      </header>

      {/* 1. Overview */}
      <section className="border-t border-white/[0.08] pt-12 space-y-4">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
          01 // Overview
        </h2>
        <p className="max-w-4xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {caseStudy.overview}
        </p>
      </section>

      {/* 2. Problem & 3. Proposed Solution */}
      <section className="grid gap-6 border-t border-white/[0.08] pt-12 md:grid-cols-2">
        <div className="border border-white/[0.09] bg-[#101012] p-7 space-y-3">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            02 // Problem
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            {caseStudy.problem}
          </p>
        </div>

        <div className="border border-white/[0.09] bg-[#101012] p-7 space-y-3">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
            03 // Proposed Solution
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            {caseStudy.proposedSolution}
          </p>
        </div>
      </section>

      {/* 4. System Architecture */}
      <section className="border-t border-white/[0.08] pt-12 space-y-6">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
          <Layers className="h-4 w-4" />
          <h2>04 // System Architecture</h2>
        </div>

        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          {caseStudy.systemArchitecture.summary}
        </p>

        <ArchitectureDiagram
          stages={caseStudy.systemArchitecture.stages}
          flowSummary={project.architecturePreview.flowSummary}
        />

        <div className="border border-white/[0.09] bg-[#101012] p-6 space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Verified Data &amp; Control Flow
          </p>
          <ol className="space-y-2.5">
            {caseStudy.systemArchitecture.dataFlow.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
              >
                <span className="mt-0.5 font-mono text-[11px] text-[#60A5FA] shrink-0">
                  0{i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. My Contribution & 6. Technology Stack */}
      <section className="grid gap-8 border-t border-white/[0.08] pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5 border border-[#3B82F6]/30 bg-[#101013] p-6 space-y-3 h-fit">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
            <UserCheck className="h-4 w-4" />
            <h2>05 // My Contribution</h2>
          </div>
          <p className="text-sm leading-relaxed text-zinc-200">
            {caseStudy.myContribution}
          </p>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            06 // Technology Stack
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {caseStudy.technologyStack.map((group) => (
              <div
                key={group.group}
                className="border border-white/[0.09] bg-[#101012] p-5 space-y-3"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA]">
                  {group.group}
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-white/[0.08] bg-[#090909] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Technical Challenges & 8. Implementation */}
      <section className="grid gap-8 border-t border-white/[0.08] pt-12 md:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            <ShieldAlert className="h-4 w-4 text-[#60A5FA]" />
            <h2>07 // Technical Challenges</h2>
          </div>
          <ul className="space-y-3 border border-white/[0.09] bg-[#101012] p-6">
            {caseStudy.technicalChallenges.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#60A5FA]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
            <Terminal className="h-4 w-4" />
            <h2>08 // Implementation</h2>
          </div>
          <ul className="space-y-3 border border-white/[0.09] bg-[#101012] p-6">
            {caseStudy.implementation.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
              >
                <span className="mt-0.5 font-mono text-[11px] text-[#60A5FA] shrink-0">
                  0{i + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Testing and Measurable Results */}
      <section className="border-t border-white/[0.08] pt-12 space-y-4">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
          <CheckCircle2 className="h-4 w-4" />
          <h2>09 // Testing &amp; Measurable Results</h2>
        </div>

        <ul className="space-y-3 border border-white/[0.09] bg-[#101012] p-6">
          {caseStudy.testingAndResults.map((result, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm leading-relaxed text-zinc-200 sm:text-base"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#3B82F6]" />
              <span>{result}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 10. Screenshots and Demonstrations */}
      <section className="border-t border-white/[0.08] pt-12 space-y-6">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
          10 // Screenshots &amp; Demonstrations
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {caseStudy.screenshotsAndDemos.map((shot, idx) => (
            <figure
              key={idx}
              className="border border-white/[0.09] bg-[#101012] overflow-hidden"
            >
              {shot.src ? (
                <div className="relative aspect-[16/10] w-full bg-[#090909] border-b border-white/[0.08]">
                  <Image
                    src={shot.src}
                    alt={shot.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-2 bg-white/[0.97]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-lab-grid-fine border-b border-white/[0.08] p-6 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
                    VERIFIED EVIDENCE POLICY
                  </span>
                  <span className="mt-2 text-xs text-zinc-400 max-w-sm">
                    No fabricated screenshots are displayed when the public
                    repository does not include committed visuals.
                  </span>
                </div>
              )}
              <figcaption className="px-4 py-3 font-mono text-[11px] leading-relaxed text-zinc-400">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 11. GitHub Repository */}
      <section className="border border-white/[0.09] bg-[#101012] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1 min-w-0">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
            11 // GitHub Repository
          </h2>
          <p className="text-sm text-zinc-300 break-all">{project.githubUrl}</p>
        </div>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[#3B82F6] bg-[#3B82F6] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#2563EB] transition-colors shrink-0"
        >
          <FolderGit2 className="h-4 w-4" />
          <span>Open on GitHub</span>
        </a>
      </section>

      {/* Prev / Next Case Study */}
      <nav
        aria-label="Engineering case study navigation"
        className="grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/engineering/${prevProject.slug}`}
            className="group border border-white/[0.09] bg-[#101012] p-5 transition-colors hover:border-[#3B82F6]/50"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              <ArrowLeft className="h-3 w-3" />
              Previous
            </span>
            <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg text-zinc-100 group-hover:text-[#60A5FA] transition-colors">
              {prevProject.title}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/engineering/${nextProject.slug}`}
            className="group border border-white/[0.09] bg-[#101012] p-5 text-right transition-colors hover:border-[#3B82F6]/50"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Next
              <ArrowRight className="h-3 w-3" />
            </span>
            <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg text-zinc-100 group-hover:text-[#60A5FA] transition-colors">
              {nextProject.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}

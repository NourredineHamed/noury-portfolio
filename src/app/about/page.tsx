import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  Languages,
} from "lucide-react";
import { aboutData } from "@/data/about";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Nourredine Hamed (NOURY) — Master's in IoT at ISET Mahdia, full-stack & Azure experience, Novation CITY 2023 winner, Scrum Fundamentals Certified, and video editing practice.",
};

export default function AboutPage() {
  const { cv } = siteConfig;

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24 space-y-20">
      {/* Intro & Academic Foundation */}
      <section className="space-y-12">
        <SectionHeader
          code="03"
          eyebrow="Nourredine Hamed · Profile & Background"
          title="ENGINEERING &"
          italicWord="STORYTELLING."
          description={aboutData.headline}
          rightSlot={
            cv.filePath ? (
              <a
                href={cv.filePath}
                target="_blank"
                rel="noopener noreferrer"
                download="Nourredine_Hamed_CV.pdf"
                className="inline-flex items-center gap-2.5 border border-[#3B82F6] bg-[#3B82F6] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#2563EB]"
              >
                <Download className="h-4 w-4" />
                <span>Download CV (PDF)</span>
              </a>
            ) : null
          }
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            {aboutData.introduction.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-zinc-300 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            {/* Recognitions & Languages */}
            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              {aboutData.recognitions.map((rec) => (
                <div
                  key={rec.title}
                  className="border border-white/[0.09] bg-[#101012] p-5 space-y-2"
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
                    {rec.badge.includes("AWARD") ? (
                      <Award className="h-3.5 w-3.5" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    )}
                    <span>{rec.badge}</span>
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-medium text-zinc-100">
                    {rec.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    {rec.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Languages */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              <GraduationCap className="h-4 w-4 text-[#60A5FA]" />
              <span>Education</span>
            </div>

            {aboutData.education.map((edu) => (
              <div
                key={edu.degree}
                className="border border-white/[0.09] bg-[#101012] p-5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA]">
                    {edu.period}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    {edu.institution}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-medium text-zinc-100">
                  {edu.degree}
                </h3>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {edu.focus}
                </p>
              </div>
            ))}

            {/* Languages */}
            <div className="border border-white/[0.09] bg-[#101012] p-5 space-y-3">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                <Languages className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>Languages</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {aboutData.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="border border-white/[0.08] bg-[#090909] p-3"
                  >
                    <p className="font-medium text-sm text-zinc-100">
                      {lang.name}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-500 mt-0.5">
                      {lang.level}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education Timeline */}
      <Reveal>
        <section className="space-y-8 border-t border-white/[0.08] pt-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
              Chronology
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">
              Experience, Education &amp; Milestones
            </h2>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {aboutData.timeline.map((item) => (
              <div
                key={`${item.period}-${item.title}`}
                className="grid gap-4 py-7 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-4 space-y-2">
                  <span
                    className={`inline-block font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 border ${
                      item.type === "AWARD"
                        ? "border-[#3B82F6]/60 bg-[#3B82F6]/15 text-[#60A5FA]"
                        : item.type === "TEAM PROJECT"
                        ? "border-[#60A5FA]/40 bg-[#101013] text-[#93C5FD]"
                        : "border-white/15 bg-[#101012] text-zinc-400"
                    }`}
                  >
                    {item.type}
                  </span>
                  <p className="font-mono text-xs text-zinc-400">{item.period}</p>
                </div>

                <div className="md:col-span-8 space-y-2">
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#60A5FA]">
                    {item.organization}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {item.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#3B82F6]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Capability-Organized Skills */}
      <Reveal>
        <section className="space-y-8 border-t border-white/[0.08] pt-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
              Capabilities // Verified Stack
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">
              Organized by Engineering &amp; Creative Capability
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aboutData.skillGroups.map((group) => (
              <div
                key={group.code}
                className="border border-white/[0.09] bg-[#101012] p-6 space-y-4"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {group.code}
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-zinc-100">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">{group.subtitle}</p>
                </div>

                <ul className="space-y-2 border-t border-white/[0.07] pt-4">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2.5 text-sm text-zinc-300"
                    >
                      <span className="h-1 w-1 bg-[#3B82F6]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Bottom CTA */}
      <section className="flex flex-col gap-4 border border-white/[0.09] bg-[#101012] p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#60A5FA]">
            Next Step
          </p>
          <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl text-zinc-100">
            Explore all 13 public projects or start a conversation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/engineering"
            className="inline-flex items-center gap-2 border border-white/15 bg-[#090909] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-zinc-200 hover:border-[#3B82F6]/60 hover:text-[#60A5FA]"
          >
            <span>Engineering</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-[#3B82F6] bg-[#3B82F6] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#2563EB]"
          >
            <span>Contact</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

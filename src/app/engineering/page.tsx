import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EngineeringShowcaseClient } from "@/components/engineering/EngineeringShowcaseClient";
import { siteConfig } from "@/data/site";
import { FolderGit2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering",
  description:
    "Public GitHub projects by Nourredine Hamed spanning Full-Stack & Enterprise Applications, IoT & Embedded Systems, Cloud & Distributed Systems, Cybersecurity, and Data Analytics.",
};

export default function EngineeringPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24 space-y-12">
      <SectionHeader
        code="01"
        eyebrow="Selected Work & Public Repositories"
        title="ENGINEERING"
        italicWord="SYSTEMS."
        description="Verified documentation and architectural case studies across all 13 public repositories — clearly distinguishing simulated infrastructure, academic prototypes, and production internship deliverables."
        rightSlot={
          siteConfig.contact.github.value ? (
            <a
              href={siteConfig.contact.github.value}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 bg-[#101012] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-[#3B82F6]/60 hover:text-[#60A5FA]"
            >
              <FolderGit2 className="h-4 w-4" />
              <span>github.com/NourredineHamed</span>
            </a>
          ) : null
        }
      />

      <EngineeringShowcaseClient />
    </div>
  );
}

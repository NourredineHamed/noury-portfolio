"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone, Terminal } from "lucide-react";
import { siteConfig } from "@/data/site";

export function ContactConsole() {
  const { contact, cv } = siteConfig;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!contact.email.value) return;
    try {
      await navigator.clipboard.writeText(contact.email.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Direct Channels Matrix */}
      <div className="lg:col-span-7 divide-y divide-white/[0.08] border border-white/[0.09] bg-[#101012]">
        {/* Email Row */}
        <div className="p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#60A5FA]">
              01 // Email
            </span>
            {contact.email.value ? (
              <p className="font-[family-name:var(--font-space-grotesk)] text-xl text-zinc-100 break-all">
                {contact.email.value}
              </p>
            ) : (
              <p className="text-sm text-zinc-400">{contact.email.placeholder}</p>
            )}
          </div>

          {contact.email.value && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-white/15 bg-[#090909] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 hover:border-[#3B82F6]/60 hover:text-[#60A5FA]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#60A5FA]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <a
                href={`mailto:${contact.email.value}`}
                className="inline-flex items-center gap-2 border border-[#3B82F6] bg-[#3B82F6] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#2563EB]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Send Email</span>
              </a>
            </div>
          )}
        </div>

        {/* Phone Row */}
        {contact.phone.value && (
          <div className="p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                02 // Phone
              </span>
              <p className="font-[family-name:var(--font-space-grotesk)] text-lg text-zinc-100 flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#60A5FA]" />
                <span>{contact.phone.value}</span>
              </p>
            </div>
            <a
              href={`tel:${contact.phone.value.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 border border-white/15 bg-[#090909] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 hover:border-[#3B82F6]/60 hover:text-[#60A5FA] shrink-0"
            >
              <span>Call</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* LinkedIn Row */}
        <div className="p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
              03 // LinkedIn
            </span>
            {contact.linkedin.value ? (
              <p className="font-[family-name:var(--font-space-grotesk)] text-lg text-zinc-100 break-all">
                {contact.linkedin.value}
              </p>
            ) : (
              <p className="text-sm text-zinc-400">
                {contact.linkedin.placeholder}
              </p>
            )}
          </div>

          {contact.linkedin.value && (
            <a
              href={contact.linkedin.value}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 bg-[#090909] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 hover:border-[#3B82F6]/60 hover:text-[#60A5FA] shrink-0"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* GitHub Row */}
        <div className="p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
              04 // GitHub
            </span>
            {contact.github.value ? (
              <p className="font-[family-name:var(--font-space-grotesk)] text-lg text-zinc-100 break-all">
                {contact.github.value}
              </p>
            ) : (
              <p className="text-sm text-zinc-400">
                {contact.github.placeholder}
              </p>
            )}
          </div>

          {contact.github.value && (
            <a
              href={contact.github.value}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 bg-[#090909] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 hover:border-[#3B82F6]/60 hover:text-[#60A5FA] shrink-0"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Location Row */}
        <div className="p-6 sm:p-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
              05 // Location
            </span>
            <p className="font-[family-name:var(--font-space-grotesk)] text-lg text-zinc-100 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#60A5FA]" />
              <span>{contact.location.value}</span>
            </p>
          </div>
          <p className="font-mono text-[11px] text-zinc-400 sm:text-right max-w-xs">
            {contact.location.note}
          </p>
        </div>
      </div>

      {/* Collaboration & Opportunity Message */}
      <div className="lg:col-span-5 border border-white/[0.09] bg-[#0C0C0E] p-6 sm:p-8 flex flex-col justify-between space-y-8">
        <div className="space-y-5">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#60A5FA]">
            <Terminal className="h-3.5 w-3.5" />
            <span>Collaboration &amp; Opportunities</span>
          </div>

          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-medium tracking-tight text-zinc-100">
            Let&apos;s build reliable systems and memorable visual stories.
          </h2>

          <p className="text-sm leading-relaxed text-zinc-400">
            {contact.collaborationMessage}
          </p>

          <div className="border border-white/[0.08] bg-[#101012] p-4 space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              Open To
            </p>
            <ul className="space-y-1.5 text-xs text-zinc-300">
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 bg-[#3B82F6]" />
                <span>Full-Stack, Backend &amp; Enterprise Engineering Roles</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 bg-[#3B82F6]" />
                <span>IoT, Embedded &amp; Azure Cloud Architecture Projects</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 bg-[#60A5FA]" />
                <span>Video Editing, Short-Form &amp; Creative Studio Collaborations</span>
              </li>
            </ul>
          </div>
        </div>

        {cv.filePath && (
          <a
            href={cv.filePath}
            target="_blank"
            rel="noopener noreferrer"
            download="Nourredine_Hamed_CV.pdf"
            className="inline-flex items-center justify-between border border-white/15 bg-[#101012] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-[#3B82F6]/60 hover:text-[#60A5FA]"
          >
            <span>Download Full CV (PDF)</span>
            <Download className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  const { brand, contact, navigation } = siteConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#090909]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center border border-white/15 bg-[#101012] font-mono text-[11px] text-[#60A5FA]">
                N
              </span>
              <div>
                <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold tracking-[0.18em] uppercase text-zinc-100">
                  {brand.name} · {brand.fullName}
                </p>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-zinc-500">
                  {brand.roleHeadline}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {brand.coreMessage}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
              {contact.location.value}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-[#60A5FA]"
                  >
                    <span className="font-mono text-[10px] text-zinc-600">
                      {item.code}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Verified Channels
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                {contact.email.value ? (
                  <a
                    href={`mailto:${contact.email.value}`}
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#60A5FA] transition-colors"
                  >
                    <span>{contact.email.value}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-zinc-500">Email configurable in site.ts</span>
                )}
              </li>
              <li>
                {contact.github.value && (
                  <a
                    href={contact.github.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#60A5FA] transition-colors"
                  >
                    <span>GitHub (@NourredineHamed)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </li>
              <li>
                {contact.linkedin.value && (
                  <a
                    href={contact.linkedin.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#60A5FA] transition-colors"
                  >
                    <span>LinkedIn (nourredine-hamed)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
            © {currentYear} {brand.name} — {brand.fullName}
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-600 uppercase">
            Software Engineering · IoT &amp; Cloud · Video Editing
          </p>
        </div>
      </div>
    </footer>
  );
}

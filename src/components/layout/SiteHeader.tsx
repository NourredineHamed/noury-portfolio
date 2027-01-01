"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#090909]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-zinc-100 transition-colors"
            aria-label="NOURY — Nourredine Hamed Home"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-white/15 bg-[#101012] font-mono text-[11px] font-medium text-[#60A5FA] transition-colors group-hover:border-[#3B82F6]/70">
              N
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold tracking-[0.18em] uppercase">
                {siteConfig.brand.name}
              </span>
              <span className="hidden sm:block font-mono text-[9px] tracking-[0.2em] text-zinc-500 uppercase mt-1">
                {siteConfig.brand.fullName}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1"
          >
            {siteConfig.navigation.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-center gap-2 px-3.5 py-2 text-xs tracking-[0.06em] transition-colors ${
                    active
                      ? "text-zinc-50"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      active
                        ? "text-[#60A5FA]"
                        : "text-zinc-600 group-hover:text-zinc-400"
                    }`}
                  >
                    {item.code}
                  </span>
                  <span className="uppercase font-medium">{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-3.5 right-3.5 h-px bg-[#3B82F6]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Clear CV Action & Mobile Trigger */}
          <div className="flex items-center gap-3">
            {siteConfig.cv.filePath && (
              <a
                href={siteConfig.cv.filePath}
                target="_blank"
                rel="noopener noreferrer"
                download="Nourredine_Hamed_CV.pdf"
                className="hidden sm:inline-flex items-center gap-2 border border-[#3B82F6]/50 bg-[#3B82F6]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-100 transition-colors hover:border-[#60A5FA] hover:bg-[#3B82F6] hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>CV</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setOpenPath(mobileOpen ? null : pathname)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-white/12 bg-[#101012] text-zinc-200 transition-colors hover:border-[#3B82F6]/60"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-16 z-40 flex flex-col justify-between bg-[#090909]/98 px-6 py-8 backdrop-blur-lg md:hidden animate-page-enter"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500 mb-6">
              DIRECTORY // NAVIGATION
            </p>
            <nav className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {siteConfig.navigation.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between py-4 group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs ${
                          active ? "text-[#60A5FA]" : "text-zinc-500"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`font-[family-name:var(--font-space-grotesk)] text-2xl tracking-tight ${
                          active ? "text-white font-medium" : "text-zinc-300"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        active ? "text-[#60A5FA]" : "text-zinc-600"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {siteConfig.cv.filePath && (
              <a
                href={siteConfig.cv.filePath}
                target="_blank"
                rel="noopener noreferrer"
                download="Nourredine_Hamed_CV.pdf"
                className="mt-6 inline-flex w-full items-center justify-between border border-[#3B82F6]/60 bg-[#3B82F6] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                <span>Download Curriculum Vitae (PDF)</span>
                <Download className="h-4 w-4" />
              </a>
            )}
          </div>

          <div className="border-t border-white/[0.08] pt-6 space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              {siteConfig.brand.name} — {siteConfig.brand.fullName}
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              {siteConfig.contact.location.value} · {siteConfig.brand.roleHeadline}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

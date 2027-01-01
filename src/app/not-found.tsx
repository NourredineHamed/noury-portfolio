import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex flex-1 w-full max-w-4xl flex-col items-start justify-center px-5 py-24 sm:px-8 space-y-6">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#60A5FA]">
        404 // Signal Not Found
      </p>
      <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-medium tracking-tight text-zinc-100 sm:text-5xl">
        This frame does not exist.
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-zinc-400">
        The requested route is outside the current portfolio index. Return to
        the homepage or explore the Engineering showcase and Creative Studio.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 border border-white/15 bg-[#101012] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-zinc-200 hover:border-[#3B82F6]/60 hover:text-[#60A5FA]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}

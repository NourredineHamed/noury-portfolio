import { siteConfig } from "@/data/site";

interface AvailabilityBadgeProps {
  compact?: boolean;
}

export function AvailabilityBadge({ compact = false }: AvailabilityBadgeProps) {
  const { show, tag, message, state } = siteConfig.availability;
  if (!show) return null;

  const dotColor =
    state === "available" || state === "focused"
      ? "bg-[#3B82F6]"
      : "bg-zinc-400";

  return (
    <div
      className={`inline-flex items-center gap-3 border border-white/10 bg-[#101012]/90 backdrop-blur-xs ${
        compact ? "px-3 py-1.5" : "px-3.5 py-2"
      }`}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
      </span>
      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-400">
        {tag}
      </span>
      <span className="hidden sm:inline-block h-3 w-px bg-white/10" />
      <span className="text-xs text-zinc-300 leading-none">{message}</span>
    </div>
  );
}

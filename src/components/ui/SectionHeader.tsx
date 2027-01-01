import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";

interface SectionHeaderProps {
  code: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  code,
  eyebrow,
  title,
  italicWord,
  description,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
          <span className="text-[#60A5FA]">{code}</span>
          <span className="h-px w-6 bg-white/15" />
          <span>{eyebrow}</span>
        </div>

        <AnimatedHeadline
          as="h2"
          text={title}
          italicPart={italicWord}
          className="font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-[-0.03em] text-zinc-100 sm:text-4xl lg:text-5xl leading-[1.04]"
          italicClassName="font-[family-name:var(--font-instrument-serif)] italic font-normal text-zinc-300"
          trigger="view"
          staggerMs={42}
        />

        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}

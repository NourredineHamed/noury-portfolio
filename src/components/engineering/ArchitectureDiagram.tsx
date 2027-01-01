import type { ArchitectureStage } from "@/data/engineeringProjects";

interface ArchitectureDiagramProps {
  stages: ArchitectureStage[];
  flowSummary?: string;
  compact?: boolean;
}

/**
 * Clean, accurate system architecture schematic rendered from verified
 * repository layers and data-flow stages (never fabricated screenshots).
 */
export function ArchitectureDiagram({
  stages,
  flowSummary,
  compact = false,
}: ArchitectureDiagramProps) {
  return (
    <div
      className={`flex flex-col justify-between bg-lab-grid-fine ${
        compact ? "h-full p-4" : "p-6 border border-white/[0.09] bg-[#0B0B0D]"
      }`}
    >
      <div
        className={`grid gap-2.5 ${
          stages.length >= 4
            ? "grid-cols-2 sm:grid-cols-4"
            : stages.length === 3
            ? "grid-cols-1 sm:grid-cols-3"
            : "grid-cols-1"
        }`}
      >
        {stages.map((stage, idx) => (
          <div
            key={stage.layer}
            className="border border-white/[0.09] bg-[#090909]/92 p-2.5 sm:p-3 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/[0.07]">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#60A5FA] truncate">
                  {stage.layer}
                </span>
                <span className="font-mono text-[9px] text-zinc-600">
                  0{idx + 1}
                </span>
              </div>
              <ul className="mt-2 space-y-1">
                {stage.items.slice(0, compact ? 2 : 5).map((item) => (
                  <li
                    key={item}
                    className={`font-mono leading-snug text-zinc-300 ${
                      compact ? "text-[10px] truncate" : "text-[11px]"
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {flowSummary && (
        <div className="mt-3 pt-2.5 border-t border-white/[0.07] font-mono text-[10px] text-zinc-400 truncate">
          <span className="text-[#3B82F6] mr-2">FLOW //</span>
          {flowSummary}
        </div>
      )}
    </div>
  );
}

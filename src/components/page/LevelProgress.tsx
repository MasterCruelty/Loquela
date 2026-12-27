import { countDone, type Completion } from "@/store/progress";
import type { Level } from "@/types/content";

/** Level heading of a list with how many of its units are completed and a progress bar. */
export function LevelProgress({ level, ids, done, label = "completati" }: { level: Level; ids: string[]; done: Record<string, Completion>; label?: string }) {
  const count = countDone(done, ids);
  const percent = ids.length ? Math.round((count / ids.length) * 100) : 0;
  return (
    <div className="flex items-center gap-3 bg-muted/50 px-4 py-1.5">
      <span className="kicker">Livello {level}</span>
      <div
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-border"
        role="progressbar"
        aria-label={`Livello ${level}: ${count} di ${ids.length} ${label}`}
        aria-valuenow={count}
        aria-valuemin={0}
        aria-valuemax={ids.length}
      >
        <div className="h-full rounded-full bg-success transition-[width]" style={{ width: `${percent}%` }} />
      </div>
      <span className="text-xs tabular-nums text-muted-foreground">
        {count}/{ids.length}
      </span>
    </div>
  );
}

import { useState, type ReactNode } from "react";
import { SpeakButton } from "@/components/lang/bits";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/browser/className";
import { useLang } from "@/languages/useLang";
import { useProgress } from "@/store/progress";
import type { Level, LevelData } from "@/types/content";

/** Projection and placeholder for useLevelData, at module level so their identity is stable. */
export const wholeCurriculum = (data: LevelData): LevelData => data;
export const EMPTY: LevelData = { vocab: [], grammar: [], scenes: [] };

/** First level with grammar or situations still to complete, the last one when all are done. */
export function useCurrentLevel(data: LevelData): Level {
  const pack = useLang();
  const done = useProgress((s) => s.done);
  const open = pack.levels.find((l) => [...data.grammar, ...data.scenes].some((u) => u.level === l && !done[u.id]));
  return open ?? pack.levels[pack.levels.length - 1];
}

/** A row of exclusive options as buttons. */
export function Options<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: Array<{ id: T; label: ReactNode }>; onChange: (id: T) => void }) {
  return (
    <div className="space-y-1.5">
      <div className="text-sm font-medium">{label}</div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
        {options.map((o) => (
          <Button key={o.id} size="sm" variant={value === o.id ? "default" : "outline"} aria-pressed={value === o.id} onClick={() => onChange(o.id)}>
            {o.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

/** Frame of a running session: position, running score, way out. */
export function SessionFrame({ position, total, right, asked, onExit, children }: { position: number; total?: number; right: number; asked: number; onExit: () => void; children: ReactNode }) {
  return (
    <Card>
      <CardContent className="space-y-5 p-5">
        <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span className="tabular-nums" role="status">
            {total ? `${position} di ${total}` : `Domanda ${position}`}
            {asked > 0 ? ` · ${right} giuste su ${asked}` : ""}
          </span>
          <Button size="sm" variant="ghost" onClick={onExit}>
            Termina
          </Button>
        </div>
        {total ? (
          <div className="h-1.5 overflow-hidden rounded-full bg-border" aria-hidden>
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${Math.min(100, ((position - 1) / total) * 100)}%` }} />
          </div>
        ) : null}
        {children}
      </CardContent>
    </Card>
  );
}

/** Text of the language studied with its play button and translation. */
export function Model({ text, it, className }: { text: string; it?: string; className?: string }) {
  const { code } = useLang();
  return (
    <div className={cn("rounded-md bg-muted/50 px-3 py-2", className)}>
      <div className="flex items-center gap-1.5 text-lg font-medium" lang={code}>
        {text}
        <SpeakButton text={text} />
      </div>
      {it ? <div className="text-sm text-muted-foreground">{it}</div> : null}
    </div>
  );
}

/** Count right and asked in a session. */
export function useScore() {
  const [score, setScore] = useState({ right: 0, asked: 0 });
  return {
    ...score,
    count: (isRight: boolean) => setScore((s) => ({ right: s.right + (isRight ? 1 : 0), asked: s.asked + 1 })),
    clear: () => setScore({ right: 0, asked: 0 }),
  };
}

import type { ReactNode } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/browser/className";
import type { PracticeDirection } from "./practiceCard";

/** Group of cards toggled together. */
interface SetupGroup {
  id: string;
  label: string;
  /** Ids of the group's cards. */
  ids: string[];
}

/**
 * Card selection shared by the practice screens: whole groups toggle at
 * once, `children` lists single cards, and the direction picks which side
 * is shown first.
 */
export function PracticeSetup({
  groups,
  selected,
  onSelectedChange,
  direction,
  onDirectionChange,
  directionLabels,
  onStart,
  children,
}: {
  groups: SetupGroup[];
  selected: Set<string>;
  onSelectedChange: (next: Set<string>) => void;
  direction: PracticeDirection;
  onDirectionChange: (direction: PracticeDirection) => void;
  directionLabels: Record<PracticeDirection, string>;
  onStart: () => void;
  children: ReactNode;
}) {
  function toggleGroup(group: SetupGroup) {
    const next = new Set(selected);
    const isAllSelected = group.ids.every((id) => next.has(id));
    for (const id of group.ids) {
      if (isAllSelected) next.delete(id);
      else next.add(id);
    }
    onSelectedChange(next);
  }

  return (
    <Card>
      <CardContent className="p-5 space-y-5">
        <section className="space-y-2">
          <h2 className="kicker">Gruppi</h2>
          <div className="flex flex-wrap gap-2">
            {groups.map((group) => {
              const count = group.ids.filter((id) => selected.has(id)).length;
              const isFull = count === group.ids.length && count > 0;
              return (
                <Button
                  key={group.id}
                  size="sm"
                  variant={isFull ? "default" : "outline"}
                  aria-pressed={isFull}
                  onClick={() => toggleGroup(group)}
                >
                  {group.label}
                  <span className={cn("ml-1.5 tabular-nums text-xs", isFull ? "opacity-80" : "text-muted-foreground")}>
                    {count}/{group.ids.length}
                  </span>
                </Button>
              );
            })}
            <Button size="sm" variant="ghost" onClick={() => onSelectedChange(new Set())} disabled={selected.size === 0}>
              Azzera
            </Button>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="kicker">Carte</h2>
          {children}
        </section>

        <section className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <div className="flex gap-2" role="group" aria-label="Lato mostrato per primo">
            {(["de-it", "it-de"] as const).map((side) => (
              <Button
                key={side}
                size="sm"
                variant={direction === side ? "default" : "outline"}
                aria-pressed={direction === side}
                onClick={() => onDirectionChange(side)}
              >
                {directionLabels[side]}
              </Button>
            ))}
          </div>
          <Button onClick={onStart} disabled={selected.size === 0}>
            <Play className="h-4 w-4 mr-1.5" /> Inizia con {selected.size} {selected.size === 1 ? "carta" : "carte"}
          </Button>
        </section>
      </CardContent>
    </Card>
  );
}

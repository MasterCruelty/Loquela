import { useLang } from "@/languages/useLang";
import { useMemo } from "react";
import { CheckCircle2, Circle, Languages } from "lucide-react";
import { LevelProgress } from "@/components/page/LevelProgress";
import { useProgress } from "@/store/progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/page/EmptyState";
import { LevelFilter } from "@/components/page/LevelFilter";
import { PageHeader } from "@/components/page/PageHeader";
import { SearchBox } from "@/components/page/SearchBox";
import { cn } from "@/lib/browser/className";
import { WIDE_LAYOUT, useMediaQuery } from "@/lib/browser/useMediaQuery";
import { useLinkedSelection } from "@/lib/deepLink";
import { levelsLabel, useLevelData, useLevelQuery } from "@/lib/levels";
import { filterItems, searchEntry, type SearchEntry } from "@/lib/search";
import { type GrammarPoint, type LevelData } from "@/types/content";
import { GrammarDetails } from "./GrammarDetails";

/** Grammar point with its search fields. */
interface SearchablePoint {
  point: GrammarPoint;
  search: SearchEntry;
}

/** Return the searchable grammar points of the loaded levels. */
function selectPoints(data: LevelData): SearchablePoint[] {
  return data.grammar.map((point) => ({
    point,
    search: searchEntry(point.structure, [
      point.title_it,
      point.explanation_it,
      ...(point.tags ?? []),
      ...point.examples.flatMap((e) => [e.de, e.it]),
    ]),
  }));
}

/**
 * Grammar course: a list of points beside a docked panel with explanation, examples and exercises.
 * On narrow screens the details open under the selected point.
 */
export function GrammarPage() {
  const { code: langCode, levels: packLevels } = useLang();
  const { levels, setLevels, toggle, allLevels, query, setQuery, initialQuery, linkKey } = useLevelQuery();
  const { data: items, isLoading } = useLevelData(levels, selectPoints, []);
  const filtered = useMemo(() => filterItems(items, query).map((item) => item.point), [items, query]);
  const [selected, select] = useLinkedSelection(
    filtered,
    (point) => point.id,
    (point) => point.structure === initialQuery || point.title_it === initialQuery,
    linkKey,
  );
  const showsLevel = levels.length !== 1;
  const isWide = useMediaQuery(WIDE_LAYOUT);
  const done = useProgress((s) => s.done);

  return (
    <div className="space-y-5">
      <PageHeader
        kicker="Corso"
        icon={<Languages className="h-5 w-5" />}
        title="Grammatica"
        subtitle={`Dal livello ${packLevels[0]} ${/^A/.test(packLevels[packLevels.length - 1]) ? "all'" : "al "}${packLevels[packLevels.length - 1]}: spiegazione in italiano, confronto con l'italiano, esempi da ascoltare ed esercizi con correzione immediata.`}
        actions={<LevelFilter levels={allLevels} value={levels} onChange={setLevels} toggle={toggle} label="Livelli QCER" />}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBox className="flex-1" placeholder="Cerca un argomento, una struttura o un esempio…" value={query} onChange={setQuery} />
        <span className="shrink-0 text-sm text-muted-foreground" role="status">
          {isLoading ? "Caricamento…" : `${filtered.length} di ${items.length} argomenti`}
        </span>
      </div>

      {!isLoading && items.length === 0 ? (
        <EmptyState title={`Nessun contenuto per ${levelsLabel(levels)}`} message="I file dei contenuti non sono stati caricati. Ricarica la pagina." />
      ) : null}
      {items.length > 0 && filtered.length === 0 ? (
        <EmptyState title="Nessun risultato" message="Prova a cambiare la ricerca o a selezionare altri livelli." />
      ) : null}

      {filtered.length > 0 ? (
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <Card className="overflow-hidden">
            <ul className="divide-y">
              {filtered.map((point, index) => {
                const isActive = selected?.id === point.id;
                const levelStart = index === 0 || filtered[index - 1].level !== point.level;
                return (
                  <li key={point.id}>
                    {levelStart ? (
                      <LevelProgress
                        level={point.level}
                        ids={items.filter((it) => it.point.level === point.level).map((it) => it.point.id)}
                        done={done}
                      />
                    ) : null}
                    <button
                      type="button"
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => select(point.id)}
                      className={cn(
                        "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                        isActive ? "bg-primary/10 shadow-[inset_3px_0_0_0_hsl(var(--primary))]" : "hover:bg-muted/60",
                      )}
                    >
                      {done[point.id] ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label="Completato" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40" aria-label="Da fare" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="font-medium leading-snug">{point.title_it}</div>
                        <div className="truncate text-sm text-muted-foreground" lang={langCode}>
                          {point.structure}
                        </div>
                      </div>
                      {showsLevel ? <Badge tone="muted">{point.level}</Badge> : null}
                    </button>
                    {isActive && !isWide ? (
                      <div className="border-t bg-card px-4 py-4">
                        <GrammarDetails point={point} />
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </Card>

          {selected && isWide ? (
            <Card className="sticky top-4 max-h-[calc(100dvh-6rem)] overflow-y-auto">
              <CardContent className="p-6">
                <GrammarDetails point={selected} />
              </CardContent>
            </Card>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

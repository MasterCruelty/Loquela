import { useLang } from "@/languages/useLang";
import { useMemo } from "react";
import { CheckCircle2, Circle, MessagesSquare } from "lucide-react";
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
import { type LevelData, type Scene } from "@/types/content";
import { SceneDetails } from "./SceneDetails";

/** Situation with its search fields. */
interface SearchableScene {
  scene: Scene;
  search: SearchEntry;
}

/** Return the searchable situations of the loaded levels. */
function selectScenes(data: LevelData): SearchableScene[] {
  return data.scenes.map((scene) => ({
    scene,
    search: searchEntry(scene.place, [
      scene.title_it,
      scene.intro_it,
      ...scene.words,
      ...scene.dialogue.flatMap((l) => [l.de, l.it]),
      ...scene.phrases.flatMap((p) => [p.de, p.it]),
    ]),
  }));
}

/**
 * Situations: real-life dialogues (café, doctor, landlord…) with useful phrases, typical mistakes and
 * exercises, beside the list. On narrow screens the details open under the selected situation.
 */
export function ScenesPage() {
  const pack = useLang();
  const langCode = pack.code;
  const { levels, setLevels, toggle, allLevels, query, setQuery, initialQuery, linkKey } = useLevelQuery();
  const { data: items, isLoading } = useLevelData(levels, selectScenes, []);
  const filtered = useMemo(() => filterItems(items, query).map((item) => item.scene), [items, query]);
  const [selected, select] = useLinkedSelection(
    filtered,
    (scene) => scene.id,
    (scene) => scene.place === initialQuery || scene.title_it === initialQuery,
    linkKey,
  );
  const showsLevel = levels.length !== 1;
  const isWide = useMediaQuery(WIDE_LAYOUT);
  const done = useProgress((s) => s.done);

  return (
    <div className="space-y-5">
      <PageHeader
        kicker="Corso"
        icon={<MessagesSquare className="h-5 w-5" />}
        title="Situazioni"
        subtitle={`La lingua nella vita reale: ${pack.scenesBlurb}. Dialoghi da ascoltare e recitare, frasi utili, errori tipici degli italiani ed esercizi sul lessico nel suo contesto.`}
        actions={<LevelFilter levels={allLevels} value={levels} onChange={setLevels} toggle={toggle} label="Livelli QCER" />}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBox className="flex-1" placeholder="Cerca una situazione, un luogo o una frase…" value={query} onChange={setQuery} />
        <span className="shrink-0 text-sm text-muted-foreground" role="status">
          {isLoading ? "Caricamento…" : `${filtered.length} di ${items.length} situazioni`}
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
              {filtered.map((scene, index) => {
                const isActive = selected?.id === scene.id;
                const levelStart = index === 0 || filtered[index - 1].level !== scene.level;
                return (
                  <li key={scene.id}>
                    {levelStart ? (
                      <LevelProgress
                        level={scene.level}
                        ids={items.filter((it) => it.scene.level === scene.level).map((it) => it.scene.id)}
                        done={done}
                      />
                    ) : null}
                    <button
                      type="button"
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => select(scene.id)}
                      className={cn(
                        "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                        isActive ? "bg-primary/10 shadow-[inset_3px_0_0_0_hsl(var(--primary))]" : "hover:bg-muted/60",
                      )}
                    >
                      {done[scene.id] ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label="Completato" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40" aria-label="Da fare" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="font-medium leading-snug">{scene.title_it}</div>
                        <div className="truncate text-sm text-muted-foreground" lang={langCode}>
                          {scene.place}
                        </div>
                      </div>
                      {showsLevel ? <Badge tone="muted">{scene.level}</Badge> : null}
                    </button>
                    {isActive && !isWide ? (
                      <div className="border-t bg-card px-4 py-4">
                        <SceneDetails scene={scene} />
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
                <SceneDetails scene={selected} />
              </CardContent>
            </Card>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

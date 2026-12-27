import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { BookText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/page/EmptyState";
import { LevelFilter } from "@/components/page/LevelFilter";
import { ModeSwitch } from "@/components/page/ModeSwitch";
import { PageHeader } from "@/components/page/PageHeader";
import { Pagination } from "@/components/page/Pagination";
import { SearchBox } from "@/components/page/SearchBox";
import { EnglishHint, WordLabel } from "@/components/lang/bits";
import { cn } from "@/lib/browser/className";
import { WIDE_LAYOUT, useMediaQuery } from "@/lib/browser/useMediaQuery";
import { useLinkedSelection, useLinkedState } from "@/lib/deepLink";
import { formsByEntry } from "@/lib/forms";
import { packOf } from "@/languages/registry";
import { useLang } from "@/languages/useLang";
import type { LangCode } from "@/languages/types";
import { levelsLabel, useLevelData, useLevelQuery } from "@/lib/levels";
import { fold, rankItems, searchEntry, type SearchEntry } from "@/lib/search";
import { type LevelData, type PartOfSpeech, type VocabEntry } from "@/types/content";
import { VocabDetails } from "./VocabDetails";
import { VocabPractice } from "./VocabPractice";

/** Words per page of the list. */
const PAGE_SIZE = 50;

/** Part-of-speech filter chips. */
type PosFilter = "all" | "noun" | "verb" | "adj" | "other";
const POS_FILTERS: Array<{ id: PosFilter; label: string }> = [
  { id: "all", label: "Tutto" },
  { id: "noun", label: "Nomi" },
  { id: "verb", label: "Verbi" },
  { id: "adj", label: "Aggettivi" },
  { id: "other", label: "Altro" },
];

/** Return true when `pos` passes the filter. */
function posMatches(pos: PartOfSpeech, filter: PosFilter): boolean {
  if (filter === "all") return true;
  if (filter === "other") return pos !== "noun" && pos !== "verb" && pos !== "adj";
  return pos === filter;
}

/** Word with its search fields. */
interface SearchableWord {
  entry: VocabEntry;
  search: SearchEntry;
}

/** Searchable words of the loaded levels. Inflected forms are searchable too (ging → gehen). */
function selectWords(data: LevelData, lang: LangCode): SearchableWord[] {
  const forms = formsByEntry(data.vocab, packOf(lang));
  return data.vocab.map((entry) => ({
    entry,
    search: searchEntry(entry.word, [...entry.meanings_it, entry.en, entry.plural, entry.topic, ...(forms.get(entry) ?? [])]),
  }));
}

/** Vocabulary: a paged word list beside a docked details panel, or flashcard practice. */
export function VocabPage() {
  const pack = useLang();
  const { levels, setLevels, toggle, allLevels, query, setQuery, initialQuery, linkKey } = useLevelQuery();
  const { data: items, isLoading } = useLevelData(levels, selectWords, []);
  const [mode, setMode] = useLinkedState<"list" | "practice">("list", linkKey);
  const [pos, setPos] = useState<PosFilter>("all");
  const [page, setPage] = useState(1);
  const deferredQuery = useDeferredValue(query);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => setPage(1), [levels, deferredQuery, pos]);

  const filtered = useMemo(
    () => rankItems(items.filter((item) => posMatches(item.entry.pos, pos)), deferredQuery).map((item) => item.entry),
    [items, deferredQuery, pos],
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const paged = useMemo(() => filtered.slice(pageStart, pageStart + PAGE_SIZE), [filtered, pageStart]);
  const [selected, select] = useLinkedSelection(paged, (e) => e.id, (e) => fold(e.word) === fold(initialQuery), linkKey);
  const isWide = useMediaQuery(WIDE_LAYOUT);
  const showsLevel = levels.length !== 1;

  return (
    <div className="space-y-5">
      <PageHeader
        kicker="Corso"
        icon={<BookText className="h-5 w-5" />}
        title="Lessico"
        subtitle={`Parole per livello con genere, plurale, significato, forme ed esempi. La ricerca riconosce anche le forme flesse: prova ${pack.searchExamples}.`}
        actions={
          <div className="flex flex-wrap gap-2">
            <ModeSwitch
              groupLabel="Vista"
              value={mode}
              onChange={setMode}
              options={[
                { id: "list", label: "Elenco" },
                { id: "practice", label: "Flashcard" },
              ]}
            />
            <LevelFilter levels={allLevels} value={levels} onChange={setLevels} toggle={toggle} label="Livelli QCER" />
          </div>
        }
      />

      {mode === "practice" ? (
        <VocabPractice entries={items.map((item) => item.entry)} isLoading={isLoading} />
      ) : (
        <>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <SearchBox className="flex-1" placeholder={`Cerca in ${pack.name.toLowerCase()} o in italiano…`} value={query} onChange={setQuery} />
            <ModeSwitch groupLabel="Categoria" value={pos} onChange={setPos} options={POS_FILTERS} isWrapping />
          </div>
          <div className="text-sm text-muted-foreground" role="status">
            {isLoading
              ? "Caricamento…"
              : filtered.length === 0
                ? `0 di ${items.length} parole`
                : `${pageStart + 1}–${Math.min(pageStart + PAGE_SIZE, filtered.length)} di ${filtered.length} parole`}
          </div>

          {!isLoading && items.length === 0 ? (
            <EmptyState title={`Nessuna parola per ${levelsLabel(levels)}`} message="I file dei contenuti non sono stati caricati. Ricarica la pagina." />
          ) : null}
          {items.length > 0 && filtered.length === 0 ? (
            <EmptyState title="Nessun risultato" message="Prova un'altra parola, togli il filtro o seleziona altri livelli." />
          ) : null}

          {paged.length > 0 ? (
            <div className="grid items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <div ref={listRef} className="scroll-mt-4 space-y-4">
                <Card className="overflow-hidden">
                  <ul className="divide-y">
                    {paged.map((entry) => {
                      const isActive = selected?.id === entry.id;
                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            aria-current={isActive ? "true" : undefined}
                            onClick={() => select(entry.id)}
                            className={cn(
                              "flex w-full items-baseline gap-3 px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                              isActive ? "bg-primary/10 shadow-[inset_3px_0_0_0_hsl(var(--primary))]" : "hover:bg-muted/60",
                            )}
                          >
                            <span className="w-40 shrink-0 font-semibold leading-tight">
                              <WordLabel entry={entry} />
                            </span>
                            <span className="line-clamp-2 min-w-0 flex-1 text-sm">
                              {entry.meanings_it.slice(0, 2).join("; ")}
                              <EnglishHint en={entry.en} className="text-xs" />
                            </span>
                            {showsLevel ? <Badge tone="muted">{entry.level}</Badge> : null}
                          </button>
                          {isActive && !isWide ? (
                            <div className="border-t bg-card px-4 py-4">
                              <VocabDetails entry={entry} />
                            </div>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </Card>
                <Pagination
                  page={currentPage}
                  totalPages={totalPages}
                  onChange={(next) => {
                    setPage(next);
                    listRef.current?.scrollIntoView?.({ block: "start" });
                  }}
                />
              </div>
              {selected && isWide ? (
                <Card className="sticky top-4 max-h-[calc(100dvh-6rem)] overflow-y-auto">
                  <CardContent className="p-6">
                    <VocabDetails entry={selected} />
                  </CardContent>
                </Card>
              ) : null}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

import { useLang } from "@/languages/useLang";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookText, Languages, AudioLines, Search, X, type LucideIcon } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useListboxNavigation } from "@/components/useListboxNavigation";
import { SpeakButton, genderClass } from "@/components/lang/bits";
import { cn } from "@/lib/browser/className";
import { useCurriculum } from "@/lib/levels";
import { buildDictionaryIndex, searchDictionary, type DictKind, type DictResult } from "./dictionaryIndex";
import { packOf } from "@/languages/registry";
import type { LangCode } from "@/languages/types";
import type { LevelData } from "@/types/content";

/** Build the dictionary of a language (module level: a stable identity for useCurriculum). */
const buildFor = (data: LevelData, lang: LangCode) => buildDictionaryIndex(data, packOf(lang));

/** Icon per row kind. */
const KIND_ICON: Record<DictKind, LucideIcon> = { word: BookText, grammar: Languages, sound: AudioLines };

/** Filter chips. */
const KINDS: Array<{ id: "all" | DictKind; label: string }> = [
  { id: "all", label: "Tutto" },
  { id: "word", label: "Parole" },
  { id: "grammar", label: "Grammatica" },
  { id: "sound", label: "Pronuncia" },
];

/**
 * Dictionary in a dialog (Ctrl+Shift+K): searches German words (also inflected forms), Italian
 * meanings, grammar points and sounds. Enter opens the row's page.
 */
export function DictionaryPanel({ open, onOpenChange, initialQuery }: { open: boolean; onOpenChange: (open: boolean) => void; initialQuery?: string }) {
  const pack = useLang();
  const langCode = pack.code;
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | DictKind>("all");
  const [active, setActive] = useState(0);
  const index = useCurriculum(open, buildFor);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setActive(0);
    if (initialQuery !== undefined) setQuery(initialQuery);
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, [open, initialQuery]);

  useEffect(() => setActive(0), [query, kind]);

  const { results, total } = useMemo(() => (index ? searchDictionary(index, query, kind) : { results: [], total: 0 }), [index, query, kind]);

  function openResult(result: DictResult) {
    navigate(result.entry.route);
    onOpenChange(false);
  }

  const onKeyDown = useListboxNavigation({
    items: results,
    activeIndex: active,
    setActiveIndex: setActive,
    onPick: openResult,
    listRef,
    indexAttribute: "data-dict-idx",
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[min(640px,85dvh)] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl" hideClose>
        <DialogTitle className="sr-only">Dizionario</DialogTitle>
        <div className="flex items-center gap-2 border-b px-3 py-2">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-label="Cerca nel dizionario"
            aria-expanded={results.length > 0}
            aria-controls="dict-results"
            aria-autocomplete="list"
            aria-activedescendant={results[active] ? `dict-option-${active}` : undefined}
            placeholder={`Cerca in ${pack.name.toLowerCase()} (anche forme flesse: ${pack.searchExamples.replace(/[«»]/g, "").replace(" o ", ", ")}) o in italiano…`}
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            lang={langCode}
            spellCheck={false}
            autoCapitalize="off"
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} className="text-muted-foreground hover:text-foreground" aria-label="Cancella">
              <X className="h-4 w-4" />
            </button>
          ) : null}
          <kbd className="hidden rounded border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">Esc</kbd>
        </div>
        <div className="flex flex-wrap gap-1 border-b px-3 py-1.5" role="group" aria-label="Tipo">
          {KINDS.map((k) => (
            <button
              key={k.id}
              type="button"
              aria-pressed={kind === k.id}
              onClick={() => setKind(k.id)}
              className={cn("rounded px-2 py-0.5 text-xs", kind === k.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}
            >
              {k.label}
            </button>
          ))}
        </div>

        <div ref={listRef} className="min-h-0 flex-1 overflow-auto">
          {index === null ? (
            <div className="p-6 text-center text-sm text-muted-foreground">Caricamento del vocabolario…</div>
          ) : results.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground">
              {query.trim() ? `Nessun risultato per «${query.trim()}».` : "Scrivi per cercare tra parole, argomenti di grammatica e suoni di tutti i livelli."}
            </div>
          ) : (
            <div id="dict-results" role="listbox" aria-label="Risultati">
              {results.map((result, i) => {
                const { entry } = result;
                const Icon = KIND_ICON[entry.kind];
                return (
                  <div
                    key={entry.id}
                    id={`dict-option-${i}`}
                    role="option"
                    aria-selected={active === i}
                    data-dict-idx={i}
                    onMouseMove={() => setActive(i)}
                    onClick={() => openResult(result)}
                    className={cn("flex cursor-pointer items-start gap-3 px-3 py-2 text-sm", active === i ? "bg-primary/10" : "hover:bg-accent")}
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <div className={cn("font-medium", entry.entry?.gender && genderClass(entry.entry.gender))} lang={entry.kind === "grammar" ? undefined : "de"}>
                        {entry.label}
                        {result.viaForm ? <span className="ml-2 text-xs font-normal text-muted-foreground">← «{result.viaForm}»</span> : null}
                      </div>
                      <div className="line-clamp-2 text-xs text-muted-foreground" lang={entry.kind === "grammar" ? "de" : undefined}>
                        {entry.gloss}
                        {entry.en ? <span className="en-hint italic"> · en: {entry.en}</span> : null}
                      </div>
                    </div>
                    {entry.level ? <span className="rounded border px-1.5 py-0.5 text-[10px] text-muted-foreground">{entry.level}</span> : null}
                    {entry.audio ? <SpeakButton text={entry.audio} /> : null}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-4 border-t px-3 py-2 text-[11px] text-muted-foreground">
          <span>↑ ↓ per scorrere · Invio per aprire</span>
          <span>{index ? `${total} risultat${total === 1 ? "o" : "i"}` : ""}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BookText, Compass, Languages, MessagesSquare, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useListboxNavigation } from "@/components/useListboxNavigation";
import { navGroups } from "@/components/shell/NavList";
import { fullName, LANGUAGES, packOf } from "@/languages/registry";
import { useLang } from "@/languages/useLang";
import type { LangCode, LanguagePack } from "@/languages/types";
import { cn } from "@/lib/browser/className";
import { contentRoute, useCurriculum } from "@/lib/levels";
import { isMac, shortcutLetter } from "@/lib/browser/platform";
import { queryForms, score, searchEntry, type SearchEntry } from "@/lib/search";
import type { Level, LevelData } from "@/types/content";

/** One row of the palette. */
interface Command {
  id: string;
  kind: "nav" | "word" | "grammar" | "scene";
  label: string;
  hint?: string;
  level?: Level;
  to: string;
  search: SearchEntry;
}

/** Page rows of a language and one row per other language, listed before anything is typed. */
function navCommands(pack: LanguagePack): Command[] {
  const pages = navGroups(pack)
    .flatMap((g) => g.entries)
    .map<Command>((e) => ({ id: `nav:${e.to}`, kind: "nav", label: e.label, hint: e.to, to: e.to, search: searchEntry(e.label, []) }));
  const languages = LANGUAGES.filter((l) => l.code !== pack.code).map<Command>((l) => ({
    id: `lang:${l.code}`,
    kind: "nav",
    label: `Studia ${fullName(l).charAt(0).toLowerCase()}${fullName(l).slice(1)}`,
    hint: l.endonym,
    to: `/${l.code}/percorso`,
    search: searchEntry(fullName(l), [l.name, l.endonym, "lingua"]),
  }));
  return [...pages, ...languages];
}

/** Content rows: every word, grammar point and situation of a language. */
function buildCommands(data: LevelData, lang: LangCode): Command[] {
  const pack = packOf(lang);
  return [
    ...data.grammar.map<Command>((g) => ({
      id: g.id,
      kind: "grammar",
      label: g.title_it,
      hint: g.structure,
      level: g.level,
      to: contentRoute(lang, "grammatica", g.level, g.structure),
      search: searchEntry(g.title_it, [g.structure, ...(g.tags ?? [])]),
    })),
    ...data.scenes.map<Command>((s) => ({
      id: s.id,
      kind: "scene",
      label: s.title_it,
      hint: s.place,
      level: s.level,
      to: contentRoute(lang, "situazioni", s.level, s.title_it),
      search: searchEntry(s.title_it, [s.place, ...s.words]),
    })),
    ...data.vocab.map<Command>((v) => ({
      id: v.id,
      kind: "word",
      label: pack.label(v),
      hint: v.meanings_it.slice(0, 2).join("; "),
      level: v.level,
      to: contentRoute(lang, "lessico", v.level, v.word),
      search: searchEntry(v.word, v.meanings_it),
    })),
  ];
}

const ICONS = { nav: Compass, word: BookText, grammar: Languages, scene: MessagesSquare };

/** Keyboard launcher (Ctrl+K): jump to a page, a word or a grammar point. */
export function CommandPalette() {
  const pack = useLang();
  const NAV_COMMANDS = useMemo(() => navCommands(pack), [pack]);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const here = location.pathname + location.search;
  const go = useCallback((to: string) => navigate(to, { replace: to === here }), [navigate, here]);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const content = useCurriculum(open, buildCommands);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const modifier = isMac() ? event.metaKey : event.ctrlKey;
      if (modifier && !event.shiftKey && shortcutLetter(event) === "k") {
        event.preventDefault();
        setOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const results = useMemo(() => {
    const forms = queryForms(query);
    if (forms.length === 0) return NAV_COMMANDS;
    return [...NAV_COMMANDS, ...(content ?? [])]
      .map((c) => ({ c, s: score(c.search, forms) + (c.kind === "nav" ? 1 : 0) }))
      .filter((r) => r.s > 1 || (r.s > 0 && r.c.kind !== "nav"))
      .sort((a, b) => b.s - a.s)
      .slice(0, 40)
      .map((r) => r.c);
  }, [query, content, NAV_COMMANDS]);

  function pick(command: Command) {
    go(command.to);
    setOpen(false);
  }

  const onKeyDown = useListboxNavigation({ items: results, activeIndex: active, setActiveIndex: setActive, onPick: pick, listRef, indexAttribute: "data-idx" });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-xl" hideClose>
        <DialogTitle className="sr-only">Vai a…</DialogTitle>
        <div className="flex items-center gap-2 border-b px-3 py-2">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-label="Vai a una pagina o cerca"
            aria-expanded={results.length > 0}
            aria-controls="palette-results"
            aria-activedescendant={results[active] ? `palette-option-${active}` : undefined}
            placeholder="Vai a una pagina, una parola, un argomento…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden rounded border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">Esc</kbd>
        </div>
        <div ref={listRef} id="palette-results" role="listbox" aria-label="Risultati" className="max-h-[60vh] overflow-auto">
          {results.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground">Nessun risultato.</div>
          ) : (
            results.map((command, i) => {
              const Icon = ICONS[command.kind];
              return (
                <button
                  key={command.id}
                  type="button"
                  id={`palette-option-${i}`}
                  role="option"
                  aria-selected={active === i}
                  data-idx={i}
                  onMouseMove={() => setActive(i)}
                  onClick={() => pick(command)}
                  className={cn("flex w-full items-center gap-3 px-3 py-2 text-left text-sm", active === i ? "bg-primary/10" : "hover:bg-accent")}
                >
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate">{command.label}</div>
                    {command.hint ? <div className="truncate text-xs text-muted-foreground">{command.hint}</div> : null}
                  </div>
                  {command.level ? <span className="rounded border px-1.5 py-0.5 text-[10px] text-muted-foreground">{command.level}</span> : null}
                </button>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

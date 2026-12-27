import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Check, ChevronDown, Languages } from "lucide-react";
import { cn } from "@/lib/browser/className";
import { fullName, languageGroups, packOf } from "@/languages/registry";
import { useLang } from "@/languages/useLang";
import type { LanguagePack } from "@/languages/types";

/**
 * Language selector: switches the whole app (pages, dictionary, voice, progress) to another language,
 * staying on the same page (/de/lessico → /es/lessico).
 */
export function LanguagePicker() {
  const pack = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isOpen) return;
    function onDown(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  function choose(code: string) {
    setIsOpen(false);
    if (code === pack.code) return;
    // Same page in the other language; the query (filters, selection) belongs to the old one.
    const page = pathname.split("/")[2] || "percorso";
    navigate(`/${code}/${page === "articoli" && !packOf(code).gender ? "percorso" : page}`);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Lingua studiata: ${fullName(pack)}. Cambia lingua`}
        className="flex items-center gap-2 rounded-md border bg-card px-2.5 py-1.5 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Languages className="h-4 w-4 shrink-0 text-primary" />
        <span>{fullName(pack)}</span>
        <span className="hidden text-xs font-normal text-muted-foreground sm:inline" lang={pack.code}>
          {pack.endonym}
        </span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
      </button>
      {isOpen ? (
        <ul role="listbox" aria-label="Lingue" className="absolute right-0 z-50 mt-1 w-72 overflow-hidden rounded-md border bg-popover p-1 shadow-lg sm:left-0 sm:right-auto">
          {languageGroups().map((group) =>
            group.packs.length === 1 ? (
              <LanguageOption key={group.name} option={group.packs[0]} title={fullName(group.packs[0])} selected={group.packs[0].code === pack.code} onChoose={choose} />
            ) : (
              <li key={group.name} role="group" aria-label={group.name} className="mt-1 border-t pt-1">
                <div className="kicker px-2.5 py-1.5">{group.name}: scegli la variante</div>
                <ul role="presentation">
                  {group.packs.map((l) => (
                    <LanguageOption key={l.code} option={l} title={fullName(l)} selected={l.code === pack.code} onChoose={choose} />
                  ))}
                </ul>
              </li>
            ),
          )}
        </ul>
      ) : null}
    </div>
  );
}

/** One course of the selector. */
function LanguageOption({ option, title, selected, onChoose }: { option: LanguagePack; title: string; selected: boolean; onChoose: (code: string) => void }) {
  const first = option.levels[0];
  const last = option.levels[option.levels.length - 1];
  return (
    <li role="presentation">
      <button
        type="button"
        role="option"
        aria-selected={selected}
        onClick={() => onChoose(option.code)}
        className={cn("flex w-full items-center gap-3 rounded px-2.5 py-2 text-left text-sm hover:bg-accent", selected && "bg-primary/10")}
      >
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary font-display text-sm font-bold text-primary-foreground">{option.mark}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-medium">{title}</span>
          <span className="block text-xs text-muted-foreground">
            <span lang={option.code}>{option.endonym}</span> · {first === last ? first : `${first} → ${last}`}
          </span>
          {option.variety ? <span className="block text-xs text-muted-foreground">{option.variety.description}</span> : null}
        </span>
        {selected ? <Check className="h-4 w-4 text-primary" /> : null}
      </button>
    </li>
  );
}

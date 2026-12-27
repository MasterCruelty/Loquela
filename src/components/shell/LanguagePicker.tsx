import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Check, ChevronDown, Languages } from "lucide-react";
import { cn } from "@/lib/browser/className";
import { LANGUAGES } from "@/languages/registry";
import { useLang } from "@/languages/useLang";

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
    navigate(`/${code}/${page === "articoli" && !LANGUAGES.find((l) => l.code === code)?.gender ? "percorso" : page}`);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Lingua studiata: ${pack.name}. Cambia lingua`}
        className="flex items-center gap-2 rounded-md border bg-card px-2.5 py-1.5 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Languages className="h-4 w-4 text-primary" />
        <span>{pack.name}</span>
        <span className="hidden text-xs font-normal text-muted-foreground sm:inline" lang={pack.code}>
          {pack.endonym}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </button>
      {isOpen ? (
        <ul role="listbox" aria-label="Lingue" className="absolute left-0 z-50 mt-1 w-64 overflow-hidden rounded-md border bg-popover p-1 shadow-lg">
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === pack.code}
                onClick={() => choose(l.code)}
                className={cn("flex w-full items-center gap-3 rounded px-2.5 py-2 text-left text-sm hover:bg-accent", l.code === pack.code && "bg-primary/10")}
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary font-display text-sm font-bold text-primary-foreground">{l.mark}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{l.name}</span>
                  <span className="block text-xs text-muted-foreground" lang={l.code}>
                    {l.endonym} · {l.levels[0]} → {l.levels[l.levels.length - 1]}
                  </span>
                </span>
                {l.code === pack.code ? <Check className="h-4 w-4 text-primary" /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

import { useState, type RefObject } from "react";
import { Keyboard } from "lucide-react";
import { cn } from "@/lib/browser/className";
import { useLang } from "@/languages/useLang";

/**
 * Buttons that type the special letters of the language studied (ä ß, ñ á ¿, é ç œ) into a text
 * field, and for Cyrillic a whole on-screen keyboard that can be opened under the field.
 */
export function CharKeys({ inputRef, value, onChange, disabled }: { inputRef: RefObject<HTMLInputElement | null>; value: string; onChange: (next: string) => void; disabled?: boolean }) {
  const pack = useLang();
  const [isOpen, setIsOpen] = useState(false);
  if (disabled || (pack.keys.length === 0 && !pack.keyboard)) return null;

  function type(chars: string) {
    const input = inputRef.current;
    const start = input?.selectionStart ?? value.length;
    const end = input?.selectionEnd ?? value.length;
    const next = chars === "⌫" ? value.slice(0, Math.max(0, start - (start === end ? 1 : 0))) + value.slice(end) : value.slice(0, start) + chars + value.slice(end);
    onChange(next);
    const caret = chars === "⌫" ? Math.max(0, start === end ? start - 1 : start) : start + chars.length;
    requestAnimationFrame(() => {
      input?.focus();
      input?.setSelectionRange(caret, caret);
    });
  }

  const key = (c: string) => (
    <button
      key={c}
      type="button"
      // Keep focus (and the caret) in the text field.
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => type(c === "␣" ? " " : c)}
      className="min-w-8 rounded border bg-card px-1.5 py-0.5 text-sm hover:bg-accent"
      aria-label={c === "␣" ? "spazio" : c === "⌫" ? "cancella" : `scrivi ${c}`}
    >
      {c}
    </button>
  );

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-1" lang={pack.code}>
        {pack.keys.map(key)}
        {pack.keyboard ? (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setIsOpen((v) => !v)}
            aria-pressed={isOpen}
            className={cn("inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs", isOpen ? "bg-primary text-primary-foreground" : "hover:bg-accent")}
          >
            <Keyboard className="h-3.5 w-3.5" /> {isOpen ? "Chiudi tastiera" : "Tastiera"}
          </button>
        ) : null}
      </div>
      {isOpen && pack.keyboard ? (
        <div className="space-y-1 rounded-md border bg-muted/30 p-2" lang={pack.code}>
          {pack.keyboard.map((row, i) => (
            <div key={i} className="flex flex-wrap justify-center gap-1">
              {row.map(key)}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

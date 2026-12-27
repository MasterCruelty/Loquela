import { Fragment, type ReactNode } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/browser/className";
import { useLang } from "@/languages/useLang";
import { speak } from "@/lib/speech/tts";
import { useSettings } from "@/store/settings";
import type { Example, Gender, VocabEntry } from "@/types/content";

/** Play button for a text in the language studied; hidden while audio is off or the language has no voice. */
export function SpeakButton({ text, label, size = "icon", className }: { text: string; label?: string; size?: "icon" | "sm"; className?: string }) {
  const audio = useSettings((s) => s.audio);
  const { hasVoice } = useLang();
  if (!audio || !hasVoice) return null;
  return (
    <Button
      type="button"
      variant="ghost"
      size={size === "icon" ? "icon" : "sm"}
      className={cn(size === "icon" ? "size-8 shrink-0 text-muted-foreground hover:text-foreground" : "", className)}
      onClick={(event) => {
        event.stopPropagation();
        speak(text);
      }}
      aria-label={label ?? `Ascolta: ${text}`}
      title="Ascolta"
    >
      <Volume2 className="h-4 w-4" />
    </Button>
  );
}

/** CSS class colouring a word by gender (the colours apply only while the setting is on). */
export function genderClass(gender: Gender | undefined): string {
  return gender === "m" ? "g-m" : gender === "f" ? "g-f" : gender === "n" ? "g-n" : "";
}

/** A word as the language shows it, nouns with their article and coloured by gender: «der Tisch», «l'arbre». */
export function WordLabel({ entry, className }: { entry: VocabEntry; className?: string }) {
  const pack = useLang();
  const label = pack.label(entry);
  const article = entry.pos === "noun" && label !== entry.word && label.endsWith(entry.word) ? label.slice(0, label.length - entry.word.length) : "";
  return (
    <span className={cn(entry.pos === "noun" && genderClass(entry.gender), className)} lang={pack.code}>
      {article ? <span className="font-normal opacity-80">{article}</span> : null}
      {entry.word}
    </span>
  );
}

/** lang attribute of text in the language studied. */
export function useTargetLang(): string {
  return useLang().code;
}

/** English equivalent shown after an Italian meaning, hidden by the setting. */
export function EnglishHint({ en, className }: { en?: string; className?: string }) {
  if (!en) return null;
  return (
    <span className={cn("en-hint text-muted-foreground", className)} title="Equivalente inglese">
      <span aria-hidden> · </span>
      <span className="italic">en: {en}</span>
    </span>
  );
}

/** Render **bold** spans of a line. */
function inline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/**
 * Render an explanation: blank lines separate paragraphs, lines starting with "- " form lists, lines
 * like "| a | b |" form a table (first row as header), **bold** marks emphasis.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={blocks.length} className="overflow-x-auto rounded-md border">
          <table className="w-full text-sm">
            <thead className="bg-muted/60">
              <tr>
                {head.map((cell, c) => (
                  <th key={c} className="px-3 py-1.5 text-left font-semibold">
                    {inline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {body.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} className={cn("px-3 py-1.5 align-top", c === 0 && "font-medium")}>
                      {inline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul key={blocks.length} className="ml-5 list-disc space-y-1">
          {items.map((item, k) => (
            <li key={k}>{inline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !lines[i].trim().startsWith("|") && !lines[i].trim().startsWith("- ")) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push(<p key={blocks.length}>{inline(para.join(" "))}</p>);
  }
  return <div className={cn("space-y-3 text-[0.95rem] leading-relaxed", className)}>{blocks}</div>;
}

/** List of examples with translation and play button. */
export function ExampleList({ examples }: { examples: Example[] }) {
  const lang = useTargetLang();
  if (examples.length === 0) return null;
  return (
    <ul className="divide-y rounded-md border">
      {examples.map((example, i) => (
        <li key={`${i}:${example.de}`} className="flex items-start gap-2 p-3">
          <SpeakButton text={example.de} />
          <div className="min-w-0 flex-1 space-y-0.5 pt-1">
            <div className="text-base leading-snug" lang={lang}>
              {example.de}
            </div>
            <div className="text-sm text-muted-foreground">{example.it}</div>
            {example.en ? <div className="en-hint text-xs italic text-muted-foreground">en: {example.en}</div> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

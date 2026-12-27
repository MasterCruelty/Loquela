import { useEffect, useMemo, useRef, useState } from "react";
import { Wand2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SpeakButton } from "@/components/lang/bits";
import { CharKeys } from "@/components/lang/CharKeys";
import { useLang } from "@/languages/useLang";

/** A conjugation in the shape the reference sheet shows, whatever the language. */
export interface ConjugationView {
  /** As written: «levantarse», «se lever». */
  display: string;
  /** Spoken by the play button. */
  speak: string;
  badges: Array<{ text: string; tone?: "neutral" | "muted" | "caution" | "positive" }>;
  /** Single forms worth a box: participle, gerund, imperative… */
  facts: Array<{ label: string; value: string }>;
  tenses: Array<{ id: string; label: string; it: string; forms: string[] }>;
  persons: readonly string[];
  note?: string;
}

/** One tense as a table of persons and forms. */
function TenseTable({ label, it, forms, persons, lang }: { label: string; it: string; forms: string[]; persons: readonly string[]; lang: string }) {
  return (
    <div className="overflow-hidden rounded-md border">
      <div className="flex items-baseline justify-between gap-2 bg-muted/60 px-3 py-1.5">
        <span className="font-semibold" lang={lang}>
          {label}
        </span>
        <span className="text-right text-xs text-muted-foreground">{it}</span>
      </div>
      <table className="w-full text-sm">
        <tbody className="divide-y" lang={lang}>
          {forms.map((form, i) => (
            <tr key={i}>
              <td className="w-28 px-3 py-1 text-muted-foreground">{persons[i]}</td>
              <td className="px-3 py-1 font-medium">{form}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Conjugator of the reference sheet: type an infinitive, see every tense. The language's engine
 * produces the view; this component only lays it out.
 */
export function ConjugatorView({
  initial,
  fallback,
  knownVerbs,
  conjugate,
  placeholder,
  help,
  notFound,
}: {
  initial: string;
  fallback: string;
  knownVerbs: string[];
  conjugate: (input: string) => ConjugationView | null;
  placeholder: string;
  help: string;
  notFound: string;
}) {
  const { code } = useLang();
  const [input, setInput] = useState(initial || fallback);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (initial) setInput(initial);
  }, [initial]);
  const result = useMemo(() => conjugate(input), [input, conjugate]);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="space-y-3 p-4">
          <label htmlFor="conjugator" className="flex items-center gap-2 font-medium">
            <Wand2 className="h-4 w-4 text-primary" /> Coniugatore
          </label>
          <Input
            id="conjugator"
            ref={inputRef}
            list="known-verbs"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            lang={code}
            className="h-12 text-lg"
          />
          <CharKeys inputRef={inputRef} value={input} onChange={setInput} />
          <datalist id="known-verbs">
            {knownVerbs.map((v) => (
              <option key={v} value={v} />
            ))}
          </datalist>
          <p className="text-xs text-muted-foreground">{help}</p>
        </CardContent>
      </Card>

      {!result ? (
        <p className="text-sm text-muted-foreground">{notFound}</p>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-3xl font-semibold" lang={code}>
              {result.display}
            </span>
            <SpeakButton text={result.speak} />
            {result.badges.map((b) => (
              <Badge key={b.text} tone={b.tone ?? "neutral"}>
                {b.text}
              </Badge>
            ))}
          </div>
          {result.facts.length ? (
            <div className="grid gap-2 text-sm sm:grid-cols-3" lang={code}>
              {result.facts.map((f) => (
                <div key={f.label} className="rounded-md border px-3 py-2">
                  <div className="text-xs text-muted-foreground">{f.label}</div>
                  <div className="font-medium">{f.value}</div>
                </div>
              ))}
            </div>
          ) : null}
          {result.note ? <p className="rounded-md bg-muted/50 px-3 py-2 text-sm">{result.note}</p> : null}
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {result.tenses.map((t) => (
              <TenseTable key={t.id} label={t.label} it={t.it} forms={t.forms} persons={result.persons} lang={code} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

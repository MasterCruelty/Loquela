import { useEffect, useMemo, useState } from "react";
import { Wand2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SpeakButton } from "@/components/lang/bits";
import { conjugate, PERSONS, type Conjugation, type SixForms } from "@/languages/de/conjugate";
import { STRONG_VERBS } from "@/languages/de/strongVerbs";

/** Tenses shown, in order, with Italian labels. */
const TENSES: Array<{ key: keyof Conjugation; label: string; it: string }> = [
  { key: "praesens", label: "Präsens", it: "presente" },
  { key: "praeteritum", label: "Präteritum", it: "passato (scritto)" },
  { key: "perfekt", label: "Perfekt", it: "passato (parlato)" },
  { key: "plusquamperfekt", label: "Plusquamperfekt", it: "trapassato" },
  { key: "futur1", label: "Futur I", it: "futuro" },
  { key: "konjunktiv2", label: "Konjunktiv II", it: "condizionale / cong. imperfetto" },
  { key: "konjunktiv2Wuerde", label: "Konjunktiv II (würde)", it: "condizionale (forma con würde)" },
  { key: "konjunktiv2Past", label: "Konjunktiv II passato", it: "condizionale passato / cong. trapassato" },
  { key: "passivPraesens", label: "Passiv Präsens", it: "passivo presente" },
  { key: "passivPraeteritum", label: "Passiv Präteritum", it: "passivo passato" },
];

/** Italian label of the verb kind. */
const KIND_IT: Record<Conjugation["kind"], string> = {
  weak: "debole (regolare)",
  strong: "forte (irregolare)",
  mixed: "misto",
  modal: "modale",
  auxiliary: "ausiliare",
};

/** One tense as a six-row table. */
function TenseTable({ label, it, forms }: { label: string; it: string; forms: SixForms }) {
  return (
    <div className="overflow-hidden rounded-md border">
      <div className="flex items-baseline justify-between gap-2 bg-muted/60 px-3 py-1.5">
        <span className="font-semibold">{label}</span>
        <span className="text-xs text-muted-foreground">{it}</span>
      </div>
      <table className="w-full text-sm">
        <tbody className="divide-y" lang="de">
          {forms.map((form, i) => (
            <tr key={PERSONS[i]}>
              <td className="w-24 px-3 py-1 text-muted-foreground">{PERSONS[i]}</td>
              <td className="px-3 py-1 font-medium">{form}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Conjugates any German verb typed in the infinitive (optionally with sich): every tense, the
 * imperative, the participles and the auxiliary.
 */
export function Conjugator({ initial = "", knownVerbs }: { initial?: string; knownVerbs: string[] }) {
  const [input, setInput] = useState(initial || "anrufen");
  useEffect(() => {
    if (initial) setInput(initial);
  }, [initial]);
  const known = useMemo(() => new Set(knownVerbs.map((v) => v.replace(/^sich /, ""))), [knownVerbs]);
  const result = useMemo(() => conjugate(input, known), [input, known]);
  const isKnown = result && (known.has(result.infinitive) || STRONG_VERBS.has(result.parts.core));

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="space-y-3 p-4">
          <label htmlFor="conjugator" className="flex items-center gap-2 font-medium">
            <Wand2 className="h-4 w-4 text-primary" /> Coniugatore
          </label>
          <Input
            id="conjugator"
            list="known-verbs"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Scrivi un verbo all'infinito: gehen, sich freuen, anrufen…"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            lang="de"
            className="h-12 text-lg"
          />
          <datalist id="known-verbs">
            {knownVerbs.map((v) => (
              <option key={v} value={v} />
            ))}
          </datalist>
          <p className="text-xs text-muted-foreground">
            Funziona con qualsiasi verbo: i forti e irregolari vengono da una tabella di {STRONG_VERBS.size} verbi (con i loro composti), gli altri seguono la coniugazione debole.
          </p>
        </CardContent>
      </Card>

      {!result ? (
        <p className="text-sm text-muted-foreground">Scrivi un infinito (termina in -en o -n), per esempio «arbeiten» o «sich vorstellen».</p>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-3xl font-semibold" lang="de">{result.display}</span>
            <SpeakButton text={result.infinitive} />
            <Badge tone="neutral">{KIND_IT[result.kind]}</Badge>
            <Badge tone="muted">Perfekt con {result.aux}</Badge>
            {result.parts.separable ? <Badge tone="caution">separabile: {result.parts.separable}-</Badge> : null}
            {result.parts.inseparable ? <Badge tone="muted">prefisso inseparabile: {result.parts.inseparable}-</Badge> : null}
            {!isKnown && result.kind === "weak" ? <Badge tone="muted">coniugato come debole</Badge> : null}
          </div>
          <div className="grid gap-2 text-sm sm:grid-cols-3" lang="de">
            <div className="rounded-md border px-3 py-2">
              <div className="text-xs text-muted-foreground">Partizip II</div>
              <div className="font-medium">{result.partizip2}</div>
            </div>
            <div className="rounded-md border px-3 py-2">
              <div className="text-xs text-muted-foreground">Partizip I</div>
              <div className="font-medium">{result.partizip1}</div>
            </div>
            <div className="rounded-md border px-3 py-2">
              <div className="text-xs text-muted-foreground">Imperativ (du · ihr · Sie)</div>
              <div className="font-medium">{result.imperativ ? result.imperativ.join(" · ") : "— (i modali non hanno imperativo)"}</div>
            </div>
          </div>
          {result.note ? <p className="rounded-md bg-muted/50 px-3 py-2 text-sm">{result.note}</p> : null}
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {TENSES.map(({ key, label, it }) => {
              const forms = result[key] as SixForms | undefined;
              return forms ? <TenseTable key={key} label={label} it={it} forms={forms} /> : null;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/** Table of the irregular verbs, searchable. */
export function IrregularVerbs() {
  const [query, setQuery] = useState("");
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...STRONG_VERBS.values()].filter((v) => !q || v.infinitive.includes(q) || v.praeteritum.includes(q) || v.partizip.includes(q));
  }, [query]);
  return (
    <div className="space-y-3">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cerca un verbo o una forma (ging, gegangen)…" lang="de" />
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-3 py-1.5">Infinitiv</th>
              <th className="px-3 py-1.5">Präsens (er)</th>
              <th className="px-3 py-1.5">Präteritum</th>
              <th className="px-3 py-1.5">Perfekt</th>
              <th className="hidden px-3 py-1.5 sm:table-cell">Konj. II</th>
            </tr>
          </thead>
          <tbody className="divide-y" lang="de">
            {rows.map((v) => (
              <tr key={v.infinitive}>
                <td className="px-3 py-1 font-medium">{v.infinitive}</td>
                <td className="px-3 py-1">{v.presentEr ?? conjugate(v.infinitive)?.praesens[2]}</td>
                <td className="px-3 py-1">{v.praeteritum}</td>
                <td className="px-3 py-1">
                  {v.aux === "sein" ? "ist" : "hat"} {v.partizip}
                </td>
                <td className="hidden px-3 py-1 sm:table-cell">{v.konjunktiv2 ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

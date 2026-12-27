import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/browser/className";
import type { VocabEntry } from "@/types/content";
import { conjugate, PERSONS } from "./conjugate";
import { CASES, declinePhrase, type NounForms } from "./decline";
import { verbInput } from "./forms";

/** Declension of a noun: four cases, singular and plural, with the definite article. */
function NounTable({ entry }: { entry: VocabEntry }) {
  const noun: NounForms = { word: entry.word, gender: entry.gender!, plural: entry.plural ?? "", declension: entry.declension };
  const hasSingular = entry.gender !== "pl";
  const hasPlural = entry.gender === "pl" || !!entry.plural;
  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="w-full text-sm">
        <thead className="bg-muted/60 text-left">
          <tr>
            <th className="px-3 py-1.5 font-semibold">caso</th>
            {hasSingular ? <th className="px-3 py-1.5 font-semibold">singolare</th> : null}
            {hasPlural ? <th className="px-3 py-1.5 font-semibold">plurale</th> : null}
          </tr>
        </thead>
        <tbody className="divide-y" lang="de">
          {CASES.map((kase) => (
            <tr key={kase}>
              <td className="px-3 py-1.5 text-muted-foreground">{kase}</td>
              {hasSingular ? (
                <td className={cn("px-3 py-1.5", entry.gender === "m" && "g-m", entry.gender === "f" && "g-f", entry.gender === "n" && "g-n")}>
                  {declinePhrase(noun, "", "definite", kase, "sg")?.text}
                </td>
              ) : null}
              {hasPlural ? <td className="px-3 py-1.5">{declinePhrase(noun, "", "definite", kase, "pl")?.text}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Main forms of a verb, with a link to the full table in the Prontuario. */
function VerbSummary({ entry }: { entry: VocabEntry }) {
  const input = verbInput(entry);
  const c = conjugate(input);
  if (!c) return null;
  const rows: Array<[string, string]> = [
    ["Präsens", c.praesens.map((f, i) => `${PERSONS[i].split("/")[0]} ${f}`).filter((_, i) => i < 3).join(", ")],
    ["Präteritum", `er ${c.praeteritum[2]}`],
    ["Perfekt", `er ${c.perfekt[2]}`],
    ["Konjunktiv II", `er ${c.konjunktiv2?.[2] ?? c.konjunktiv2Wuerde[2]}`],
  ];
  if (c.imperativ) rows.push(["Imperativ", c.imperativ.join(" · ")]);
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <tbody className="divide-y" lang="de">
            {rows.map(([label, value]) => (
              <tr key={label}>
                <td className="w-32 px-3 py-1.5 text-muted-foreground">{label}</td>
                <td className="px-3 py-1.5">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <Badge tone="muted">{c.kind === "weak" ? "debole (regolare)" : c.kind === "strong" ? "forte" : c.kind === "mixed" ? "misto" : c.kind === "modal" ? "modale" : "ausiliare"}</Badge>
        <span>Perfekt con <strong>{c.aux}</strong></span>
        {c.parts.separable ? <span>· prefisso separabile «{c.parts.separable}-»</span> : null}
        <Link to={`/de/prontuario?tab=verbi&v=${encodeURIComponent(input)}`} className="ml-auto inline-flex items-center gap-1 font-medium text-primary hover:underline">
          Coniugazione completa <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      {c.note ? <p className="text-xs text-muted-foreground">{c.note}</p> : null}
    </div>
  );
}

/** German sections of a word's details: declension of nouns, main forms of verbs. */
export function GermanVocabExtras({ entry }: { entry: VocabEntry }) {
  if (entry.pos === "noun" && entry.gender) {
    return (
      <section className="space-y-1.5">
        <h2 className="kicker">Declinazione</h2>
        <NounTable entry={entry} />
      </section>
    );
  }
  if (entry.pos === "verb") {
    return (
      <section className="space-y-1.5">
        <h2 className="kicker">Forme principali</h2>
        <VerbSummary entry={entry} />
      </section>
    );
  }
  return null;
}

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { VocabEntry } from "@/types/content";
import { conjugate } from "./conjugate";

/** Main forms of a French verb, with a link to the full table. */
function VerbSummary({ entry }: { entry: VocabEntry }) {
  const m = /^(?:(se |s')(?:en )?)?(\S+)/.exec(entry.word)!;
  const head = (m[1] ? "se " : "") + m[2];
  const c = conjugate(head);
  if (!c) return null;
  const tense = (id: string) => c.tenses.find((t) => t.id === id)!.forms;
  const je = (f: string) => (f === "—" ? "il " + tense("present")[2] : /^[aeiouyhéèê]/i.test(f) ? `j'${f}` : `je ${f}`);
  const rows: Array<[string, string]> = c.tenses[0].forms[0] === "—"
    ? [["Présent", `il ${tense("present")[2]}`], ["Passé composé", `il ${tense("passeCompose")[2]}`], ["Futur", `il ${tense("futur")[2]}`]]
    : [
        ["Présent", `${je(tense("present")[0])}, nous ${tense("present")[3]}, ils ${tense("present")[5]}`],
        ["Passé composé", je(tense("passeCompose")[0])],
        ["Imparfait", je(tense("imparfait")[0])],
        ["Futur", je(tense("futur")[0])],
        ["Subjonctif", `que ${je(tense("subjonctif")[0])}`],
        ["Impératif", c.imperative.affirmative.join(" · ")],
      ];
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <tbody className="divide-y" lang="fr">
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
        <Badge tone={c.irregular ? "caution" : "muted"}>{c.irregular ? "irregolare" : "regolare"}</Badge>
        <span>
          ausiliare <strong lang="fr">{c.aux}</strong> · participe passé <strong lang="fr">{c.participle}</strong>
        </span>
        <Link to={`/fr/prontuario?tab=verbi&v=${encodeURIComponent(head)}`} className="ml-auto inline-flex items-center gap-1 font-medium text-primary hover:underline">
          Coniugazione completa <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      {c.note ? <p className="text-xs text-muted-foreground">{c.note}</p> : null}
    </div>
  );
}

/** French sections of a word's details. */
export function FrenchVocabExtras({ entry }: { entry: VocabEntry }) {
  if (entry.pos !== "verb") return null;
  return (
    <section className="space-y-1.5">
      <h2 className="kicker">Forme principali</h2>
      <VerbSummary entry={entry} />
    </section>
  );
}

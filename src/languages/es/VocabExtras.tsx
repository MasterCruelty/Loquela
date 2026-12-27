import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { VocabEntry } from "@/types/content";
import { conjugate, PERSONS } from "./conjugate";

/** Main forms of a Spanish verb, with a link to the full table. */
function VerbSummary({ entry }: { entry: VocabEntry }) {
  const head = entry.word.split(" ")[0];
  const c = conjugate(head);
  if (!c) return null;
  const tense = (id: string) => c.tenses.find((t) => t.id === id)!.forms;
  const rows: Array<[string, string]> = [
    ["Presente", tense("presente").slice(0, 3).map((f, i) => `${PERSONS[i].split("/")[0]} ${f}`).join(", ")],
    ["Indefinido", `${tense("indefinido")[0]}, ${tense("indefinido")[2]}`],
    ["Imperfecto", tense("imperfecto")[0]],
    ["Perfecto", tense("perfecto")[0]],
    ["Futuro", tense("futuro")[0]],
    ["Subjuntivo", tense("subjuntivo")[0]],
    ["Imperativo", `${c.imperative.affirmative[0]} · ${c.imperative.affirmative[1]}`],
  ];
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <tbody className="divide-y" lang="es">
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
          gerundio <strong lang="es">{c.gerund}</strong> · participio <strong lang="es">{c.participle}</strong>
        </span>
        <Link to={`/es/prontuario?tab=verbi&v=${encodeURIComponent(head)}`} className="ml-auto inline-flex items-center gap-1 font-medium text-primary hover:underline">
          Coniugazione completa <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      {c.note ? <p className="text-xs text-muted-foreground">{c.note}</p> : null}
    </div>
  );
}

/** Spanish sections of a word's details. */
export function SpanishVocabExtras({ entry }: { entry: VocabEntry }) {
  if (entry.pos !== "verb") return null;
  return (
    <section className="space-y-1.5">
      <h2 className="kicker">Forme principali</h2>
      <VerbSummary entry={entry} />
    </section>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { VocabEntry } from "@/types/content";
import { conjugateRu } from "./conjugate";

const ASPECT = { ipf: "imperfettivo", pf: "perfettivo", "ipf/pf": "imperfettivo e perfettivo" } as const;

/** Main forms of a Russian verb, with its aspect partner and a link to the full table. */
function VerbSummary({ entry }: { entry: VocabEntry }) {
  const head = entry.word.split(" ")[0];
  const c = conjugateRu(head, entry.note);
  if (!c) return null;
  const rows: Array<[string, string]> = [
    [c.aspect === "pf" ? "Futuro" : "Presente", `я ${c.present[0]}, ты ${c.present[1]}, они́ ${c.present[5]}`],
    ["Passato", c.past.join(", ")],
    ["Imperativo", c.imperative.join(" · ")],
  ];
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <tbody className="divide-y" lang="ru">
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
        {c.aspect ? <Badge tone={c.aspect === "pf" ? "caution" : "muted"}>{ASPECT[c.aspect]}</Badge> : null}
        {c.partner ? (
          <span>
            {c.aspect === "pf" ? "imperfettivo" : "perfettivo"} <strong lang="ru">{c.partner}</strong>
          </span>
        ) : null}
        <Link to={`/ru/prontuario?tab=verbi&v=${encodeURIComponent(head)}`} className="ml-auto inline-flex items-center gap-1 font-medium text-primary hover:underline">
          Coniugazione completa <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

/** Russian sections of a word's details. */
export function RussianVocabExtras({ entry }: { entry: VocabEntry }) {
  if (entry.pos !== "verb") return null;
  return (
    <section className="space-y-1.5">
      <h2 className="kicker">Forme principali</h2>
      <VerbSummary entry={entry} />
    </section>
  );
}

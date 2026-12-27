import { useLang } from "@/languages/useLang";
import { ArrowLeftRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ExampleList, RichText } from "@/components/lang/bits";
import { Exercises } from "@/components/lang/Exercises";
import type { GrammarPoint } from "@/types/content";

/** One grammar point: structure, explanation, Italian comparison, examples and exercises. */
export function GrammarDetails({ point }: { point: GrammarPoint }) {
  const { code: langCode, name } = useLang();
  const langName = name.toLowerCase();
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold leading-tight">{point.title_it}</h2>
          <Badge tone="muted">{point.level}</Badge>
        </div>
        <div className="inline-block rounded-md bg-primary/10 px-2.5 py-1 font-medium text-primary" lang={langCode}>
          {point.structure}
        </div>
      </div>

      <RichText text={point.explanation_it} />

      {point.compare ? (
        <aside className="rounded-md border border-primary/25 bg-primary/5 p-4">
          <div className="kicker mb-1.5 flex items-center gap-1.5 text-primary">
            <ArrowLeftRight className="h-3.5 w-3.5" /> Italiano e {langName}
          </div>
          <RichText text={point.compare} className="text-sm" />
        </aside>
      ) : null}

      <section className="space-y-2">
        <h2 className="kicker">Esempi</h2>
        <ExampleList examples={point.examples} />
      </section>

      <Exercises key={point.id} exercises={point.exercises} unitId={point.id} />
    </div>
  );
}

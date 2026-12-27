import { Badge } from "@/components/ui/badge";
import { EnglishHint, ExampleList, WordLabel, SpeakButton } from "@/components/lang/bits";
import { useLang } from "@/languages/useLang";
import type { LanguagePack } from "@/languages/types";
import type { PartOfSpeech, VocabEntry } from "@/types/content";

/** Italian label of each part of speech. */
export const POS_IT: Record<PartOfSpeech, string> = {
  noun: "nome",
  verb: "verbo",
  adj: "aggettivo",
  adv: "avverbio",
  prep: "preposizione",
  conj: "congiunzione",
  pron: "pronome",
  num: "numerale",
  phrase: "espressione",
  article: "articolo",
  name: "nome proprio",
  other: "altro",
};

/** Spoken form of an entry: nouns with their article. */
export function spokenForm(entry: VocabEntry, pack: LanguagePack): string {
  return pack.label(entry);
}

/** Details of one word: meanings, grammar, forms and examples. */
export function VocabDetails({ entry }: { entry: VocabEntry }) {
  const pack = useLang();
  const trainer = pack.gender;
  const rule = trainer && entry.pos === "noun" && entry.gender && entry.gender !== "pl" ? trainer.ruleFor(entry.word) : undefined;
  const plural = pack.pluralLabel(entry);
  const Extras = pack.VocabExtras;
  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-3xl font-bold leading-tight">
            <WordLabel entry={entry} />
          </div>
          {entry.pos === "noun" ? (
            <div className="mt-1 text-sm text-muted-foreground" lang={pack.code}>
              {entry.gender === "pl" ? "solo plurale" : plural ? <>Plurale: {plural}</> : "senza plurale"}
            </div>
          ) : null}
        </div>
        <SpeakButton text={spokenForm(entry, pack)} />
      </div>

      <div className="flex flex-wrap gap-1.5">
        <Badge tone="muted">{entry.level}</Badge>
        <Badge tone="neutral">{POS_IT[entry.pos]}</Badge>
        {entry.gender ? <Badge tone="neutral">{pack.genderName(entry.gender)}</Badge> : null}
        {entry.declension === "n" ? <Badge tone="caution">n-Deklination</Badge> : null}
        {entry.declension === "adj" ? <Badge tone="caution">si declina come un aggettivo</Badge> : null}
        <Badge tone="muted">{entry.topic}</Badge>
      </div>

      <section className="space-y-1.5">
        <h2 className="kicker">Significato</h2>
        <ol className="ml-5 list-decimal space-y-0.5 text-[0.95rem]">
          {entry.meanings_it.map((meaning) => (
            <li key={meaning}>{meaning}</li>
          ))}
        </ol>
        {entry.en ? <EnglishHint en={entry.en} className="text-sm" /> : null}
        {entry.note ? (
          <p className="text-sm">
            <span className="text-muted-foreground">{noteLabel(entry)}</span>
            <span className="font-medium" lang={pack.code}>{entry.note.replace(/^f\. /, "")}</span>
          </p>
        ) : null}
      </section>

      {rule ? (
        <p className="rounded-md bg-muted/50 px-3 py-2 text-sm">
          <span className="font-medium">Regola del genere «{rule.label}»</span>{" "}
          {rule.gender === entry.gender ? (
            <span className="text-muted-foreground">→ {trainer!.label(rule.gender)} ({rule.reliability}). {rule.it}</span>
          ) : (
            <span className="text-warning">: di solito {trainer!.label(rule.gender)}, ma questa parola è un'eccezione.</span>
          )}
        </p>
      ) : null}

      {Extras ? <Extras entry={entry} /> : null}

      {entry.examples.length > 0 ? (
        <section className="space-y-1.5">
          <h2 className="kicker">Esempi</h2>
          <ExampleList examples={entry.examples} />
        </section>
      ) : null}
    </div>
  );
}

/** Label of the grammar note: comparative for adjectives, case for prepositions, the feminine of a noun. */
function noteLabel(entry: VocabEntry): string {
  if (entry.pos === "noun") return /^f\. /.test(entry.note ?? "") ? "Femminile: " : "Nota: ";
  if (entry.pos === "adj" || entry.pos === "adv") return "Comparativo: ";
  if (entry.pos === "prep") return "Caso: ";
  return "Costruzione: ";
}

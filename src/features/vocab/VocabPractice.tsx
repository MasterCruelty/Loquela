import { useMemo } from "react";
import { CardChip } from "@/components/practice/CardChip";
import { PracticeSession } from "@/components/practice/PracticeSession";
import { PracticeSetup } from "@/components/practice/PracticeSetup";
import type { PracticeCard } from "@/components/practice/practiceCard";
import { EnglishHint, WordLabel } from "@/components/lang/bits";
import { usePracticeState } from "@/lib/usePracticeState";
import type { VocabEntry } from "@/types/content";
import { spokenForm } from "./VocabDetails";
import { useReview, wordKey } from "@/store/review";
import { useLang } from "@/languages/useLang";

/** Flashcards of the loaded words, grouped by level and topic. */
export function VocabPractice({ entries, isLoading }: { entries: VocabEntry[]; isLoading: boolean }) {
  const pack = useLang();
  const addToReview = useReview((s) => s.add);
  const deckIds = useMemo(() => (isLoading ? null : entries.map((e) => e.id)), [entries, isLoading]);
  // German keeps its original keys, so the selection made before the app became multilingual stays.
  const suffix = pack.code === "de" ? "" : `_${pack.code}`;
  const practice = usePracticeState(`loquela_practice_vocab${suffix}`, `loquela_practice_vocab_direction${suffix}`, [], deckIds);

  const groups = useMemo(() => {
    const map = new Map<string, { id: string; label: string; ids: string[]; entries: VocabEntry[] }>();
    for (const entry of entries) {
      const id = `${entry.level}:${entry.topic}`;
      const group = map.get(id) ?? { id, label: `${entry.level} · ${entry.topic}`, ids: [], entries: [] };
      group.ids.push(entry.id);
      group.entries.push(entry);
      map.set(id, group);
    }
    return [...map.values()];
  }, [entries]);

  if (isLoading) return <div className="text-sm text-muted-foreground">Caricamento…</div>;

  if (practice.isRunning) {
    const cards: PracticeCard[] = entries
      .filter((entry) => practice.selected.has(entry.id))
      .map((entry) => ({
        id: entry.id,
        text: spokenForm(entry, pack),
        german: (
          <span className="text-4xl font-bold">
            <WordLabel entry={entry} />
          </span>
        ),
        italian: <span className="text-2xl font-semibold">{entry.meanings_it.slice(0, 3).join("; ")}</span>,
        details: (
          <div className="space-y-2 text-sm">
            <div>
              {entry.meanings_it.join("; ")}
              <EnglishHint en={entry.en} />
            </div>
            {entry.pos === "noun" ? (
              <div className="text-muted-foreground" lang={pack.code}>
                Plurale: {pack.pluralLabel(entry) ?? "—"}
              </div>
            ) : null}
            {entry.note ? <div className="text-muted-foreground" lang={pack.code}>{entry.note}</div> : null}
            {entry.examples[0] ? (
              <div className="rounded-md bg-muted/50 px-3 py-2">
                <div lang={pack.code}>{entry.examples[0].de}</div>
                <div className="text-muted-foreground">{entry.examples[0].it}</div>
              </div>
            ) : null}
          </div>
        ),
      }));
    return <PracticeSession cards={cards} direction={practice.direction} onExit={practice.stop} onMark={(id, isKnown) => !isKnown && addToReview(wordKey(id))} />;
  }

  return (
    <PracticeSetup
      groups={groups}
      selected={practice.selected}
      onSelectedChange={practice.choose}
      direction={practice.direction}
      onDirectionChange={practice.setDirection}
      directionLabels={{ "de-it": `${pack.name} → italiano`, "it-de": `Italiano → ${pack.name.toLowerCase()}` }}
      onStart={practice.start}
    >
      <p className="text-sm text-muted-foreground">
        Scegli uno o più gruppi qui sopra, oppure apri un gruppo per scegliere le singole parole. Quelle segnate «da ripassare» entrano nel Ripasso e tornano domani. {pack.gender ? `Per allenare il genere dei nomi usa la pagina «${pack.gender.title}».` : null}
      </p>
      <div className="space-y-1">
        {groups.map((group) => (
          <details key={group.id} className="rounded-md border px-3 py-2">
            <summary className="cursor-pointer text-sm font-medium">
              {group.label}{" "}
              <span className="tabular-nums text-muted-foreground">
                ({group.ids.filter((id) => practice.selected.has(id)).length}/{group.ids.length})
              </span>
            </summary>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {group.entries.map((entry) => (
                <CardChip
                  key={entry.id}
                  isActive={practice.selected.has(entry.id)}
                  label={entry.word}
                  sub={entry.meanings_it[0]}
                  onToggle={() => practice.toggle(entry.id)}
                />
              ))}
            </div>
          </details>
        ))}
      </div>
    </PracticeSetup>
  );
}

import { useCallback, useMemo } from "react";
import { ConjugatorView, type ConjugationView } from "@/components/lang/ConjugatorView";
import type { VocabEntry } from "@/types/content";
import { conjugateRu, plain, PERSONS } from "../conjugate";

const ASPECT = { ipf: "imperfettivo", pf: "perfettivo", "ipf/pf": "imperfettivo e perfettivo" } as const;

/** Russian conjugation in the reference sheet's shape; the note of the vocabulary entry gives the irregular forms. */
function russianView(input: string, notes: Map<string, string | undefined>): ConjugationView | null {
  const key = plain(input.trim().toLowerCase());
  const c = conjugateRu(input, notes.get(key));
  if (!c) return null;
  return {
    display: c.infinitive,
    speak: c.infinitive,
    badges: [
      ...(c.aspect ? [{ text: ASPECT[c.aspect], tone: c.aspect === "pf" ? ("caution" as const) : ("neutral" as const) }] : []),
      ...(c.reflexive ? [{ text: "riflessivo (-ся)", tone: "muted" as const }] : []),
      ...(notes.has(key) ? [] : [{ text: "forme calcolate con le regole", tone: "muted" as const }]),
    ],
    facts: [
      ...(c.partner ? [{ label: c.aspect === "pf" ? "Imperfettivo" : "Perfettivo", value: c.partner }] : []),
      { label: "Imperativo (ты · вы)", value: c.imperative.join(" · ") },
      { label: "Gerundio", value: c.gerund },
    ],
    tenses: c.tenses,
    persons: PERSONS,
    note: c.aspect === "pf" ? "Perfettivo: il «presente» ha valore di futuro (напишу́ = scriverò). Non ha il futuro composto con бу́ду." : undefined,
  };
}

/** Conjugator tab: the verbs of the course with their irregular forms, any other verb with the regular patterns. */
export function RussianConjugator({ initial, knownVerbs, entries }: { initial: string; knownVerbs: string[]; entries: VocabEntry[] }) {
  const notes = useMemo(() => new Map(entries.map((e) => [plain(e.word.toLowerCase()), e.note] as const)), [entries]);
  const words = useMemo(() => new Map(entries.map((e) => [plain(e.word.toLowerCase()), e.word] as const)), [entries]);
  const view = useCallback((input: string) => russianView(words.get(plain(input.trim().toLowerCase())) ?? input, notes), [notes, words]);
  return (
    <ConjugatorView
      initial={initial}
      fallback="писа́ть"
      knownVerbs={knownVerbs}
      conjugate={view}
      placeholder="Scrivi un verbo all'infinito: чита́ть, писа́ть, занима́ться…"
      help="I verbi del corso hanno le loro forme irregolari (пишу́, пи́шешь) e il partner d'aspetto; per gli altri verbi l'app applica i modelli regolari (чита́ть → чита́ю, говори́ть → говорю́, рисова́ть → рису́ю). Gli accenti ´ sono indicati quando noti."
      notFound="Scrivi un infinito russo (termina in -ть, -ти, -чь), per esempio «работать» o «учиться»."
    />
  );
}

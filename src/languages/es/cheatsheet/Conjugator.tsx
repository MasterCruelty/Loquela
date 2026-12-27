import { useCallback } from "react";
import { ConjugatorView, type ConjugationView } from "@/components/lang/ConjugatorView";
import { conjugate, PERSONS } from "../conjugate";

/** Spanish conjugation in the reference sheet's shape. */
export function spanishView(input: string): ConjugationView | null {
  const c = conjugate(input);
  if (!c) return null;
  const imp = c.imperative;
  return {
    display: c.display,
    speak: c.display,
    badges: [
      { text: c.irregular ? "irregolare" : "regolare", tone: c.irregular ? "caution" : "positive" },
      ...(c.pronominal ? [{ text: "pronominale (riflessivo)", tone: "muted" as const }] : []),
    ],
    facts: [
      { label: "Gerundio", value: c.gerund },
      { label: "Participio", value: c.participle },
      { label: "Imperativo (tú · usted · nosotros · vosotros · ustedes)", value: imp.affirmative.join(" · ") },
      { label: "Imperativo negativo (tú · vosotros)", value: `${imp.negative[0]} · ${imp.negative[3]}` },
    ],
    tenses: c.tenses,
    persons: PERSONS,
    note: c.note,
  };
}

/** Conjugator tab: any Spanish verb, regular or irregular, also pronominal (levantarse). */
export function SpanishConjugator({ initial, knownVerbs }: { initial: string; knownVerbs: string[] }) {
  const view = useCallback(spanishView, []);
  return (
    <ConjugatorView
      initial={initial}
      fallback="tener"
      knownVerbs={knownVerbs}
      conjugate={view}
      placeholder="Scrivi un verbo all'infinito: hablar, tener, levantarse…"
      help="Funziona con qualsiasi verbo: gli irregolari (ser, ir, tener, hacer…), quelli che cambiano vocale (pensar → pienso, pedir → pido) e i loro composti (mantener, devolver) seguono le loro regole; tutti gli altri la coniugazione regolare in -ar, -er, -ir."
      notFound="Scrivi un infinito (termina in -ar, -er, -ir), per esempio «trabajar» o «acostarse»."
    />
  );
}

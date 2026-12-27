import { useCallback } from "react";
import { ConjugatorView, type ConjugationView } from "@/components/lang/ConjugatorView";
import { conjugate, PERSONS } from "../conjugate";

const GROUP = { 1: "1° gruppo (-er)", 2: "2° gruppo (-ir, -issons)", 3: "3° gruppo" } as const;

/** French conjugation in the reference sheet's shape. */
export function frenchView(input: string): ConjugationView | null {
  const c = conjugate(input);
  if (!c) return null;
  const imp = c.imperative;
  return {
    display: c.display,
    speak: c.display,
    badges: [
      { text: GROUP[c.group], tone: "muted" },
      { text: c.irregular ? "irregolare" : "regolare", tone: c.irregular ? "caution" : "positive" },
      { text: `ausiliare ${c.aux}`, tone: c.aux === "être" ? "caution" : "neutral" },
      ...(c.pronominal ? [{ text: "pronominale", tone: "muted" as const }] : []),
    ],
    facts: [
      { label: "Participe passé", value: c.participle },
      { label: "Participe présent · gérondif", value: `${c.presentParticiple} · en ${c.presentParticiple}` },
      { label: "Impératif (tu · nous · vous)", value: imp.affirmative.join(" · ") },
      { label: "Impératif négatif (tu)", value: imp.negative[0] },
    ],
    tenses: c.tenses,
    persons: PERSONS,
    note: c.note,
  };
}

/** Conjugator tab: any French verb, regular or irregular, also pronominal (se lever). */
export function FrenchConjugator({ initial, knownVerbs }: { initial: string; knownVerbs: string[] }) {
  const view = useCallback(frenchView, []);
  return (
    <ConjugatorView
      initial={initial}
      fallback="prendre"
      knownVerbs={knownVerbs}
      conjugate={view}
      placeholder="Scrivi un verbo all'infinito: parler, finir, prendre, se lever…"
      help="Funziona con qualsiasi verbo: i regolari in -er (con commençons, mangeons, lève, appelle, préfère) e in -ir del 2° gruppo (finir), gli irregolari (être, avoir, aller, faire…) e i loro composti (comprendre, devenir, permettre), i pronominali (s'appeler)."
      notFound="Scrivi un infinito (termina in -er, -ir, -re, -oir), per esempio «travailler» o «se promener»."
    />
  );
}

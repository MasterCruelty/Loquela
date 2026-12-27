// Inflected forms of the vocabulary, so a search for "ging", "Häuser" or "schönen" finds
// gehen, Haus and schön.

import type { VocabEntry } from "@/types/content";
import { conjugate, inflectedForms, splitVerb } from "./conjugate";
import type { MorphContext } from "@/languages/types";
import { CASES, pluralForm, singularForm, type NounForms } from "./decline";

/** Adjective endings an attributive adjective can take. */
const ADJ_ENDINGS = ["e", "en", "er", "es", "em"];

/** Return the reflexive-aware infinitive of a verb entry: "sich freuen" stays, notes add "sich (Dat)". */
export function verbInput(entry: VocabEntry): string {
  // Dative reflexive only when the note leads with it: "sich + Dat" (sich etwas leisten).
  if (/^sich \+ Dat/.test(entry.note ?? "") && !entry.word.startsWith("sich")) return `sich (Dat) ${entry.word}`;
  if (/^sich \+ Dat/.test(entry.note ?? "")) return entry.word.replace(/^sich /, "sich (Dat) ");
  return entry.word;
}

/** Forms the conjugator does not produce: alternatives in common use. */
const EXTRA_VERB_FORMS: Record<string, string[]> = {
  // Partizip II of werden in the passive: ist gebaut worden.
  werden: ["worden"],
  // schaffen = farcela is weak (geschafft, conjugated by default); = creare is strong.
  schaffen: ["schuf", "schufen", "geschaffen"],
  anwenden: ["angewendet", "wendete", "wendeten"],
  senden: ["sendete", "gesendet"],
};

/** Determiner endings: dieser, diese, diesen, diesem, dieses. */
const DET_ENDINGS = ["e", "en", "em", "er", "es"];

/** Words whose stem takes the determiner endings (stem → endings appended). */
const DETERMINER_STEMS: Record<string, string> = {
  ein: "ein", kein: "kein", mein: "mein", dein: "dein", sein: "sein", ihr: "ihr", Ihr: "Ihr", unser: "unser", euer: "eur",
  dieser: "dies", jeder: "jed", jener: "jen", welcher: "welch", mancher: "manch", solcher: "solch", alle: "all",
  einige: "einig", mehrere: "mehrer", beide: "beid", viele: "viel", wenige: "wenig", andere: "ander", irgendein: "irgendein",
};

/** Irregular forms of pronouns and articles: lemma → forms. */
const PRONOUN_FORMS: Record<string, string[]> = {
  der: ["den", "dem", "des", "denen", "deren", "dessen", "derer"],
  die: ["der", "den", "deren"],
  das: ["dem", "des", "dessen"],
  ich: ["mich", "mir", "meiner"],
  du: ["dich", "dir", "deiner"],
  er: ["ihn", "ihm", "seiner"],
  sie: ["ihr", "ihrer", "ihnen"],
  wir: ["uns", "unser"],
  ihr: ["euch", "euer"],
  Sie: ["Ihnen", "Ihrer"],
  man: ["einen", "einem"],
  wer: ["wen", "wem", "wessen"],
  jemand: ["jemanden", "jemandem"],
  niemand: ["niemanden", "niemandem"],
  unser: ["unsre", "unsren", "unsrem", "unsrer", "unsres"],
};

/**
 * Candidate bases of an inflected adjective, participle or ordinal (folded input): gefüllten → gefüllt,
 * dritter → dritte, höchste → höchsten (the superlative given in the adjective's note).
 */
export function stripEnding(folded: string): string[] {
  const out: string[] = [];
  for (const e of ["en", "em", "er", "es", "e"]) {
    if (folded.length - e.length < 3 || !folded.endsWith(e)) continue;
    const stem = folded.slice(0, -e.length);
    out.push(stem);
    if (stem.endsWith("st")) out.push(stem + "en");
  }
  // dritter, zweiten, hohes: a form ending in -e plus one more letter.
  if (/e[nrsm]$/.test(folded) && folded.length > 4) out.push(folded.slice(0, -1));
  return out;
}

/** Return the inflected forms of one entry (the lemma itself excluded). */
export function formsOf(entry: VocabEntry, ctx: MorphContext): string[] {
  const knownVerbs = ctx.knownVerbs as ReadonlySet<string>;
  const out = new Set<string>();
  if (entry.pos === "verb") {
    const c = conjugate(verbInput(entry), knownVerbs);
    if (c) for (const f of inflectedForms(c)) out.add(f);
    for (const f of EXTRA_VERB_FORMS[entry.word] ?? []) out.add(f);
  } else if (entry.pos === "noun" && entry.gender) {
    const noun: NounForms = { word: entry.word, gender: entry.gender, plural: entry.plural ?? "", declension: entry.declension };
    // Both genitives are in use for many nouns (des Films, des Filmes).
    if ((entry.gender === "m" || entry.gender === "n") && !entry.declension) {
      out.add(entry.word + (/(s|ß|x|z)$/.test(entry.word) ? "es" : "s"));
      if (!/(s|ß|x|z)$/.test(entry.word)) out.add(entry.word + "es");
    }
    for (const k of CASES) {
      out.add(singularForm(noun, k));
      const p = pluralForm(noun, k);
      if (p) out.add(p);
    }
  } else if (entry.pos === "adj" && /^[a-zäöüß]+$/.test(entry.word)) {
    const stem = entry.word.endsWith("el") ? entry.word.slice(0, -2) + "l" : entry.word;
    for (const e of ADJ_ENDINGS) out.add(stem + e);
    // Regular comparative and superlative, and the irregular ones given in the note.
    out.add(entry.word + "er");
    out.add(entry.word + "sten");
    for (const part of (entry.note ?? "").split(/[,;]/)) {
      const word = part.replace(/^\s*am\s+/, "").trim();
      if (/^[a-zäöüß]+$/.test(word)) out.add(word);
    }
  }
  if (entry.pos === "pron" || entry.pos === "article" || entry.pos === "other" || entry.pos === "num") {
    const stem = DETERMINER_STEMS[entry.word];
    if (stem) for (const e of DET_ENDINGS) out.add(stem + e);
    for (const f of PRONOUN_FORMS[entry.word] ?? []) out.add(f);
  }
  // Genitive of place names: Münchens, Deutschlands.
  if (entry.pos === "name" && !/[sßxz]$/.test(entry.word)) out.add(entry.word + "s");
  out.delete(entry.word);
  return [...out];
}

/** Context of formsOf: the verbs of the vocabulary, so prefixed verbs are split correctly. */
export function morphContext(vocab: VocabEntry[]): MorphContext {
  return { knownVerbs: new Set(vocab.filter((v) => v.pos === "verb").map((v) => v.word.replace(/^sich /, ""))) };
}

/** Separable prefixes of the vocabulary's verbs: «fern» in «ich sehe fern» stands alone. */
export function separablePrefixes(vocab: VocabEntry[]): string[] {
  const { knownVerbs } = morphContext(vocab) as { knownVerbs: Set<string> };
  const out = new Set<string>();
  for (const v of knownVerbs) {
    const { separable } = splitVerb(v.split(" ")[0], knownVerbs);
    if (separable) out.add(separable);
  }
  return [...out];
}

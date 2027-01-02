// Forms of Cimbrian (Sette Comuni) words for search and the coverage check. As for Luserna, a verb's
// forms come only from its note («pres. pin, pist…; pp. gabeest; imp. …»), a noun's from its plural and
// note. Adjectives get the endings the dictionary shows (guutar, guuta, guutez, guute, guuten).

import type { VocabEntry } from "@/types/content";

const WORD = /[a-zàèéìòóùäöüß']+/gi;

/** Italian labels inside a note: everything else is a form. */
const LABELS = new Set(["pres", "pp", "interr", "imp", "con", "pronome", "dat", "acc", "dim", "plurale", "o", "cond", "comp", "ger", "di", "del", "voi", "anche", "davanti", "verbo", "ar", "de"]);

/** Every form listed in a note, without its labels. */
function noteForms(note: string | undefined): string[] {
  return (note?.match(WORD) ?? []).map((w) => w.toLowerCase()).filter((w) => !LABELS.has(w));
}

/** Article as shown before a noun. */
export function articleOf(entry: VocabEntry): string | null {
  if (entry.pos !== "noun") return null;
  switch (entry.gender) {
    case "m":
      return "dar";
    case "f":
    case "pl":
      return "de";
    case "n":
      return "'z";
    default:
      return null;
  }
}

/** Context: none needed. */
export function morphContext(): Record<string, unknown> {
  return {};
}

const ADJECTIVE_ENDINGS = ["ar", "a", "ez", "z", "e", "en"];

/** Inflected forms of an entry (the lemma excluded). */
export function formsOf(entry: VocabEntry): string[] {
  const word = entry.word.toLowerCase();
  const listed = noteForms(entry.note);
  const out = new Set(listed);
  if (entry.pos === "noun" && entry.plural && entry.plural !== "-") out.add(entry.plural.toLowerCase());
  if (entry.pos === "adj") {
    // The note gives the stem used in longer words when it changes: gròaz → gròoz-, hòach → hòogh-.
    for (const stem of [word, ...listed]) for (const e of ADJECTIVE_ENDINGS) out.add(stem.replace(/e$/, "") + e);
  }
  out.delete(word);
  return [...out].filter(Boolean);
}

/** Candidate bases of a word not in the index: none (no rules are certain enough). */
export function stripEnding(): string[] {
  return [];
}

/** Elided and shortened words: d'öoba → d', öoba; z'èzzan → z', èzzan; 'z → z. */
export function splitToken(word: string): string[] | null {
  if (!/['-]/.test(word)) return null;
  return word.split(/['-]/).filter((part) => part.length > 1);
}

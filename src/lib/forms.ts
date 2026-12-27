// Inflected forms of a vocabulary, so the dictionary finds "ging", "Häuser", "hablamos" or "книгу"
// under gehen, Haus, hablar and книга. Each language pack generates the forms; this module indexes
// them under every spelling a learner may type (with or without accents, Cyrillic or Latin).

import type { LanguagePack } from "@/languages/types";
import { foldKeys } from "@/lib/search";
import type { VocabEntry } from "@/types/content";

/** Map from folded form to the entries it belongs to. */
export type FormIndex = Map<string, VocabEntry[]>;

/** Return the folded keys an entry is found under: the word, and each word of a multi-word entry. */
export function lemmaKeys(entry: VocabEntry): string[] {
  const keys = new Set<string>();
  const add = (w: string) => {
    for (const k of foldKeys(w.replace(/-$/, ""))) keys.add(k);
  };
  add(entry.word);
  for (const part of entry.word.split(/[\s/,…().!?¡¿]+/)) if (part && part !== "…") add(part);
  return [...keys];
}

/** Build the form index of a vocabulary with the pack's inflection engine. */
export function buildFormIndex(vocab: VocabEntry[], pack: LanguagePack): FormIndex {
  const ctx = pack.morphContext(vocab);
  const index: FormIndex = new Map();
  for (const entry of vocab) {
    const own = new Set(foldKeys(entry.word));
    for (const form of pack.formsOf(entry, ctx)) {
      for (const key of foldKeys(form)) {
        if (own.has(key)) continue;
        const list = index.get(key);
        if (list) {
          if (!list.includes(entry)) list.push(entry);
        } else index.set(key, [entry]);
      }
    }
  }
  return index;
}

/** Folded forms of every entry, for adding to search haystacks. */
export function formsByEntry(vocab: VocabEntry[], pack: LanguagePack): Map<VocabEntry, string[]> {
  const out = new Map<VocabEntry, string[]>();
  for (const [form, entries] of buildFormIndex(vocab, pack)) {
    for (const entry of entries) {
      const list = out.get(entry);
      if (list) list.push(form);
      else out.set(entry, [form]);
    }
  }
  return out;
}


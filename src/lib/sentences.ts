// Practice on whole sentences, drawn from the examples of the vocabulary and grammar and from the
// dialogues: rebuild the order, fill the gap, write under dictation, translate.

import type { LanguagePack, MorphContext } from "@/languages/types";
import type { LevelData, VocabEntry } from "@/types/content";
import { checkAnswer, normalizeAnswer } from "./answers";

/** A sentence to practise with; `entry` is the word it illustrates, when it comes from the vocabulary. */
export interface Sentence {
  text: string;
  it: string;
  entry?: VocabEntry;
}

/** Every distinct sentence of the content, at least three words long. */
export function sentencePool(data: LevelData): Sentence[] {
  const pool = new Map<string, Sentence>();
  const add = (text: string, it: string, entry?: VocabEntry) => {
    const words = tokens(text).length;
    // Two people talking in one example, or a gloss in brackets, make a poor sentence to rebuild.
    if (words < 3 || words > 14 || / [—–] |^[—–]|[(…]/.test(text) || pool.has(text)) return;
    pool.set(text, { text, it, ...(entry ? { entry } : {}) });
  };
  for (const v of data.vocab) for (const e of v.examples) add(e.de, e.it, v);
  for (const g of data.grammar) for (const e of g.examples) add(e.de, e.it);
  for (const s of data.scenes) for (const l of s.dialogue) add(l.de, l.it);
  return [...pool.values()];
}

/** Words of a sentence without the punctuation around them. */
export function tokens(text: string): string[] {
  return text.split(/\s+/).map((w) => w.replace(/^[«»"„“”¿¡(]+|[«»"“”.,;:!?…)]+$/g, "")).filter(Boolean);
}

const bare = (word: string) => word.toLowerCase().replace(/\u0301/g, "");

/**
 * Take the word a sentence illustrates out of it.
 * @returns the text with ___ and the word removed, or null when no form of the entry is in the sentence
 */
export function cloze(sentence: Sentence, pack: LanguagePack, ctx: MorphContext): { prompt: string; answer: string } | null {
  const { entry, text } = sentence;
  if (!entry) return null;
  const forms = new Set<string>();
  for (const f of [entry.word, ...pack.formsOf(entry, ctx)]) {
    const parts = f.split(/\s+/);
    forms.add(bare(parts[parts.length - 1]));
    forms.add(bare(parts[0]));
  }
  // Short words (reflexive pronouns, auxiliaries of compound forms) are taken only when they are the entry itself.
  const found = tokens(text)
    .filter((t) => forms.has(bare(t)) && (t.length > 3 || bare(t) === bare(entry.word)))
    .sort((a, b) => b.length - a.length)[0];
  if (!found) return null;
  const at = text.search(new RegExp(`(?<![\\p{L}\\u0301])${found.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\u0301])`, "u"));
  if (at < 0) return null;
  return { prompt: text.slice(0, at) + "___" + text.slice(at + found.length), answer: found };
}

/** One word of a comparison: typed right, missing from the answer, or extra. */
export interface DiffWord {
  word: string;
  kind: "same" | "missing" | "extra";
}

/** Compare a typed sentence with the model word by word (longest common subsequence). */
export function diffWords(given: string, model: string): DiffWord[] {
  const a = normalizeAnswer(given).split(" ").filter(Boolean);
  const b = normalizeAnswer(model).split(" ").filter(Boolean);
  const same = (x: string, y: string) => checkAnswer(x, [y]).kind !== "wrong";
  const len = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) len[i][j] = same(a[i], b[j]) ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1]);
  const out: DiffWord[] = [];
  let [i, j] = [0, 0];
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && same(a[i], b[j])) {
      out.push({ word: b[j], kind: "same" });
      i++;
      j++;
    } else if (j >= b.length || (i < a.length && len[i + 1][j] >= len[i][j + 1])) out.push({ word: a[i++], kind: "extra" });
    else out.push({ word: b[j++], kind: "missing" });
  }
  return out;
}

// Dictionary coverage: every word of the language studied that the course uses must have a dictionary
// entry. Used by coverage.test.ts, which fails the build (npm test runs in the Docker build) when a
// word in examples, dialogues, exercises or explanations is missing from content/<lang>/vocab.

import type { LevelData } from "@/types/content";
import type { LanguagePack, MorphContext } from "@/languages/types";
import { buildFormIndex, lemmaKeys } from "@/lib/forms";
import { foldKeys } from "@/lib/search";

/** A text to check: only the language studied ("de", for any language), or Italian with words of it mixed in. */
export interface CourseText {
  text: string;
  kind: "de" | "mixed";
  where: string;
}

/** Every text of the curriculum, labelled with where it comes from. */
export function courseTexts(data: LevelData): CourseText[] {
  const out: CourseText[] = [];
  const de = (text: string | undefined, where: string) => text && out.push({ text, kind: "de", where });
  const mixed = (text: string | undefined, where: string) => text && out.push({ text, kind: "mixed", where });
  for (const v of data.vocab) {
    const where = `lessico ${v.level} «${v.word}»`;
    for (const e of v.examples) de(e.de, where);
    mixed(v.note, where);
  }
  for (const g of data.grammar) {
    const where = `grammatica ${g.level} «${g.title_it}»`;
    mixed(g.structure, where);
    mixed(g.explanation_it, where);
    mixed(g.compare, where);
    for (const e of g.examples) de(e.de, where);
    for (const x of g.exercises) for (const t of exerciseTexts(x)) mixed(t, where);
  }
  for (const s of data.scenes) {
    const where = `situazione ${s.level} «${s.title_it}»`;
    for (const t of [s.place, s.register, s.intro_it, s.culture_it, ...s.goals]) mixed(t, where);
    for (const l of s.dialogue) {
      de(l.de, where);
      mixed(l.note, where);
    }
    for (const p of s.phrases) {
      de(p.de, where);
      mixed(p.note, where);
    }
    for (const p of s.pitfalls) for (const t of [p.wrong, p.right, p.why]) mixed(t, where);
    for (const x of s.exercises) for (const t of exerciseTexts(x)) mixed(t, where);
    for (const w of s.words) de(w, where);
  }
  return out;
}

function exerciseTexts(x: LevelData["grammar"][number]["exercises"][number]): string[] {
  return [x.prompt, ...x.answers, ...(x.choices ?? []), x.hint ?? "", x.explain, ...Object.values(x.why ?? {})];
}

/**
 * Split a text into word tokens: markdown emphasis removed, German "geht's" → "geht". Russian stress
 * marks stay inside the word; apostrophes and hyphens join words (l'arbre, aujourd'hui, E-Mail) and
 * the pack splits them when needed.
 */
export function tokens(text: string): string[] {
  const clean = text
    .replace(/\*\*/g, "")
    .replace(/(\p{L})['’]s\b/gu, "$1")
    .replace(/https?:\/\/\S+/g, " ");
  return (clean.match(/[\p{L}\p{M}]+(?:[-'’][\p{L}\p{M}]+)*['’]?/gu) ?? []).map((t) => t.replace(/’/g, "'"));
}



/** Lookup of covered words, tolerant of inflection the pack can undo and sentence-initial capitals. */
export class Coverage {
  private readonly known = new Set<string>();
  private readonly ctx: MorphContext;

  constructor(
    data: LevelData,
    private readonly pack: LanguagePack,
  ) {
    this.ctx = pack.morphContext(data.vocab);
    for (const v of data.vocab) for (const k of lemmaKeys(v)) this.known.add(k);
    for (const form of buildFormIndex(data.vocab, pack).keys()) this.known.add(form);
    for (const w of pack.freeParts?.(data.vocab) ?? []) for (const k of foldKeys(w)) this.known.add(k);
  }

  /** True when `word`, or each of its parts (hyphen, apostrophe, compound the pack splits), is in the dictionary. */
  covers(word: string): boolean {
    if (this.has(word)) return true;
    // Without a pack rule, split at hyphens and apostrophes and ignore one-letter pieces (g'suffa).
    const parts = this.pack.splitToken?.(word, this.ctx) ?? (/[-']/.test(word) ? word.split(/[-']/).filter((p) => p.replace(/\p{M}/gu, "").length > 1) : null);
    if (parts && parts.length > 0 && !(parts.length === 1 && parts[0] === word)) return parts.every((p) => this.has(p) || this.covers(p));
    return false;
  }

  private has(word: string): boolean {
    const keys = new Set([...foldKeys(word), ...foldKeys(word.toLowerCase())]);
    for (const key of keys) {
      if (this.known.has(key)) return true;
      for (const stem of this.pack.stripEnding(key)) if (this.known.has(stem)) return true;
    }
    return false;
  }
}

/** Letters that Italian does not use: a token with one of them is not Italian. */
const NOT_ITALIAN = /[^a-zàèéìíîòóù'-]/i;

/** Is this token of an Italian text a word of the language studied? Its script and letters decide, else the Italian word list. */
export function looksTarget(token: string, italian: ReadonlySet<string>, pack: LanguagePack): boolean {
  if (pack.script === "cyrillic") return /[а-яё]/i.test(token);
  if (NOT_ITALIAN.test(token)) return true;
  return !italian.has(token.toLowerCase());
}

/** Tokens of the curriculum that the check looks at, with the first place each appears. */
function checkedTokens(data: LevelData, pack: LanguagePack, italian: ReadonlySet<string>, allowed: Iterable<string>, extraTexts: CourseText[]): Map<string, string> {
  const allow = new Set([...allowed].flatMap((w) => foldKeys(w)));
  const isAllowed = (token: string) => foldKeys(token).some((k) => allow.has(k)) || (/[-']/.test(token) && token.split(/[-']/).every((p) => p.length < 2 || foldKeys(p).some((k) => allow.has(k))));
  const out = new Map<string, string>();
  for (const t of [...courseTexts(data), ...extraTexts]) {
    // In Italian prose an apostrophe is an Italian elision (l'articolo): its parts are separate words.
    const words = t.kind === "mixed" ? tokens(t.text).flatMap((w) => w.split("'").filter(Boolean)) : tokens(t.text);
    for (const token of words) {
      const letters = token.replace(/[\p{M}'-]/gu, "");
      if (letters.length < 2 && !/[äöüßñ]/i.test(letters)) continue;
      // In Italian prose, one- and two-letter tokens are letters and endings being discussed (ä, -en, ss).
      if (t.kind === "mixed" && letters.length <= 2) continue;
      if (t.kind === "mixed" && !looksTarget(token, italian, pack)) continue;
      if (isAllowed(token)) continue;
      if (!out.has(token)) out.set(token, t.where);
    }
  }
  return out;
}

/** Words of the curriculum without a dictionary entry: word → first place it appears. */
export function missingWords(data: LevelData, pack: LanguagePack, italian: ReadonlySet<string>, allowed: Iterable<string>, extraTexts: CourseText[] = []): Map<string, string> {
  const coverage = new Coverage(data, pack);
  const missing = new Map<string, string>();
  for (const [token, where] of checkedTokens(data, pack, italian, allowed, extraTexts)) {
    if (!coverage.covers(token)) missing.set(token, where);
  }
  return missing;
}

/** Every distinct word of the language studied in the curriculum (the same selection missingWords checks). */
export function targetTokens(data: LevelData, pack: LanguagePack, italian: ReadonlySet<string>, allowed: Iterable<string>, extraTexts: CourseText[] = []): string[] {
  return [...checkedTokens(data, pack, italian, allowed, extraTexts).keys()];
}


// Drills on forms: the conjugation and declension engines of a language produce endless questions, so
// an ending can be practised until it is automatic instead of in the four or five exercises of its lesson.

import type { Level, VocabEntry } from "@/types/content";

/** One generated question. */
export interface Drill {
  /** What to produce, in two parts: the cue («tú · hablar») and the Italian help («parlare»). */
  cue: string;
  help: string;
  /** Context with a gap, when the form needs one («mit ___»). */
  frame?: string;
  answers: string[];
}

/** A family of forms: a tense, a case. */
export interface DrillGroup {
  id: string;
  /** Name in the language: «Präteritum». */
  label: string;
  it: string;
  level: Level;
  /** Build a question on `entry`, or null when the word does not fit the group. */
  make: (entry: VocabEntry, random: () => number) => Drill | null;
}

/** Return a random element. */
export function pick<T>(list: readonly T[], random: () => number): T {
  return list[Math.floor(random() * list.length)];
}

/** Spell out optional endings: «levé(e)(s)» accepts levé, levée, levés, levées. */
export function expandOptional(form: string): string[] {
  const m = /\(([^)]*)\)/.exec(form);
  if (!m) return [form];
  const [before, after] = [form.slice(0, m.index), form.slice(m.index + m[0].length)];
  return [...expandOptional(before + after), ...expandOptional(before + m[1] + after)];
}

/** A tense as the engines describe it. */
interface TenseLike {
  id: string;
  forms: readonly string[];
}

/**
 * Groups for the tenses of a language, given how to conjugate an entry. A tense may name its persons
 * ("" for one not to ask) and limit its verbs, where a form exists on paper but nobody says it.
 */
export function tenseGroups(
  tenses: Array<{ id: string; label: string; it: string; level: Level; persons?: readonly string[]; only?: ReadonlySet<string>; except?: ReadonlySet<string> }>,
  persons: readonly string[],
  conjugate: (entry: VocabEntry) => { display: string; tenses: readonly TenseLike[] } | null,
): DrillGroup[] {
  return tenses.map((t) => ({
    id: t.id,
    label: t.label,
    it: t.it,
    level: t.level,
    make: (entry, random) => {
      if (entry.pos !== "verb" || (t.only && !t.only.has(entry.word)) || t.except?.has(entry.word)) return null;
      const c = conjugate(entry);
      const forms = c?.tenses.find((x) => x.id === t.id)?.forms;
      if (!c || !forms) return null;
      const usable = forms.map((form, i) => ({ form, who: (t.persons ?? persons)[i] })).filter((x) => x.form && x.form !== "—" && x.who);
      if (usable.length === 0) return null;
      const { form, who } = pick(usable, random);
      const answers = form.split(/\s+\/\s+/).flatMap(expandOptional);
      return { cue: `${who} · ${c.display}`, help: entry.meanings_it[0], answers: [...new Set(answers)] };
    },
  }));
}

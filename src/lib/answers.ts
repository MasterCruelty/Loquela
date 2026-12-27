import { translit } from "@/lib/search";
// Checking typed answers to the exercises. Punctuation, spacing and ellipses never matter; case
// matters only as a warning, because capitalisation (nouns, Sie) is part of what is being learnt.

/** Outcome of a check. */
export type Verdict =
  | { kind: "correct" }
  /** Right words, wrong capitals: accepted, with a note. */
  | { kind: "case"; expected: string }
  /** Right apart from spelling (ae for ä, a missing accent, Russian typed in Latin letters): accepted, with a note. */
  | { kind: "spelling"; expected: string }
  /**
   * `confused`: the word typed differs from the solution only by an accent or umlaut, but it is another
   * word or form of the language (schon / schön, hablo / habló, parle / parlé), so it is a real mistake.
   */
  | { kind: "wrong"; expected: string; confused?: string };

/** Strip punctuation and collapse spaces, keeping letters, digits and German characters. */
export function normalizeAnswer(text: string): string {
  return text
    .normalize("NFC")
    .replace(/[.,;:!?¿¡«»"'’‘()…]/g, " ")
    .replace(/\.\.\./g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Spelling-tolerant forms: lower case, ß → ss, ä → ae; without accents (e for é); Latin for Cyrillic. */
function loose(text: string): string[] {
  const t = normalizeAnswer(text).toLowerCase().replace(/\u0301/g, "").replace(/ё/g, "е").replace(/ß/g, "ss");
  const withE = t.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue");
  const plain = t.replace(/й/g, "\uE000").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\uE000/g, "й").normalize("NFC");
  return [withE, plain, translit(plain)];
}

/**
 * Latin spelling of Russian reduced to a skeleton, so the transliterations Italians use all meet:
 * šči / shchi / schi, žena / zhena, khorosho / horosho, čaj / chay, ja / ya / ia, cvet / tsvet.
 */
function russianSkeleton(latin: string): string {
  return latin
    .toLowerCase()
    .replace(/š/g, "sh").replace(/č/g, "ch").replace(/ž/g, "zh")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/shch|sch/g, "1")
    .replace(/zh/g, "2").replace(/sh/g, "3").replace(/kh/g, "h").replace(/ch/g, "4")
    .replace(/tz|ts/g, "c")
    .replace(/[jy]/g, "i")
    .replace(/'/g, "");
}

/** True when two answers match apart from spelling (special letters, accents, Cyrillic typed in Latin). */
function sameLoosely(a: string, b: string): boolean {
  const la = loose(a);
  if (loose(b).some((x) => la.includes(x))) return true;
  // Russian typed in Latin: compare the skeletons of the transliterations.
  if (!/[а-яё]/i.test(a + b)) return false;
  const latin = (x: string) => translit(normalizeAnswer(x).toLowerCase().replace(/\u0301/g, "").replace(/ё/g, "е"));
  const sa = russianSkeleton(latin(a));
  return sa !== "" && sa === russianSkeleton(latin(b));
}

/**
 * The word of `given` that matches its counterpart in `answer` apart from accents, and yet is another
 * word of the language. Keyboard substitutes (ae, oe, ue, ss) are longer than the letter they stand for
 * and never count; Cyrillic marks stress only in teaching texts, so its accents never count either.
 */
function confusedWord(given: string, answer: string, known: ReadonlySet<string>): string | undefined {
  if (/[а-яё]/i.test(given + answer)) return undefined;
  const g = given.split(" ");
  const a = normalizeAnswer(answer).split(" ");
  if (g.length !== a.length) return undefined;
  return g.find((word, i) => {
    const [x, y] = [word.toLowerCase(), a[i].toLowerCase()];
    return x !== y && x.length === y.length && known.has(x);
  });
}

/**
 * Check `given` against the accepted `answers`; the first answer is the one shown as the solution.
 * @param known every word and form of the language, lower case with its accents (see wordForms.ts);
 *   without it accents are always forgiven
 */
export function checkAnswer(given: string, answers: string[], known?: ReadonlySet<string>): Verdict {
  const g = normalizeAnswer(given);
  const expected = answers[0] ?? "";
  if (!g) return { kind: "wrong", expected };
  for (const answer of answers) {
    if (normalizeAnswer(answer) === g) return { kind: "correct" };
  }
  for (const answer of answers) {
    if (normalizeAnswer(answer).toLowerCase() === g.toLowerCase()) return { kind: "case", expected: normalizeAnswer(answer) };
  }
  let confused: string | undefined;
  for (const answer of answers) {
    if (!sameLoosely(answer, g)) continue;
    const other = known ? confusedWord(g, answer, known) : undefined;
    if (!other) return { kind: "spelling", expected: normalizeAnswer(answer) };
    confused ??= other;
  }
  return confused ? { kind: "wrong", expected, confused } : { kind: "wrong", expected };
}

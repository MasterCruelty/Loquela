// Spanish stress and written accents: where the stress falls by rule, and where an accent must be
// written when pronouns are attached to a verb (levanta + te → levántate, di + me + lo → dímelo).

const ACCENTED: Record<string, string> = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };
const PLAIN: Record<string, string> = { á: "a", é: "e", í: "i", ó: "o", ú: "u" };

/** Remove written accents (not ñ or ü). */
export function unaccent(word: string): string {
  return word.replace(/[áéíóú]/g, (c) => PLAIN[c]);
}

const STRONG = /[aeoáéóíú]/;
const VOWEL = /[aeiouáéíóúü]/;

/** Positions (start, end exclusive) of the vowel nuclei of a word, in order. */
export function nuclei(word: string): Array<[number, number]> {
  const w = word.toLowerCase();
  const out: Array<[number, number]> = [];
  let i = 0;
  while (i < w.length) {
    const c = w[i];
    // u after q, and after g before e/i, is not pronounced: part of the consonant.
    const silentU = c === "u" && i > 0 && (w[i - 1] === "q" || (w[i - 1] === "g" && /[eiéí]/.test(w[i + 1] ?? "")));
    if (!VOWEL.test(c) || silentU) {
      i++;
      continue;
    }
    let j = i + 1;
    // Join following vowels into a diphthong unless two strong vowels meet (hiatus).
    while (j < w.length && VOWEL.test(w[j])) {
      const prevStrong = STRONG.test(w[j - 1]);
      const nextStrong = STRONG.test(w[j]);
      if (prevStrong && nextStrong) break;
      j++;
    }
    out.push([i, j]);
    i = j;
  }
  return out;
}

/** Index of the stressed nucleus by the written accent or the default rule. */
export function stressIndex(word: string): number {
  const ns = nuclei(word);
  if (ns.length === 0) return -1;
  const accented = ns.findIndex(([a, b]) => /[áéíóú]/.test(word.slice(a, b)));
  if (accented >= 0) return accented;
  // Ending in a vowel, n or s: stress on the second-to-last syllable; otherwise on the last.
  if (ns.length === 1) return 0;
  return /[aeiouns]$/i.test(word) ? ns.length - 2 : ns.length - 1;
}

/** Put a written accent on the stressed vowel of nucleus `index` (the strong vowel of a diphthong). */
function accentNucleus(word: string, [a, b]: [number, number]): string {
  const part = word.slice(a, b);
  let k = part.search(/[aeo]/);
  if (k < 0) k = part.length - 1; // ui, iu: the second vowel carries the accent
  const accented = part.slice(0, k) + (ACCENTED[part[k]] ?? part[k]) + part.slice(k + 1);
  return word.slice(0, a) + accented + word.slice(b);
}

/**
 * Attach pronouns to a verb form keeping its stress: levanta + te → levántate, dar + se + lo →
 * dárselo, di + me → dime. The accent is written only when the default rule would move the stress.
 */
export function attach(form: string, clitics: string): string {
  if (!clitics) return form;
  const stressed = stressIndex(form);
  const joined = unaccent(form) + clitics;
  const ns = nuclei(joined);
  // Without the pronouns the stress was on nucleus `stressed`; it stays there.
  const defaultIndex = /[aeiouns]$/i.test(joined) ? ns.length - 2 : ns.length - 1;
  if (stressed === defaultIndex || ns.length < 2) return joined;
  return accentNucleus(joined, ns[stressed]);
}

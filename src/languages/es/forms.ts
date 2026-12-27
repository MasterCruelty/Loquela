// Inflected forms of Spanish words for the dictionary and the coverage check: verb forms, plural
// and feminine of adjectives, forms of articles and pronouns, and pronouns attached to verbs
// (dímelo → di + me + lo).

import type { MorphContext } from "@/languages/types";
import type { VocabEntry } from "@/types/content";
import { conjugate, inflectedForms } from "./conjugate";
import { unaccent } from "./stress";

/** Feminine nouns with a stressed a- that take el in the singular: el agua, las aguas. */
export const EL_FEMININE = new Set(["agua", "águila", "alma", "arma", "área", "aula", "hambre", "hacha", "hada", "ala", "ancla", "ave", "asma", "alba", "haba", "habla", "ama", "aya", "acta", "álgebra"]);

/** Article of a noun: el, la, los, las, el/la. */
export function articleOf(entry: Pick<VocabEntry, "word" | "gender">): string {
  switch (entry.gender) {
    case "m":
      return "el";
    case "f":
      return EL_FEMININE.has(entry.word.toLowerCase()) ? "el" : "la";
    case "mf":
      return "el/la";
    case "pl":
      return /a$|as$|es$/.test(entry.word) && !/os$/.test(entry.word) ? "las" : "los";
    default:
      return "";
  }
}

/** Plural article: los, las, los/las. */
export function pluralArticle(gender: VocabEntry["gender"]): string {
  return gender === "f" ? "las" : gender === "mf" ? "los/las" : "los";
}

/** Forms of determiners and pronouns that are not regular -o/-a/-os/-as. */
const FUNCTION_FORMS: Record<string, string[]> = {
  el: ["la", "los", "las", "lo"],
  un: ["una", "unos", "unas", "uno"],
  yo: ["me", "mí", "conmigo"],
  tú: ["te", "ti", "contigo"],
  él: ["lo", "le", "se", "sí", "consigo", "ella", "ello"],
  ella: ["la", "le"],
  usted: ["ustedes", "le", "lo", "la"],
  nosotros: ["nosotras", "nos"],
  vosotros: ["vosotras", "os"],
  ellos: ["ellas", "los", "las", "les", "se"],
  mi: ["mis"],
  tu: ["tus"],
  su: ["sus"],
  mío: ["mía", "míos", "mías"],
  tuyo: ["tuya", "tuyos", "tuyas"],
  suyo: ["suya", "suyos", "suyas"],
  nuestro: ["nuestra", "nuestros", "nuestras"],
  vuestro: ["vuestra", "vuestros", "vuestras"],
  este: ["esta", "estos", "estas", "esto"],
  ese: ["esa", "esos", "esas", "eso"],
  aquel: ["aquella", "aquellos", "aquellas", "aquello"],
  alguno: ["algún", "alguna", "algunos", "algunas"],
  ninguno: ["ningún", "ninguna", "ningunos", "ningunas"],
  cualquiera: ["cualquier", "cualesquiera"],
  quién: ["quiénes", "quien", "quienes"],
  cuál: ["cuáles", "cual", "cuales"],
  cuánto: ["cuánta", "cuántos", "cuántas", "cuanto", "cuanta", "cuantos", "cuantas"],
  qué: ["que"],
  bueno: ["buen"],
  malo: ["mal"],
  grande: ["gran"],
  primero: ["primer"],
  tercero: ["tercer"],
  santo: ["san"],
  uno: ["un", "una"],
  ciento: ["cien"],
  mucho: ["mucha", "muchos", "muchas"],
  poco: ["poca", "pocos", "pocas"],
  todo: ["toda", "todos", "todas"],
  otro: ["otra", "otros", "otras"],
  mismo: ["misma", "mismos", "mismas"],
  tanto: ["tanta", "tantos", "tantas"],
  demasiado: ["demasiada", "demasiados", "demasiadas"],
  varios: ["varias"],
  ambos: ["ambas"],
  cuyo: ["cuya", "cuyos", "cuyas"],
};

/** Feminine and plural forms of an adjective or determiner (alto → alta, altos, altas; alemán → alemana). */
export function adjectiveForms(word: string): string[] {
  const w = word;
  if (/o$/.test(w)) return [w.slice(0, -1) + "a", w + "s", w.slice(0, -1) + "as"];
  if (/[eé]$/.test(w) || /[aí]$/.test(w) || /ú$/.test(w)) return [w + "s", w + "es"];
  // -or, -ón, -án, -ín, -és add -a for the feminine (trabajador/a, alemán/alemana, inglés/inglesa).
  if (/(or|ón|án|ín|és|ol)$/.test(w)) {
    const plain = unaccent(w);
    return [plain + "a", plain + "es", plain + "as"];
  }
  if (/z$/.test(w)) return [w.slice(0, -1) + "ces"];
  if (/[^aeiouáéíóú]$/.test(w)) return [w + "es"];
  return [w + "s"];
}

/** Plural of a noun when the vocabulary gives none (it always gives one; used for proper nouns). */
function nounForms(entry: VocabEntry): string[] {
  return entry.plural ? [entry.plural] : [];
}

/** Context: none needed (Spanish verbs conjugate on their own). */
export function morphContext(): MorphContext {
  return {};
}

/** Inflected forms of an entry (the lemma excluded). */
export function formsOf(entry: VocabEntry): string[] {
  const out = new Set<string>();
  const word = entry.word;
  if (entry.pos === "verb") {
    // Multi-word verbs (tener que, darse cuenta): conjugate the first word.
    const [head, ...rest] = word.split(" ");
    const c = conjugate(head);
    if (c) for (const f of inflectedForms(c)) out.add(rest.length ? `${f}` : f);
  } else if (entry.pos === "noun") {
    for (const f of nounForms(entry)) out.add(f);
    // Nouns of both genders and those in -o / -or have a feminine (el/la turista, amigo/amiga).
    if (entry.gender === "m" && /(o|or)$/.test(word) && (entry.note ?? "").includes("f.")) for (const f of adjectiveForms(word)) out.add(f);
  } else if (entry.pos === "adj" || entry.pos === "num" || entry.pos === "pron" || entry.pos === "article" || entry.pos === "other") {
    if (/^[a-záéíóúñü]+$/.test(word) && entry.pos === "adj") for (const f of adjectiveForms(word)) out.add(f);
    for (const f of FUNCTION_FORMS[word] ?? []) out.add(f);
    if ((entry.pos === "pron" || entry.pos === "num") && /o$/.test(word) && word !== "uno") for (const f of adjectiveForms(word)) out.add(f);
    // doscientos → doscientas.
    if (entry.pos === "num" && /ientos$/.test(word)) out.add(word.replace(/os$/, "as"));
  }
  // Feminine given in the note: «f. actriz».
  const fem = /f\. ([a-záéíóúñ]+)/.exec(entry.note ?? "");
  if (fem) {
    out.add(fem[1]);
    out.add(fem[1] + "s");
  }
  out.delete(word);
  return [...out];
}

/** Candidate bases of a word not in the index: superlatives and diminutives (rapidísimo → rapido, cafecito → cafe). */
export function stripEnding(folded: string): string[] {
  const out: string[] = [];
  const plain = unaccent(folded);
  const m = /^(.+?)(ísim|isim)(o|a|os|as)$/.exec(folded) ?? /^(.+?)(isim)(o|a|os|as)$/.exec(plain);
  if (m) {
    // riquísimo → rico, larguísimo → largo, felicísimo → feliz.
    const base = m[1].replace(/qu$/, "c").replace(/gu$/, "g");
    out.push(base + "o", base + "e", base, m[1] + "o", m[1].replace(/c$/, "z"));
  }
  const d = /^(.+?)(cit|it|ecit)(o|a|os|as)$/.exec(plain);
  if (d) out.push(d[1] + "o", d[1] + "a", d[1] + "e", d[1]);
  // Plural of anything: -s, -es.
  if (/s$/.test(plain)) out.push(plain.slice(0, -1));
  if (/es$/.test(plain)) out.push(plain.slice(0, -2));
  return out;
}

/** Pronouns that attach to infinitives, gerunds and imperatives. */
const CLITIC = /(me|te|se|nos|os|lo|la|le|los|las|les)$/;

/**
 * Split a verb form with attached pronouns into its parts: dímelo → di, me, lo; levantarse →
 * levantar, se; diciéndole → diciendo, le. Null when the word does not end like that.
 */
export function splitToken(word: string): string[] | null {
  const lower = word.toLowerCase();
  // Numbers 21–29 are one word: veintitrés → veinte + tres.
  const veinti = /^veinti(.+)$/.exec(unaccent(lower));
  if (veinti) return ["veinte", veinti[1] === "un" ? "uno" : veinti[1]];
  const clitics: string[] = [];
  let rest = lower;
  for (let i = 0; i < 3; i++) {
    const m = CLITIC.exec(rest);
    if (!m || rest.length - m[1].length < 2) break;
    const candidate = rest.slice(0, -m[1].length);
    // A verb form before the pronoun ends in a vowel, -r, -d or a short imperative (haz, pon, sal).
    if (!/([aeiouáéíóú]|r|d|^(?:ha|po|te|ve|sa)[zln])$/.test(candidate)) break;
    clitics.unshift(m[1]);
    rest = candidate;
    // Only a direct object (lo, la, los, las) can follow another pronoun: dímelo, dáselas; pásenos stops.
    if (!/^l[oa]s?$/.test(m[1])) break;
  }
  if (clitics.length === 0) return null;
  // The accent written for the pronouns goes: dímelo → di, levántate → levanta.
  const verb = unaccent(rest);
  // levantaos, vestíos: the vosotros imperative lost its -d before os.
  // vámonos, sentémonos: the nosotros form lost its -s before nos.
  const restored = clitics[0] === "os" && /[aei]$/.test(verb) ? verb + "d" : clitics[0] === "nos" && /mo$/.test(verb) ? verb + "s" : verb;
  return [restored, ...clitics];
}

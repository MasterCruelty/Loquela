// Inflected forms of French words for the dictionary and the coverage check: verb forms, feminine and
// plural of adjectives and nouns, forms of articles and pronouns, elisions (l'arbre → le + arbre) and
// hyphenated groups (dis-moi, a-t-il, quatre-vingt-dix).

import type { VocabEntry } from "@/types/content";
import { conjugate, elides, inflectedForms } from "./conjugate";

/** Article of a noun: le, la, l', les. */
export function articleOf(entry: Pick<VocabEntry, "word" | "gender">): string {
  if (entry.gender === "pl") return "les";
  if (elides(entry.word)) return "l'";
  return entry.gender === "f" ? "la" : entry.gender === "mf" ? "le/la" : "le";
}

/** Noun with its article: «le livre», «l'arbre», «la maison». */
export function withArticle(entry: Pick<VocabEntry, "word" | "gender">): string {
  const art = articleOf(entry);
  return art.endsWith("'") ? `${art}${entry.word}` : `${art} ${entry.word}`;
}

/** Forms of determiners and pronouns. */
const FUNCTION_FORMS: Record<string, string[]> = {
  le: ["la", "l'", "les", "l"],
  un: ["une", "des"],
  de: ["d'", "d", "du", "des"],
  à: ["au", "aux"],
  du: ["de la", "des"],
  ce: ["cet", "cette", "ces", "c'", "c"],
  mon: ["ma", "mes"],
  ton: ["ta", "tes"],
  son: ["sa", "ses"],
  notre: ["nos"],
  votre: ["vos"],
  leur: ["leurs"],
  je: ["j'", "j", "me", "m'", "m", "moi"],
  tu: ["te", "t'", "t", "toi"],
  il: ["le", "lui", "se", "s'", "s", "soi"],
  elle: ["la", "lui", "elles"],
  ils: ["eux", "les", "leur"],
  elles: [],
  quel: ["quelle", "quels", "quelles"],
  lequel: ["laquelle", "lesquels", "lesquelles", "auquel", "auxquels", "auxquelles", "duquel", "desquels", "desquelles"],
  tout: ["toute", "tous", "toutes"],
  aucun: ["aucune"],
  nul: ["nulle"],
  certain: ["certaine", "certains", "certaines"],
  chacun: ["chacune"],
  quelqu: [],
  quelque: ["quelques"],
  quelqu_un: [],
  celui: ["celle", "ceux", "celles"],
  ne: ["n'", "n"],
  que: ["qu'", "qu"],
  si: ["s'"],
  beau: ["bel", "belle", "beaux", "belles"],
  nouveau: ["nouvel", "nouvelle", "nouveaux", "nouvelles"],
  vieux: ["vieil", "vieille", "vieilles"],
  fou: ["fol", "folle", "fous", "folles"],
  mou: ["molle", "mous", "molles"],
  blanc: ["blanche", "blancs", "blanches"],
  franc: ["franche", "francs", "franches"],
  sec: ["sèche", "secs", "sèches"],
  frais: ["fraîche", "fraîches"],
  doux: ["douce", "douces"],
  faux: ["fausse", "fausses"],
  roux: ["rousse", "rousses"],
  long: ["longue", "longs", "longues"],
  public: ["publique", "publics", "publiques"],
  grec: ["grecque", "grecs", "grecques"],
  favori: ["favorite", "favoris", "favorites"],
  malin: ["maligne", "malins", "malignes"],
  gentil: ["gentille", "gentils", "gentilles"],
  bas: ["basse", "basses"],
  gros: ["grosse", "grosses"],
  gras: ["grasse", "grasses"],
  épais: ["épaisse", "épaisses"],
  las: ["lasse", "lasses"],
  bref: ["brève", "brefs", "brèves"],
  complet: ["complète", "complets", "complètes"],
  inquiet: ["inquiète", "inquiets", "inquiètes"],
  secret: ["secrète", "secrets", "secrètes"],
  discret: ["discrète", "discrets", "discrètes"],
  concret: ["concrète", "concrets", "concrètes"],
  vingt: ["vingts"],
  demi: ["demie", "demis", "demies"],
  cent: ["cents"],
  million: ["millions"],
  premier: ["première", "premiers", "premières"],
  meilleur: ["meilleure", "meilleurs", "meilleures"],
  supérieur: ["supérieure", "supérieurs", "supérieures"],
  inférieur: ["inférieure", "inférieurs", "inférieures"],
  extérieur: ["extérieure", "extérieurs", "extérieures"],
  intérieur: ["intérieure", "intérieurs", "intérieures"],
  majeur: ["majeure", "majeurs", "majeures"],
  mineur: ["mineure", "mineurs", "mineures"],
  dernier: ["dernière", "derniers", "dernières"],
  tel: ["telle", "tels", "telles"],
  pareil: ["pareille", "pareils", "pareilles"],
  cher: ["chère", "chers", "chères"],
  fier: ["fière", "fiers", "fières"],
  amer: ["amère", "amers", "amères"],
};

/** Feminine and plural forms of an adjective (petit → petite, petits, petites; heureux → heureuse). */
export function adjectiveForms(word: string): string[] {
  const w = word;
  if (FUNCTION_FORMS[w]) return FUNCTION_FORMS[w];
  const pl = (s: string) => (/[sx]$/.test(s) ? s : /(eau|eu)$/.test(s) ? s + "x" : /al$/.test(s) ? s.slice(0, -2) + "aux" : s + "s");
  let fem: string;
  if (/e$/.test(w)) return [w + "s"];
  if (/teur$/.test(w)) return [w.slice(0, -3) + "rice", w.slice(0, -3) + "rices", w.slice(0, -1) + "se", w.slice(0, -1) + "ses", w + "s"];
  if (/eux$/.test(w)) fem = w.slice(0, -1) + "se";
  else if (/eur$/.test(w)) fem = w.slice(0, -1) + "se";
  else if (/if$/.test(w)) fem = w.slice(0, -1) + "ve";
  else if (/er$/.test(w)) fem = w.slice(0, -2) + "ère";
  else if (/(el|eil|ul|en|on|et|ien)$/.test(w)) fem = w + w.slice(-1) + "e";
  else fem = w + "e";
  // national → nationale, nationales, nationaux
  return [...new Set([fem, fem + "s", pl(w)])];
}

/** Plural of a noun when the vocabulary gives none. */
function nounPlural(word: string): string[] {
  if (/[sxz]$/.test(word)) return [];
  if (/(eau|eu|au)$/.test(word)) return [word + "x"];
  if (/al$/.test(word)) return [word.slice(0, -2) + "aux"];
  return [word + "s"];
}

/** Context: none needed (French verbs conjugate on their own). */
export function morphContext(): Record<string, unknown> {
  return {};
}

/** Inflected forms of an entry (the lemma excluded). */
export function formsOf(entry: VocabEntry): string[] {
  const out = new Set<string>();
  const word = entry.word;
  if (entry.pos === "verb") {
    // Locutions (avoir besoin, se rendre compte, s'en aller): conjugate the verb, the rest has its own entries.
    const m = /^(?:(se |s')(?:en )?)?(\S+)/.exec(word)!;
    const c = conjugate((m[1] ? "se " : "") + m[2]);
    if (c) for (const f of inflectedForms(c)) out.add(f);
  } else if (entry.pos === "noun") {
    if (entry.plural) out.add(entry.plural);
    else for (const f of nounPlural(word)) out.add(f);
  } else if (entry.pos === "adj" || entry.pos === "num" || entry.pos === "pron" || entry.pos === "article" || entry.pos === "other" || entry.pos === "prep") {
    if (entry.pos === "adj" && /^[a-zàâçéèêëîïôûœ]+$/.test(word)) for (const f of adjectiveForms(word)) out.add(f);
    for (const f of FUNCTION_FORMS[word] ?? []) out.add(f);
  }
  // Feminine given in the note: «f. boulangère».
  const fem = /f\. ([a-zàâçéèêëîïôûœ]+)/.exec(entry.note ?? "");
  if (fem) {
    out.add(fem[1]);
    out.add(fem[1] + "s");
  }
  out.delete(word);
  return [...out];
}

/** Candidate bases of a word not in the index: plurals (-s, -x, -aux). */
export function stripEnding(folded: string): string[] {
  const out: string[] = [];
  if (/aux$/.test(folded)) out.push(folded.slice(0, -3) + "al", folded.slice(0, -3) + "ail");
  if (/[sx]$/.test(folded)) out.push(folded.slice(0, -1));
  return out;
}

/** Elided words and what they stand for. */
const ELIDED: Record<string, string> = {
  l: "le",
  d: "de",
  j: "je",
  m: "me",
  t: "te",
  s: "se",
  n: "ne",
  c: "ce",
  qu: "que",
  jusqu: "jusque",
  lorsqu: "lorsque",
  puisqu: "puisque",
  quoiqu: "quoique",
  presqu: "presque",
  quelqu: "quelque",
};

/**
 * Split a token into dictionary words: elisions (l'arbre → le + arbre, qu'il → que + il), hyphenated
 * groups (dis-moi → dis + moi, a-t-il → a + il, quatre-vingt-dix). Null when there is nothing to split.
 */
export function splitToken(word: string): string[] | null {
  const lower = word.toLowerCase().replace(/’/g, "'");
  const elision = /^([a-z]+)'(.+)$/.exec(lower);
  // s'il, s'ils: si + il.
  if (elision && elision[1] === "s" && /^ils?$/.test(elision[2])) return ["si", elision[2]];
  if (elision && ELIDED[elision[1]]) return [ELIDED[elision[1]], ...(splitToken(elision[2]) ?? [elision[2]])];
  if (/-/.test(lower)) {
    // a-t-il, va-t-elle: the t only links two vowels.
    const parts = lower.split("-").filter((p) => p && p !== "t" && p !== "t'");
    return parts.flatMap((p) => splitToken(p) ?? [p.replace(/'$/, "")]);
  }
  // A final apostrophe (va-t'en → t'en): «t'» alone.
  if (/'$/.test(lower) && ELIDED[lower.slice(0, -1)]) return [ELIDED[lower.slice(0, -1)]];
  return null;
}

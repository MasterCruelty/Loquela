import type { Gender } from "@/types/content";

/** The four cases, in the order German grammars list them. */
export const CASES = ["Nominativ", "Akkusativ", "Dativ", "Genitiv"] as const;
export type Case = (typeof CASES)[number];

/** Italian name of each case, for labels. */
export const CASE_IT: Record<Case, string> = {
  Nominativ: "nominativo (soggetto)",
  Akkusativ: "accusativo (oggetto diretto)",
  Dativ: "dativo (complemento di termine)",
  Genitiv: "genitivo (specificazione)",
};

/** Gender plus plural: the four columns of every declension table. */
export type Column = "m" | "f" | "n" | "pl";
export const COLUMNS: Column[] = ["m", "f", "n", "pl"];

/** Determiner in front of the noun, which decides the adjective ending. */
export type Determiner = "definite" | "indefinite" | "kein" | "possessive" | "none";

/** Rows of a determiner table: one form per case, per column. */
type Table = Record<Case, Record<Column, string>>;

/** der, die, das. */
export const DEFINITE: Table = {
  Nominativ: { m: "der", f: "die", n: "das", pl: "die" },
  Akkusativ: { m: "den", f: "die", n: "das", pl: "die" },
  Dativ: { m: "dem", f: "der", n: "dem", pl: "den" },
  Genitiv: { m: "des", f: "der", n: "des", pl: "der" },
};

/** Endings of ein, kein and the possessives (mein, dein, sein, ihr, unser, euer). Plural only for kein/possessives. */
const EIN_ENDINGS: Table = {
  Nominativ: { m: "", f: "e", n: "", pl: "e" },
  Akkusativ: { m: "en", f: "e", n: "", pl: "e" },
  Dativ: { m: "em", f: "er", n: "em", pl: "en" },
  Genitiv: { m: "es", f: "er", n: "es", pl: "er" },
};

/** Adjective endings after der/die/das (weak declension). */
const WEAK: Table = {
  Nominativ: { m: "e", f: "e", n: "e", pl: "en" },
  Akkusativ: { m: "en", f: "e", n: "e", pl: "en" },
  Dativ: { m: "en", f: "en", n: "en", pl: "en" },
  Genitiv: { m: "en", f: "en", n: "en", pl: "en" },
};

/** Adjective endings after ein/kein/possessives (mixed declension). */
const MIXED: Table = {
  Nominativ: { m: "er", f: "e", n: "es", pl: "en" },
  Akkusativ: { m: "en", f: "e", n: "es", pl: "en" },
  Dativ: { m: "en", f: "en", n: "en", pl: "en" },
  Genitiv: { m: "en", f: "en", n: "en", pl: "en" },
};

/** Adjective endings without any article (strong declension): the adjective carries the article's ending. */
const STRONG: Table = {
  Nominativ: { m: "er", f: "e", n: "es", pl: "e" },
  Akkusativ: { m: "en", f: "e", n: "es", pl: "e" },
  Dativ: { m: "em", f: "er", n: "em", pl: "en" },
  Genitiv: { m: "en", f: "er", n: "en", pl: "er" },
};

/** Ending tables by determiner, for the reference grid. */
export const ADJECTIVE_ENDINGS: Record<"weak" | "mixed" | "strong", Table> = { weak: WEAK, mixed: MIXED, strong: STRONG };

/** Return the ending table an adjective takes after `determiner`. */
export function adjectiveTable(determiner: Determiner): Table {
  if (determiner === "definite") return WEAK;
  if (determiner === "none") return STRONG;
  return MIXED;
}

/** Return the determiner form for a case and column, "" when it has none (ein in the plural, no article). */
export function determinerForm(determiner: Determiner, kase: Case, column: Column, possessive = "mein"): string {
  if (determiner === "none") return "";
  if (determiner === "definite") return DEFINITE[kase][column];
  if (determiner === "indefinite") return column === "pl" ? "" : "ein" + EIN_ENDINGS[kase][column];
  const stem = determiner === "kein" ? "kein" : possessive;
  const ending = EIN_ENDINGS[kase][column];
  // euer drops its e before an ending: eure, eurem.
  if (stem === "euer" && ending) return "eur" + ending;
  return stem + ending;
}

/** Adjectives that never take endings. */
const INVARIABLE = new Set(["lila", "rosa", "prima", "super", "orange", "beige", "extra", "klasse"]);

/** Return the stem an adjective adds endings to: dunkel → dunkl, teuer → teur, hoch → hoh. */
export function adjectiveStem(adjective: string): string {
  const a = adjective.trim().toLowerCase();
  if (a === "hoch") return "hoh";
  if (/el$/.test(a)) return a.slice(0, -2) + "l";
  if (/(au|eu)er$/.test(a)) return a.slice(0, -2) + "r";
  return a;
}

/** Decline an adjective: "klein" + "es" → "kleines". Invariable adjectives and city adjectives (Münchner) stay as they are. */
export function declineAdjective(adjective: string, ending: string): string {
  const a = adjective.trim();
  if (!a) return "";
  if (INVARIABLE.has(a.toLowerCase()) || /^[A-ZÄÖÜ].*er$/.test(a)) return a;
  return adjectiveStem(a) + ending;
}

/** Noun data needed to decline it. */
export interface NounForms {
  word: string;
  gender: Gender;
  /** Plural, "" when the noun has none. */
  plural: string;
  /** n-Deklination (der Junge → den Jungen) or adjectival noun (der Deutsche → ein Deutscher). */
  declension?: "n" | "adj";
}

/** Return true when the noun has one syllable: those take -es in the genitive (des Mannes). */
function isMonosyllabic(word: string): boolean {
  const groups = word.toLowerCase().match(/[aeiouäöüy]+/g) ?? [];
  return groups.length <= 1;
}

/** Singular nouns with an irregular n-Deklination. */
const N_DECLENSION_SPECIAL: Record<string, { oblique: string; genitive: string }> = {
  Herr: { oblique: "Herrn", genitive: "Herrn" },
  Name: { oblique: "Namen", genitive: "Namens" },
  Gedanke: { oblique: "Gedanken", genitive: "Gedankens" },
  Glaube: { oblique: "Glauben", genitive: "Glaubens" },
  Buchstabe: { oblique: "Buchstaben", genitive: "Buchstabens" },
};

/** Return the singular form of `noun` in `kase`. */
export function singularForm(noun: NounForms, kase: Case): string {
  const w = noun.word;
  if (kase === "Nominativ") return w;
  if (w === "Herz") return kase === "Akkusativ" ? "Herz" : kase === "Dativ" ? "Herzen" : "Herzens";
  if (noun.declension === "n") {
    const special = N_DECLENSION_SPECIAL[w];
    if (special) return kase === "Genitiv" ? special.genitive : special.oblique;
    return w.endsWith("e") ? w + "n" : w + "en";
  }
  if (kase !== "Genitiv" || noun.gender === "f" || noun.gender === "pl") return w;
  // Genitive of masculine and neuter nouns: -es after an s-sound and on one-syllable nouns, else -s.
  if (/nis$/.test(w)) return w + "ses";
  if (/(s|ß|x|z|sch|tz)$/.test(w)) return w + "es";
  if (/[aeiouy]$/.test(w) || /(el|er|en|chen|lein|um|ismus)$/.test(w)) return w + "s";
  return isMonosyllabic(w) ? w + "es" : w + "s";
}

/** Return the plural form in `kase`: the dative adds -n unless the plural ends in -n or -s. */
export function pluralForm(noun: NounForms, kase: Case): string {
  const p = noun.gender === "pl" ? noun.word : noun.plural;
  if (!p) return "";
  if (kase === "Dativ" && !/[ns]$/.test(p)) return p + "n";
  return p;
}

/** One cell of a declension table: determiner, adjective and noun. */
export interface DeclinedPhrase {
  determiner: string;
  adjective: string;
  noun: string;
  /** The whole phrase. */
  text: string;
}

/**
 * Decline a noun phrase: determiner + optional adjective + noun.
 * @param possessive stem of the possessive when `determiner` is "possessive" (mein, dein, sein, ihr, unser, euer)
 */
export function declinePhrase(
  noun: NounForms,
  adjective: string,
  determiner: Determiner,
  kase: Case,
  number: "sg" | "pl",
  possessive = "mein",
): DeclinedPhrase | null {
  const column: Column = number === "pl" || noun.gender === "pl" ? "pl" : noun.gender === "mf" ? "m" : noun.gender;
  if (number === "pl" && noun.gender !== "pl" && !noun.plural) return null;
  if (number === "sg" && noun.gender === "pl") return null;
  // An indefinite article has no plural: the phrase goes without an article (Häuser, große Häuser).
  const effective: Determiner = determiner === "indefinite" && column === "pl" ? "none" : determiner;
  const det = determinerForm(effective, kase, column, possessive);
  let nounText = number === "pl" || noun.gender === "pl" ? pluralForm(noun, kase) : singularForm(noun, kase);
  if (noun.declension === "adj") {
    // Adjectival nouns decline like adjectives: der Deutsche, ein Deutscher, Deutsche (pl).
    const stem = noun.word.replace(/e$/, "");
    nounText = stem + adjectiveTable(effective)[kase][column];
  }
  const adj = adjective ? declineAdjective(adjective, adjectiveTable(effective)[kase][column]) : "";
  return { determiner: det, adjective: adj, noun: nounText, text: [det, adj, nounText].filter(Boolean).join(" ") };
}

/** Article shown with a noun in lists: der, die, das, or die (Pl.). */
export function articleOf(gender: Gender): string {
  return gender === "m" ? "der" : gender === "f" ? "die" : gender === "n" ? "das" : "die";
}

/** Italian label of a gender. */
export const GENDER_IT: Record<Gender, string> = {
  m: "maschile",
  f: "femminile",
  n: "neutro",
  pl: "solo plurale",
  mf: "maschile e femminile",
};

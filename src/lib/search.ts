// Search shared by the pages, the dictionary and the command palette, for every language. Matching
// ignores case and accepts words typed without special keys: "fuer", "fur" and "für" find "für",
// "strasse" finds "Straße", "nino" finds "niño", "eleve" finds "élève", and Russian can be typed in
// Latin letters ("privet" finds "приве́т"). Russian stress marks never matter.

/** Searchable fields of an item. */
export interface SearchEntry {
  /** Main word (German), compared for exact hits. */
  primary: string;
  /** Folded text of everything searchable, fields separated by U+0001. */
  haystack: string;
}

/** Lower-case, NFC, trimmed, with ß written ss, Russian stress marks dropped and ё read as е. */
function base(text: string): string {
  return text.normalize("NFC").toLowerCase().replace(/ß/g, "ss").replace(/\u0301/g, "").replace(/ё/g, "е").trim();
}

/** Without any accent or diacritic: é → e, ñ → n, ä → a (й stays й). */
function stripped(text: string): string {
  return text
    .replace(/й/g, "\uE000")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\uE000/g, "й")
    .normalize("NFC");
}

/** Latin transliteration of Cyrillic, the way Italians usually type it (privet, spasibo, zdravstvuyte). */
const TRANSLIT: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e",
  ю: "yu", я: "ya",
};

/** Transliterate Cyrillic letters to Latin; other characters stay. */
export function translit(text: string): string {
  return text.replace(/[а-яё]/g, (c) => TRANSLIT[c] ?? c);
}

/** True when the text contains Cyrillic letters. */
function isCyrillic(text: string): boolean {
  return /[а-яё]/i.test(text);
}

/** Umlauts spelled with e: ä → ae. */
function withE(text: string): string {
  return text.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue");
}

/** Umlauts without dots: ä → a. */
function withoutDots(text: string): string {
  return text.replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u");
}

/** Fold a text the way every search compares it: lower case, ß → ss, umlauts spelled ae/oe/ue, no stress marks. */
export function fold(text: string): string {
  return withE(base(text));
}

/**
 * Keys of a word in a form index: its fold, its accentless fold (nino for niño, eleve for élève)
 * and, for Cyrillic, its transliteration. A lookup tries every key of the query.
 */
export function foldKeys(text: string): string[] {
  const f = fold(text);
  const out = new Set([f, stripped(withoutDots(base(text))), stripped(f)]);
  if (isCyrillic(f)) out.add(translit(f));
  return [...out];
}

/** Every searchable spelling of a text: ae-form, dotless and accentless form, Latin transliteration. */
function variants(text: string): string[] {
  const b = base(text);
  const out = [withE(b), withoutDots(b), stripped(b)];
  if (isCyrillic(b)) out.push(translit(b));
  return out;
}

/** Build the haystack of an item from its texts, each stored in all its spellings. */
export function haystack(texts: Array<string | undefined>): string {
  const parts = new Set<string>();
  for (const text of texts) {
    if (!text) continue;
    for (const v of variants(text)) parts.add(v);
  }
  return [...parts].join("\u0001");
}

/** Make a searchable entry. */
export function searchEntry(primary: string, texts: Array<string | undefined>): SearchEntry {
  return { primary, haystack: haystack([primary, ...texts]) };
}

/**
 * Russian typed in Latin the Italian or scholarly way, respelled in the transliteration the index uses:
 * zdravstvujte → zdravstvuyte, horosho → khorosho, šči → shchi, cvet → tsvet. Null when nothing changes
 * or the text is not Latin.
 */
export function latinToTranslit(text: string): string | null {
  const t = text.toLowerCase().normalize("NFC");
  if (/[а-яё]/.test(t) || !/[a-z]/.test(t)) return null;
  const out = t
    .replace(/š/g, "sh").replace(/č/g, "ch").replace(/ž/g, "zh").replace(/ë/g, "e")
    .replace(/sch/g, "shch")
    .replace(/j/g, "y")
    .replace(/(^|[^zsckh])h/g, "$1kh")
    .replace(/c(?!h)/g, "ts");
  return out === t ? null : out;
}

/** Forms of a query: the ae-fold, and the plain folds for queries typed without special letters. */
export function queryForms(query: string): string[] {
  if (!base(query)) return [];
  const out = variants(query);
  const latin = latinToTranslit(base(query));
  if (latin) out.push(latin);
  return [...new Set(out)];
}

/** Score how well `entry` matches the query forms: 0 for no match, more for exact and prefix hits. */
export function score(entry: SearchEntry, forms: string[]): number {
  let best = 0;
  const primaries = variants(entry.primary);
  for (const form of forms) {
    if (!entry.haystack.includes(form)) continue;
    let s = 1;
    if (primaries.includes(form)) s += 20;
    else if (primaries.some((p) => p.startsWith(form))) s += 8;
    if (entry.haystack.startsWith(form)) s += 2;
    // A hit at the start of any field (a meaning starting with the query) beats a hit mid-word.
    if (entry.haystack.includes("\u0001" + form)) s += 3;
    best = Math.max(best, s);
  }
  return best;
}

/** Items matching `query`, in their original order. Blank query returns `items`. */
export function filterItems<T extends { search: SearchEntry }>(items: T[], query: string): T[] {
  const forms = queryForms(query);
  if (forms.length === 0) return items;
  return items.filter((item) => score(item.search, forms) > 0);
}

/** Items matching `query`, best first. Blank query returns `items`. */
export function rankItems<T extends { search: SearchEntry }>(items: T[], query: string): T[] {
  const forms = queryForms(query);
  if (forms.length === 0) return items;
  return items
    .map((item, index) => ({ item, index, s: score(item.search, forms) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s || a.index - b.index)
    .map((r) => r.item);
}

import { buildFormIndex } from "@/lib/forms";
import { contentRoute } from "@/lib/levels";
import { fold, foldKeys, latinToTranslit, queryForms, score, searchEntry, type SearchEntry } from "@/lib/search";
import type { LanguagePack, MorphContext } from "@/languages/types";
import type { Level, LevelData, VocabEntry } from "@/types/content";

/** Kind of a dictionary row. */
export type DictKind = "word" | "grammar" | "sound";

/** One row of the dictionary. */
export interface DictEntry {
  id: string;
  kind: DictKind;
  /** German headword as shown (nouns with article). */
  label: string;
  /** Italian gloss. */
  gloss: string;
  en?: string;
  level?: Level;
  /** Text the play button speaks. */
  audio: string;
  /** Page the row opens. */
  route: string;
  search: SearchEntry;
  /** Vocabulary entry behind a word row. */
  entry?: VocabEntry;
}

/** Dictionary built once from the whole curriculum. */
export interface DictionaryIndex {
  pack: LanguagePack;
  ctx: MorphContext;
  entries: DictEntry[];
  /** Folded headword → word rows. */
  heads: Map<string, DictEntry[]>;
  /** Folded inflected form → word rows it belongs to. */
  forms: Map<string, DictEntry[]>;
}

/** Build the dictionary from every level. */
export function buildDictionaryIndex(data: LevelData, pack: LanguagePack): DictionaryIndex {
  const lang = pack.code;
  const entries: DictEntry[] = [];
  const byVocab = new Map<VocabEntry, DictEntry>();
  for (const v of data.vocab) {
    const label = pack.label(v);
    const row: DictEntry = {
      id: v.id,
      kind: "word",
      label,
      gloss: v.meanings_it.join("; "),
      en: v.en,
      level: v.level,
      audio: label,
      route: contentRoute(lang, "lessico", v.level, v.word),
      search: searchEntry(v.word, [...v.meanings_it, v.en, v.plural]),
      entry: v,
    };
    entries.push(row);
    byVocab.set(v, row);
  }
  for (const g of data.grammar) {
    entries.push({
      id: g.id,
      kind: "grammar",
      label: g.title_it,
      gloss: g.structure,
      level: g.level,
      audio: g.examples[0]?.de ?? "",
      route: contentRoute(lang, "grammatica", g.level, g.structure),
      search: searchEntry(g.structure, [g.title_it, ...(g.tags ?? [])]),
    });
  }
  for (const s of pack.pronunciation.sounds) {
    entries.push({
      id: `sound:${s.id}`,
      kind: "sound",
      label: s.grapheme,
      gloss: s.it,
      audio: s.examples[0].de,
      route: `/${lang}/pronuncia`,
      search: searchEntry(s.grapheme, s.examples.map((e) => e.de)),
    });
  }
  const forms = new Map<string, DictEntry[]>();
  for (const [form, vocab] of buildFormIndex(data.vocab, pack)) {
    forms.set(form, vocab.map((v) => byVocab.get(v)!).filter(Boolean));
  }
  const heads = new Map<string, DictEntry[]>();
  for (const row of entries) {
    if (row.kind !== "word") continue;
    for (const key of foldKeys(row.entry!.word.replace(/-$/, ""))) {
      const list = heads.get(key);
      if (list) list.push(row);
      else heads.set(key, [row]);
    }
  }
  return { pack, ctx: pack.morphContext(data.vocab), entries, heads, forms };
}

/** A search result: the row and, when it matched through an inflected form, that form. */
export interface DictResult {
  entry: DictEntry;
  viaForm?: string;
}

/** Word rows whose folded headword is `key`. */
function byHeadword(index: DictionaryIndex, key: string): DictEntry[] {
  return index.heads.get(key) ?? [];
}

/**
 * Word rows a query is an inflected form of: the exact form, then without an adjective ending
 * (gefüllten → gefüllt), then the parts of a hyphenated word or of a number written as one word.
 */
export function formMatches(index: DictionaryIndex, query: string): DictEntry[] {
  const word = query.trim();
  if (!word || /\s/.test(word)) return [];
  const keys = [...new Set([...foldKeys(word), ...foldKeys(word.toLowerCase())])];
  if (index.pack.script === "cyrillic") {
    const latin = latinToTranslit(word);
    if (latin) keys.push(latin);
  }
  // The word itself first (atmen), then the words it is a form of (atmen in «wir atmen ein» → einatmen).
  const lookup = (key: string) => [...new Set([...byHeadword(index, key), ...(index.forms.get(key) ?? [])])];
  for (const key of keys) {
    const hit = lookup(key);
    if (hit.length > 0) return hit;
  }
  for (const key of keys) {
    for (const stem of index.pack.stripEnding(key)) {
      const hit = lookup(stem);
      if (hit.length > 0) return hit;
    }
  }
  const parts = index.pack.splitToken?.(word, index.ctx) ?? (/[-']/.test(word) ? word.split(/[-']/).filter(Boolean) : null);
  if (parts) {
    // The longest part carries the meaning (l'école → école before le); ties keep their order.
    const ordered = parts.map((p, i) => ({ p, i })).sort((a, b) => b.p.length - a.p.length || a.i - b.i).map((x) => x.p);
    const hits = ordered.flatMap((p) => formMatches(index, p));
    return [...new Map(hits.map((h) => [h.id, h])).values()];
  }
  return [];
}

/** Rows shown at most. */
const LIMIT = 80;

/**
 * Search the dictionary: words first when the query is an inflected form of them (ging → gehen),
 * then every row by score.
 */
export function searchDictionary(index: DictionaryIndex, query: string, kind: "all" | DictKind): { results: DictResult[]; total: number } {
  const forms = queryForms(query);
  if (forms.length === 0) return { results: [], total: 0 };
  const results: DictResult[] = [];
  const seen = new Set<string>();
  for (const entry of formMatches(index, query)) {
    if ((kind === "all" || kind === entry.kind) && !seen.has(entry.id)) {
      const same = entry.entry && fold(entry.entry.word) === fold(query.trim());
      results.push(same ? { entry } : { entry, viaForm: query.trim() });
      seen.add(entry.id);
    }
  }
  const scored = index.entries
    .filter((e) => (kind === "all" || e.kind === kind) && !seen.has(e.id))
    .map((entry) => ({ entry, s: score(entry.search, forms) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s);
  for (const r of scored) results.push({ entry: r.entry });
  return { results: results.slice(0, LIMIT), total: results.length };
}

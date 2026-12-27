import { packOf } from "@/languages/registry";
import type { LangCode } from "@/languages/types";
import type { Level, LevelData } from "@/types/content";

/** Level loads by language and level: callers asking at the same time share one fetch. */
const cache = new Map<string, Promise<LevelData>>();

/** Listeners told when a level fails to load, so the shell can show a banner. */
const errorListeners = new Set<(level: Level) => void>();

/** Call `listener` whenever a level fails to load. @returns unsubscribe */
export function onContentError(listener: (level: Level) => void): () => void {
  errorListeners.add(listener);
  return () => errorListeners.delete(listener);
}

const EMPTY = (): LevelData => ({ vocab: [], grammar: [], scenes: [] });

/** Fetch one level's content file. */
async function fetchLevel(lang: LangCode, level: Level): Promise<LevelData> {
  const response = await fetch(`/content/${lang}/${level.toLowerCase()}.json`);
  if (!response.ok) throw new Error(`content ${lang} ${level}: HTTP ${response.status}`);
  const data = (await response.json()) as Partial<LevelData>;
  return { vocab: data.vocab ?? [], grammar: data.grammar ?? [], scenes: data.scenes ?? [] };
}

/** Return one level, cached; a failure is evicted so the next call retries. */
async function loadLevel(lang: LangCode, level: Level): Promise<LevelData> {
  const key = `${lang}:${level}`;
  let entry = cache.get(key);
  if (!entry) {
    entry = fetchLevel(lang, level);
    cache.set(key, entry);
  }
  try {
    return await entry;
  } catch (error) {
    console.error(`[content] ${key}`, error);
    cache.delete(key);
    for (const listener of errorListeners) listener(level);
    return EMPTY();
  }
}

/** Load several levels of a language merged, easiest first. @param levels [] for every level */
export async function loadLevels(lang: LangCode, levels: Level[]): Promise<LevelData> {
  const all = packOf(lang).levels;
  const wanted = levels.length === 0 ? all : all.filter((l) => levels.includes(l));
  const data = await Promise.all(wanted.map((l) => loadLevel(lang, l)));
  return { vocab: data.flatMap((d) => d.vocab), grammar: data.flatMap((d) => d.grammar), scenes: data.flatMap((d) => d.scenes) };
}

/** Every level of a language merged. */
export function loadAll(lang: LangCode): Promise<LevelData> {
  return loadLevels(lang, []);
}

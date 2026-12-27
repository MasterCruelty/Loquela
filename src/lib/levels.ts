import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { loadAll, loadLevels } from "@/lib/content";
import { LEVEL_TOGGLE, useDeepLinkKey } from "@/lib/deepLink";
import { useLang } from "@/languages/useLang";
import type { LangCode } from "@/languages/types";
import type { Level, LevelData } from "@/types/content";

/**
 * Parse the `level` URL parameter ("A1,A2") against the levels a language has.
 * @returns valid levels in order, [] (every level) when absent, empty or complete
 */
export function parseLevels(param: string | null, all: Level[]): Level[] {
  const wanted = new Set((param ?? "").split(",").map((s) => s.trim().toUpperCase()));
  const levels = all.filter((l) => wanted.has(l));
  return levels.length === all.length ? [] : levels;
}

/** Toggle `level` in a selection; selecting every level gives [] (every level). */
export function toggleLevel(levels: Level[], level: Level, all: Level[]): Level[] {
  const next = levels.includes(level) ? levels.filter((l) => l !== level) : [...levels, level];
  return parseLevels(next.join(","), all);
}

/** Describe a selection: "tutti i livelli" or "A1 + A2". */
export function levelsLabel(levels: Level[]): string {
  return levels.length === 0 ? "tutti i livelli" : levels.join(" + ");
}

/** One array for "every level", so effects keyed on it run once. */
export const EVERY_LEVEL: Level[] = [];

/** Link to a content page of a language, filtered to `level` and seeded with `query`. */
export function contentRoute(lang: LangCode, page: "lessico" | "grammatica" | "situazioni", level: Level, query: string): string {
  return `/${lang}/${page}?level=${level}&q=${encodeURIComponent(query)}`;
}

/**
 * Level filter and search box state shared by the content pages. Levels live in the URL; the search
 * box is seeded from `q` on every deep link and kept across level toggles.
 */
export function useLevelQuery() {
  const pack = useLang();
  const [params, setParams] = useSearchParams();
  const levelParam = params.get("level");
  const levels = useMemo(() => parseLevels(levelParam, pack.levels), [levelParam, pack.levels]);
  const initialQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const linkKey = useDeepLinkKey();

  useEffect(() => {
    setQuery(initialQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkKey]);

  const setLevels = (value: Level[]) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value.length === 0) next.delete("level");
        else next.set("level", value.join(","));
        return next;
      },
      { state: LEVEL_TOGGLE },
    );

  /** Toggle one level in the URL selection. */
  const toggle = (current: Level[], level: Level) => toggleLevel(current, level, pack.levels);

  return { levels, setLevels, toggle, allLevels: pack.levels, query, setQuery, initialQuery, linkKey };
}

/**
 * Load `levels` and keep `select` of the merged data; the previous value stays on screen while a
 * new selection loads.
 * @param select module-level projection, so its identity is stable
 */
export function useLevelData<T>(levels: Level[], select: (data: LevelData, lang: LangCode) => T, initial: T): { data: T; isLoading: boolean } {
  const { code } = useLang();
  const [data, setData] = useState<T>(initial);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    void loadLevels(code, levels).then((loaded) => {
      if (cancelled) return;
      setData(select(loaded, code));
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [code, levels, select]);
  return { data, isLoading };
}

/**
 * Load every level the first time `isOpen` is true and return `build` of it, null until then.
 * Used by the dictionary and the palette, which need the whole curriculum only once opened.
 */
export function useCurriculum<T>(isOpen: boolean, build: (data: LevelData, lang: LangCode) => T): T | null {
  const { code } = useLang();
  const [built, setBuilt] = useState<{ lang: LangCode; value: T } | null>(null);
  const current = built?.lang === code ? built.value : null;
  useEffect(() => {
    if (!isOpen || current !== null) return;
    let cancelled = false;
    void loadAll(code).then((data) => {
      if (cancelled || data.vocab.length + data.grammar.length === 0) return;
      const value = build(data, code);
      setBuilt({ lang: code, value });
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, build, current, code]);
  return current;
}

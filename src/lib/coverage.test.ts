// Every word of the language studied used anywhere in its course must be in its dictionary.
// Runs after the content pipeline (npm test builds content first), so it also guards the Docker build.

import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { LevelData } from "@/types/content";
import { fullName, LANGUAGES } from "@/languages/registry";
import type { LanguagePack } from "@/languages/types";
import { missingWords, targetTokens, type CourseText } from "./coverage";
import { buildDictionaryIndex, formMatches, searchDictionary } from "@/components/dictionary/dictionaryIndex";

const ROOT = path.resolve(__dirname, "../..");

function readList(file: string): string[] {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) return [];
  return fs
    .readFileSync(full, "utf8")
    .split("\n")
    .flatMap((l) => l.replace(/#.*/, "").trim().split(/\s+/))
    .filter(Boolean);
}

const ITALIAN = new Set(readList("content/shared/italian.txt"));

function loadContent(pack: LanguagePack): LevelData {
  const data: LevelData = { vocab: [], grammar: [], scenes: [] };
  for (const level of pack.levels) {
    const file = path.join(ROOT, "public", "content", pack.code, `${level.toLowerCase()}.json`);
    if (!fs.existsSync(file)) continue;
    const part = JSON.parse(fs.readFileSync(file, "utf8")) as LevelData;
    data.vocab.push(...part.vocab);
    data.grammar.push(...part.grammar);
    data.scenes.push(...(part.scenes ?? []));
  }
  return data;
}

/** Texts outside the level files: pronunciation, gender rules and the reference sheet's tables. */
function appTexts(pack: LanguagePack): CourseText[] {
  const out: CourseText[] = [...(pack.extraTexts?.() ?? [])];
  const p = pack.pronunciation;
  for (const s of p.sounds) {
    out.push({ text: s.it, kind: "mixed", where: `pronuncia «${s.grapheme}»` });
    if (s.pitfall) out.push({ text: s.pitfall, kind: "mixed", where: `pronuncia «${s.grapheme}»` });
    for (const e of s.examples) out.push({ text: e.de, kind: "de", where: `pronuncia «${s.grapheme}»` });
  }
  for (const g of p.groups) out.push({ text: g.description, kind: "mixed", where: "pronuncia" });
  // Reference sheet: text inside the tables' string literals and <span lang="…">.
  const dir = path.join(ROOT, "src/languages", pack.code, "cheatsheet");
  for (const name of fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".tsx")) : []) {
    const src = fs.readFileSync(path.join(dir, name), "utf8");
    const literals = [...src.matchAll(/"([^"\n]*)"/g)]
      .map((m) => m[1])
      .filter((t) => /\p{L}/u.test(t) && (/\s/.test(t) || /[^\t -~]/.test(t) || /^[A-ZÄÖÜ][a-zäöüß]+$/.test(t)));
    const spans = [...src.matchAll(/<span lang=(?:"\w+"|\{[^}]+\})>([^<]*)<\/span>/g)].map((m) => m[1]);
    // <T>…</T>: a phrase in the language studied inside a table.
    for (const m of src.matchAll(/<T>([^<]*)<\/T>/g)) out.push({ text: m[1], kind: "de", where: `prontuario (${name})` });
    for (const text of [...literals, ...spans]) {
      // Class names, imports and attributes are code, not text.
      if (/^[@./]|\b(px|py|text|font|rounded|border|flex|gap|bg|space|grid|items|justify|w|h|mt|mb)-/.test(text)) continue;
      out.push({ text, kind: "mixed", where: `prontuario (${name})` });
    }
  }
  return out;
}

describe.each(LANGUAGES.map((pack) => [fullName(pack), pack] as const))("dizionario: %s", (_name, pack) => {
  const allowed = () => readList(`content/${pack.code}/check/allowed.txt`);

  it("has an entry for every word used in the course", () => {
    const missing = missingWords(loadContent(pack), pack, ITALIAN, allowed(), appTexts(pack));
    const report = [...missing].map(([word, where]) => `${word}  ←  ${where}`);
    if (process.env.COVERAGE_REPORT) fs.writeFileSync(`${process.env.COVERAGE_REPORT}.${pack.code}`, report.join("\n") + "\n");
    expect(report, `Parole senza voce nel dizionario: aggiungile in content/${pack.code}/vocab (o in content/${pack.code}/check/allowed.txt se sono nomi propri)`).toEqual([]);
  }, 60_000);

  it("finds every word of the course when searched in the dictionary", () => {
    const data = loadContent(pack);
    const index = buildDictionaryIndex(data, pack);
    const notFound = targetTokens(data, pack, ITALIAN, allowed(), appTexts(pack)).filter(
      (token) => formMatches(index, token).length === 0 && searchDictionary(index, token, "word").results.length === 0,
    );
    if (process.env.COVERAGE_REPORT) fs.writeFileSync(`${process.env.COVERAGE_REPORT}.${pack.code}.search`, notFound.join("\n") + "\n");
    expect(notFound, "Parole che la ricerca del dizionario non trova").toEqual([]);
  }, 60_000);
});

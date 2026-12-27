// The training pages run on generated questions: check them against the whole content of each language.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { drawCheck } from "@/features/training/CheckPage";
import { wordAnswers } from "@/features/training/ReviewPage";
import { LANGUAGES, packOf } from "@/languages/registry";
import { singularCase } from "@/languages/ru/drills";
import { checkAnswer } from "@/lib/answers";
import { exerciseKey } from "@/store/review";
import type { LevelData } from "@/types/content";
import { expandOptional } from "./drills";
import { cloze, diffWords, sentencePool } from "./sentences";
import { collectForms } from "./wordForms";

function load(code: string): LevelData {
  const levels = packOf(code).levels.map((l) => JSON.parse(fs.readFileSync(`public/content/${code}/${l.toLowerCase()}.json`, "utf8")) as LevelData);
  return { vocab: levels.flatMap((l) => l.vocab), grammar: levels.flatMap((l) => l.grammar), scenes: levels.flatMap((l) => l.scenes) };
}

describe.each(LANGUAGES.map((l) => [l.code, l] as const))("training in %s", (code, pack) => {
  const data = load(code);
  const forms = collectForms(data.vocab, pack);

  it("every drill group has questions, and accepts its own solution", () => {
    for (const group of pack.drills) {
      const drills = data.vocab.flatMap((v) => group.make(v, Math.random) ?? []);
      expect(drills.length, group.id).toBeGreaterThanOrEqual(12);
      for (const d of drills) {
        expect(d.answers[0], `${group.id} ${d.cue}`).toMatch(/\p{L}/u);
        expect(d.answers.join(), `${group.id} ${d.cue}`).not.toMatch(/undefined|—|\(/);
        expect(checkAnswer(d.answers[0], d.answers, forms).kind).toBe("correct");
      }
    }
  });
  it("gaps leave out one whole word and can be put back", () => {
    const ctx = pack.morphContext(data.vocab);
    const pool = sentencePool(data);
    const gaps = pool.flatMap((s) => {
      const gap = cloze(s, pack, ctx);
      return gap ? [{ s, gap }] : [];
    });
    expect(gaps.length).toBeGreaterThan(pool.length / 4);
    for (const { s, gap } of gaps) expect(gap.prompt.replace("___", gap.answer)).toBe(s.text);
  });
  it("each level has enough questions for a check, and no two exercises share a review card", () => {
    for (const level of pack.levels) expect(drawCheck(data, level, Math.random).length).toBe(20);
    const units = [...data.grammar, ...data.scenes];
    const keys = units.flatMap((u) => u.exercises.map((e) => exerciseKey(u.id, e.prompt)));
    expect(keys.filter((k, i) => keys.indexOf(k) !== i)).toEqual([]);
  });
  it("every exercise accepts its own solutions", () => {
    for (const u of [...data.grammar, ...data.scenes]) for (const e of u.exercises) for (const a of e.answers) expect(checkAnswer(a, e.answers, forms).kind, `${u.id} ${a}`).toBe("correct");
  });
  it("a word is accepted as it is shown in the dictionary", () => {
    for (const v of data.vocab) expect(checkAnswer(pack.label(v), wordAnswers(v, pack), forms).kind).toBe("correct");
  });
});

describe("helpers", () => {
  it("spells out optional endings", () => {
    expect(expandOptional("levé(e)(s)")).toEqual(["levé", "levés", "levée", "levées"]);
  });
  it("shows what is missing and what is extra", () => {
    expect(diffWords("ich habe gestern Kino", "Ich war gestern im Kino").map((w) => `${w.kind[0]}:${w.word}`)).toEqual(["s:Ich", "e:habe", "m:war", "s:gestern", "m:im", "s:Kino"]);
  });
  it("declines only the Russian nouns whose endings are certain", () => {
    const word = (w: string, gender: "m" | "f" | "n") => ({ word: w, gender });
    expect(singularCase(word("ко́мната", "f"), "gen")).toBe("комнаты");
    expect(singularCase(word("кни́га", "f"), "gen")).toBe("книги");
    expect(singularCase(word("семья́", "f"), "ins")).toBe("семьёй");
    expect(singularCase(word("неде́ля", "f"), "ins")).toBe("неделей");
    expect(singularCase(word("Росси́я", "f"), "pre")).toBe("россии");
    expect(singularCase(word("зда́ние", "n"), "pre")).toBe("здании");
    for (const w of ["день", "оте́ц", "метро́", "пода́рок"]) expect(singularCase(word(w, w === "метро́" ? "n" : "m"), "gen")).toBeNull();
    expect(singularCase(word("брат", "m"), "acc")).toBeNull();
  });
});

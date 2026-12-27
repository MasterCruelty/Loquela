// Accents that make another word are mistakes; accents merely forgotten are forgiven with a note.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { LANGUAGES } from "@/languages/registry";
import { checkAnswer } from "./answers";
import { collectForms } from "./wordForms";
import type { LevelData } from "@/types/content";

function formsOf(code: string) {
  const pack = LANGUAGES.find((l) => l.code === code)!;
  const vocab = pack.levels.flatMap((l) => (JSON.parse(fs.readFileSync(`public/content/${code}/${l.toLowerCase()}.json`, "utf8")) as LevelData).vocab);
  return collectForms(vocab, pack);
}

const PAIRS: Record<string, { wrong: Array<[string, string]>; fine: Array<[string, string]> }> = {
  de: {
    wrong: [["konnte", "könnte"], ["hatte", "hätte"], ["wurde", "würde"], ["schon", "schön"], ["Mutter", "Mütter"]],
    fine: [["koennte", "könnte"], ["schoene", "schöne"], ["Munchen", "München"], ["fur", "für"], ["heisst", "heißt"]],
  },
  es: {
    wrong: [["hablo", "habló"], ["tomara", "tomará"], ["esta", "está"], ["si", "sí"], ["tu", "tú"]],
    fine: [["dificil", "difícil"], ["autobus", "autobús"], ["manana", "mañana"], ["habiamos", "habíamos"]],
  },
  fr: {
    wrong: [["parle", "parlé"], ["a", "à"], ["ou", "où"], ["la", "là"], ["J'ai mange", "J'ai mangé"]],
    fine: [["tres", "très"], ["hotel", "hôtel"], ["etes", "êtes"], ["francais", "français"]],
  },
};

describe.each(Object.keys(PAIRS))("accents in %s", (code) => {
  const forms = formsOf(code);
  it.each(PAIRS[code].wrong)("«%s» is not «%s»", (given, answer) => {
    expect(checkAnswer(given, [answer], forms)).toMatchObject({ kind: "wrong", confused: expect.any(String) });
  });
  it.each(PAIRS[code].fine)("«%s» is accepted for «%s»", (given, answer) => {
    expect(checkAnswer(given, [answer], forms).kind).toBe("spelling");
  });
});

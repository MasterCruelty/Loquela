import { describe, expect, it } from "vitest";
import { fullName, languageGroups, packOf } from "./registry";
import type { LanguagePack } from "./types";

describe("varieties of a language", () => {
  const german = packOf("de");
  const cimbrian = packOf("cim");
  const other: LanguagePack = { ...cimbrian, code: "cim-7comuni", variety: { label: "dei Sette Comuni", description: "" } };

  it("groups the varieties under their language", () => {
    const groups = languageGroups([german, other, cimbrian]);
    expect(groups.map((g) => [g.name, g.packs.map((p) => p.code)])).toEqual([["Tedesco", ["de"]], ["Cimbro", ["cim-7comuni", "cim"]]]);
  });
  it("completes the name with the variety", () => {
    expect([german, other, cimbrian].map(fullName)).toEqual(["Tedesco", "Cimbro dei Sette Comuni", "Cimbro di Luserna"]);
  });
});

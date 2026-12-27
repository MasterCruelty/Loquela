import { describe, expect, it } from "vitest";
import { checkAnswer } from "./answers";
import { fold, queryForms, rankItems, searchEntry } from "./search";

describe("checkAnswer", () => {
  it("accepts an exact answer, ignoring punctuation and spacing", () => {
    expect(checkAnswer(" Ich arbeite heute nicht. ", ["Ich arbeite heute nicht"]).kind).toBe("correct");
    expect(checkAnswer("stehe auf", ["stehe … auf"]).kind).toBe("correct");
  });
  it("flags capitalisation", () => {
    expect(checkAnswer("die zeitung", ["die Zeitung"])).toEqual({ kind: "case", expected: "die Zeitung" });
  });
  it("tolerates ss and ae spellings with a note", () => {
    expect(checkAnswer("heisst", ["heißt"]).kind).toBe("spelling");
    expect(checkAnswer("faehrt", ["fährt"]).kind).toBe("spelling");
  });
  it("rejects a wrong answer and gives the first solution", () => {
    expect(checkAnswer("den", ["dem", "einem"])).toEqual({ kind: "wrong", expected: "dem" });
  });
});

describe("search", () => {
  it("folds umlauts and ß", () => {
    expect(fold("Straße")).toBe("strasse");
    expect(fold("Müller")).toBe("mueller");
    expect(queryForms("fur")).toContain("fur");
  });
  it("finds words typed without special keys and ranks exact hits first", () => {
    const items = [
      { search: searchEntry("Frühstück", ["colazione"]) },
      { search: searchEntry("für", ["per"]) },
      { search: searchEntry("Führung", ["visita guidata"]) },
    ];
    expect(rankItems(items, "fur")[0].search.primary).toBe("für");
    expect(rankItems(items, "fuer")[0].search.primary).toBe("für");
    expect(rankItems(items, "colazione")[0].search.primary).toBe("Frühstück");
  });
});

describe("French answers", () => {
  it("accepts a typographic apostrophe", () => {
    expect(checkAnswer("J’ai", ["J'ai"]).kind).toBe("correct");
  });
  it("accepts missing accents as spelling", () => {
    expect(checkAnswer("tres", ["très"]).kind).toBe("spelling");
  });
});

describe("checkAnswer, Russian typed in Latin", () => {
  it("accepts the common transliterations as spelling", () => {
    expect(checkAnswer("Счет", ["Счёт"]).kind).toBe("spelling");
    expect(checkAnswer("privet", ["приве́т"]).kind).toBe("spelling");
    expect(checkAnswer("horosho", ["хорошо́"]).kind).toBe("spelling");
    expect(checkAnswer("khorosho", ["хорошо́"]).kind).toBe("spelling");
    expect(checkAnswer("čaj", ["чай"]).kind).toBe("spelling");
    expect(checkAnswer("schi", ["щи"]).kind).toBe("spelling");
    expect(checkAnswer("zhena", ["жена́"]).kind).toBe("spelling");
    expect(checkAnswer("ja", ["я"]).kind).toBe("spelling");
    expect(checkAnswer("tsvet", ["цвет"]).kind).toBe("spelling");
  });
  it("still rejects a different word", () => {
    expect(checkAnswer("poka", ["приве́т"]).kind).toBe("wrong");
    expect(checkAnswer("ты", ["вы"]).kind).toBe("wrong");
  });
});

describe("latinToTranslit", () => {
  it("respells Italian and scholarly Latin as the index transliteration", async () => {
    const { latinToTranslit } = await import("./search");
    expect(latinToTranslit("zdravstvujte")).toBe("zdravstvuyte");
    expect(latinToTranslit("horosho")).toBe("khorosho");
    expect(latinToTranslit("šči")).toBe("shchi");
    expect(latinToTranslit("cvet")).toBe("tsvet");
    expect(latinToTranslit("privet")).toBeNull();
    expect(latinToTranslit("привет")).toBeNull();
  });
});

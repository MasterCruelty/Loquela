import { describe, expect, it } from "vitest";
import { CASES, declinePhrase, singularForm, type NounForms } from "./decline";

const mann: NounForms = { word: "Mann", gender: "m", plural: "Männer" };
const frau: NounForms = { word: "Frau", gender: "f", plural: "Frauen" };
const haus: NounForms = { word: "Haus", gender: "n", plural: "Häuser" };
const auto: NounForms = { word: "Auto", gender: "n", plural: "Autos" };
const junge: NounForms = { word: "Junge", gender: "m", plural: "Jungen", declension: "n" };
const student: NounForms = { word: "Student", gender: "m", plural: "Studenten", declension: "n" };
const herr: NounForms = { word: "Herr", gender: "m", plural: "Herren", declension: "n" };
const deutscher: NounForms = { word: "Deutsche", gender: "m", plural: "Deutsche", declension: "adj" };

const texts = (noun: NounForms, adj: string, det: Parameters<typeof declinePhrase>[2], number: "sg" | "pl" = "sg") =>
  CASES.map((k) => declinePhrase(noun, adj, det, k, number)?.text);

describe("declinePhrase", () => {
  it("weak declension after der", () => {
    expect(texts(mann, "alt", "definite")).toEqual(["der alte Mann", "den alten Mann", "dem alten Mann", "des alten Mannes"]);
    expect(texts(haus, "klein", "definite", "pl")).toEqual([
      "die kleinen Häuser",
      "die kleinen Häuser",
      "den kleinen Häusern",
      "der kleinen Häuser",
    ]);
  });
  it("mixed declension after ein", () => {
    expect(texts(haus, "klein", "indefinite")).toEqual([
      "ein kleines Haus",
      "ein kleines Haus",
      "einem kleinen Haus",
      "eines kleinen Hauses",
    ]);
    expect(texts(frau, "jung", "indefinite")).toEqual(["eine junge Frau", "eine junge Frau", "einer jungen Frau", "einer jungen Frau"]);
  });
  it("strong declension without article", () => {
    expect(texts(mann, "gut", "none")).toEqual(["guter Mann", "guten Mann", "gutem Mann", "guten Mannes"]);
    expect(texts(haus, "groß", "indefinite", "pl")).toEqual(["große Häuser", "große Häuser", "großen Häusern", "großer Häuser"]);
  });
  it("kein and possessives in the plural", () => {
    expect(texts(auto, "neu", "kein", "pl")).toEqual(["keine neuen Autos", "keine neuen Autos", "keinen neuen Autos", "keiner neuen Autos"]);
    expect(declinePhrase(frau, "", "possessive", "Dativ", "sg", "euer")?.text).toBe("eurer Frau");
  });
  it("adjective stems", () => {
    expect(declinePhrase(haus, "teuer", "indefinite", "Nominativ", "sg")?.text).toBe("ein teures Haus");
    expect(declinePhrase(haus, "dunkel", "definite", "Nominativ", "sg")?.text).toBe("das dunkle Haus");
    expect(declinePhrase(haus, "hoch", "definite", "Nominativ", "sg")?.text).toBe("das hohe Haus");
    expect(declinePhrase(auto, "lila", "indefinite", "Nominativ", "sg")?.text).toBe("ein lila Auto");
  });
  it("n-Deklination", () => {
    expect(texts(junge, "", "definite")).toEqual(["der Junge", "den Jungen", "dem Jungen", "des Jungen"]);
    expect(texts(student, "", "definite")).toEqual(["der Student", "den Studenten", "dem Studenten", "des Studenten"]);
    expect(texts(herr, "", "definite")).toEqual(["der Herr", "den Herrn", "dem Herrn", "des Herrn"]);
  });
  it("adjectival nouns", () => {
    expect(texts(deutscher, "", "definite")).toEqual(["der Deutsche", "den Deutschen", "dem Deutschen", "des Deutschen"]);
    expect(declinePhrase(deutscher, "", "indefinite", "Nominativ", "sg")?.text).toBe("ein Deutscher");
  });
  it("genitive endings", () => {
    expect(singularForm({ word: "Zeugnis", gender: "n", plural: "Zeugnisse" }, "Genitiv")).toBe("Zeugnisses");
    expect(singularForm({ word: "Computer", gender: "m", plural: "Computer" }, "Genitiv")).toBe("Computers");
    expect(singularForm({ word: "Tisch", gender: "m", plural: "Tische" }, "Genitiv")).toBe("Tisches");
    expect(singularForm({ word: "Auto", gender: "n", plural: "Autos" }, "Genitiv")).toBe("Autos");
    expect(singularForm({ word: "Bahnhof", gender: "m", plural: "Bahnhöfe" }, "Genitiv")).toBe("Bahnhofs");
  });
});

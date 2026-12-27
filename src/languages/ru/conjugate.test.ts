import { describe, expect, it } from "vitest";
import { conjugateRu, plain, verbForms } from "./conjugate";

const pres = (verb: string, note?: string) => conjugateRu(verb, note)!.present;

describe("Russian conjugation", () => {
  it("conjugates regular verbs without a note", () => {
    expect(pres("чита́ть")).toEqual(["чита́ю", "чита́ешь", "чита́ет", "чита́ем", "чита́ете", "чита́ют"]);
    expect(pres("говори́ть")).toEqual(["говорю́", "говори́шь", "говори́т", "говори́м", "говори́те", "говоря́т"]);
    expect(pres("рисова́ть")).toEqual(["рису́ю", "рису́ешь", "рису́ет", "рису́ем", "рису́ете", "рису́ют"]);
    expect(pres("гуля́ть")).toEqual(["гуля́ю", "гуля́ешь", "гуля́ет", "гуля́ем", "гуля́ете", "гуля́ют"]);
  });

  it("follows the note for irregular presents, with the stress of the second person", () => {
    expect(pres("писа́ть", "ipf; пишу́, пи́шешь")).toEqual(["пишу́", "пи́шешь", "пи́шет", "пи́шем", "пи́шете", "пи́шут"]);
    expect(pres("жить", "ipf; живу́, живёшь")).toEqual(["живу́", "живёшь", "живёт", "живём", "живёте", "живу́т"]);
    expect(pres("мочь", "ipf; могу́, мо́жешь; past мог, могла́")).toEqual(["могу́", "мо́жешь", "мо́жет", "мо́жем", "мо́жете", "мо́гут"]);
    expect(pres("люби́ть", "ipf; люблю́, лю́бишь")).toEqual(["люблю́", "лю́бишь", "лю́бит", "лю́бим", "лю́бите", "лю́бят"]);
    expect(pres("смотре́ть", "ipf; смотрю́, смо́тришь")).toEqual(["смотрю́", "смо́тришь", "смо́трит", "смо́трим", "смо́трите", "смо́трят"]);
    expect(pres("спать", "ipf; сплю, спишь")).toEqual(["сплю", "спишь", "спит", "спим", "спите", "спят"]);
    expect(pres("слы́шать", "ipf; слы́шу, слы́шишь")).toEqual(["слы́шу", "слы́шишь", "слы́шит", "слы́шим", "слы́шите", "слы́шат"]);
  });

  it("builds the past, also irregular", () => {
    expect(conjugateRu("чита́ть")!.past).toEqual(["чита́л", "чита́ла", "чита́ло", "чита́ли"]);
    expect(conjugateRu("идти́", "ipf; иду́, идёшь; past шёл, шла")!.past).toEqual(["шёл", "шла", "шло", "шли"]);
    expect(conjugateRu("мочь", "ipf; могу́, мо́жешь; past мог, могла́")!.past).toEqual(["мог", "могла́", "могло́", "могли́"]);
  });

  it("handles reflexive verbs", () => {
    const c = conjugateRu("занима́ться")!;
    expect(c.present).toEqual(["занима́юсь", "занима́ешься", "занима́ется", "занима́емся", "занима́етесь", "занима́ются"]);
    expect(c.past[1]).toBe("занима́лась");
  });

  it("gives the imperative", () => {
    expect(conjugateRu("чита́ть")!.imperative).toEqual(["чита́й", "чита́йте"]);
    expect(conjugateRu("говори́ть")!.imperative).toEqual(["говори́", "говори́те"]);
    expect(conjugateRu("писа́ть", "ipf; пишу́, пи́шешь")!.imperative).toEqual(["пиши́", "пиши́те"]);
    expect(conjugateRu("встать", "pf; вста́ну, вста́нешь; imp встань")!.imperative).toEqual(["встань", "вста́ньте".replace("́", "")]);
  });

  it("uses the whole present when given", () => {
    expect(pres("хоте́ть", "ipf; pres хочу́, хо́чешь, хо́чет, хоти́м, хоти́те, хотя́т")[3]).toBe("хоти́м");
  });

  it("labels the perfective present as future", () => {
    const c = conjugateRu("написа́ть", "pf; напишу́, напи́шешь")!;
    expect(c.tenses[0].it).toContain("futuro");
    expect(c.tenses.some((t) => t.id === "future")).toBe(false);
  });

  it("lists forms for the dictionary", () => {
    const forms = verbForms(conjugateRu("чита́ть")!).map(plain);
    expect(forms).toEqual(expect.arrayContaining(["читаю", "читала", "читай", "читая", "читающий", "читающая"]));
  });

  it("rejects what is not an infinitive", () => {
    expect(conjugateRu("стол")).toBeNull();
  });
});

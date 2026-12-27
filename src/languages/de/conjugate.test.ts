import { describe, expect, it } from "vitest";
import { conjugate, inflectedForms, splitVerb } from "./conjugate";

function c(verb: string) {
  const result = conjugate(verb);
  if (!result) throw new Error(`not conjugated: ${verb}`);
  return result;
}

describe("present tense", () => {
  it.each([
    ["machen", ["mache", "machst", "macht", "machen", "macht", "machen"]],
    ["arbeiten", ["arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitet", "arbeiten"]],
    ["öffnen", ["öffne", "öffnest", "öffnet", "öffnen", "öffnet", "öffnen"]],
    ["rechnen", ["rechne", "rechnest", "rechnet", "rechnen", "rechnet", "rechnen"]],
    ["wohnen", ["wohne", "wohnst", "wohnt", "wohnen", "wohnt", "wohnen"]],
    ["heißen", ["heiße", "heißt", "heißt", "heißen", "heißt", "heißen"]],
    ["tanzen", ["tanze", "tanzt", "tanzt", "tanzen", "tanzt", "tanzen"]],
    ["sammeln", ["sammle", "sammelst", "sammelt", "sammeln", "sammelt", "sammeln"]],
    ["ändern", ["ändere", "änderst", "ändert", "ändern", "ändert", "ändern"]],
    ["feiern", ["feiere", "feierst", "feiert", "feiern", "feiert", "feiern"]],
    ["fahren", ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"]],
    ["geben", ["gebe", "gibst", "gibt", "geben", "gebt", "geben"]],
    ["lesen", ["lese", "liest", "liest", "lesen", "lest", "lesen"]],
    ["halten", ["halte", "hältst", "hält", "halten", "haltet", "halten"]],
    ["finden", ["finde", "findest", "findet", "finden", "findet", "finden"]],
    ["sein", ["bin", "bist", "ist", "sind", "seid", "sind"]],
    ["haben", ["habe", "hast", "hat", "haben", "habt", "haben"]],
    ["werden", ["werde", "wirst", "wird", "werden", "werdet", "werden"]],
    ["können", ["kann", "kannst", "kann", "können", "könnt", "können"]],
    ["mögen", ["mag", "magst", "mag", "mögen", "mögt", "mögen"]],
    ["wissen", ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"]],
    ["tun", ["tue", "tust", "tut", "tun", "tut", "tun"]],
    ["anrufen", ["rufe an", "rufst an", "ruft an", "rufen an", "ruft an", "rufen an"]],
    ["einladen", ["lade ein", "lädst ein", "lädt ein", "laden ein", "ladet ein", "laden ein"]],
    ["verstehen", ["verstehe", "verstehst", "versteht", "verstehen", "versteht", "verstehen"]],
    ["sich freuen", ["freue mich", "freust dich", "freut sich", "freuen uns", "freut euch", "freuen sich"]],
    ["sich vorstellen", ["stelle mich vor", "stellst dich vor", "stellt sich vor", "stellen uns vor", "stellt euch vor", "stellen sich vor"]],
  ])("%s", (verb, forms) => {
    expect(c(verb).praesens).toEqual(forms);
  });
});

describe("Präteritum", () => {
  it.each([
    ["machen", ["machte", "machtest", "machte", "machten", "machtet", "machten"]],
    ["arbeiten", ["arbeitete", "arbeitetest", "arbeitete", "arbeiteten", "arbeitetet", "arbeiteten"]],
    ["kommen", ["kam", "kamst", "kam", "kamen", "kamt", "kamen"]],
    ["finden", ["fand", "fandest", "fand", "fanden", "fandet", "fanden"]],
    ["essen", ["aß", "aßest", "aß", "aßen", "aßt", "aßen"]],
    ["bringen", ["brachte", "brachtest", "brachte", "brachten", "brachtet", "brachten"]],
    ["sein", ["war", "warst", "war", "waren", "wart", "waren"]],
    ["schreien", ["schrie", "schriest", "schrie", "schrien", "schriet", "schrien"]],
    ["ankommen", ["kam an", "kamst an", "kam an", "kamen an", "kamt an", "kamen an"]],
    ["bekommen", ["bekam", "bekamst", "bekam", "bekamen", "bekamt", "bekamen"]],
  ])("%s", (verb, forms) => {
    expect(c(verb).praeteritum).toEqual(forms);
  });
});

describe("Partizip II and auxiliary", () => {
  it.each([
    ["machen", "gemacht", "haben"],
    ["arbeiten", "gearbeitet", "haben"],
    ["studieren", "studiert", "haben"],
    ["bezahlen", "bezahlt", "haben"],
    ["erzählen", "erzählt", "haben"],
    ["aufmachen", "aufgemacht", "haben"],
    ["ausprobieren", "ausprobiert", "haben"],
    ["vorbereiten", "vorbereitet", "haben"],
    ["begleiten", "begleitet", "haben"],
    ["gehören", "gehört", "haben"],
    ["beenden", "beendet", "haben"],
    ["erinnern", "erinnert", "haben"],
    ["beantworten", "beantwortet", "haben"],
    ["antworten", "geantwortet", "haben"],
    ["übersetzen", "übersetzt", "haben"],
    ["wiederholen", "wiederholt", "haben"],
    ["übernachten", "übernachtet", "haben"],
    ["umarmen", "umarmt", "haben"],
    ["gehen", "gegangen", "sein"],
    ["kommen", "gekommen", "sein"],
    ["ankommen", "angekommen", "sein"],
    ["bekommen", "bekommen", "haben"],
    ["verstehen", "verstanden", "haben"],
    ["aufstehen", "aufgestanden", "sein"],
    ["einschlafen", "eingeschlafen", "sein"],
    ["umsteigen", "umgestiegen", "sein"],
    ["umziehen", "umgezogen", "sein"],
    ["fernsehen", "ferngesehen", "haben"],
    ["kennenlernen", "kennengelernt", "haben"],
    ["teilnehmen", "teilgenommen", "haben"],
    ["reisen", "gereist", "sein"],
    ["passieren", "passiert", "sein"],
    ["aufwachen", "aufgewacht", "sein"],
    ["denken", "gedacht", "haben"],
    ["nachdenken", "nachgedacht", "haben"],
    ["empfehlen", "empfohlen", "haben"],
    ["vergessen", "vergessen", "haben"],
    ["gefallen", "gefallen", "haben"],
    ["sein", "gewesen", "sein"],
    ["bleiben", "geblieben", "sein"],
    ["verbieten", "verboten", "haben"],
    ["entscheiden", "entschieden", "haben"],
    ["sich anziehen", "angezogen", "haben"],
  ])("%s → %s (%s)", (verb, partizip, aux) => {
    const result = c(verb);
    expect(result.partizip2).toBe(partizip);
    expect(result.aux).toBe(aux);
  });
});

describe("compound tenses", () => {
  it("builds the Perfekt with the reflexive pronoun after the auxiliary", () => {
    expect(c("sich freuen").perfekt[0]).toBe("habe mich gefreut");
  });
  it("builds the Futur I", () => {
    expect(c("anrufen").futur1[1]).toBe("wirst anrufen");
  });
  it("uses the proper Konjunktiv II where common", () => {
    expect(c("kommen").konjunktiv2).toEqual(["käme", "kämest", "käme", "kämen", "kämet", "kämen"]);
    expect(c("sein").konjunktiv2).toEqual(["wäre", "wärst", "wäre", "wären", "wärt", "wären"]);
    expect(c("können").konjunktiv2?.[0]).toBe("könnte");
    expect(c("machen").konjunktiv2).toBeUndefined();
    expect(c("machen").konjunktiv2Wuerde[0]).toBe("würde machen");
  });
  it("builds the Konjunktiv II of the past", () => {
    expect(c("gehen").konjunktiv2Past[0]).toBe("wäre gegangen");
    expect(c("machen").konjunktiv2Past[2]).toBe("hätte gemacht");
  });
  it("builds the Passiv only for haben-verbs", () => {
    expect(c("bauen").passivPraesens?.[2]).toBe("wird gebaut");
    expect(c("bauen").passivPraeteritum?.[2]).toBe("wurde gebaut");
    expect(c("gehen").passivPraesens).toBeUndefined();
  });
});

describe("imperative", () => {
  it.each([
    ["machen", ["mach!", "macht!", "machen Sie!"]],
    ["arbeiten", ["arbeite!", "arbeitet!", "arbeiten Sie!"]],
    ["geben", ["gib!", "gebt!", "geben Sie!"]],
    ["nehmen", ["nimm!", "nehmt!", "nehmen Sie!"]],
    ["lesen", ["lies!", "lest!", "lesen Sie!"]],
    ["essen", ["iss!", "esst!", "essen Sie!"]],
    ["sprechen", ["sprich!", "sprecht!", "sprechen Sie!"]],
    ["fahren", ["fahr!", "fahrt!", "fahren Sie!"]],
    ["schlafen", ["schlaf!", "schlaft!", "schlafen Sie!"]],
    ["sein", ["sei!", "seid!", "seien Sie!"]],
    ["anrufen", ["ruf an!", "ruft an!", "rufen Sie an!"]],
    ["sich beeilen", ["beeil dich!", "beeilt euch!", "beeilen Sie sich!"]],
    ["sammeln", ["sammle!", "sammelt!", "sammeln Sie!"]],
    ["vergessen", ["vergiss!", "vergesst!", "vergessen Sie!"]],
    ["treten", ["tritt!", "tretet!", "treten Sie!"]],
  ])("%s", (verb, forms) => {
    expect(c(verb).imperativ).toEqual(forms);
  });
});

describe("prefix detection", () => {
  it.each([
    ["anrufen", "an", ""],
    ["vorbereiten", "vor", "be"],
    ["antworten", "", ""],
    ["angeln", "", ""],
    ["bezahlen", "", "be"],
    ["beten", "", ""],
    ["gehen", "", ""],
    ["zurückgeben", "zurück", ""],
    ["zumachen", "zu", ""],
  ])("%s", (verb, separable, inseparable) => {
    const parts = splitVerb(verb);
    expect(parts.separable).toBe(separable);
    expect(parts.inseparable).toBe(inseparable);
  });
});

describe("inflected forms", () => {
  it("maps forms back to the infinitive", () => {
    const forms = inflectedForms(c("anrufen"));
    expect(forms).toContain("rief");
    expect(forms).toContain("angerufen");
    expect(forms).toContain("anruft");
    expect(forms).toContain("anzurufen");
  });
  it("rejects input that is not an infinitive", () => {
    expect(conjugate("Haus!")).toBeNull();
    expect(conjugate("ging")).toBeNull();
  });
});

describe("fixed phrases", () => {
  it("keeps the object and makes the reflexive dative", () => {
    const c = conjugate("sich Sorgen machen")!;
    expect(c.praesens[0]).toBe("mache mir Sorgen");
    expect(c.perfekt[2]).toBe("hat sich Sorgen gemacht");
    expect(c.imperativ?.[0]).toBe("mach dir Sorgen!");
  });
  it("handles phrases without sich", () => {
    expect(conjugate("Rad fahren")!.perfekt[0]).toBe("bin Rad gefahren");
  });
  it("handles möchten and more prefixes", () => {
    expect(conjugate("möchten")!.praesens[1]).toBe("möchtest");
    expect(conjugate("darstellen")!.partizip2).toBe("dargestellt");
    expect(conjugate("hervorheben")!.praesens[2]).toBe("hebt hervor");
    expect(conjugate("sich durchsetzen")!.praesens[2]).toBe("setzt sich durch");
    expect(conjugate("abbiegen")!.aux).toBe("sein");
  });
});

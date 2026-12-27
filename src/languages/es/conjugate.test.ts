import { describe, expect, it } from "vitest";
import { conjugate } from "./conjugate";

const t = (verb: string, id: string) => conjugate(verb)!.tenses.find((x) => x.id === id)!.forms;

describe("Spanish conjugation", () => {
  it.each([
    ["hablar", "presente", ["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"]],
    ["comer", "indefinido", ["comí", "comiste", "comió", "comimos", "comisteis", "comieron"]],
    ["vivir", "imperfecto", ["vivía", "vivías", "vivía", "vivíamos", "vivíais", "vivían"]],
    ["pensar", "presente", ["pienso", "piensas", "piensa", "pensamos", "pensáis", "piensan"]],
    ["poder", "presente", ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"]],
    ["pedir", "indefinido", ["pedí", "pediste", "pidió", "pedimos", "pedisteis", "pidieron"]],
    ["dormir", "subjuntivo", ["duerma", "duermas", "duerma", "durmamos", "durmáis", "duerman"]],
    ["sentir", "subjuntivo", ["sienta", "sientas", "sienta", "sintamos", "sintáis", "sientan"]],
    ["tener", "presente", ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"]],
    ["tener", "indefinido", ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"]],
    ["tener", "futuro", ["tendré", "tendrás", "tendrá", "tendremos", "tendréis", "tendrán"]],
    ["tener", "subjuntivoImperfecto", ["tuviera", "tuvieras", "tuviera", "tuviéramos", "tuvierais", "tuvieran"]],
    ["hacer", "indefinido", ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"]],
    ["decir", "indefinido", ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"]],
    ["decir", "presente", ["digo", "dices", "dice", "decimos", "decís", "dicen"]],
    ["ir", "presente", ["voy", "vas", "va", "vamos", "vais", "van"]],
    ["ser", "imperfecto", ["era", "eras", "era", "éramos", "erais", "eran"]],
    ["conocer", "presente", ["conozco", "conoces", "conoce", "conocemos", "conocéis", "conocen"]],
    ["conducir", "indefinido", ["conduje", "condujiste", "condujo", "condujimos", "condujisteis", "condujeron"]],
    ["leer", "indefinido", ["leí", "leíste", "leyó", "leímos", "leísteis", "leyeron"]],
    ["construir", "presente", ["construyo", "construyes", "construye", "construimos", "construís", "construyen"]],
    ["buscar", "indefinido", ["busqué", "buscaste", "buscó", "buscamos", "buscasteis", "buscaron"]],
    ["empezar", "subjuntivo", ["empiece", "empieces", "empiece", "empecemos", "empecéis", "empiecen"]],
    ["jugar", "subjuntivo", ["juegue", "juegues", "juegue", "juguemos", "juguéis", "jueguen"]],
    ["seguir", "presente", ["sigo", "sigues", "sigue", "seguimos", "seguís", "siguen"]],
    ["elegir", "subjuntivo", ["elija", "elijas", "elija", "elijamos", "elijáis", "elijan"]],
    ["ver", "subjuntivo", ["vea", "veas", "vea", "veamos", "veáis", "vean"]],
    ["oír", "indefinido", ["oí", "oíste", "oyó", "oímos", "oísteis", "oyeron"]],
    ["enviar", "presente", ["envío", "envías", "envía", "enviamos", "enviáis", "envían"]],
    ["mantener", "presente", ["mantengo", "mantienes", "mantiene", "mantenemos", "mantenéis", "mantienen"]],
    ["sonreír", "presente", ["sonrío", "sonríes", "sonríe", "sonreímos", "sonreís", "sonríen"]],
    ["levantarse", "presente", ["me levanto", "te levantas", "se levanta", "nos levantamos", "os levantáis", "se levantan"]],
    ["hablar", "perfecto", ["he hablado", "has hablado", "ha hablado", "hemos hablado", "habéis hablado", "han hablado"]],
  ])("%s %s", (verb, tense, forms) => {
    expect(t(verb, tense)).toEqual(forms);
  });

  it.each([
    ["hablar", ["habla", "hable", "hablemos", "hablad", "hablen"]],
    ["tener", ["ten", "tenga", "tengamos", "tened", "tengan"]],
    ["hacer", ["haz", "haga", "hagamos", "haced", "hagan"]],
    ["ir", ["ve", "vaya", "vayamos", "id", "vayan"]],
    ["mantener", ["mantén", "mantenga", "mantengamos", "mantened", "mantengan"]],
    ["levantarse", ["levántate", "levántese", "levantémonos", "levantaos", "levántense"]],
    ["vestirse", ["vístete", "vístase", "vistámonos", "vestíos", "vístanse"]],
    ["sentarse", ["siéntate", "siéntese", "sentémonos", "sentaos", "siéntense"]],
  ])("imperativo %s", (verb, forms) => {
    expect(conjugate(verb)!.imperative.affirmative).toEqual(forms);
  });

  it("gerund and participle", () => {
    expect([conjugate("leer")!.gerund, conjugate("pedir")!.gerund, conjugate("dormir")!.gerund, conjugate("ir")!.gerund]).toEqual(["leyendo", "pidiendo", "durmiendo", "yendo"]);
    expect([conjugate("escribir")!.participle, conjugate("volver")!.participle, conjugate("leer")!.participle, conjugate("suponer")!.participle]).toEqual(["escrito", "vuelto", "leído", "supuesto"]);
    expect(conjugate("levantarse")!.gerund).toBe("levantándose");
  });
});

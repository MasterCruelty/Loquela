import { describe, expect, it } from "vitest";
import { conjugate, inflectedForms } from "./conjugate";

const t = (verb: string, id: string) => conjugate(verb)!.tenses.find((x) => x.id === id)!.forms;

describe("French conjugation", () => {
  it.each([
    ["parler", "present", "parle parles parle parlons parlez parlent"],
    ["finir", "present", "finis finis finit finissons finissez finissent"],
    ["vendre", "present", "vends vends vend vendons vendez vendent"],
    ["commencer", "present", "commence commences commence commençons commencez commencent"],
    ["commencer", "imparfait", "commençais commençais commençait commencions commenciez commençaient"],
    ["manger", "present", "mange manges mange mangeons mangez mangent"],
    ["manger", "passeSimple", "mangeai mangeas mangea mangeâmes mangeâtes mangèrent"],
    ["lever", "present", "lève lèves lève levons levez lèvent"],
    ["acheter", "futur", "achèterai achèteras achètera achèterons achèterez achèteront"],
    ["appeler", "present", "appelle appelles appelle appelons appelez appellent"],
    ["jeter", "futur", "jetterai jetteras jettera jetterons jetterez jetteront"],
    ["préférer", "present", "préfère préfères préfère préférons préférez préfèrent"],
    ["préférer", "futur", "préférerai préféreras préférera préférerons préférerez préféreront"],
    ["nettoyer", "present", "nettoie nettoies nettoie nettoyons nettoyez nettoient"],
    ["fermer", "present", "ferme fermes ferme fermons fermez ferment"],
    ["être", "present", "suis es est sommes êtes sont"],
    ["être", "imparfait", "étais étais était étions étiez étaient"],
    ["avoir", "subjonctif", "aie aies ait ayons ayez aient"],
    ["aller", "futur", "irai iras ira irons irez iront"],
    ["aller", "subjonctif", "aille ailles aille allions alliez aillent"],
    ["faire", "subjonctif", "fasse fasses fasse fassions fassiez fassent"],
    ["prendre", "subjonctif", "prenne prennes prenne prenions preniez prennent"],
    ["comprendre", "present", "comprends comprends comprend comprenons comprenez comprennent"],
    ["devenir", "futur", "deviendrai deviendras deviendra deviendrons deviendrez deviendront"],
    ["pouvoir", "subjonctif", "puisse puisses puisse puissions puissiez puissent"],
    ["vouloir", "conditionnel", "voudrais voudrais voudrait voudrions voudriez voudraient"],
    ["connaître", "present", "connais connais connaît connaissons connaissez connaissent"],
    ["reconnaître", "passeSimple", "reconnus reconnus reconnut reconnûmes reconnûtes reconnurent"],
    ["craindre", "present", "crains crains craint craignons craignez craignent"],
    ["conduire", "present", "conduis conduis conduit conduisons conduisez conduisent"],
    ["recevoir", "present", "reçois reçois reçoit recevons recevez reçoivent"],
    ["décevoir", "present", "déçois déçois déçoit décevons décevez déçoivent"],
    ["décrire", "present", "décris décris décrit décrivons décrivez décrivent"],
    ["venir", "passeSimple", "vins vins vint vînmes vîntes vinrent"],
    ["dire", "present", "dis dis dit disons dites disent"],
    ["interdire", "present", "interdis interdis interdit interdisons interdisez interdisent"],
    ["permettre", "present", "permets permets permet permettons permettez permettent"],
    ["ouvrir", "present", "ouvre ouvres ouvre ouvrons ouvrez ouvrent"],
    ["découvrir", "present", "découvre découvres découvre découvrons découvrez découvrent"],
    ["boire", "subjonctif", "boive boives boive buvions buviez boivent"],
    ["savoir", "subjonctif", "sache saches sache sachions sachiez sachent"],
  ])("%s %s", (verb, tense, forms) => {
    expect(t(verb, tense)).toEqual(forms.split(" "));
  });

  it("forms compound tenses with avoir or être and agrees with être", () => {
    expect(t("parler", "passeCompose")[0]).toBe("ai parlé");
    expect(t("aller", "passeCompose")[0]).toBe("suis allé(e)");
    expect(t("aller", "passeCompose")[3]).toBe("sommes allé(e)s");
    expect(t("venir", "plusQueParfait")[2]).toBe("était venu(e)");
  });

  it("conjugates pronominal verbs with elision", () => {
    const c = conjugate("s'appeler")!;
    expect(c.display).toBe("s'appeler");
    expect(t("s'appeler", "present")).toEqual(["m'appelle", "t'appelles", "s'appelle", "nous appelons", "vous appelez", "s'appellent"]);
    expect(t("se lever", "present")[0]).toBe("me lève");
    expect(t("se lever", "passeCompose")[0]).toBe("me suis levé(e)");
    expect(c.imperative.affirmative).toEqual(["appelle-toi", "appelons-nous", "appelez-vous"]);
    expect(conjugate("se lever")!.imperative.negative[0]).toBe("ne te lève pas");
  });

  it("gives the imperative", () => {
    expect(conjugate("parler")!.imperative.affirmative).toEqual(["parle", "parlons", "parlez"]);
    expect(conjugate("être")!.imperative.affirmative).toEqual(["sois", "soyons", "soyez"]);
    expect(conjugate("finir")!.imperative.affirmative).toEqual(["finis", "finissons", "finissez"]);
    expect(conjugate("aller")!.imperative.negative[0]).toBe("ne va pas");
    expect(conjugate("écouter")!.imperative.negative[0]).toBe("n'écoute pas");
  });

  it("handles impersonal verbs", () => {
    expect(t("falloir", "present")[2]).toBe("faut");
    expect(t("pleuvoir", "futur")[2]).toBe("pleuvra");
    expect(t("falloir", "subjonctif")[2]).toBe("faille");
  });

  it("knows participles", () => {
    expect(conjugate("prendre")!.participle).toBe("pris");
    expect(conjugate("finir")!.presentParticiple).toBe("finissant");
    expect(conjugate("faire")!.presentParticiple).toBe("faisant");
    expect(conjugate("savoir")!.presentParticiple).toBe("sachant");
    expect(inflectedForms(conjugate("prendre")!)).toEqual(expect.arrayContaining(["prise", "prises", "prenne", "prit", "prendrait"]));
    expect(inflectedForms(conjugate("se lever")!)).toEqual(expect.arrayContaining(["lève", "levée", "levons"]));
  });

  it("rejects what is not an infinitive", () => {
    expect(conjugate("maison")).toBeNull();
    expect(conjugate("")).toBeNull();
  });
});

import { AUX_OVERRIDES, STRONG_VERBS, WEAK_SEIN_VERBS, type StrongVerb } from "./strongVerbs";

/** Grammatical persons in table order. */
export const PERSONS = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"] as const;

/** Six forms, one per person. */
export type SixForms = [string, string, string, string, string, string];

/** Separable prefixes, longest first so "zurück" wins over "zu". */
const SEPARABLE_PREFIXES = [
  "auseinander", "zusammen", "herunter", "hervor", "dar", "herein", "heraus", "hinaus", "hinein", "zurück", "kennen", "weiter",
  "vorbei", "voran", "statt", "hoch", "frei", "dabei", "dazu", "bereit", "dazwischen", "herum", "hinunter", "herauf", "hinauf", "nach", "fest", "fort", "fern", "heim", "hinzu", "teil", "her",
  "hin", "los", "mit", "vor", "weg", "weh", "auf", "aus", "bei", "ein", "ab", "an", "zu",
].sort((a, b) => b.length - a.length);

/** Prefixes that stay attached and take no ge- in the Partizip II. */
const INSEPARABLE_PREFIXES = [
  "wieder", "wider", "hinter", "unter", "durch", "über", "miss", "emp", "ent", "ver", "zer", "be", "er", "ge", "um",
];

/**
 * Verbs whose um/wieder/durch/unter prefix separates (umsteigen → ich steige um), against the default
 * that these prefixes stay attached (übersetzen, unterschreiben, wiederholen, umarmen).
 */
const SEPARABLE_EXCEPTIONS: Record<string, string> = {
  umsteigen: "um",
  ummelden: "um",
  umziehen: "um",
  umtauschen: "um",
  umdrehen: "um",
  umbringen: "um",
  umfallen: "um",
  umkommen: "um",
  umschalten: "um",
  umbauen: "um",
  wiedersehen: "wieder",
  wiederkommen: "wieder",
  wiedergeben: "wieder",
  durchführen: "durch",
  durchlesen: "durch",
  durchfallen: "durch",
  untergehen: "unter",
  durchsetzen: "durch",
  unterbringen: "unter",
};

/** Verbs that begin like a prefixed verb but are simplex (beten is not be + ten). */
const NOT_PREFIXED = new Set([
  "beten", "erben", "ernten", "enden", "bellen", "antworten", "angeln", "abonnieren", "eignen",
  "eilen", "ehren", "ahnen", "atmen", "baden", "beben", "betteln", "heizen", "hindern", "herrschen",
  "loben", "losen", "mitteln", "weinen", "wecken", "wechseln", "zahlen", "zählen", "zeigen", "zögern",
  "zucken", "zünden", "gerben", "gären",
]);

/** Weak verbs whose root looks like a strong verb (bereiten is not be + reiten). */
const WEAK_DESPITE_ROOT = new Set(["bereiten", "begleiten", "verbreiten", "beleiden", "bewegen"] );

/** Consonant clusters a German syllable may start with. */
const ONSETS = [
  "schl", "schm", "schn", "schr", "schw", "spr", "str", "sch", "pfl", "pfr",
  "bl", "br", "ch", "dr", "fl", "fr", "gl", "gr", "kl", "kn", "kr", "pf", "pl", "pr", "qu", "sp", "st", "tr", "zw", "wr",
  "b", "c", "d", "f", "g", "h", "j", "k", "l", "m", "n", "p", "r", "s", "t", "v", "w", "z",
];

/** Return true when `rest` could be a verb on its own: five letters or more, a plausible onset, an -n ending. */
function looksLikeVerb(rest: string): boolean {
  if (rest.length < 5 || !rest.endsWith("n")) return false;
  if (STRONG_VERBS.has(rest)) return true;
  if (/^[aeiouäöü]/.test(rest)) return true;
  const onset = ONSETS.find((cluster) => rest.startsWith(cluster));
  return !!onset && /^[aeiouäöüy]/.test(rest.slice(onset.length));
}

/** Structure of an infinitive. */
export interface VerbParts {
  infinitive: string;
  /** Separable prefix ("an" in anrufen), "" when none. */
  separable: string;
  /** Inseparable prefix of the core ("ver" in verstehen, "be" in vorbereiten), "" when none. */
  inseparable: string;
  /** Verb after the separable prefix (rufen, verstehen, bereiten). */
  core: string;
  /** Simplex verb under every prefix (rufen, stehen, reiten). */
  root: string;
}

/**
 * Split `infinitive` into its prefixes: a separable prefix when the rest is a verb, then an
 * inseparable one when the rest is a verb.
 * @param knownVerbs infinitives the app knows, which make a split certain
 */
export function splitVerb(infinitive: string, knownVerbs: ReadonlySet<string> = new Set()): VerbParts {
  const word = infinitive.trim().toLowerCase();
  const isVerb = (rest: string) => STRONG_VERBS.has(rest) || knownVerbs.has(rest) || looksLikeVerb(rest);
  let separable = "";
  let core = word;
  const exception = SEPARABLE_EXCEPTIONS[word];
  if (exception) {
    separable = exception;
    core = word.slice(exception.length);
  } else if (!NOT_PREFIXED.has(word) && !STRONG_VERBS.has(word)) {
    const prefix = SEPARABLE_PREFIXES.find((p) => word.startsWith(p) && isVerb(word.slice(p.length)));
    if (prefix) {
      separable = prefix;
      core = word.slice(prefix.length);
    }
  }
  let inseparable = "";
  let root = core;
  if (!NOT_PREFIXED.has(core)) {
    for (const prefix of INSEPARABLE_PREFIXES) {
      if (!core.startsWith(prefix)) continue;
      const rest = core.slice(prefix.length);
      // A strong verb listed whole (beginnen, gewinnen, vergessen) is its own root.
      if (STRONG_VERBS.has(core) && !STRONG_VERBS.has(rest)) break;
      if (isVerb(rest) || /^[a-zäöü]{2,}ieren$/.test(rest)) {
        inseparable = prefix;
        root = rest;
        break;
      }
    }
  }
  return { infinitive: word, separable, inseparable, core, root };
}

/** Return the irregular record governing the core verb, re-prefixed from its root, or undefined for a weak verb. */
function strongRecord(parts: VerbParts): StrongVerb | undefined {
  const whole = STRONG_VERBS.get(parts.core);
  if (whole) return whole;
  if (!parts.inseparable || WEAK_DESPITE_ROOT.has(parts.core)) return undefined;
  const base = STRONG_VERBS.get(parts.root);
  if (!base) return undefined;
  const p = parts.inseparable;
  return {
    infinitive: parts.core,
    presentDu: base.presentDu ? p + base.presentDu : undefined,
    presentEr: base.presentEr ? p + base.presentEr : undefined,
    praeteritum: p + base.praeteritum,
    // Inseparable prefix: no ge- (verstehen → verstanden).
    partizip: p + (base.partizip.startsWith("ge") ? base.partizip.slice(2) : base.partizip),
    aux: base.aux,
    konjunktiv2: base.konjunktiv2 ? p + base.konjunktiv2 : undefined,
  };
}

/** Return true for verbs in -eln or -ern (sammeln, ändern, feiern). */
function isElnErn(core: string): boolean {
  return /e[lr]n$/.test(core);
}

/** Present stem: sammeln → sammel, arbeiten → arbeit, tun → tu. */
function stemOf(core: string): string {
  if (isElnErn(core)) return core.slice(0, -1);
  if (core.endsWith("en")) return core.slice(0, -2);
  return core.slice(0, -1);
}

/** Return true when endings need a linking e: arbeit-e-t, öffn-e-t, rechn-e-t, atm-e-t. */
function needsLinkingE(stem: string): boolean {
  if (/[td]$/.test(stem)) return true;
  if (/ch[mn]$/.test(stem)) return true;
  return /[^aeiouäöülrhmn][mn]$/.test(stem);
}

/** Return true when the stem ends in an s-sound, so the du-ending is -t (du heißt). */
function endsInSibilant(stem: string): boolean {
  return /(s|ß|z|x)$/.test(stem);
}

/** Modals and wissen: ich-form equals er-form. */
const PRETERITE_PRESENT = new Set(["können", "müssen", "dürfen", "sollen", "wollen", "mögen", "wissen"]);

/** Present tense of the core verb (without separable prefix). */
function presentCore(parts: VerbParts, strong: StrongVerb | undefined): SixForms {
  const { core, root } = parts;
  if (core === "sein") return ["bin", "bist", "ist", "sind", "seid", "sind"];
  const stem = stemOf(core);
  if (PRETERITE_PRESENT.has(core) && strong?.presentEr) {
    return [strong.presentEr, strong.presentDu!, strong.presentEr, core, stem + "t", core];
  }
  if (root === "tun") {
    const p = core.slice(0, -3);
    return [p + "tue", p + "tust", p + "tut", p + "tun", p + "tut", p + "tun"];
  }
  const link = needsLinkingE(stem);
  const wir = isElnErn(core) || !core.endsWith("en") ? stem + "n" : stem + "en";
  const ich = isElnErn(core) && stem.endsWith("el") ? stem.slice(0, -2) + "le" : stem + "e";
  const du = endsInSibilant(stem) ? stem + "t" : stem + (link ? "est" : "st");
  const er = stem + (link ? "et" : "t");
  return [ich, strong?.presentDu ?? du, strong?.presentEr ?? er, wir, er, wir];
}

/** Six forms from a past or Konjunktiv II er-form: kam → kamst, kamen; brachte → brachtest; käme → kämest. */
function pastForms(form: string): SixForms {
  if (form.endsWith("e")) {
    // Weak-pattern forms (machte, brachte, hätte, käme, schrie): endings -st, -n, -t on the form itself.
    return [form, form + "st", form, form + "n", form + "t", form + "n"];
  }
  const sibilant = /(s|ß|z|sch)$/.test(form);
  const dental = /[td]$/.test(form);
  return [
    form,
    form + (sibilant || dental ? "est" : "st"),
    form,
    form + "en",
    form + (dental ? "et" : "t"),
    form + "en",
  ];
}

/** Präteritum er-form of the core verb. */
function praeteritumOf(core: string, strong: StrongVerb | undefined): string {
  if (strong) return strong.praeteritum;
  const stem = stemOf(core);
  return stem + (needsLinkingE(stem) ? "ete" : "te");
}

/** Partizip II of the whole verb, separable prefix included. */
function partizipOf(parts: VerbParts, strong: StrongVerb | undefined): string {
  if (strong) return parts.separable + strong.partizip;
  const stem = stemOf(parts.core);
  const tail = stem + (needsLinkingE(stem) ? "et" : "t");
  // No ge- after an inseparable prefix or in -ieren verbs: bezahlt, studiert.
  const noGe = parts.inseparable || /ieren$/.test(parts.core);
  return parts.separable + (noGe ? tail : "ge" + tail);
}

/** Auxiliary of the Perfekt. Reflexive verbs always take haben. */
function auxOf(parts: VerbParts, strong: StrongVerb | undefined, reflexive: boolean): "haben" | "sein" {
  if (reflexive) return "haben";
  const override = AUX_OVERRIDES[parts.infinitive] ?? AUX_OVERRIDES[parts.core];
  if (override) return override;
  if (strong) return strong.aux;
  const weakSein = [parts.infinitive, parts.core, parts.root].some((v) => WEAK_SEIN_VERBS.has(v));
  return weakSein ? "sein" : "haben";
}

/** Reflexive pronouns, accusative and dative, per person. */
const REFLEXIVE: Record<"akk" | "dat", SixForms> = {
  akk: ["mich", "dich", "sich", "uns", "euch", "sich"],
  dat: ["mir", "dir", "sich", "uns", "euch", "sich"],
};

/**
 * Build main-clause forms: finite verb, then the reflexive pronoun, then the rest (the participle or
 * infinitive of a compound tense), then the separable prefix of a simple tense.
 */
function clause(finite: SixForms, reflexive: "akk" | "dat" | null, tail = "", separable = "", object = ""): SixForms {
  return finite.map((f, i) =>
    [f, reflexive ? REFLEXIVE[reflexive][i] : "", object, tail, separable].filter(Boolean).join(" "),
  ) as SixForms;
}

/** Full conjugation of a verb. */
export interface Conjugation {
  infinitive: string;
  /** As shown: "sich freuen". */
  display: string;
  parts: VerbParts;
  kind: "weak" | "strong" | "mixed" | "modal" | "auxiliary";
  aux: "haben" | "sein";
  partizip1: string;
  partizip2: string;
  reflexive: "akk" | "dat" | null;
  praesens: SixForms;
  praeteritum: SixForms;
  perfekt: SixForms;
  plusquamperfekt: SixForms;
  futur1: SixForms;
  /** würde + infinitive: the everyday Konjunktiv II. */
  konjunktiv2Wuerde: SixForms;
  /** Konjunktiv II proper (wäre, hätte, könnte, käme), for verbs where it is in common use. */
  konjunktiv2?: SixForms;
  /** Past Konjunktiv II: hätte/wäre + Partizip II. */
  konjunktiv2Past: SixForms;
  /** Vorgangspassiv (werden + Partizip II), for verbs with haben that are not reflexive or modal. */
  passivPraesens?: SixForms;
  passivPraeteritum?: SixForms;
  /** Imperative for du, ihr and Sie; absent for modal verbs, which have none. */
  imperativ?: [string, string, string];
  /** Usage note shown under the table (regional auxiliary, alternative forms). */
  note?: string;
}

/** Notes on verbs whose usage varies by region or has a common alternative. */
const VERB_NOTES: Record<string, string> = {
  stehen: "Nel Sud (Baviera, Austria, Svizzera) si dice «ich bin gestanden»: lo sentirai a Monaco. Lo standard è «ich habe gestanden».",
  liegen: "Nel Sud (Baviera, Austria, Svizzera) si dice «ich bin gelegen». Lo standard è «ich habe gelegen».",
  sitzen: "Nel Sud (Baviera, Austria, Svizzera) si dice «ich bin gesessen». Lo standard è «ich habe gesessen».",
  senden: "Nel senso di «trasmettere» (radio, TV, dati) è debole: sendete, gesendet.",
  wenden: "Nel senso di «girare, voltare» è debole: wendete, gewendet.",
  hängen: "Transitivo («appendere qualcosa») è debole: hängte, gehängt. Intransitivo («essere appeso»): hing, gehangen.",
  erschrecken: "Transitivo («spaventare qualcuno») è debole: erschreckte, hat erschreckt.",
  schaffen: "Nel senso comune di «farcela, riuscire» è debole (schaffte, geschafft). Nel senso di «creare» è forte: schuf, geschaffen («Gott schuf die Welt»).",
  fahren: "Con complemento oggetto vuole haben: «Ich habe das Auto in die Garage gefahren».",
  mögen: "Per esprimere un desiderio si usa möchte (Konjunktiv II): «Ich möchte einen Kaffee».",
};

const HABEN = {
  praesens: ["habe", "hast", "hat", "haben", "habt", "haben"] as SixForms,
  praeteritum: ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"] as SixForms,
  k2: ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"] as SixForms,
};
const SEIN = {
  praesens: ["bin", "bist", "ist", "sind", "seid", "sind"] as SixForms,
  praeteritum: ["war", "warst", "war", "waren", "wart", "waren"] as SixForms,
  k2: ["wäre", "wärst", "wäre", "wären", "wärt", "wären"] as SixForms,
};
const WERDEN = {
  praesens: ["werde", "wirst", "wird", "werden", "werdet", "werden"] as SixForms,
  praeteritum: ["wurde", "wurdest", "wurde", "wurden", "wurdet", "wurden"] as SixForms,
  k2: ["würde", "würdest", "würde", "würden", "würdet", "würden"] as SixForms,
};

/** Imperative stems for du, ihr and the Sie-form verb, before pronouns and prefix are added. */
function imperativeStems(parts: VerbParts, strong: StrongVerb | undefined, praesens: SixForms): [string, string, string] {
  const { core } = parts;
  if (core === "sein") return ["sei", "seid", "seien"];
  if (core === "haben") return ["hab", "habt", "haben"];
  if (core === "werden") return ["werde", "werdet", "werden"];
  if (core === "wissen") return ["wisse", "wisst", "wissen"];
  const stem = stemOf(core);
  const er = strong?.presentEr;
  let du: string;
  // e → i/ie verbs use the changed stem (gib!, nimm!, lies!, sprich!); a → ä verbs do not (fahr!, schlaf!).
  const eToI = !!er && /i/.test(er.replace(parts.inseparable, "")) && /e/.test(stem.replace(parts.inseparable, "")) && !/[äöü]/.test(er);
  if (eToI && er) du = /[td]$/.test(stem) ? er : er.replace(/t$/, "");
  else if (isElnErn(core)) du = stem.endsWith("el") ? stem.slice(0, -2) + "le" : stem + "e";
  else if (needsLinkingE(stem)) du = stem + "e";
  else du = stem;
  return [du, praesens[4], core];
}

/**
 * Parse "sich freuen", "freuen (sich)", "sich (Dat) vorstellen", "sich die Zähne putzen" into the verb,
 * its reflexive case and the words between pronoun and verb (the object of a fixed phrase).
 */
function parseInput(input: string): { word: string; reflexive: "akk" | "dat" | null; object: string } {
  let text = input.trim().toLowerCase().replace(/\s+/g, " ");
  let reflexive: "akk" | "dat" | null = null;
  const dative = /\(?\s*sich\s*\(\s*dat\.?\s*\)\s*\)?/;
  if (dative.test(text)) {
    reflexive = "dat";
    text = text.replace(dative, " ");
  } else if (/\bsich\b/.test(text)) {
    reflexive = "akk";
    text = text.replace(/\(?\bsich\b\)?/, " ");
  }
  const words = input.trim().replace(/\s+/g, " ").replace(/\(?\bsich\b\)?/i, " ").replace(/\(\s*dat\.?\s*\)/i, " ").replace(/[()!.,]/g, " ").trim().split(" ").filter(Boolean);
  // Keep the case of the object words (die Zähne, Sorgen); only the verb is lower-cased.
  const object = words.slice(0, -1).join(" ");
  // With an accusative object in the phrase the reflexive pronoun is dative: ich mache mir Sorgen.
  if (object && reflexive === "akk" && /^[A-ZÄÖÜ]|^(die|den|das|einen|eine|ein) /.test(object)) reflexive = "dat";
  return { word: (words[words.length - 1] ?? "").toLowerCase(), reflexive, object };
}

/** Return true when `word` looks like an infinitive: letters only, ending in -n. */
export function isInfinitive(word: string): boolean {
  return /^[a-zäöüß]{2,}n$/.test(word);
}

/**
 * Conjugate a German verb given in the infinitive, optionally with "sich". Irregular verbs come from
 * the table (prefixed forms derived from their root); every other verb follows the weak pattern.
 * @param knownVerbs infinitives the app knows, used to recognise prefixes
 * @returns null when the input is not an infinitive
 */
export function conjugate(input: string, knownVerbs: ReadonlySet<string> = new Set()): Conjugation | null {
  const { word, reflexive, object } = parseInput(input);
  if (!isInfinitive(word)) return null;
  if (word === "möchten") return moechten(reflexive);
  const parts = splitVerb(word, knownVerbs);
  const strong = strongRecord(parts);
  const aux = auxOf(parts, strong, reflexive !== null);
  const sep = parts.separable;
  const praesensCore = presentCore(parts, strong);
  const partizip2 = partizipOf(parts, strong);
  const auxForms = aux === "sein" ? SEIN : HABEN;
  const k2Forms = parts.core === "sein" ? SEIN.k2 : strong?.konjunktiv2 ? pastForms(strong.konjunktiv2) : undefined;
  const isModal = PRETERITE_PRESENT.has(parts.core) && parts.core !== "wissen";
  const kind: Conjugation["kind"] = ["sein", "haben", "werden"].includes(parts.core)
    ? "auxiliary"
    : isModal
      ? "modal"
      : !strong
        ? "weak"
        : strong.praeteritum.endsWith("te")
          ? "mixed"
          : "strong";
  const hasPassive = aux === "haben" && !isModal && !reflexive && kind !== "auxiliary";
  const imperativeVerb = imperativeStems(parts, strong, praesensCore);
  const reflexivePronoun = (person: "du" | "ihr") =>
    reflexive ? (person === "du" ? (reflexive === "dat" ? "dir" : "dich") : "euch") : "";
  const join = (...words: string[]) => words.filter(Boolean).join(" ") + "!";
  return {
    infinitive: word,
    display: [reflexive ? "sich" : "", object, word].filter(Boolean).join(" "),
    parts,
    kind,
    aux,
    partizip1: word + "d",
    partizip2,
    reflexive,
    praesens: clause(praesensCore, reflexive, "", sep, object),
    praeteritum: clause(pastForms(praeteritumOf(parts.core, strong)), reflexive, "", sep, object),
    perfekt: clause(auxForms.praesens, reflexive, partizip2, "", object),
    plusquamperfekt: clause(auxForms.praeteritum, reflexive, partizip2, "", object),
    futur1: clause(WERDEN.praesens, reflexive, word, "", object),
    konjunktiv2Wuerde: clause(WERDEN.k2, reflexive, word, "", object),
    konjunktiv2: k2Forms ? clause(k2Forms, reflexive, "", sep, object) : undefined,
    konjunktiv2Past: clause(auxForms.k2, reflexive, partizip2, "", object),
    passivPraesens: hasPassive ? clause(WERDEN.praesens, null, partizip2) : undefined,
    passivPraeteritum: hasPassive ? clause(WERDEN.praeteritum, null, partizip2) : undefined,
    imperativ: isModal
      ? undefined
      : [
          join(imperativeVerb[0], reflexivePronoun("du"), object, sep),
          join(imperativeVerb[1], reflexivePronoun("ihr"), object, sep),
          join(imperativeVerb[2], "Sie", reflexive ? "sich" : "", object, sep),
        ],
    note: VERB_NOTES[parts.core],
  };
}

/** möchten: the Konjunktiv II of mögen used as a verb of its own; its past is expressed with wollen. */
function moechten(reflexive: "akk" | "dat" | null): Conjugation {
  const praesens: SixForms = ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"];
  const wollte: SixForms = ["wollte", "wolltest", "wollte", "wollten", "wolltet", "wollten"];
  return {
    infinitive: "möchten",
    display: "möchten",
    parts: { infinitive: "möchten", separable: "", inseparable: "", core: "möchten", root: "möchten" },
    kind: "modal",
    aux: "haben",
    partizip1: "—",
    partizip2: "gewollt",
    reflexive,
    praesens,
    praeteritum: wollte,
    perfekt: compoundOf(HABEN.praesens, "gewollt"),
    plusquamperfekt: compoundOf(HABEN.praeteritum, "gewollt"),
    futur1: compoundOf(WERDEN.praesens, "wollen"),
    konjunktiv2Wuerde: praesens,
    konjunktiv2: praesens,
    konjunktiv2Past: compoundOf(HABEN.k2, "gewollt"),
    note: "«möchten» è il Konjunktiv II di mögen e si usa come verbo a sé (vorrei). Non ha passato proprio: al passato si usa wollen («ich wollte»).",
  };
}

/** Join an auxiliary's forms with a trailing word. */
function compoundOf(aux: SixForms, tail: string): SixForms {
  return aux.map((f) => `${f} ${tail}`) as SixForms;
}

/**
 * Every single-word inflected form of a verb, for the dictionary's lookup of forms such as "ging"
 * or "angerufen". Separable verbs also yield their joined subordinate-clause forms ("anruft").
 */
export function inflectedForms(c: Conjugation): string[] {
  const forms = new Set<string>([c.infinitive, c.partizip2, c.partizip1]);
  // Konjunktiv I of the third person, the form of reported speech: er habe, sie könne, es sei.
  const core = c.parts.core;
  const konjunktiv1 = core === "sein" ? "sei" : core.endsWith("en") ? core.slice(0, -1) : "";
  const imperative = (c.imperativ ?? []).map((f) => f.replace(/!$/, ""));
  // The du-imperative often drops its -e: komm(e), behüt(e).
  const shortImperative = imperative[0]?.split(" ")[0].match(/^(.+)e$/)?.[1];
  if (shortImperative) forms.add(shortImperative);
  const firstWords = [...c.praesens, ...c.praeteritum, ...(c.konjunktiv2 ?? []), ...imperative, konjunktiv1].filter(Boolean).map((f) => f.split(" ")[0]);
  for (const form of firstWords) {
    forms.add(form);
    if (c.parts.separable) forms.add(c.parts.separable + form);
  }
  if (c.parts.separable) forms.add(`${c.parts.separable}zu${c.parts.core}`);
  return [...forms];
}

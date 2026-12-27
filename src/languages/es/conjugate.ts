// Spanish conjugation: every simple and compound tense of any verb, regular or irregular, with
// pronominal verbs (levantarse). Irregular verbs are described by what changes (stem vowel, yo form,
// strong preterite, future stem…); compounds follow their base (mantener like tener, devolver like volver).

import { attach, unaccent } from "./stress";

export const PERSONS = ["yo", "tú", "él/ella/usted", "nosotros/as", "vosotros/as", "ellos/ellas/ustedes"] as const;
export type Six = [string, string, string, string, string, string];

/** Stem vowel change of a «boot» verb: in which forms and to what. */
type StemChange = "ie" | "ue" | "i" | "ie-i" | "ue-u" | "u-ue" | "i-í" | "u-ú";

/** What makes a verb irregular. Anything not given follows the rules. */
interface Irregular {
  stem?: StemChange;
  /** yo of the present (tengo, conozco): the present subjunctive is built on it. */
  yo?: string;
  /** Whole present indicative. */
  present?: Six;
  /** Strong preterite stem (tuv → tuve, tuvo) or whole preterite. */
  pret?: string | Six;
  /** Future and conditional stem (tendr). */
  fut?: string;
  part?: string;
  ger?: string;
  /** tú imperative (ten, haz, di). */
  impTu?: string;
  imperfect?: Six;
  /** Whole present subjunctive. */
  subj?: Six;
  /** Usage note shown under the table. */
  note?: string;
}

const IRREGULAR: Record<string, Irregular> = {
  ser: {
    present: ["soy", "eres", "es", "somos", "sois", "son"],
    pret: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
    imperfect: ["era", "eras", "era", "éramos", "erais", "eran"],
    subj: ["sea", "seas", "sea", "seamos", "seáis", "sean"],
    impTu: "sé",
  },
  estar: {
    present: ["estoy", "estás", "está", "estamos", "estáis", "están"],
    pret: "estuv",
    subj: ["esté", "estés", "esté", "estemos", "estéis", "estén"],
  },
  ir: {
    present: ["voy", "vas", "va", "vamos", "vais", "van"],
    pret: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
    imperfect: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
    subj: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"],
    ger: "yendo",
    impTu: "ve",
    note: "Il preterito di ir è uguale a quello di ser (fui, fuiste…): decide il contesto.",
  },
  haber: {
    present: ["he", "has", "ha", "hemos", "habéis", "han"],
    pret: "hub",
    fut: "habr",
    subj: ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"],
    note: "Come verbo impersonale («c'è, ci sono») si usa solo hay (presente), había, hubo, habrá, haya…",
  },
  dar: {
    present: ["doy", "das", "da", "damos", "dais", "dan"],
    pret: ["di", "diste", "dio", "dimos", "disteis", "dieron"],
    subj: ["dé", "des", "dé", "demos", "deis", "den"],
  },
  ver: {
    present: ["veo", "ves", "ve", "vemos", "veis", "ven"],
    pret: ["vi", "viste", "vio", "vimos", "visteis", "vieron"],
    imperfect: ["veía", "veías", "veía", "veíamos", "veíais", "veían"],
    part: "visto",
  },
  saber: { present: ["sé", "sabes", "sabe", "sabemos", "sabéis", "saben"], pret: "sup", fut: "sabr", subj: ["sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"] },
  caber: { yo: "quepo", pret: "cup", fut: "cabr" },
  tener: { stem: "ie", yo: "tengo", pret: "tuv", fut: "tendr", impTu: "ten" },
  venir: { stem: "ie-i", yo: "vengo", pret: "vin", fut: "vendr", impTu: "ven", ger: "viniendo" },
  poner: { yo: "pongo", pret: "pus", fut: "pondr", part: "puesto", impTu: "pon" },
  hacer: { yo: "hago", pret: "hic", fut: "har", part: "hecho", impTu: "haz" },
  decir: { stem: "i", yo: "digo", pret: "dij", fut: "dir", part: "dicho", impTu: "di", ger: "diciendo" },
  salir: { yo: "salgo", fut: "saldr", impTu: "sal" },
  valer: { yo: "valgo", fut: "valdr" },
  poder: { stem: "ue", pret: "pud", fut: "podr", ger: "pudiendo" },
  querer: { stem: "ie", pret: "quis", fut: "querr" },
  traer: { yo: "traigo", pret: "traj" },
  caer: { yo: "caigo" },
  oír: { present: ["oigo", "oyes", "oye", "oímos", "oís", "oyen"] },
  andar: { pret: "anduv" },
  oler: { present: ["huelo", "hueles", "huele", "olemos", "oléis", "huelen"], subj: ["huela", "huelas", "huela", "olamos", "oláis", "huelan"] },
  reír: { present: ["río", "ríes", "ríe", "reímos", "reís", "ríen"], subj: ["ría", "rías", "ría", "riamos", "riais", "rían"], pret: ["reí", "reíste", "rió", "reímos", "reísteis", "rieron"], ger: "riendo", part: "reído" },
  freír: { present: ["frío", "fríes", "fríe", "freímos", "freís", "fríen"], subj: ["fría", "frías", "fría", "friamos", "friais", "frían"], pret: ["freí", "freíste", "frió", "freímos", "freísteis", "frieron"], ger: "friendo", part: "frito" },
  jugar: { stem: "u-ue" },
  abrir: { part: "abierto" },
  cubrir: { part: "cubierto" },
  escribir: { part: "escrito" },
  romper: { part: "roto" },
  morir: { stem: "ue-u", part: "muerto" },
  volver: { stem: "ue", part: "vuelto" },
  resolver: { stem: "ue", part: "resuelto" },
  disolver: { stem: "ue", part: "disuelto" },
  imprimir: { part: "impreso" },
  predecir: { stem: "i", yo: "predigo", pret: "predij", part: "predicho", impTu: "predice", ger: "prediciendo" },
  bendecir: { stem: "i", yo: "bendigo", pret: "bendij", part: "bendecido", impTu: "bendice", ger: "bendiciendo" },
  satisfacer: { yo: "satisfago", pret: "satisfic", fut: "satisfar", part: "satisfecho", impTu: "satisfaz" },
  errar: { present: ["yerro", "yerras", "yerra", "erramos", "erráis", "yerran"] },
  prohibir: { stem: "i-í" },
  reunir: { stem: "u-ú" },
  enviar: { stem: "i-í" },
  continuar: { stem: "u-ú" },
};

/** Stem-changing verbs: e → ie, o → ue, e → i. */
const STEM: Record<string, StemChange> = {};
const add = (type: StemChange, verbs: string) => verbs.split(/\s+/).forEach((v) => (STEM[v] = type));
add(
  "ie",
  "pensar empezar comenzar cerrar despertar sentar recomendar calentar nevar negar fregar atravesar confesar gobernar manifestar merendar regar " +
    "apretar temblar tropezar entender perder encender defender tender querer atender extender ascender descender",
);
add(
  "ue",
  "contar encontrar recordar costar mostrar demostrar soñar probar aprobar comprobar sonar volar acostar almorzar colgar rogar forzar esforzar " +
    "renovar acordar poder volver devolver envolver resolver disolver llover mover remover doler morder torcer soler oler cocer",
);
add("i", "pedir servir repetir vestir seguir conseguir perseguir elegir corregir medir despedir impedir competir");
add("ie-i", "sentir mentir preferir referir sugerir divertir convertir advertir herir hervir consentir arrepentir invertir");
add("ue-u", "dormir morir");
add("i-í", "enviar confiar variar guiar esquiar fiar desafiar ampliar criar prohibir");
add("u-ú", "continuar actuar graduar evaluar situar reunir");

/** Bases whose compounds conjugate like them (mantener, suponer, devolver, conducir…). */
const COMPOUND_BASES = ["tener", "poner", "venir", "hacer", "decir", "traer", "volver", "seguir", "mover", "pedir", "rogar", "contar", "reír", "probar"];

/** Prefixes allowed before a compound base. */
const PREFIX = /^(man|ob|con|de|re|sos|abs|en|ex|pro|com|dis|im|op|pre|su|sup|trans|inter|entre|contra|sobre|ab|a|at|pos|des|di|in|son)$/;

/** Find the base a verb is conjugated like, and its prefix. */
function baseOf(verb: string): { base: string; prefix: string } {
  if (IRREGULAR[verb] || STEM[verb]) return { base: verb, prefix: "" };
  for (const base of COMPOUND_BASES) {
    if (verb.endsWith(base) && verb.length > base.length) {
      const prefix = verb.slice(0, -base.length);
      if (PREFIX.test(prefix) || prefix.length <= 4) return { base, prefix };
    }
  }
  return { base: verb, prefix: "" };
}

/** -ar, -er or -ir (oír and reír count as -ir). */
function classOf(inf: string): "ar" | "er" | "ir" {
  const e = unaccent(inf).slice(-2);
  return e === "ar" ? "ar" : e === "er" ? "er" : "ir";
}

const ENDINGS = {
  present: { ar: ["o", "as", "a", "amos", "áis", "an"], er: ["o", "es", "e", "emos", "éis", "en"], ir: ["o", "es", "e", "imos", "ís", "en"] },
  pret: { ar: ["é", "aste", "ó", "amos", "asteis", "aron"], er: ["í", "iste", "ió", "imos", "isteis", "ieron"], ir: ["í", "iste", "ió", "imos", "isteis", "ieron"] },
  imperfect: { ar: ["aba", "abas", "aba", "ábamos", "abais", "aban"], er: ["ía", "ías", "ía", "íamos", "íais", "ían"], ir: ["ía", "ías", "ía", "íamos", "íais", "ían"] },
  subj: { ar: ["e", "es", "e", "emos", "éis", "en"], er: ["a", "as", "a", "amos", "áis", "an"], ir: ["a", "as", "a", "amos", "áis", "an"] },
};
const FUT = ["é", "ás", "á", "emos", "éis", "án"];
const COND = ["ía", "ías", "ía", "íamos", "íais", "ían"];
const STRONG_PRET = ["e", "iste", "o", "imos", "isteis", "ieron"];
const BOOT = [true, true, true, false, false, true];

/** Apply a stem vowel change to the last e/o/u of the stem. */
function changeStem(stem: string, from: RegExp, to: string): string {
  // u after g or q is part of the consonant (segu-ir → sigu-e).
  const m = stem.match(new RegExp(`^(.*)${from.source}((?:[^aeiou]|(?<=[gq])u)*)$`));
  return m ? `${m[1]}${to}${m[2]}` : stem;
}

/** Stem in the «boot» forms of the present (and subjunctive for -ar/-er). */
function bootStem(stem: string, type: StemChange): string {
  switch (type) {
    case "ie":
    case "ie-i":
      return changeStem(stem, /e/, "ie");
    case "ue":
    case "ue-u":
      return changeStem(stem, /o/, "ue");
    case "u-ue":
      return changeStem(stem, /u/, "ue");
    case "i":
      return changeStem(stem, /e/, "i");
    case "i-í":
      return changeStem(stem, /i/, "í");
    case "u-ú":
      return changeStem(stem, /u/, "ú");
  }
}

/** Stem of -ir stem-changers in nosotros/vosotros subjunctive, 3rd-person preterite and gerund (sintamos, durmió). */
function narrowStem(stem: string, type: StemChange | undefined, cls: string): string {
  if (cls !== "ir" || !type) return stem;
  if (type === "ie-i" || type === "i") return changeStem(stem, /e/, "i");
  if (type === "ue-u") return changeStem(stem, /o/, "u");
  return stem;
}

/** Spelling of a stem before e (busc → busqu, pag → pagu, empez → empec, averigu → averigü). */
function beforeE(stem: string): string {
  if (stem.endsWith("c")) return stem.slice(0, -1) + "qu";
  if (stem.endsWith("gu")) return stem.slice(0, -2) + "gü";
  if (stem.endsWith("g")) return stem + "u";
  if (stem.endsWith("z")) return stem.slice(0, -1) + "c";
  return stem;
}

/** Spelling of a stem before a or o (cog → coj, venc → venz, distingu → disting). */
function beforeAO(stem: string, inf: string): string {
  if (/guir$/.test(inf)) return stem.slice(0, -1);
  if (/[gG](er|ir)$/.test(inf) && stem.endsWith("g")) return stem.slice(0, -1) + "j";
  if (/[^aeiou]c(er|ir)$/.test(inf) && stem.endsWith("c")) return stem.slice(0, -1) + "z";
  return stem;
}

/** True for -cer/-cir verbs after a vowel that take -zco (conocer, conducir), not hacer/decir/cocer. */
function takesZco(inf: string): boolean {
  return /[aeiou]c(er|ir)$/.test(inf) && !/(hacer|decir|cocer|mecer|facer)$/.test(inf);
}

/** True for -uir verbs that insert y (construyo), not -guir/-quir. */
function takesY(inf: string): boolean {
  return /[^gq]uir$/.test(inf);
}

/** One tense of the table. */
export interface Tense {
  id: string;
  /** Spanish name: «Presente», «Pretérito indefinido». */
  label: string;
  /** Italian name or equivalent. */
  it: string;
  forms: Six;
}

/** The full conjugation of a verb. */
export interface Conjugation {
  infinitive: string;
  /** As written: «levantarse». */
  display: string;
  pronominal: boolean;
  irregular: boolean;
  gerund: string;
  participle: string;
  tenses: Tense[];
  /** Affirmative and negative imperative: tú, usted, vosotros, ustedes (nosotros as «let's»). */
  imperative: { affirmative: [string, string, string, string, string]; negative: [string, string, string, string, string] };
  note?: string;
}

const REFLEXIVE = ["me", "te", "se", "nos", "os", "se"];

/** Conjugate a Spanish verb («hablar», «levantarse», «tener»). Returns null for something that is not an infinitive. */
export function conjugate(input: string): Conjugation | null {
  const display = input.trim().toLowerCase();
  const pronominal = /(ar|er|ir|ír)se$/.test(display);
  const inf = pronominal ? display.slice(0, -2) : display;
  if (!/^[a-zñáéíóúü]*(ar|er|ir|ír)$/.test(inf)) return null;
  const cls = classOf(inf);
  const { base, prefix } = baseOf(inf);
  const irr = IRREGULAR[base] ?? {};
  const type = irr.stem ?? STEM[base];
  const stem = unaccent(inf).slice(0, -2);
  const p = (s: string) => prefix + s;
  const isPrefixed = prefix !== "";
  // The base's own forms, prefixed (mantener → man + tengo).
  const baseStem = unaccent(base).slice(0, -2);
  const S = isPrefixed ? baseStem : stem;
  const P = (s: string) => (isPrefixed ? p(s) : s);

  // Present indicative.
  let present: Six;
  if (irr.present) present = irr.present.map(P) as Six;
  else {
    const e = ENDINGS.present[cls];
    present = e.map((end, i) => {
      let st = type && BOOT[i] ? bootStem(S, type) : S;
      if (i === 0) {
        if (irr.yo) return P(irr.yo);
        if (takesZco(base)) return P(S.slice(0, -1) + "zco");
        st = beforeAO(st, base);
      }
      if (takesY(base) && BOOT[i]) st = st + "y";
      return P(st + end);
    }) as Six;
  }

  // Present subjunctive: from yo of the present.
  let subj: Six;
  if (irr.subj) subj = irr.subj.map(P) as Six;
  else {
    const yoStem = unaccent(present[0]).replace(/o$/, "").slice(prefix.length);
    const e = ENDINGS.subj[cls];
    subj = e.map((end, i) => {
      let st: string;
      if (irr.yo || irr.present || takesZco(base) || takesY(base)) st = yoStem;
      else if (type && BOOT[i]) st = bootStem(S, type);
      else st = i === 3 || i === 4 ? narrowStem(S, type, cls) : S;
      if (irr.yo && type && !BOOT[i]) st = yoStem; // tengamos, digamos
      if (cls === "ar") st = beforeE(st);
      else if (!irr.yo && !irr.present) st = beforeAO(st, base);
      return P(st + end);
    }) as Six;
    // -ir verbs keep the narrow stem in nosotros/vosotros even with yo forms (digamos stays).
  }

  // Preterite.
  let pret: Six;
  if (Array.isArray(irr.pret)) pret = (irr.pret as Six).map(P) as Six;
  else if (typeof irr.pret === "string" || /ducir$/.test(base)) {
    const strong = typeof irr.pret === "string" ? irr.pret : baseStem.slice(0, -1) + "j";
    pret = STRONG_PRET.map((end, i) => {
      if (i === 2 && strong.endsWith("c")) return P(strong.slice(0, -1) + "zo"); // hizo
      if (i === 5 && strong.endsWith("j")) return P(strong + "eron"); // dijeron
      return P(strong + end);
    }) as Six;
  } else {
    const e = ENDINGS.pret[cls];
    const vowelStem = /[aeo]$/.test(S) && cls !== "ar";
    pret = e.map((end, i) => {
      let st = i === 2 || i === 5 ? narrowStem(S, type, cls) : S;
      let ending = end;
      if (vowelStem || takesY(base)) {
        // leer: leí, leíste, leyó, leímos, leísteis, leyeron; construir: construí, construyó.
        if (i === 2) ending = "yó";
        else if (i === 5) ending = "yeron";
        else if (vowelStem) ending = end.replace(/^i/, "í");
      }
      if (i === 0 && cls === "ar") st = beforeE(st);
      return P(st + ending);
    }) as Six;
  }

  // Imperfect.
  const imperfect: Six = irr.imperfect ? (irr.imperfect.map(P) as Six) : (ENDINGS.imperfect[cls].map((end) => P(S + end)) as Six);

  // Future and conditional.
  const futStem = irr.fut ? P(irr.fut) : P(unaccent(isPrefixed ? base : inf));
  const future = FUT.map((e) => futStem + e) as Six;
  const conditional = COND.map((e) => futStem + e) as Six;

  // Imperfect subjunctive: from the 3rd plural of the preterite (tuvieron → tuviera).
  const pretRoot = pret[5].replace(/ron$/, "");
  const subjImperfect = ["ra", "ras", "ra", "ramos", "rais", "ran"].map((e, i) => {
    if (i === 3) return attachAccentBefore(pretRoot) + e;
    return pretRoot + e;
  }) as Six;

  // Gerund and participle.
  const vowelStem = /[aeou]$/.test(S) && cls !== "ar";
  const gerund = irr.ger ? P(irr.ger) : P(cls === "ar" ? S + "ando" : (vowelStem || takesY(base) ? S + "yendo" : narrowStem(S, type, cls) + "iendo"));
  const participle = irr.part ? P(irr.part) : P(cls === "ar" ? S + "ado" : /[aeo]$/.test(S) ? S + "ído" : S + "ido");

  // Imperative.
  let tu = irr.impTu ? irr.impTu : present[2].slice(prefix.length);
  if (irr.impTu && isPrefixed && /^[^aeiou]*[aeiou][^aeiou]*$/.test(irr.impTu) && /[ns]$/.test(irr.impTu)) {
    tu = irr.impTu.replace(/([aeiou])([^aeiou]*)$/, (_, v: string, c: string) => ({ a: "á", e: "é", i: "í", o: "ó", u: "ú" })[v as "a"] + c); // mantén, supón
  }
  tu = P(tu);
  const vosotros = inf === "ir" ? "id" : (isPrefixed ? p(base) : inf).replace(/r$/, "d");
  const affirmative: [string, string, string, string, string] = [tu, subj[2], subj[3], vosotros, subj[5]];
  const negative: [string, string, string, string, string] = [`no ${subj[1]}`, `no ${subj[2]}`, `no ${subj[3]}`, `no ${subj[4]}`, `no ${subj[5]}`];

  // Pronominal verbs: me levanto; levántate, levántese, levantémonos, levantaos, levántense.
  const withPronoun = (forms: Six) => (pronominal ? (forms.map((f, i) => `${REFLEXIVE[i]} ${f}`) as Six) : forms);
  const aff: [string, string, string, string, string] = pronominal
    ? [
        attach(affirmative[0], "te"),
        attach(affirmative[1], "se"),
        attach(affirmative[2].replace(/s$/, ""), "nos"),
        inf === "ir" ? "idos" : cls === "ir" ? affirmative[3].replace(/[ií]d$/, "íos") : affirmative[3].replace(/d$/, "os"),
        attach(affirmative[4], "se"),
      ]
    : affirmative;
  const neg = pronominal ? (negative.map((f, i) => f.replace(/^no /, `no ${["te", "se", "nos", "os", "se"][i]} `)) as typeof negative) : negative;

  const haberForms = (t: Six) => withPronoun(t.map((h) => `${h} ${participle}`) as Six);
  const HABER = {
    present: ["he", "has", "ha", "hemos", "habéis", "han"] as Six,
    imperfect: ["había", "habías", "había", "habíamos", "habíais", "habían"] as Six,
    future: ["habré", "habrás", "habrá", "habremos", "habréis", "habrán"] as Six,
    conditional: ["habría", "habrías", "habría", "habríamos", "habríais", "habrían"] as Six,
    subj: ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"] as Six,
    subjImperfect: ["hubiera", "hubieras", "hubiera", "hubiéramos", "hubierais", "hubieran"] as Six,
  };

  const tenses: Tense[] = [
    { id: "presente", label: "Presente", it: "presente", forms: withPronoun(present) },
    { id: "indefinido", label: "Pretérito indefinido", it: "passato remoto (azione conclusa: ayer, el año pasado)", forms: withPronoun(pret) },
    { id: "imperfecto", label: "Pretérito imperfecto", it: "imperfetto", forms: withPronoun(imperfect) },
    { id: "perfecto", label: "Pretérito perfecto", it: "passato prossimo (hoy, esta semana, ya)", forms: haberForms(HABER.present) },
    { id: "pluscuamperfecto", label: "Pretérito pluscuamperfecto", it: "trapassato prossimo", forms: haberForms(HABER.imperfect) },
    { id: "futuro", label: "Futuro simple", it: "futuro", forms: withPronoun(future) },
    { id: "futuroPerfecto", label: "Futuro compuesto", it: "futuro anteriore", forms: haberForms(HABER.future) },
    { id: "condicional", label: "Condicional simple", it: "condizionale presente", forms: withPronoun(conditional) },
    { id: "condicionalPerfecto", label: "Condicional compuesto", it: "condizionale passato", forms: haberForms(HABER.conditional) },
    { id: "subjuntivo", label: "Presente de subjuntivo", it: "congiuntivo presente", forms: withPronoun(subj) },
    { id: "subjuntivoPerfecto", label: "Pretérito perfecto de subjuntivo", it: "congiuntivo passato", forms: haberForms(HABER.subj) },
    { id: "subjuntivoImperfecto", label: "Pretérito imperfecto de subjuntivo", it: "congiuntivo imperfetto (forma in -ra; esiste anche -se: hablase)", forms: withPronoun(subjImperfect) },
    { id: "subjuntivoPluscuamperfecto", label: "Pluscuamperfecto de subjuntivo", it: "congiuntivo trapassato", forms: haberForms(HABER.subjImperfect) },
  ];

  const regularLike = !irr.present && !irr.pret && !irr.yo && !irr.fut && !irr.part && !irr.subj && !type && !takesZco(base) && !takesY(base) && !/ducir$/.test(base);
  return {
    infinitive: inf,
    display,
    pronominal,
    irregular: !regularLike,
    gerund: pronominal ? attach(gerund, "se") : gerund,
    participle,
    tenses,
    imperative: { affirmative: aff, negative: neg },
    note: irr.note,
  };
}

/** Accent the vowel before -ramos (tuviéramos, habláramos, fuéramos). */
function attachAccentBefore(root: string): string {
  return root.replace(/([aeiou])$/, (v) => ({ a: "á", e: "é", i: "í", o: "ó", u: "ú" })[v as "a"]);
}

/** Every single-word form of a conjugation, for the dictionary (hablo, hablé, hablando, levántate, hablado/a). */
/** Voseo forms that do not follow the rule (present, imperative). */
const VOS: Record<string, string[]> = { ser: ["sos", "sé"], ir: ["vas", "andá"], haber: ["has"] };

export function inflectedForms(c: Conjugation): string[] {
  const out = new Set<string>([c.infinitive, c.display, c.gerund, c.participle]);
  out.add(c.participle.replace(/o$/, "a"));
  out.add(c.participle.replace(/o$/, "os"));
  out.add(c.participle.replace(/o$/, "as"));
  for (const t of c.tenses) for (const f of t.forms) out.add(f.split(" ").pop()!);
  for (const f of [...c.imperative.affirmative, ...c.imperative.negative]) out.add(f.split(" ").pop()!);
  // The -se form of the imperfect subjunctive (hablase) and the old future subjunctive of legal texts (hablare).
  const imperfect = c.tenses.find((t) => t.id === "subjuntivoImperfecto");
  for (const f of imperfect?.forms ?? []) {
    const last = f.split(" ").pop()!;
    out.add(last.replace(/ra(s|mos|is|n)?$/, (_, end: string | undefined) => "se" + (end ?? "")));
    out.add(last.replace(/ra(s|mos|is|n)?$/, (_, end: string | undefined) => "re" + (end ?? "")));
  }
  // Voseo (Argentina, Uruguay, Central America): vos hablás, tenés, vivís; imperative hablá, tené, viví.
  const inf = c.infinitive.replace(/se$/, "");
  const vos = VOS[inf];
  if (vos) for (const f of vos) out.add(f);
  else {
    const m = /^(.*)([aeií])r$/.exec(inf);
    if (m) {
      const accented = { a: "á", e: "é", i: "í", í: "í" }[m[2]]!;
      out.add(m[1] + accented + "s");
      out.add(m[1] + accented);
    }
  }
  if (inf === "haber") out.add("hay");
  // The plain gerund and imperatives of a pronominal verb (levantando, levanta) also occur with other pronouns.
  if (c.pronominal) {
    out.add(c.gerund.replace(/se$/, ""));
    // vosotros imperative without the pronoun: sentad (sentaos).
    out.add(inf.replace(/r$/, "d"));
  }
  return [...out].filter(Boolean);
}

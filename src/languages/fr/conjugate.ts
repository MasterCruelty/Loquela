// French conjugation: every tense of any verb, regular or irregular, with pronominal verbs
// (se lever, s'appeler). First-group verbs follow their spelling rules (commençons, mangeons, lève,
// appelle, préfère, nettoie); second-group verbs (finir) are listed; irregular verbs are described by
// their principal parts and their compounds follow the base (comprendre like prendre, devenir like
// venir). Families that share an ending (connaître, craindre, conduire, écrire, recevoir) are rules.

export const PERSONS = ["je (j')", "tu", "il/elle/on", "nous", "vous", "ils/elles"] as const;
export type Six = [string, string, string, string, string, string];

/** Principal parts of an irregular verb. Anything not given follows the rules. */
interface Irregular {
  /** Whole présent. */
  present: Six;
  /** Future and conditional stem, with its r: «ser», «aur», «ir». */
  fut: string;
  /** Passé simple: whole, or stem + type («f:i» → fis, «e:u» → eus, «v:in» → vins). */
  ps: string | Six;
  pp: string;
  /** Subjonctif stems (je/tu/il/ils, nous/vous) or whole. */
  subj?: [string, string] | Six;
  /** Imparfait stem when not the nous stem (être → ét). */
  impf?: string;
  ppres?: string;
  /** Impératif (tu, nous, vous) when not the présent. */
  imp?: [string, string, string];
  /** Only the third person singular exists (il faut, il pleut). */
  impersonal?: boolean;
  note?: string;
}

const six = (s: string) => s.split(" ") as Six;

const IRREGULAR: Record<string, Irregular> = {
  être: { present: six("suis es est sommes êtes sont"), fut: "ser", ps: "f:u", pp: "été", subj: six("sois sois soit soyons soyez soient"), impf: "ét", ppres: "étant", imp: ["sois", "soyons", "soyez"] },
  avoir: { present: six("ai as a avons avez ont"), fut: "aur", ps: "e:u", pp: "eu", subj: six("aie aies ait ayons ayez aient"), ppres: "ayant", imp: ["aie", "ayons", "ayez"] },
  aller: { present: six("vais vas va allons allez vont"), fut: "ir", ps: "all:er", pp: "allé", subj: ["aill", "all"], imp: ["va", "allons", "allez"], note: "Davanti a «y» l'imperativo prende la s: vas-y! Andarsene: s'en aller (je m'en vais, va-t'en!)." },
  faire: { present: six("fais fais fait faisons faites font"), fut: "fer", ps: "f:i", pp: "fait", subj: ["fass", "fass"], note: "Nous faisons si pronuncia «fesons»." },
  dire: { present: six("dis dis dit disons dites disent"), fut: "dir", ps: "d:i", pp: "dit", note: "I composti contredire, interdire, prédire hanno vous contredisez, interdisez, prédisez." },
  prendre: { present: six("prends prends prend prenons prenez prennent"), fut: "prendr", ps: "pr:i", pp: "pris", subj: ["prenn", "pren"] },
  mettre: { present: six("mets mets met mettons mettez mettent"), fut: "mettr", ps: "m:i", pp: "mis" },
  venir: { present: six("viens viens vient venons venez viennent"), fut: "viendr", ps: "v:in", pp: "venu", subj: ["vienn", "ven"] },
  tenir: { present: six("tiens tiens tient tenons tenez tiennent"), fut: "tiendr", ps: "t:in", pp: "tenu", subj: ["tienn", "ten"] },
  voir: { present: six("vois vois voit voyons voyez voient"), fut: "verr", ps: "v:i", pp: "vu", subj: ["voi", "voy"] },
  prévoir: { present: six("prévois prévois prévoit prévoyons prévoyez prévoient"), fut: "prévoir", ps: "prév:i", pp: "prévu", subj: ["prévoi", "prévoy"] },
  savoir: { present: six("sais sais sait savons savez savent"), fut: "saur", ps: "s:u", pp: "su", subj: ["sach", "sach"], ppres: "sachant", imp: ["sache", "sachons", "sachez"] },
  pouvoir: { present: six("peux peux peut pouvons pouvez peuvent"), fut: "pourr", ps: "p:u", pp: "pu", subj: ["puiss", "puiss"], note: "In domanda con inversione: puis-je…? Non ha imperativo." },
  vouloir: { present: six("veux veux veut voulons voulez veulent"), fut: "voudr", ps: "voul:u", pp: "voulu", subj: ["veuill", "voul"], imp: ["veuille", "veuillons", "veuillez"], note: "«Veuillez» + infinito è la formula di cortesia scritta: Veuillez patienter." },
  devoir: { present: six("dois dois doit devons devez doivent"), fut: "devr", ps: "d:u", pp: "dû", subj: ["doiv", "dev"], note: "Participio dû con l'accento solo al maschile singolare: due, dus, dues." },
  falloir: { present: six("— — faut — — —"), fut: "faudr", ps: six("— — fallut — — —"), pp: "fallu", subj: six("— — faille — — —"), impf: "fall", impersonal: true, note: "Si usa solo alla terza persona: il faut (bisogna), il fallait, il faudra, qu'il faille." },
  pleuvoir: { present: six("— — pleut — — —"), fut: "pleuvr", ps: six("— — plut — — —"), pp: "plu", subj: six("— — pleuve — — —"), impf: "pleuv", impersonal: true },
  valoir: { present: six("vaux vaux vaut valons valez valent"), fut: "vaudr", ps: "val:u", pp: "valu", subj: ["vaill", "val"], note: "Il vaut mieux + infinito = è meglio." },
  recevoir: { present: six("reçois reçois reçoit recevons recevez reçoivent"), fut: "recevr", ps: "reç:u", pp: "reçu", subj: ["reçoiv", "recev"] },
  boire: { present: six("bois bois boit buvons buvez boivent"), fut: "boir", ps: "b:u", pp: "bu", subj: ["boiv", "buv"] },
  croire: { present: six("crois crois croit croyons croyez croient"), fut: "croir", ps: "cr:u", pp: "cru", subj: ["croi", "croy"] },
  lire: { present: six("lis lis lit lisons lisez lisent"), fut: "lir", ps: "l:u", pp: "lu" },
  écrire: { present: six("écris écris écrit écrivons écrivez écrivent"), fut: "écrir", ps: "écriv:i", pp: "écrit" },
  vivre: { present: six("vis vis vit vivons vivez vivent"), fut: "vivr", ps: "véc:u", pp: "vécu" },
  suivre: { present: six("suis suis suit suivons suivez suivent"), fut: "suivr", ps: "suiv:i", pp: "suivi", note: "Je suis = io seguo e io sono: decide il contesto." },
  rire: { present: six("ris ris rit rions riez rient"), fut: "rir", ps: "r:i", pp: "ri" },
  plaire: { present: six("plais plais plaît plaisons plaisez plaisent"), fut: "plair", ps: "pl:u", pp: "plu", note: "S'il vous plaît / s'il te plaît = per favore (se le / ti piace)." },
  taire: { present: six("tais tais tait taisons taisez taisent"), fut: "tair", ps: "t:u", pp: "tu" },
  connaître: { present: six("connais connais connaît connaissons connaissez connaissent"), fut: "connaîtr", ps: "conn:u", pp: "connu" },
  naître: { present: six("nais nais naît naissons naissez naissent"), fut: "naîtr", ps: "naqu:i", pp: "né" },
  mourir: { present: six("meurs meurs meurt mourons mourez meurent"), fut: "mourr", ps: "mour:u", pp: "mort", subj: ["meur", "mour"] },
  courir: { present: six("cours cours court courons courez courent"), fut: "courr", ps: "cour:u", pp: "couru" },
  partir: { present: six("pars pars part partons partez partent"), fut: "partir", ps: "part:i", pp: "parti" },
  sortir: { present: six("sors sors sort sortons sortez sortent"), fut: "sortir", ps: "sort:i", pp: "sorti" },
  dormir: { present: six("dors dors dort dormons dormez dorment"), fut: "dormir", ps: "dorm:i", pp: "dormi" },
  mentir: { present: six("mens mens ment mentons mentez mentent"), fut: "mentir", ps: "ment:i", pp: "menti" },
  sentir: { present: six("sens sens sent sentons sentez sentent"), fut: "sentir", ps: "sent:i", pp: "senti" },
  servir: { present: six("sers sers sert servons servez servent"), fut: "servir", ps: "serv:i", pp: "servi" },
  ouvrir: { present: six("ouvre ouvres ouvre ouvrons ouvrez ouvrent"), fut: "ouvrir", ps: "ouvr:i", pp: "ouvert" },
  couvrir: { present: six("couvre couvres couvre couvrons couvrez couvrent"), fut: "couvrir", ps: "couvr:i", pp: "couvert" },
  offrir: { present: six("offre offres offre offrons offrez offrent"), fut: "offrir", ps: "offr:i", pp: "offert" },
  souffrir: { present: six("souffre souffres souffre souffrons souffrez souffrent"), fut: "souffrir", ps: "souffr:i", pp: "souffert" },
  cueillir: { present: six("cueille cueilles cueille cueillons cueillez cueillent"), fut: "cueiller", ps: "cueill:i", pp: "cueilli" },
  fuir: { present: six("fuis fuis fuit fuyons fuyez fuient"), fut: "fuir", ps: "fu:i", pp: "fui", subj: ["fui", "fuy"] },
  acquérir: { present: six("acquiers acquiers acquiert acquérons acquérez acquièrent"), fut: "acquerr", ps: "acqu:i", pp: "acquis", subj: ["acquièr", "acquér"] },
  battre: { present: six("bats bats bat battons battez battent"), fut: "battr", ps: "batt:i", pp: "battu" },
  vaincre: { present: six("vaincs vaincs vainc vainquons vainquez vainquent"), fut: "vaincr", ps: "vainqu:i", pp: "vaincu" },
  résoudre: { present: six("résous résous résout résolvons résolvez résolvent"), fut: "résoudr", ps: "résol:u", pp: "résolu" },
  asseoir: { present: six("assieds assieds assied asseyons asseyez asseyent"), fut: "assiér", ps: "ass:i", pp: "assis", subj: ["assey", "assey"], note: "Quasi sempre pronominale: s'asseoir (je m'assieds, assieds-toi). Esiste anche la forma je m'assois." },
  conclure: { present: six("conclus conclus conclut concluons concluez concluent"), fut: "conclur", ps: "concl:u", pp: "conclu" },
  suffire: { present: six("suffis suffis suffit suffisons suffisez suffisent"), fut: "suffir", ps: "suff:i", pp: "suffi", note: "Ça suffit! = Basta!" },
  coudre: { present: six("couds couds coud cousons cousez cousent"), fut: "coudr", ps: "cous:i", pp: "cousu" },
  envoyer: { present: six("envoie envoies envoie envoyons envoyez envoient"), fut: "enverr", ps: "envoy:er", pp: "envoyé", subj: ["envoi", "envoy"] },
  haïr: { present: six("hais hais hait haïssons haïssez haïssent"), fut: "haïr", ps: six("haïs haïs haït haïmes haïtes haïrent"), pp: "haï", subj: ["haïss", "haïss"] },
};

/** Endings shared by a family of verbs: the rule builds the parts from the stem. */
const FAMILIES: Array<{ ending: string; build: (stem: string) => Irregular }> = [
  // connaître, paraître, disparaître, apparaître
  { ending: "aître", build: (s) => ({ present: six(`${s}ais ${s}ais ${s}aît ${s}aissons ${s}aissez ${s}aissent`), fut: `${s}aîtr`, ps: `${s}:u`, pp: `${s}u` }) },
  // craindre, plaindre, peindre, éteindre, atteindre, joindre
  { ending: "indre", build: (s) => ({ present: six(`${s}ins ${s}ins ${s}int ${s}ignons ${s}ignez ${s}ignent`), fut: `${s}indr`, ps: `${s}ign:i`, pp: `${s}int` }) },
  // conduire, produire, construire, traduire, détruire, réduire, cuire
  { ending: "uire", build: (s) => ({ present: six(`${s}uis ${s}uis ${s}uit ${s}uisons ${s}uisez ${s}uisent`), fut: `${s}uir`, ps: `${s}uis:i`, pp: `${s}uit` }) },
  // décevoir, apercevoir, concevoir
  { ending: "cevoir", build: (s) => ({ present: six(`${s}çois ${s}çois ${s}çoit ${s}cevons ${s}cevez ${s}çoivent`), fut: `${s}cevr`, ps: `${s}ç:u`, pp: `${s}çu`, subj: [`${s}çoiv`, `${s}cev`] }) },
  // décrire, inscrire, prescrire
  { ending: "crire", build: (s) => ({ present: six(`${s}cris ${s}cris ${s}crit ${s}crivons ${s}crivez ${s}crivent`), fut: `${s}crir`, ps: `${s}criv:i`, pp: `${s}crit` }) },
];

/** Second-group verbs (finir: nous finissons). Other verbs in -ir are irregular. */
const SECOND_GROUP = new Set(
  `finir choisir réussir grandir remplir réfléchir obéir désobéir réagir agir rougir maigrir grossir vieillir rajeunir établir fournir garantir nourrir punir ralentir saisir investir bâtir applaudir accomplir avertir définir envahir guérir unir réunir subir trahir élargir enrichir approfondir aboutir atterrir franchir frémir gémir répartir assortir blanchir noircir jaunir brunir pâlir salir vernir ternir rôtir mûrir fleurir resplendir bondir surgir jaillir alourdir adoucir éclaircir épanouir s'épanouir s'évanouir évanouir se réjouir réjouir se divertir divertir convertir pervertir intervertir anéantir ralentir retentir appauvrir enlaidir embellir affaiblir affermir agrandir amortir amincir assainir assouplir arrondir démolir durcir élargir engloutir enfouir étourdir finir fournir gravir grossir infléchir moisir munir nantir ourdir périr polir pourrir raccourcir rafraîchir raffermir rebondir réfléchir refroidir régir rétablir réussir rugir saisir sévir surgir ternir unir vomir abolir accueillir`.split(/\s+/).filter((v) => v !== "accueillir"),
);

/** Verbs that form the compound tenses with être (and the pronominal ones). */
const WITH_ETRE = new Set("aller venir devenir revenir parvenir intervenir survenir arriver partir repartir entrer rentrer sortir ressortir monter remonter descendre redescendre naître renaître mourir rester retourner tomber retomber passer repasser décéder apparaître".split(" "));
/** Of these, the ones that use avoir with a direct object (monter les valises). */
const BOTH_AUX = new Set("monter remonter descendre redescendre sortir ressortir rentrer passer repasser retourner".split(" "));

/** Verbs in -eler / -eter that double the consonant (appelle, jette). The others take è (achète, gèle). */
const DOUBLING = new Set("appeler rappeler épeler renouveler ruisseler étinceler ficeler jeter rejeter projeter feuilleter interjeter".split(" "));

/** Prefixes a compound may add to an irregular base (com-prendre, de-venir, per-mettre). */
const PREFIX = /^(re|ré|r|dé|de|dés|com|con|contre|sur|sous|sou|ap|entre|pro|pré|per|par|inter|ob|ad|main|dis|ac|at|é|en|em|trans|sub|pour|sa|ab|abs|o|pa|mé|a|ex|in|op|ré|circon|sur|pré|re)$/;

/** Base verb of a compound: «comprendre» → prendre + com. */
function irregularOf(inf: string): { irr: Irregular; prefix: string; base: string } | null {
  if (IRREGULAR[inf]) return { irr: IRREGULAR[inf], prefix: "", base: inf };
  if (SECOND_GROUP.has(inf)) return null;
  let best: { irr: Irregular; prefix: string; base: string } | null = null;
  for (const base of Object.keys(IRREGULAR)) {
    if (base === "aller" || base === "être" || base === "avoir") continue;
    if (inf.endsWith(base) && inf.length > base.length) {
      const prefix = inf.slice(0, -base.length);
      if (PREFIX.test(prefix) && (!best || base.length > best.base.length)) best = { irr: IRREGULAR[base], prefix, base };
    }
  }
  if (best) return { irr: withPrefix(best.irr, best.prefix, best.base, inf), prefix: best.prefix, base: best.base };
  for (const family of FAMILIES) {
    if (inf.endsWith(family.ending) && inf.length > family.ending.length) return { irr: family.build(inf.slice(0, -family.ending.length)), prefix: "", base: inf };
  }
  return null;
}

/** The parts of a base verb with a prefix in front of every form. */
function withPrefix(irr: Irregular, prefix: string, base: string, inf: string): Irregular {
  const p = (form: string) => (form === "—" ? form : prefix + form);
  const sixP = (s: Six) => s.map(p) as Six;
  const present = sixP(irr.present);
  // contredire, interdire, prédire: vous contredisez.
  if (base === "dire" && prefix !== "re") present[4] = `${prefix}disez`;
  const ps = typeof irr.ps === "string" ? `${prefix}${irr.ps}` : sixP(irr.ps);
  const subj = irr.subj ? (irr.subj.length === 2 ? [p(irr.subj[0]), p(irr.subj[1])] as [string, string] : sixP(irr.subj as Six)) : undefined;
  return {
    present,
    fut: prefix + irr.fut,
    ps,
    pp: prefix + irr.pp,
    subj,
    impf: irr.impf ? prefix + irr.impf : undefined,
    ppres: irr.ppres ? prefix + irr.ppres : undefined,
    imp: irr.imp ? (irr.imp.map(p) as [string, string, string]) : undefined,
    note: inf === "s'asseoir" ? irr.note : undefined,
  };
}

const PS_ENDINGS: Record<string, string[]> = {
  er: ["ai", "as", "a", "âmes", "âtes", "èrent"],
  i: ["is", "is", "it", "îmes", "îtes", "irent"],
  u: ["us", "us", "ut", "ûmes", "ûtes", "urent"],
  in: ["ins", "ins", "int", "înmes", "întes", "inrent"],
};

function passeSimple(ps: string | Six): Six {
  if (typeof ps !== "string") return ps;
  const [stem, type] = ps.split(":");
  return PS_ENDINGS[type].map((e) => stem + e) as Six;
}

const IMPF = ["ais", "ais", "ait", "ions", "iez", "aient"];
const FUT = ["ai", "as", "a", "ons", "ez", "ont"];
const SUBJ = ["e", "es", "e", "ions", "iez", "ent"];

/** Present of a first-group verb with its spelling changes. */
function firstGroup(inf: string): Irregular {
  const stem = inf.slice(0, -2);
  // Stem before a silent ending (je, tu, il, ils, and the future of most verbs).
  let mute = stem;
  let futStem = inf;
  const e = /^(.+)e([^aeiouyéèêë])$/.exec(stem);
  const eAcute = /^(.*)é([^aeiouyéèêë]{1,2})$/.exec(stem);
  if (/[aou]y$/.test(stem)) {
    // nettoyer → nettoie, essuyer → essuie, payer → paie (paye also correct)
    mute = stem.slice(0, -1) + "i";
    futStem = mute + "er";
  } else if (e && DOUBLING.has(inf)) {
    // appeler → appelle, jeter → jette
    mute = stem + stem.slice(-1);
    futStem = mute + "er";
  } else if (e) {
    // lever → lève, acheter → achète, mener → mène; the future keeps è (lèverai).
    mute = `${e[1]}è${e[2]}`;
    futStem = mute + "er";
  } else if (eAcute) {
    // préférer → préfère; the future keeps é (préférerai).
    mute = `${eAcute[1]}è${eAcute[2]}`;
  }
  // nous of -cer and -ger verbs keeps the soft sound: commençons, mangeons.
  const soft = /c$/.test(stem) ? stem.slice(0, -1) + "ç" : /g$/.test(stem) ? stem + "e" : stem;
  const present = [`${mute}e`, `${mute}es`, `${mute}e`, `${soft}ons`, `${stem}ez`, `${mute}ent`] as Six;
  return { present, fut: futStem, ps: `${soft}:er`, pp: `${stem}é`, subj: [mute, stem] };
}

/** ç and ge only before a, o, u: commencions, mangions, commencèrent. */
function soften(form: string): string {
  return form.replace(/ç(?=[eiéèê])/g, "c").replace(/ge(?=[eiéèê])/g, "g");
}

function secondGroup(inf: string): Irregular {
  const s = inf.slice(0, -2);
  return { present: six(`${s}is ${s}is ${s}it ${s}issons ${s}issez ${s}issent`), fut: inf, ps: `${s}:i`, pp: `${s}i` };
}

/** Regular -re verbs: vendre, attendre, répondre, perdre. */
function thirdGroupRe(inf: string): Irregular {
  const s = inf.slice(0, -2);
  // rompre, interrompre: il rompt.
  const third = /p$/.test(s) ? `${s}t` : s;
  return { present: six(`${s}s ${s}s ${third} ${s}ons ${s}ez ${s}ent`), fut: inf.slice(0, -1), ps: `${s}:i`, pp: `${s}u` };
}

export interface Tense {
  id: string;
  label: string;
  it: string;
  forms: string[];
}

export interface Conjugation {
  infinitive: string;
  /** As written: «se lever», «s'appeler». */
  display: string;
  pronominal: boolean;
  irregular: boolean;
  group: 1 | 2 | 3;
  aux: "avoir" | "être";
  participle: string;
  presentParticiple: string;
  tenses: Tense[];
  /** tu, nous, vous; with the pronoun for pronominal verbs (lève-toi). */
  imperative: { affirmative: [string, string, string]; negative: [string, string, string] };
  note?: string;
}

const VOWEL = /^[aeiouyhàâéèêëîïôûœæ]/i;
/** Words with an aspirated h: no elision (le héros, je hais). */
const ASPIRATED_H = /^(ha[ïi]|hach|haine|hall|halte|hamac|hamburger|hameau|hanche|handicap|hangar|hanter|harc|hard|haricot|harp|hasard|hâte|haut|hérisson|héros|hibou|hiérarchie|hockey|hollande|homard|honte|hors|hotte|houx|huit|hurl|hutte|hausse|hausser)/i;

/** True when the next word takes l', j', m'… (vowel or mute h). */
export function elides(word: string): boolean {
  return VOWEL.test(word) && !ASPIRATED_H.test(word);
}

const REFLEXIVE = ["me", "te", "se", "nous", "vous", "se"];

/** «me» + «lève» → «me lève»; «me» + «appelle» → «m'appelle». */
function withReflexive(pron: string, form: string): string {
  if (form === "—") return form;
  return elides(form) && pron.length === 2 ? `${pron[0]}'${form}` : `${pron} ${form}`;
}

/** Normalise the input: lower case, typographic apostrophe, «se» / «s'» in front. */
function parse(input: string): { inf: string; pronominal: boolean } | null {
  const w = input.trim().toLowerCase().replace(/’/g, "'").replace(/\s+/g, " ");
  const m = /^(?:se |s')(.+)$/.exec(w);
  const inf = m ? m[1] : w;
  if (!/^[a-zàâçéèêëîïôûœ]+(?:er|ir|re|ïr|oir)$/.test(inf)) return null;
  return { inf, pronominal: !!m };
}

/** Conjugate any French infinitive, or null when the input is not one. */
export function conjugate(input: string): Conjugation | null {
  const parsed = parse(input);
  if (!parsed) return null;
  const { inf, pronominal } = parsed;

  const found = irregularOf(inf);
  let irr: Irregular;
  let group: 1 | 2 | 3;
  if (found) {
    irr = found.irr;
    group = 3;
  } else if (/er$/.test(inf)) {
    irr = firstGroup(inf);
    group = 1;
  } else if (/ir$/.test(inf)) {
    irr = secondGroup(inf);
    group = 2;
  } else if (/re$/.test(inf)) {
    irr = thirdGroupRe(inf);
    group = 3;
  } else return null;

  if (group === 1 && /[cg]er$/.test(inf)) {
    const ps0 = passeSimple(irr.ps);
    irr = { ...irr, ps: ps0.map(soften) as Six };
  }
  const present = irr.present;
  const nousStem = (irr.impf ?? present[3].replace(/ons$/, ""));
  const imparfait = IMPF.map((e, i) => (irr.impersonal && i !== 2 ? "—" : soften(nousStem + e))) as Six;
  const futur = FUT.map((e, i) => (irr.impersonal && i !== 2 ? "—" : irr.fut + e)) as Six;
  const conditionnel = IMPF.map((e, i) => (irr.impersonal && i !== 2 ? "—" : irr.fut + e)) as Six;
  const ps = passeSimple(irr.ps);
  let subj: Six;
  if (irr.subj && irr.subj.length === 6) subj = irr.subj as Six;
  else {
    const [strong, weak] = (irr.subj as [string, string] | undefined) ?? [present[5].replace(/ent$/, ""), present[3].replace(/ons$/, "")];
    subj = SUBJ.map((e, i) => (i === 3 || i === 4 ? weak : strong) + e) as Six;
  }
  const ppres = irr.ppres ?? `${present[3].replace(/ons$/, "")}ant`;
  const pp = irr.pp;

  const aux: "avoir" | "être" = pronominal || WITH_ETRE.has(inf) ? "être" : "avoir";
  const ETRE = six("suis es est sommes êtes sont");
  const AVOIR = six("ai as a avons avez ont");
  const auxForms = (tense: "present" | "impf" | "fut" | "cond" | "subj") => {
    const table = {
      present: { avoir: AVOIR, être: ETRE },
      impf: { avoir: six("avais avais avait avions aviez avaient"), être: six("étais étais était étions étiez étaient") },
      fut: { avoir: six("aurai auras aura aurons aurez auront"), être: six("serai seras sera serons serez seront") },
      cond: { avoir: six("aurais aurais aurait aurions auriez auraient"), être: six("serais serais serait serions seriez seraient") },
      subj: { avoir: six("aie aies ait ayons ayez aient"), être: six("sois sois soit soyons soyez soient") },
    };
    return table[tense][aux];
  };
  // With être the participle agrees with the subject: allé(e), allé(e)s.
  const agreed = (i: number) => (aux === "être" ? (i < 3 ? `${pp}(e)` : i === 4 ? `${pp}(e)(s)` : `${pp}(e)s`) : pp);
  const compound = (tense: "present" | "impf" | "fut" | "cond" | "subj") =>
    auxForms(tense).map((a, i) => (irr.impersonal && i !== 2 ? "—" : pronominal ? `${withReflexive(REFLEXIVE[i], a)} ${agreed(i)}` : `${a} ${agreed(i)}`));
  const simple = (forms: Six) => forms.map((f, i) => (pronominal ? withReflexive(REFLEXIVE[i], f) : f));

  // Imperative: tu without -s for -er verbs and for ouvrir, offrir, cueillir (parle, ouvre, va).
  const tuImp = irr.imp?.[0] ?? present[1].replace(/es$/, "e");
  const imp: [string, string, string] = irr.imp ?? [tuImp, present[3], present[4]];
  const affirmative = pronominal ? ([`${imp[0]}-toi`, `${imp[1]}-nous`, `${imp[2]}-vous`] as [string, string, string]) : imp;
  const negative = (pronominal ? [`ne te ${imp[0]} pas`, `ne nous ${imp[1]} pas`, `ne vous ${imp[2]} pas`].map((f) => f.replace(/ne te ([aeiouyhéèê])/, "ne t'$1")) : imp.map((f) => (elides(f) ? `n'${f} pas` : `ne ${f} pas`))) as [string, string, string];

  const display = pronominal ? (elides(inf) ? `s'${inf}` : `se ${inf}`) : inf;
  const notes: string[] = [];
  if (irr.note) notes.push(irr.note);
  if (BOTH_AUX.has(inf) && !pronominal) notes.push(`Con un complemento oggetto usa avoir: j'ai ${inf === "passer" ? "passé un examen" : inf === "sortir" ? "sorti le chien" : inf === "monter" ? "monté les valises" : inf === "descendre" ? "descendu l'escalier" : `${pp} les valises`}.`);
  if (aux === "être" && !pronominal) notes.push("Ausiliare être: il participio concorda con il soggetto (elle est allée, ils sont allés).");
  if (pronominal) notes.push("Verbo pronominale: ausiliare être; il participio di solito concorda con il soggetto (elle s'est levée).");
  if (group === 1 && /[cg]er$/.test(inf)) notes.push(`Davanti ad a e o la ${inf.endsWith("cer") ? "c diventa ç (nous commençons)" : "g prende una e (nous mangeons)"} per conservare il suono dolce.`);
  if (group === 1 && /ayer$/.test(inf)) notes.push("Nei verbi in -ayer sono corrette entrambe le forme: je paie / je paye.");

  const regularLike = group !== 3 || (!found && /re$/.test(inf));
  const tenses: Tense[] = [
    { id: "present", label: "Présent", it: "presente", forms: simple(present) },
    { id: "passeCompose", label: "Passé composé", it: "passato prossimo", forms: compound("present") },
    { id: "imparfait", label: "Imparfait", it: "imperfetto", forms: simple(imparfait) },
    { id: "plusQueParfait", label: "Plus-que-parfait", it: "trapassato prossimo", forms: compound("impf") },
    { id: "futur", label: "Futur simple", it: "futuro", forms: simple(futur) },
    { id: "futurAnterieur", label: "Futur antérieur", it: "futuro anteriore", forms: compound("fut") },
    { id: "conditionnel", label: "Conditionnel présent", it: "condizionale presente", forms: simple(conditionnel) },
    { id: "conditionnelPasse", label: "Conditionnel passé", it: "condizionale passato", forms: compound("cond") },
    { id: "subjonctif", label: "Subjonctif présent (que…)", it: "congiuntivo presente", forms: simple(irr.impersonal ? (subj.map((f, i) => (i === 2 ? f : "—")) as Six) : subj) },
    { id: "subjonctifPasse", label: "Subjonctif passé (que…)", it: "congiuntivo passato", forms: compound("subj") },
    { id: "passeSimple", label: "Passé simple", it: "passato remoto (solo scritto: romanzi, storia)", forms: simple(ps) },
  ];

  return {
    infinitive: inf,
    display,
    pronominal,
    irregular: !regularLike,
    group,
    aux,
    participle: pp,
    presentParticiple: ppres,
    tenses,
    imperative: irr.impersonal ? { affirmative: ["—", "—", "—"], negative: ["—", "—", "—"] } : { affirmative, negative },
    note: notes.join(" ") || undefined,
  };
}

/** Feminine and plural of a past participle: pris → prise, prises; fini → finie, finis, finies. */
export function participleForms(pp: string): string[] {
  if (/[sx]$/.test(pp)) return [pp + "e", pp + "es"];
  if (pp === "dû") return ["due", "dus", "dues"];
  return [pp + "e", pp + "s", pp + "es"];
}

/** Every single-word form of a conjugation, for the dictionary (parle, parlé, parlée, finissant). */
export function inflectedForms(c: Conjugation): string[] {
  const out = new Set<string>([c.infinitive, c.participle, c.presentParticiple, ...participleForms(c.participle)]);
  for (const t of c.tenses) {
    if (["passeCompose", "plusQueParfait", "futurAnterieur", "conditionnelPasse", "subjonctifPasse"].includes(t.id)) continue;
    for (const f of t.forms) {
      if (f === "—") continue;
      // Drop the reflexive pronoun: «me lève» → lève, «m'appelle» → appelle.
      out.add(f.replace(/^(?:(?:me|te|se|nous|vous) |[mts]')/, ""));
    }
  }
  const plainImp = c.tenses[0].forms.length ? c.imperative.affirmative.map((f) => f.replace(/-(toi|nous|vous)$/, "")) : [];
  for (const f of plainImp) if (f !== "—") out.add(f);
  return [...out].filter(Boolean);
}

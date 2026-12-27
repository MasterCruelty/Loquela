// Russian verbs. The present (or perfective future) cannot be predicted from the infinitive alone
// (писать → пишу, жить → живу), so the vocabulary gives the first two persons in the note:
// «ipf; пишу́, пи́шешь; pf написа́ть». From them the engine builds every person with the right stress,
// the past, the imperative and the gerund. Without a note it applies the regular patterns
// (чита́ть → чита́ю, говори́ть → говорю́, рисова́ть → рису́ю).

export const PERSONS = ["я", "ты", "он/она́/оно́", "мы", "вы", "они́"] as const;
export type Six = [string, string, string, string, string, string];

const STRESS = "́";
const VOWELS = "аеёиоуыэюя";

/** Remove stress marks. */
export function plain(word: string): string {
  return word.replace(/́/g, "");
}

/** Index (in letters) of the stressed vowel, or -1. ё counts as stressed. */
function stressIndex(word: string): number {
  const letters = [...word];
  for (let i = 0; i < letters.length; i++) {
    if (letters[i + 1] === STRESS) return i - countMarks(letters.slice(0, i));
    if (letters[i] === "ё") return i - countMarks(letters.slice(0, i));
  }
  return -1;
}

function countMarks(letters: string[]): number {
  return letters.filter((c) => c === STRESS).length;
}

/** Put the stress on the vowel at `index` of a plain word (no mark on ё or one-vowel words). */
function stressAt(word: string, index: number): string {
  const p = plain(word);
  if (index < 0 || index >= p.length || !VOWELS.includes(p[index]) || p[index] === "ё") return p;
  if ([...p].filter((c) => VOWELS.includes(c)).length < 2) return p;
  return p.slice(0, index + 1) + STRESS + p.slice(index + 1);
}

/** Vowel number (0 = first vowel) of the stress, or -1. */
function stressedVowel(word: string): number {
  const i = stressIndex(word);
  if (i < 0) return -1;
  return [...plain(word).slice(0, i)].filter((c) => VOWELS.includes(c)).length;
}

/** Put the stress on vowel number `n` (0 = first). */
function stressVowel(word: string, n: number): string {
  const p = plain(word);
  let count = -1;
  for (let i = 0; i < p.length; i++) {
    if (VOWELS.includes(p[i])) count++;
    if (count === n) return stressAt(p, i);
  }
  return p;
}

/** True when the stress falls after `stemLength` letters (on the ending). */
function endStressed(word: string, stemLength: number): boolean {
  const i = stressIndex(word);
  return i >= stemLength;
}

export interface VerbHints {
  aspect?: "ipf" | "pf" | "ipf/pf";
  /** Aspect partner: «написа́ть». */
  partner?: string;
  /** First and second person singular of the present (perfective: future). */
  first?: string;
  second?: string;
  /** Irregular past: masculine and feminine (шёл, шла). */
  past?: [string, string];
  /** Imperative singular when not predictable (встань, будь). */
  imp?: string;
  /** Whole present when even more irregular (хоте́ть, есть, дать). */
  present?: Six;
}

/** Read the hints of a vocabulary note: «ipf; пишу́, пи́шешь; pf написа́ть; past шёл, шла; imp иди́». */
export function parseHints(note: string | undefined): VerbHints {
  const out: VerbHints = {};
  for (const raw of (note ?? "").split(";").map((s) => s.trim()).filter(Boolean)) {
    let m: RegExpExecArray | null;
    if (/^(ipf|pf|ipf\/pf)$/.test(raw)) out.aspect = raw as VerbHints["aspect"];
    else if ((m = /^(?:pf|ipf) (\S+)$/.exec(raw))) out.partner = m[1];
    else if ((m = /^past (\S+), (\S+)$/.exec(raw))) out.past = [m[1], m[2]];
    else if ((m = /^imp (\S+)$/.exec(raw))) out.imp = m[1];
    else if ((m = /^pres (.+)$/.exec(raw))) {
      const p = m[1].split(/,\s*/);
      if (p.length === 6) out.present = p as Six;
    } else if ((m = /^([\u0301а-яё-]+), ([\u0301а-яё-]+)$/.exec(raw))) {
      out.first = m[1];
      out.second = m[2];
    }
  }
  return out;
}

export interface Tense {
  id: string;
  label: string;
  it: string;
  forms: string[];
}

export interface RuConjugation {
  infinitive: string;
  aspect?: VerbHints["aspect"];
  partner?: string;
  reflexive: boolean;
  /** Present (imperfective) or simple future (perfective). */
  present: Six;
  past: [string, string, string, string];
  imperative: [string, string];
  /** Gerund: чита́я (imperfective), прочита́в (perfective). */
  gerund: string;
  tenses: Tense[];
  note?: string;
}

/** Add the reflexive particle: -ся after a consonant, -сь after a vowel. */
function refl(form: string, reflexive: boolean): string {
  if (!reflexive) return form;
  return /[аеёиоуыэюя]́?$/.test(form) ? form + "сь" : form + "ся";
}

/** Default first and second person from the infinitive. */
function defaults(inf: string): { first: string; second: string } | null {
  const p = plain(inf);
  const sv = stressedVowel(inf);
  let m: RegExpExecArray | null;
  // рисова́ть → рису́ю, рису́ешь; танцева́ть → танцу́ю
  // одева́ть, раздева́ть, успева́ть, согрева́ть: regular -а́ю (the root ends in -ев-).
  if ((m = /^(.*)[оеё]ва(ть)$/.exec(p)) && !/(?:^|[^ц])(?:дев|спев|грев|сев|плев|зев)ать$/.test(p)) {
    const stem = m[1];
    const u = stem + "у";
    const n = [...u].filter((c) => VOWELS.includes(c)).length - 1;
    return { first: stressVowel(u + "ю", n), second: stressVowel(u + "ешь", n) };
  }
  // -нуть: отдохну́ть → отдохну́, отдохнёшь (end stress); вернуть → верну́, вернёшь
  if ((m = /^(.*н)уть$/.exec(p))) {
    const stem = m[1];
    const endStress = endStressed(inf, stem.length);
    return endStress ? { first: stem + "у́", second: stem + "ёшь" } : { first: stressVowel(stem + "у", sv), second: stressVowel(stem + "ешь", sv) };
  }
  // чита́ть → чита́ю, чита́ешь; гуля́ть → гуля́ю; уме́ть → уме́ю
  if ((m = /^(.*[ая])ть$/.exec(p)) || (m = /^(.*е)ть$/.exec(p))) {
    const stem = m[1];
    return { first: stressVowel(stem + "ю", sv), second: stressVowel(stem + "ешь", sv) };
  }
  // говори́ть → говорю́, говори́шь (i-conjugation; consonant changes come from the note)
  if ((m = /^(.*)ить$/.exec(p))) {
    const stem = m[1];
    const hush = /[жшчщ]$/.test(stem);
    const end = endStressed(inf, stem.length);
    const first = stem + (hush ? "у" : "ю");
    return end
      ? { first: stressAt(first, first.length - 1), second: stressAt(stem + "ишь", stem.length) }
      : { first: stressVowel(first, sv), second: stressVowel(stem + "ишь", sv) };
  }
  return null;
}

/** Conjugate a Russian verb given its infinitive and, when irregular, the hints of its note. */
export function conjugateRu(input: string, note?: string): RuConjugation | null {
  const word = input.trim().toLowerCase();
  if (!/^[\u0301а-яё]+(ть|ти|чь)(ся|сь)?$/.test(plain(word))) return null;
  const reflexive = /(ся|сь)$/.test(plain(word));
  const inf = reflexive ? word.replace(/(ся|сь)$/, "") : word;
  const hints = parseHints(note);
  if (reflexive) {
    // The note may give reflexive forms (мо́юсь, мо́ешься): the suffix is added back later.
    const bare = (f: string) => f.replace(/(ся|сь)$/, "");
    if (hints.first) hints.first = bare(hints.first);
    if (hints.second) hints.second = bare(hints.second);
    if (hints.present) hints.present = hints.present.map(bare) as Six;
    if (hints.past) hints.past = hints.past.map(bare) as [string, string];
    if (hints.imp) hints.imp = bare(hints.imp);
  }

  let present: Six;
  if (hints.present) {
    present = hints.present.map((f) => f) as Six;
  } else {
    const base = hints.first && hints.second ? { first: hints.first, second: hints.second } : defaults(inf);
    if (!base) return null;
    const second = plain(base.second);
    const iConj = /ишь$/.test(second);
    const e = /ёшь$/.test(base.second) ? "ё" : "е";
    const stem2 = second.replace(/[еёи]шь$/, "");
    const stem1 = plain(base.first).replace(/[ую]$/, "");
    const firstEnd = plain(base.first).slice(-1);
    const end2 = endStressed(base.second, stem2.length);
    const sv2 = stressedVowel(base.second);
    const onStem = (stemForm: string) => (end2 ? stemForm : stressVowel(stemForm, sv2));
    const endStress = (stemPart: string, ending: string) => (end2 ? (ending.includes("ё") ? stemPart + ending : stressAt(stemPart + ending, stemPart.length)) : stressVowel(stemPart + ending, sv2));
    const third = iConj ? endStress(stem2, "ит") : endStress(stem2, `${e}т`);
    const we = iConj ? endStress(stem2, "им") : endStress(stem2, `${e}м`);
    const you = iConj ? endStress(stem2, "ите") : endStress(stem2, `${e}те`);
    let they: string;
    if (iConj) {
      const ending = /[жшчщ]$/.test(stem2) ? "ат" : "ят";
      they = end2 ? stressAt(stem2 + ending, stem2.length) : stressVowel(stem2 + ending, sv2);
    } else {
      const ending = firstEnd === "ю" ? "ют" : "ут";
      // The third plural keeps the stress of the second person: пишу́, пи́шешь → пи́шут; могу́, мо́жешь → мо́гут.
      they = end2 ? stressAt(stem1 + ending, stem1.length) : onStem(stem1 + ending);
    }
    present = [base.first, base.second, third, we, you, they];
  }

  // Past: чита́ть → чита́л, чита́ла, чита́ло, чита́ли; irregular from the note (шёл, шла).
  let past: [string, string, string, string];
  if (hints.past) {
    const [m, f] = hints.past;
    const fp = plain(f);
    const stem = fp.replace(/а$/, "");
    const endF = endStressed(f, stem.length);
    past = [m, f, endF ? stressAt(stem + "о", stem.length) : stressVowel(stem + "о", stressedVowel(f)), endF ? stressAt(stem + "и", stem.length) : stressVowel(stem + "и", stressedVowel(f))];
    if (!endF && stressedVowel(f) < 0) past = [m, f, stem + "о", stem + "и"];
  } else {
    const stem = inf.replace(/ть$|ти$/, "");
    past = [stem + "л", stem + "ла", stem + "ло", stem + "ли"];
  }

  // Imperative: from the stem of the third plural. Vowel → -й (чита́й); otherwise -и (говори́, пиши́), or the note.
  let imp: string;
  if (hints.imp) imp = hints.imp;
  else {
    const they = plain(present[5]).replace(/(ют|ут|ят|ат)$/, "");
    if (/[аеёиоуыэюя]$/.test(they)) imp = stressVowel(they + "й", stressedVowel(present[5]));
    else {
      const first = present[0];
      const firstStem = plain(first).replace(/[ую]$/, "");
      const endFirst = endStressed(first, firstStem.length);
      imp = endFirst ? stressAt(they + "и", they.length) : stressVowel(they + "ь", stressedVowel(present[5]));
    }
  }
  const impPl = imp + "те";

  // Gerund: imperfective from the present stem (чита́я, говоря́), perfective from the past (прочита́в).
  const aspect = hints.aspect;
  const theyStem = plain(present[5]).replace(/(ют|ут|ят|ат)$/, "");
  const gerund = aspect === "pf" ? plain(past[0]).replace(/л$/, "в") : theyStem + (/[жшчщ]$/.test(theyStem) ? "а" : "я");

  const futureLabel = aspect === "pf";
  const BUDU = ["бу́ду", "бу́дешь", "бу́дет", "бу́дем", "бу́дете", "бу́дут"];
  const tenses: Tense[] = [
    { id: "present", label: futureLabel ? "Бу́дущее (просто́е)" : "Настоя́щее", it: futureLabel ? "futuro (perfettivo)" : "presente", forms: present.map((f) => refl(f, reflexive)) },
    { id: "past", label: "Проше́дшее", it: "passato (он · она · оно · они)", forms: past.map((f) => refl(f, reflexive)) },
    ...(aspect === "pf" ? [] : [{ id: "future", label: "Бу́дущее (сло́жное)", it: "futuro (imperfettivo: бу́ду + infinito)", forms: BUDU.map((b) => `${b} ${refl(word.replace(/(ся|сь)$/, ""), reflexive)}`) }]),
    { id: "imperative", label: "Повели́тельное", it: "imperativo (ты · вы)", forms: [refl(imp, reflexive), refl(impPl, reflexive)] },
  ];

  return {
    infinitive: word,
    aspect,
    partner: hints.partner,
    reflexive,
    present: present.map((f) => refl(f, reflexive)) as Six,
    past: past.map((f) => refl(f, reflexive)) as [string, string, string, string],
    imperative: [refl(imp, reflexive), refl(impPl, reflexive)],
    gerund: reflexive && /в$/.test(gerund) ? gerund + "шись" : refl(gerund, reflexive),
    tenses,
  };
}

/** Every single-word form, for the dictionary and the coverage check (stress marks kept; the search ignores them). */
export function verbForms(c: RuConjugation): string[] {
  const out = new Set<string>([...c.present, ...c.past, ...c.imperative, c.gerund]);
  // Participles the course uses: present active (чита́ющий), past active (чита́вший), past passive (сде́ланный).
  const they = plain(c.present[2 + 3]).replace(/(ся|сь)$/, "");
  const pastStem = plain(c.past[0]).replace(/(ся|сь)$/, "").replace(/л$/, "");
  const participles = [they.replace(/т$/, "щий"), pastStem + "вший", pastStem + "нный", pastStem.replace(/и$/, "е") + "нный", pastStem + "тый"];
  for (const p of participles) for (const f of adjectiveParadigm(p)) out.add(c.reflexive ? f + "ся" : f);
  // Short passive participles: напи́сан, -а, -о, -ы; постро́ен; откры́т.
  for (const st of [pastStem, pastStem.replace(/и$/, "е")]) for (const e of ["н", "на", "но", "ны"]) out.add(st + e);
  for (const e of ["т", "та", "то", "ты"]) out.add(pastStem + e);
  // Imperfective gerunds in -а after a hushing consonant, and -вши (-вшись).
  out.add(pastStem + "вши");
  if (c.reflexive) out.add(pastStem + "вшись");
  return [...out].filter(Boolean);
}

/** Endings of a hard adjective (но́вый) and the soft and mixed variants the spelling rules produce. */
export function adjectiveParadigm(word: string): string[] {
  const p = plain(word);
  let m: RegExpExecArray | null;
  if ((m = /^(.*)(ый|ий|ой)$/.exec(p))) {
    const stem = m[1];
    const soft = m[2] === "ий" && !/[гкхжшчщ]$/.test(stem);
    const velar = /[гкхжшчщ]$/.test(stem);
    const y = soft || velar ? "и" : "ы";
    const o = soft ? "е" : "о";
    const a = soft ? "я" : "а";
    const u = soft ? "ю" : "у";
    const forms = [
      `${stem}${m[2]}`, `${stem}${a}я`, `${stem}${o}е`, `${stem}${y}е`,
      `${stem}${o}го`, `${stem}${o}й`, `${stem}${o}му`, `${stem}${u}ю`, `${stem}${y}м`, `${stem}${o}м`, `${stem}${y}х`, `${stem}${y}ми`,
      // After ж ш ч щ ц an unstressed о is written е: хоро́шего, хоро́шей.
      `${stem}его`, `${stem}ей`, `${stem}ему`, `${stem}ем`, `${stem}ее`, `${stem}ою`, `${stem}ею`,
      // Short forms: нов, нова́, но́во, но́вы (with a fleeting vowel: интере́сен).
      stem, `${stem}а`, `${stem}о`, `${stem}${y}`, `${stem}ен`, `${stem}ён`, stem.replace(/(.)(к|н)$/, "$1о$2"), stem.replace(/(.)(к|н)$/, "$1е$2"),
      // Comparative: нове́е, нове́й.
      `${stem}ее`, `${stem}ей`,
    ];
    return forms;
  }
  return [];
}

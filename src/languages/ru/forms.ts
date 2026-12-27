// Inflected forms of Russian words for the dictionary and the coverage check. Nouns decline by gender
// and ending (стол, ма́ма, окно́, пло́щадь, ста́нция, вре́мя); where the stress or a fleeting vowel decides
// between two endings (-ом/-ем, -ов/-ев, оте́ц → отца́) every candidate is produced: the index only
// needs to recognise a form, not to choose it. Irregular forms are listed in the note («gen. отца́»).
// Verbs come from conjugate.ts, pronouns and numerals from a table.

import type { VocabEntry } from "@/types/content";
import { adjectiveParadigm, conjugateRu, plain, verbForms } from "./conjugate";

const HUSH = /[гкхжшчщ]$/;

/** Every Cyrillic word of a note («gen. отца́; pl. отцы́»), except the hints of verbs. */
function noteForms(note: string | undefined): string[] {
  if (!note) return [];
  return note
    .split(";")
    .filter((s) => !/^\s*(pf|ipf)\s/.test(s))
    .flatMap((s) => s.match(/[\u0301а-яё]+/gi) ?? []);
}

/** Case forms of a singular noun (all the candidates its ending allows). */
function singular(word: string, gender: VocabEntry["gender"]): string[] {
  const w = plain(word);
  let m: RegExpExecArray | null;
  const out: string[] = [];
  if ((m = /^(.*)мя$/.exec(w))) {
    const s = m[1] + "мен";
    return [s + "и", s + "ем", s + "а", s + "ам", s + "ами", s + "ах", m[1] + "мён"];
  }
  if ((m = /^(.*)ия$/.exec(w))) return [m[1] + "ии", m[1] + "ию", m[1] + "ией", m[1] + "ией", m[1] + "ий", m[1] + "иям", m[1] + "иями", m[1] + "иях"];
  if ((m = /^(.*)ие$/.exec(w))) return [m[1] + "ия", m[1] + "ию", m[1] + "ием", m[1] + "ии", m[1] + "ий", m[1] + "иям", m[1] + "иями", m[1] + "иях"];
  if ((m = /^(.*)а$/.exec(w))) {
    const s = m[1];
    const y = HUSH.test(s) ? "и" : "ы";
    out.push(s + y, s + "е", s + "у", s + "ой", s + "ою", s + "ей");
  } else if ((m = /^(.*)я$/.exec(w))) {
    const s = m[1];
    out.push(s + "и", s + "е", s + "ю", s + "ей", s + "ею", s + "ёй");
  } else if ((m = /^(.*)[оё]$/.exec(w))) {
    const s = m[1];
    out.push(s + "а", s + "у", s + "ом", s + "е", s + "ем");
  } else if ((m = /^(.*)е$/.exec(w))) {
    const s = m[1];
    out.push(s + "я", s + "ю", s + "ем", s + "е", s + "а", s + "у", s + "ём");
  } else if ((m = /^(.*)ь$/.exec(w))) {
    const s = m[1];
    // Fleeting vowel before -ь: у́ровень → у́ровня, ого́нь → огня́.
    const fl = /^(.*[бвгджзклмнпрстфхцчшщ])[оеё]([лнр])$/.exec(s);
    if (fl) for (const e of ["я", "ю", "ем", "ём", "е", "и", "ей", "ям", "ями", "ях"]) out.push(fl[1] + fl[2] + e);
    // m (слова́рь: словаря́) or f (пло́щадь: пло́щади, пло́щадью); both sets, the index only recognises.
    out.push(s + "я", s + "ю", s + "ем", s + "ём", s + "е", s + "и", s + "ью");
  } else if ((m = /^(.*)й$/.exec(w))) {
    const s = m[1];
    out.push(s + "я", s + "ю", s + "ем", s + "е", s + "и", s + "ём");
  } else if (/[бвгджзклмнпрстфхцчшщ]$/.test(w)) {
    // Masculine hard: стол → стола́, столу́, столо́м, столе́; with a fleeting vowel: оте́ц → отца́, день → дня.
    const stems = [w];
    const fleeting = w.replace(/[оеё](?=[бвгджзклмнпрстфхцчшщ]$)/, "");
    if (fleeting !== w) stems.push(fleeting.replace(/ь?$/, ""));
    for (const s of stems) {
      const soft = /ц$/.test(s);
      out.push(s + "а", s + "у", s + "ом", s + "ем", s + "е", s + (soft ? "ы" : HUSH.test(s) ? "и" : "ы"), s + "ов", s + "ев", s + "ей", s + "ам", s + "ами", s + "ах");
    }
  }
  if (gender === "m" && /^(.*)[аяь]$/.test(w)) out.push(w.replace(/[аяь]$/, "") + "ём");
  return out;
}

/** Case forms of a plural (from the nominative plural the vocabulary gives: столы́, города́, друзья́). */
function plural(pl: string, singularWord: string): string[] {
  const p = plain(pl);
  const sg = plain(singularWord);
  let m: RegExpExecArray | null;
  const out: string[] = [p];
  if ((m = /^(.*)ья$/.exec(p))) {
    // бра́тья → бра́тьев, бра́тьям; друзья́ → друзе́й
    out.push(m[1] + "ьев", m[1] + "ей", m[1] + "ьям", m[1] + "ьями", m[1] + "ьях");
    return out;
  }
  if ((m = /^(.*)и$/.exec(p)) && /(люд|дет)$/.test(m[1])) {
    out.push(m[1] + "ей", m[1] + "ям", m[1] + "ьми", m[1] + "ях");
    return out;
  }
  const stem = p.replace(/[ыиая]$/, "");
  const soft = /[ия]$/.test(p) && !HUSH.test(stem);
  const a = soft ? "я" : "а";
  out.push(stem + a + "м", stem + a + "ми", stem + a + "х", stem + "ов", stem + "ев", stem + "ей", stem + "ий");
  // Zero genitive plural of feminine and neuter nouns, with a fleeting vowel: окно́ → о́кон, ру́чка → ру́чек, неде́ля → неде́ль.
  const sgStem = sg.replace(/[аяоеё]$/, "");
  out.push(sgStem, sgStem + "ь", sgStem.replace(/([бвгджзклмнпрстфхцчшщ])([бвгджзклмнпрстфхцчшщ])$/, "$1о$2"), sgStem.replace(/([бвгджзклмнпрстфхцчшщ])([бвгджзклмнпрстфхцчшщ])$/, "$1е$2"), sgStem.replace(/([бвгджзклмнпрстфхцчшщ])([кн])$/, "$1ё$2"));
  return out;
}

/** Forms of pronouns, determiners and numerals. */
const FUNCTION_FORMS: Record<string, string[]> = {
  я: ["меня", "мне", "мной", "мною"],
  ты: ["тебя", "тебе", "тобой", "тобою"],
  он: ["его", "него", "ему", "нему", "им", "ним", "нём"],
  она: ["её", "неё", "ей", "ней", "ею", "нею"],
  оно: ["его", "него", "ему", "нему", "им", "ним", "нём"],
  мы: ["нас", "нам", "нами"],
  вы: ["вас", "вам", "вами"],
  они: ["их", "них", "им", "ним", "ими", "ними"],
  себя: ["себе", "собой", "собою"],
  кто: ["кого", "кому", "кем", "ком"],
  что: ["чего", "чему", "чем", "чём", "чё"],
  мой: ["моя", "моё", "мои", "моего", "моей", "моему", "мою", "моим", "моём", "моих", "моими"],
  твой: ["твоя", "твоё", "твои", "твоего", "твоей", "твоему", "твою", "твоим", "твоём", "твоих", "твоими"],
  свой: ["своя", "своё", "свои", "своего", "своей", "своему", "свою", "своим", "своём", "своих", "своими"],
  наш: ["наша", "наше", "наши", "нашего", "нашей", "нашему", "нашу", "нашим", "нашем", "наших", "нашими"],
  ваш: ["ваша", "ваше", "ваши", "вашего", "вашей", "вашему", "вашу", "вашим", "вашем", "ваших", "вашими"],
  его: [],
  этот: ["эта", "это", "эти", "этого", "этой", "этому", "эту", "этим", "этом", "этих", "этими"],
  тот: ["та", "то", "те", "того", "той", "тому", "ту", "тем", "том", "тех", "теми"],
  весь: ["вся", "всё", "все", "всего", "всей", "всему", "всю", "всем", "всём", "всех", "всеми"],
  сам: ["сама", "само", "сами", "самого", "самой", "самому", "саму", "самим", "самом", "самих", "самими"],
  чей: ["чья", "чьё", "чьи", "чьего", "чьей", "чьему", "чью", "чьим", "чьём", "чьих", "чьими"],
  один: ["одна", "одно", "одни", "одного", "одной", "одному", "одну", "одним", "одном", "одних", "одними"],
  два: ["две", "двух", "двум", "двумя"],
  три: ["трёх", "трём", "тремя"],
  четыре: ["четырёх", "четырём", "четырьмя"],
  оба: ["обе", "обоих", "обеих", "обоим", "обеим", "обоими", "обеими"],
  сорок: ["сорока"],
  сто: ["ста"],
  девяносто: ["девяноста"],
  сколько: ["скольких", "скольким", "сколькими"],
  несколько: ["нескольких", "нескольким", "несколькими"],
  много: ["многих", "многим", "многими", "многие", "многое", "многого"],
  в: ["во"],
  с: ["со"],
  о: ["об", "обо"],
  к: ["ко"],
  из: ["изо"],
  от: ["ото"],
  под: ["подо"],
  над: ["надо"],
  пе́ред: ["передо"],
  перед: ["передо"],
  не: ["не"],
  ничто: ["ничего", "ничему", "ничем", "ни", "нечего"],
  никто: ["никого", "никому", "никем", "ни", "некого"],
};

/** Numerals that decline like a feminine noun in -ь: пять → пяти́, пятью́. */
function numeralForms(word: string): string[] {
  const w = plain(word);
  if (FUNCTION_FORMS[w]) return FUNCTION_FORMS[w];
  // ты́сяча, миллио́н: nouns.
  if (/[ая]$/.test(w)) return [...singular(w, "f"), ...plural(w.replace(/а$/, "и"), w)];
  if (/он$/.test(w)) return [...singular(w, "m"), ...plural(w + "ы", w)];
  if (/ь$/.test(w)) return [w.replace(/ь$/, "и"), w.replace(/ь$/, "ью")];
  // пятьдеся́т → пяти́десяти; две́сти → двухсо́т; пятьсо́т → пятисо́т
  if (/десят$/.test(w)) return [w.replace(/ьдесят$/, "идесяти"), w.replace(/ьдесят$/, "ьюдесятью")];
  if (/сот$|сти$|ста$/.test(w)) return [w + "ам", w + "ами", w + "ах"];
  // пе́рвый, второ́й: adjectives
  return adjectiveParadigm(w);
}

/** Context: none needed. */
export function morphContext(): Record<string, unknown> {
  return {};
}

/** Inflected forms of an entry (the lemma excluded). */
export function formsOf(entry: VocabEntry): string[] {
  const out = new Set<string>();
  const word = plain(entry.word);
  for (const f of noteForms(entry.note)) out.add(plain(f));
  switch (entry.pos) {
    case "verb": {
      const c = conjugateRu(entry.word.split(" ")[0], entry.note);
      if (c) for (const f of verbForms(c)) out.add(plain(f));
      // The aspect partner of the note («pf прочита́ть») is found under this entry too.
      const partner = /(?:^|;)\s*(?:pf|ipf)\s+([\u0301а-яё]+)/i.exec(entry.note ?? "");
      if (partner) {
        out.add(plain(partner[1]));
        const p = conjugateRu(partner[1], /(?:^|;)\s*pf\s+[\u0301а-яё]/i.test(entry.note ?? "") ? "pf" : "ipf");
        if (p) for (const f of verbForms(p)) out.add(plain(f));
        // A prefixed partner (писа́ть → написа́ть) conjugates like the entry: на- + every form.
        const pp = plain(partner[1]);
        const head = plain(entry.word.split(" ")[0]);
        if (pp.length > head.length && pp.endsWith(head) && c) {
          const prefix = pp.slice(0, pp.length - head.length);
          for (const f of verbForms(c)) out.add(prefix + plain(f));
        }
      }
      break;
    }
    case "noun": {
      const head = word.split(" ")[0];
      if (entry.gender === "pl") {
        for (const f of plural(head, head)) out.add(f);
        // Adjectival plurals (чаевы́е, нали́чные): -ых, -ым, -ыми.
        const m = /^(.*)([ыи])е$/.exec(head);
        if (m) for (const e of ["х", "м", "ми"]) out.add(m[1] + m[2] + e);
        break;
      }
      for (const f of singular(head, entry.gender)) out.add(f);
      // Feminine of a profession («f. учи́тельница»): its own cases.
      const fem = /(?:^|\s)f\. ([\u0301а-яё]+)/.exec(entry.note ?? "");
      if (fem) for (const f of [...singular(fem[1], "f"), ...plural(plain(fem[1]).replace(/[ая]$/, HUSH.test(plain(fem[1]).slice(0, -1)) ? "и" : "ы"), fem[1])]) out.add(plain(f));
      if (entry.plural) for (const f of plural(entry.plural.split(" ")[0], head)) out.add(f);
      // Nouns that are adjectives (столо́вая, моро́женое, взро́слый).
      if (/(ый|ий|ой|ая|яя|ое|ее)$/.test(head)) for (const f of adjectiveParadigm(head.replace(/(ая|яя)$/, "ый").replace(/(ое|ее)$/, "ый"))) out.add(f);
      // Second word of a locution (оте́ц-основа́тель): its own forms.
      break;
    }
    case "name": {
      // Places and names: Росси́я → в Росси́и, Москва́ → из Москвы́, Пари́ж → в Пари́же.
      const head = word.split(" ")[0];
      if (/(ая|ий|ый|ой)$/.test(head)) for (const f of adjectiveParadigm(head.replace(/ая$/, "ый"))) out.add(f);
      else for (const f of singular(head, entry.gender)) out.add(f);
      break;
    }
    case "adj":
      for (const f of adjectiveParadigm(word)) out.add(f);
      break;
    case "num":
      for (const f of numeralForms(word)) out.add(plain(f));
      break;
    case "prep":
    case "pron":
    case "article":
    case "other":
      for (const f of FUNCTION_FORMS[word] ?? []) out.add(f);
      if (/(ый|ий|ой)$/.test(word)) for (const f of adjectiveParadigm(word)) out.add(f);
      break;
    default:
      break;
  }
  out.delete(word);
  return [...out].filter(Boolean);
}

/** Candidate bases of a word not in the index: comparatives (быстре́е → быстрый), adverbs in -о. */
export function stripEnding(folded: string): string[] {
  const out: string[] = [];
  if (/ее$/.test(folded)) out.push(folded.slice(0, -2) + "ый", folded.slice(0, -2) + "ий");
  if (/о$/.test(folded)) out.push(folded.slice(0, -1) + "ый", folded.slice(0, -1) + "ий", folded.slice(0, -1) + "ой");
  return out;
}

/** Particles written with a hyphen: кто-то, что-нибудь, по-ру́сски, скажи́-ка. */
export function splitToken(word: string): string[] | null {
  const lower = plain(word.toLowerCase());
  if (!/-/.test(lower)) return null;
  return lower.split("-").filter(Boolean);
}

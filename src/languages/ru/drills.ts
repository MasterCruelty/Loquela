import { tenseGroups, type DrillGroup } from "@/lib/drills";
import type { Level, VocabEntry } from "@/types/content";
import { conjugateRu, PERSONS, plain } from "./conjugate";

const VERBS = tenseGroups(
  [
    { id: "present", label: "Настоя́щее / просто́е бу́дущее", it: "presente (imperfettivi) o futuro (perfettivi)", level: "A1" },
    { id: "past", label: "Проше́дшее", it: "passato", level: "A1", persons: ["он", "она́", "оно́", "они́"] },
    { id: "future", label: "Бу́дущее сло́жное", it: "futuro con бу́ду", level: "A2" },
    { id: "imperative", label: "Повели́тельное", it: "imperativo", level: "A2", persons: ["ты", "вы"] },
  ],
  PERSONS,
  (entry) => {
    const c = /\s/.test(entry.word) ? null : conjugateRu(entry.word, entry.note);
    if (!c) return null;
    const aspect = c.aspect ? ` (${c.aspect === "pf" ? "perfettivo" : "imperfettivo"})` : "";
    // Accents are optional: every form is accepted with and without them.
    return { display: entry.word + aspect, tenses: c.tenses.map((t) => ({ id: t.id, forms: t.forms.map((f) => (f === plain(f) ? f : `${f} / ${plain(f)}`)) })) };
  },
);

type RuCase = "gen" | "dat" | "acc" | "ins" | "pre";
/** Nouns that never decline, and nouns with a fleeting vowel or an irregular stem. */
const SKIP = new Set(
  "кафе метро кофе такси пальто меню радио кино какао шоссе интервью видео пианино купе хобби фото резюме табло мать дочь любовь церковь день пень рот лоб лёд лев пёс сон угол узел ветер огонь путь господин ребёнок человек мёд снег ложь сосед чёрт табло евро пони рагу желе бюро досье турне кило полкило капучино полчаса раз".split(" "),
);
const HUSH = /[жшчщц]$/;
const VELAR = /[гкх]$/;

/**
 * Singular case form of a regular noun, or null when the ending depends on something the vocabulary does
 * not say (stress, fleeting vowels, animacy). Only forms that are certain are ever asked.
 */
export function singularCase(entry: Pick<VocabEntry, "word" | "gender" | "note">, kase: RuCase): string | null {
  const w = plain(entry.word).toLowerCase();
  if (!/^[а-яё]+$/.test(w) || SKIP.has(w) || /gen|pl|indecl/.test(entry.note ?? "")) return null;
  // Adjectives used as nouns (столо́вая, живо́тное) follow another declension.
  if (/(ый|ий|ой|ая|яя|ое|ее)$/.test(w)) return null;
  const stem = w.slice(0, -1);
  const endStressed = /\u0301$/.test(entry.word);
  if (entry.gender === "f" || (entry.gender === "m" && /[ая]$/.test(w))) {
    if (/ия$/.test(w)) return stem + { gen: "и", dat: "и", acc: "ю", ins: "ей", pre: "и" }[kase];
    if (/а$/.test(w)) {
      if (kase === "ins" && HUSH.test(stem)) return null;
      return stem + { gen: VELAR.test(stem) || /[жшчщ]$/.test(stem) ? "и" : "ы", dat: "е", acc: "у", ins: "ой", pre: "е" }[kase];
    }
    if (/я$/.test(w)) return stem + { gen: "и", dat: "е", acc: "ю", ins: endStressed ? "ёй" : "ей", pre: "е" }[kase];
    if (/ь$/.test(w)) return stem + { gen: "и", dat: "и", acc: "ь", ins: "ью", pre: "и" }[kase];
    return null;
  }
  // Masculine and neuter: the accusative repeats the nominative (or, for living beings, the genitive).
  if (kase === "acc") return null;
  if (entry.gender === "n") {
    if (/ие$/.test(w)) return stem + { gen: "я", dat: "ю", ins: "ем", pre: "и" }[kase];
    if (/о$/.test(w)) return stem + { gen: "а", dat: "у", ins: "ом", pre: "е" }[kase];
    if (/е$/.test(w) && !HUSH.test(stem)) return stem + { gen: "я", dat: "ю", ins: "ем", pre: "е" }[kase];
    return null;
  }
  if (entry.gender === "m" && /[бвгдзклмнпрстфх]$/.test(w) && !/([оеё][кц]|ень|[оеё]л|ел)$/.test(w)) {
    return w + { gen: "а", dat: "у", ins: "ом", pre: "е" }[kase];
  }
  return null;
}

/** «с» and «о» take a vowel before some words: со столо́м is not needed, об окне́ is. */
const FRAMES: Record<RuCase, (form: string) => string> = {
  gen: () => "нет ___",
  dat: () => "к ___",
  acc: () => "я ви́жу ___",
  ins: () => "ря́дом с ___",
  pre: (form) => (/^[аоэуи]/.test(form) ? "об ___" : "о ___"),
};

const caseGroup = (kase: RuCase, label: string, it: string, level: Level): DrillGroup => ({
  id: kase,
  label,
  it,
  level,
  make: (entry) => {
    if (entry.pos !== "noun") return null;
    const form = singularCase(entry, kase);
    return form ? { cue: entry.word, help: entry.meanings_it[0], frame: FRAMES[kase](form), answers: [form] } : null;
  },
});

/** Tenses and singular cases to drill, from A1 to A2. */
export const DRILLS: DrillGroup[] = [
  ...VERBS,
  caseGroup("pre", "Предло́жный", "prepositivo singolare", "A1"),
  caseGroup("acc", "Вини́тельный", "accusativo singolare dei femminili", "A1"),
  caseGroup("gen", "Роди́тельный", "genitivo singolare", "A2"),
  caseGroup("dat", "Да́тельный", "dativo singolare", "A2"),
  caseGroup("ins", "Твори́тельный", "strumentale singolare", "A2"),
];

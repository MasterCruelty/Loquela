// Russian: A1–B1, with stress marks on every word of the course and a Cyrillic keyboard on screen.
// Answers typed in Latin transliteration (privet) are accepted with a note.

import { DRILLS } from "./drills";
import type { LanguagePack } from "@/languages/types";
import { formsOf, morphContext, splitToken, stripEnding } from "./forms";
import { GENDER_RULES, ruleFor } from "./genderRules";
import { PRONUNCIATION } from "./pronunciation";
import { RussianVocabExtras } from "./VocabExtras";
import { RUSSIAN_CHEATSHEET } from "./cheatsheet/index";

const GENDER_IT = { m: "maschile", f: "femminile", n: "neutro", pl: "solo plurale", mf: "maschile e femminile" } as const;

export const russian: LanguagePack = {
  code: "ru",
  name: "Russo",
  endonym: "Русский",
  tagline: "Ру́сский · A1 → B1",
  mark: "Я",
  speechLang: "ru-RU",
  hasVoice: true,
  levels: ["A1", "A2", "B1"],
  script: "cyrillic",
  keys: ["ё", "й", "ы", "э", "ъ", "ь", "щ", "ю", "я"],
  keyboard: [
    ["й", "ц", "у", "к", "е", "н", "г", "ш", "щ", "з", "х", "ъ"],
    ["ф", "ы", "в", "а", "п", "р", "о", "л", "д", "ж", "э"],
    ["я", "ч", "с", "м", "и", "т", "ь", "б", "ю", "ё"],
  ],

  label: (entry) => entry.word,
  pluralLabel: (entry) => (entry.pos === "noun" && entry.plural && entry.gender !== "pl" ? entry.plural : null),
  genderName: (gender) => GENDER_IT[gender as keyof typeof GENDER_IT] ?? gender,
  nounNote: (entry) => (entry.pos === "noun" && entry.gender && entry.gender !== "pl" ? ({ m: "он", f: "она́", n: "оно́", mf: "он / она́" } as Record<string, string>)[entry.gender] : null),

  formsOf,
  morphContext,
  stripEnding,
  splitToken: (word) => splitToken(word),

  speechText: (text) => text.replace(/́/g, ""),

  VocabExtras: RussianVocabExtras,

  gender: {
    title: "он · она́ · оно́",
    genders: ["m", "f", "n"],
    label: (g) => ({ m: "он", f: "она́", n: "оно́" })[g],
    columnTitle: (g) => GENDER_IT[g],
    rules: GENDER_RULES,
    ruleFor,
    intro: `Il russo non ha articoli: il genere si vede dalla **desinenza** del nome al nominativo, ed è quasi sempre prevedibile. Consonante o -й → **он** (maschile); -а, -я → **она́** (femminile); -о, -е → **оно́** (neutro). Le due trappole: i nomi in **-ь**, che possono essere maschili (слова́рь, день) o femminili (пло́щадь, ночь), e i nomi di uomini in -а (па́па, мужчи́на), che sono maschili.`,
  },

  pronunciation: PRONUNCIATION,
  cheatsheet: RUSSIAN_CHEATSHEET,
  searchExamples: "«пишу» o «privet»",
  drills: DRILLS,
  studyTips: [
    "Leggi sempre con l'accento: la о non accentata si pronuncia «a» (молоко́ → «malakò»). Ripeti ad alta voce con l'audio.",
    "Impara i verbi in coppia d'aspetto (де́лать / сде́лать) e con le prime due persone (пишу́, пи́шешь): da lì si ricava tutto.",
    "Usa la tastiera cirillica sullo schermo per gli esercizi, oppure scrivi in caratteri latini: la risposta è accettata come traslitterazione.",
  ],
  scenesBlurb: "dialoghi di vita reale a Mosca e San Pietroburgo (caffè, metro, negozio, treno, medico, appartamento, lavoro, ospiti)",
  cheatsheetBlurb: "Coniugatore con le forme irregolari dei verbi del corso, i sei casi con le desinenze, preposizioni, pronomi, aggettivi, aspetto, verbi di moto e numeri: tienilo aperto mentre scrivi.",
  extraTexts: () => GENDER_RULES.flatMap((r) => [
    { text: r.it, kind: "mixed" as const, where: `он·она·оно «${r.label}»` },
    ...r.examples.map((e) => ({ text: e, kind: "de" as const, where: `он·она·оно «${r.label}»` })),
    ...(r.exceptions ?? []).map((e) => ({ text: e, kind: "mixed" as const, where: `он·она·оно «${r.label}»` })),
  ]),
};

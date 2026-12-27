// Spanish: A1–C1, a refresher course toward B2/C1. Spain first, with the differences of Latin America.

import { DRILLS } from "./drills";
import type { LanguagePack } from "@/languages/types";
import { articleOf, EL_FEMININE, formsOf, morphContext, pluralArticle, splitToken, stripEnding } from "./forms";
import { GENDER_RULES, ruleFor } from "./genderRules";
import { PRONUNCIATION } from "./pronunciation";
import { SpanishVocabExtras } from "./VocabExtras";
import { SPANISH_CHEATSHEET } from "./cheatsheet/index";

const GENDER_IT = { m: "maschile", f: "femminile", n: "neutro", pl: "solo plurale", mf: "maschile e femminile" } as const;

export const spanish: LanguagePack = {
  code: "es",
  name: "Spagnolo",
  endonym: "Español",
  tagline: "Español · A1 → C1",
  mark: "Ñ",
  speechLang: "es-ES",
  hasVoice: true,
  levels: ["A1", "A2", "B1", "B2", "C1"],
  script: "latin",
  keys: ["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"],

  label: (entry) => (entry.pos === "noun" && entry.gender ? `${articleOf(entry)} ${entry.word}` : entry.word),
  pluralLabel: (entry) => {
    if (entry.pos !== "noun") return null;
    if (entry.gender === "pl") return `${articleOf(entry)} ${entry.word}`;
    return entry.plural ? `${pluralArticle(entry.gender)} ${entry.plural}` : null;
  },
  genderName: (gender) => GENDER_IT[gender as keyof typeof GENDER_IT] ?? gender,

  formsOf,
  morphContext,
  stripEnding,
  splitToken: (word) => splitToken(word),

  VocabExtras: SpanishVocabExtras,

  gender: {
    title: "el · la",
    genders: ["m", "f"],
    label: (g) => (g === "m" ? "el" : "la"),
    columnTitle: (g) => GENDER_IT[g],
    rules: GENDER_RULES,
    ruleFor,
    intro: `Il genere spagnolo coincide con quello italiano nella grande maggioranza dei casi: -o maschile, -a femminile, -ción e -dad femminili. Le trappole sono poche ma frequenti: **el problema, el día, el mapa** (maschili in -a), **la mano, la radio, la foto** (femminili in -o), e nomi che in italiano hanno l'altro genere come **la leche, la sal, la sangre, el color**. I femminili che iniziano con a- tonica prendono **el** al singolare: el agua (fría).`,
  },

  pronunciation: PRONUNCIATION,
  cheatsheet: SPANISH_CHEATSHEET,
  searchExamples: "«tuvo» o «dímelo»",
  drills: DRILLS,
  studyTips: [
    "Impara i nomi con l'articolo (el día, la mano): sono pochi quelli che tradiscono l'italiano, ma sono frequentissimi.",
    "Attento ai falsi amici: «burro» è l'asino, «salir» è uscire, «embarazada» è incinta, «largo» è lungo.",
    "Scrivi sempre gli accenti: cambiano il significato (hablo / habló, el / él, si / sí).",
  ],
  scenesBlurb: "dialoghi di vita reale in Spagna e in America Latina (bar di tapas, mercato, medico, affitto, lavoro, discussioni)",
  cheatsheetBlurb: "Coniugatore per qualsiasi verbo, ser/estar, por/para, pronomi, i tre passati, il congiuntivo, connettivi, numeri e ora: tienilo aperto mentre scrivi.",
  extraTexts: () => GENDER_RULES.flatMap((r) => [
    { text: r.it, kind: "mixed" as const, where: `el·la «${r.label}»` },
    ...r.examples.map((e) => ({ text: e, kind: "de" as const, where: `el·la «${r.label}»` })),
    ...(r.exceptions ?? []).map((e) => ({ text: e, kind: "mixed" as const, where: `el·la «${r.label}»` })),
  ]),
};

export { EL_FEMININE };

// French: A1–B2, France first, with Belgium, Switzerland and Québec where they differ.

import { DRILLS } from "./drills";
import type { LanguagePack } from "@/languages/types";
import { formsOf, morphContext, splitToken, stripEnding, withArticle } from "./forms";
import { GENDER_RULES, ruleFor } from "./genderRules";
import { PRONUNCIATION } from "./pronunciation";
import { FrenchVocabExtras } from "./VocabExtras";
import { FRENCH_CHEATSHEET } from "./cheatsheet/index";

const GENDER_IT = { m: "maschile", f: "femminile", n: "neutro", pl: "solo plurale", mf: "maschile e femminile" } as const;

export const french: LanguagePack = {
  code: "fr",
  name: "Francese",
  endonym: "Français",
  tagline: "Français · A1 → B2",
  mark: "Ç",
  speechLang: "fr-FR",
  hasVoice: true,
  levels: ["A1", "A2", "B1", "B2"],
  script: "latin",
  keys: ["é", "è", "ê", "à", "â", "ç", "î", "ô", "û", "ù", "ë", "ï", "œ", "«", "»"],

  label: (entry) => (entry.pos === "noun" && entry.gender ? withArticle(entry) : entry.word),
  pluralLabel: (entry) => {
    if (entry.pos !== "noun") return null;
    if (entry.gender === "pl") return `les ${entry.word}`;
    return entry.plural ? `les ${entry.plural}` : null;
  },
  genderName: (gender) => GENDER_IT[gender as keyof typeof GENDER_IT] ?? gender,

  formsOf,
  morphContext,
  stripEnding,
  splitToken: (word) => splitToken(word),

  speechText: (text) => text.replace(/’/g, "'"),

  VocabExtras: FrenchVocabExtras,

  gender: {
    title: "le · la",
    genders: ["m", "f"],
    label: (g) => (g === "m" ? "le" : "la"),
    columnTitle: (g) => GENDER_IT[g],
    rules: GENDER_RULES,
    ruleFor,
    intro: `In francese il genere si sente poco: davanti a vocale l'articolo diventa **l'** (l'arbre, l'eau) e al plurale è sempre **les**. Per questo conviene imparare ogni nome con un articolo che mostri il genere: **un arbre**, **une eau**. Molti nomi hanno lo stesso genere dell'italiano, ma le trappole sono frequenti: **la mer, la dent, la fleur, la couleur, l'erreur** sono femminili; **le sable, le nuage, le choix, le visage** sono maschili.`,
  },

  pronunciation: PRONUNCIATION,
  cheatsheet: FRENCH_CHEATSHEET,
  searchExamples: "«prenne» o «l'école»",
  drills: DRILLS,
  studyTips: [
    "Impara i nomi con un o une (un arbre, une eau): con l' e les il genere non si vede.",
    "Leggi ad alta voce ogni frase degli esempi: le lettere mute e i legamenti (les‿amis) si imparano solo ascoltando.",
    "Attento ai falsi amici: «la cave» è la cantina, «attendre» è aspettare, «rester» è restare (non riposare), «la salle» è la sala.",
  ],
  scenesBlurb: "dialoghi di vita reale in Francia, Belgio, Svizzera e Québec (boulangerie, mercato, treno, medico, affitto, lavoro, discussioni)",
  cheatsheetBlurb: "Coniugatore per qualsiasi verbo, articoli e partitivi, pronomi (anche y ed en), passé composé e imparfait, congiuntivo, connettivi, numeri e ora: tienilo aperto mentre scrivi.",
  extraTexts: () => GENDER_RULES.flatMap((r) => [
    { text: r.it, kind: "mixed" as const, where: `le·la «${r.label}»` },
    ...r.examples.map((e) => ({ text: e, kind: "de" as const, where: `le·la «${r.label}»` })),
    ...(r.exceptions ?? []).map((e) => ({ text: e, kind: "mixed" as const, where: `le·la «${r.label}»` })),
  ]),
};

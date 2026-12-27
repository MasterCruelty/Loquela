// German: the first language of the app. Levels A1–B2, voice Thorsten.

import { DRILLS } from "./drills";
import type { LanguagePack } from "@/languages/types";
import { articleOf, GENDER_IT } from "./decline";
import { formsOf, morphContext, separablePrefixes, stripEnding } from "./forms";
import { GENDER_RULES, ruleFor } from "./genderRules";
import { numberParts } from "./numbers";
import { ALPHABET, SOUND_GROUPS, SOUNDS } from "./pronunciation";
import { GermanVocabExtras } from "./VocabExtras";
import { GERMAN_CHEATSHEET } from "./cheatsheet/index";

export const german: LanguagePack = {
  code: "de",
  name: "Tedesco",
  endonym: "Deutsch",
  tagline: "Deutsch · A1 → B2",
  mark: "Ä",
  speechLang: "de-DE",
  hasVoice: true,
  levels: ["A1", "A2", "B1", "B2"],
  script: "latin",
  keys: ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"],

  label: (entry) => (entry.pos === "noun" && entry.gender ? `${articleOf(entry.gender)} ${entry.word}` : entry.word),
  pluralLabel: (entry) => (entry.pos !== "noun" ? null : entry.gender === "pl" ? `die ${entry.word}` : entry.plural ? `die ${entry.plural}` : null),
  genderName: (gender) => GENDER_IT[gender],

  formsOf,
  morphContext,
  stripEnding,
  splitToken: (word) => numberParts(word),
  freeParts: separablePrefixes,

  VocabExtras: GermanVocabExtras,

  gender: {
    title: "der · die · das",
    genders: ["m", "f", "n"],
    label: (g) => articleOf(g),
    columnTitle: (g) => GENDER_IT[g],
    rules: GENDER_RULES,
    ruleFor,
    intro: `Il genere tedesco va imparato con ogni nome, ma circa due nomi su tre seguono una regola. Le più affidabili riguardano la **desinenza**: -ung, -heit, -keit, -schaft, -ion sono sempre femminili, -chen e -lein sempre neutri. Nei composti decide l'ultima parola.`,
  },

  pronunciation: {
    intro: "Come si leggono lettere e combinazioni tedesche, spiegate a partire dall'italiano. Seleziona un suono per i dettagli, o allena l'orecchio con il dettato.",
    groups: SOUND_GROUPS,
    sounds: SOUNDS,
    alphabet: ALPHABET,
    dictationNote: "I nomi tedeschi si scrivono con la maiuscola: conta anche quella. Puoi scrivere «ae», «ue», «ss» se non hai i tasti.",
    dictationGroups: ["diphthong", "umlaut", "cluster"],
  },

  cheatsheet: GERMAN_CHEATSHEET,
  searchExamples: "«ging» o «Häuser»",
  drills: DRILLS,
  studyTips: [
    "Impara i nomi sempre con l'articolo e il plurale (der Tisch, die Tische): i colori aiutano (blu der, rosso die, verde das).",
  ],
  scenesBlurb: "dialoghi di vita reale a Monaco (bar, medico, anagrafe, colloquio, Oktoberfest…)",
  cheatsheetBlurb: "Coniugatore e declinatore per qualsiasi verbo o nome, tabelle di casi, pronomi, preposizioni, numeri e connettivi: tienilo aperto mentre scrivi.",
  extraTexts: () => [
    ...GENDER_RULES.flatMap((r) => [
      { text: r.it, kind: "mixed" as const, where: `der·die·das «${r.label}»` },
      ...r.examples.map((e) => ({ text: e, kind: "de" as const, where: `der·die·das «${r.label}»` })),
    ]),
  ],
};

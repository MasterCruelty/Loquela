// Cimbrian of the Sette Comuni (Altopiano di Asiago): A1 and A2, built on the dictionary of the
// Istituto di Cultura Cimbra di Roana and its normalised spelling (L. Panieri). Separate from the
// Luserna course (../cim): vocabulary, verb forms and spelling differ. No synthetic voice exists.

import { DRILLS } from "./drills";
import type { LanguagePack } from "@/languages/types";
import { articleOf, formsOf, morphContext, splitToken, stripEnding } from "./forms";
import { PRONUNCIATION } from "./pronunciation";
import { SETTE_COMUNI_CHEATSHEET } from "./cheatsheet/index";

const GENDER_IT = { m: "maschile", f: "femminile", n: "neutro", pl: "solo plurale", mf: "maschile e femminile" } as const;

export const cimbrianSetteComuni: LanguagePack = {
  code: "cim-7comuni",
  name: "Cimbro",
  variety: { label: "dei Sette Comuni", description: "Altopiano di Asiago, in Veneto" },
  endonym: "Zimbrisch",
  tagline: "Siban Komaün · A1–A2",
  mark: "7",
  speechLang: "cim",
  hasVoice: false,
  noVoiceNote: "Per il cimbro non esiste una voce sintetica: leggi ad alta voce seguendo la guida alla pronuncia.",
  levels: ["A1", "A2"],
  script: "latin",
  keys: ["ö", "ü", "à", "è", "é", "ì", "ò", "ó", "ù"],

  label: (entry) => {
    const article = articleOf(entry);
    return article ? `${article} ${entry.word}` : entry.word;
  },
  pluralLabel: (entry) => {
    if (entry.pos !== "noun") return null;
    if (entry.gender === "pl") return `de ${entry.word}`;
    return entry.plural && entry.plural !== "-" ? `de ${entry.plural}` : null;
  },
  genderName: (gender) => GENDER_IT[gender as keyof typeof GENDER_IT] ?? gender,

  formsOf,
  morphContext,
  stripEnding,
  splitToken: (word) => splitToken(word),

  pronunciation: PRONUNCIATION,
  cheatsheet: SETTE_COMUNI_CHEATSHEET,
  searchExamples: "«pist» o «haüsar»",
  drills: DRILLS,
  studyTips: [
    "Tieni aperto il dizionario online di Roana (dizionario.cimbri7comuni.it): ogni voce ha frasi vere, raccolte tra i parlanti dell'Altopiano.",
    "Impara i verbi con il pronome attaccato (hàsto, khìmmich, géebar): nelle frasi vere li trovi quasi sempre così.",
    "Pensa al tedesco per il lessico (haus, khint, bazzar) e all'italiano per l'ordine delle parole (se habent gahàt drai khüu = avevano tre vacche).",
  ],
  scenesBlurb: "sette dialoghi sull'Altopiano (dall'incontro a Roana al mercato di Asiago, dalla malga alla leggenda delle donnette beate), costruiti con frasi del dizionario",
  cheatsheetBlurb: "sainan e haban, presente, participi, modali, articoli e casi, pronomi attaccati al verbo, comparativi, condizionale, parole che legano le frasi, numeri e calendario.",
};

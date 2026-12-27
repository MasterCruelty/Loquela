// Cimbrian of Luserna (zimbrisch, Lusérn): a first-steps A1 module. The normative grammar (Panieri)
// and the full Zimbarbort dictionary are not available online, so the course keeps to forms found in
// public sources and marks the rest «da verificare». No synthetic voice exists for Cimbrian.

import { DRILLS } from "./drills";
import type { LanguagePack } from "@/languages/types";
import { articleOf, formsOf, morphContext, splitToken, stripEnding } from "./forms";
import { PRONUNCIATION } from "./pronunciation";
import { CIMBRIAN_CHEATSHEET } from "./cheatsheet/index";

const GENDER_IT = { m: "maschile", f: "femminile", n: "neutro", pl: "solo plurale", mf: "maschile e femminile" } as const;

export const cimbrian: LanguagePack = {
  code: "cim",
  name: "Cimbro",
  variety: { label: "di Luserna", description: "Altopiano di Luserna, in Trentino" },
  endonym: "Zimbrisch",
  tagline: "Zimbrisch vo Lusérn · A1",
  mark: "Z",
  speechLang: "cim",
  hasVoice: false,
  noVoiceNote:
    "Per il cimbro non esiste una voce sintetica: per l'ascolto usa i video dei corsi gratuiti del Kulturinstitut Lusérn (corsi.istitutocimbro.it).",
  levels: ["A1"],
  script: "latin",
  keys: ["å", "ö", "ü", "è", "ò", "à", "é", "ó"],

  label: (entry) => {
    const article = articleOf(entry);
    return article ? `${article} ${entry.word}` : entry.word;
  },
  pluralLabel: (entry) => {
    if (entry.pos !== "noun") return null;
    if (entry.gender === "pl") return `di ${entry.word}`;
    return entry.plural && entry.plural !== "-" ? `di ${entry.plural}` : null;
  },
  genderName: (gender) => GENDER_IT[gender as keyof typeof GENDER_IT] ?? gender,

  formsOf,
  morphContext,
  stripEnding,
  splitToken: (word) => splitToken(word),

  pronunciation: PRONUNCIATION,
  cheatsheet: CIMBRIAN_CHEATSHEET,
  searchExamples: "«pin» o «månnen»",
  drills: DRILLS,
  studyTips: [
    "Questo modulo è un complemento: il corso di riferimento sono le video-lezioni gratuite del Kulturinstitut Lusérn, con la voce di parlanti nativi.",
    "Dove leggi «da verificare», controlla la forma sulla grammatica di Panieri o chiedi a un parlante: le fonti online non bastano a confermarla.",
    "Pensa al tedesco per il lessico (haus, khinn, månn) e all'italiano per l'ordine delle parole (hatt gesek in has = ha visto la lepre).",
  ],
  scenesBlurb: "due dialoghi a Luserna (presentarsi in piazza, un invito per la sera), costruiti con frasi delle fonti",
  cheatsheetBlurb: "soin e håm, presente regolare, participi, modali, articoli e pronomi, numeri e parole per domandare.",
};

import type { CheatsheetTab } from "@/languages/types";
import { RussianConjugator } from "./Conjugator";
import { AdjectivesPanel, AspectPanel, CasesPanel, MotionPanel, NumbersPanel, PrepositionsPanel, PronounsPanel } from "./ReferenceTables";

/** Tabs of the Russian reference sheet. */
export const RUSSIAN_CHEATSHEET: CheatsheetTab[] = [
  { id: "verbi", label: "Coniugatore", component: ({ verb, verbs, verbEntries }) => <RussianConjugator initial={verb} knownVerbs={verbs} entries={verbEntries} /> },
  { id: "casi", label: "I casi", component: CasesPanel },
  { id: "preposizioni", label: "Preposizioni", component: PrepositionsPanel },
  { id: "pronomi", label: "Pronomi", component: PronounsPanel },
  { id: "aggettivi", label: "Aggettivi", component: AdjectivesPanel },
  { id: "aspetto", label: "Aspetto", component: AspectPanel },
  { id: "moto", label: "Verbi di moto", component: MotionPanel },
  { id: "numeri", label: "Numeri", component: NumbersPanel },
];

import type { CheatsheetTab } from "@/languages/types";
import { Conjugator, IrregularVerbs } from "./Conjugator";
import { Declinator } from "./Declinator";
import { CasesPanel, ConnectorsPanel, NumbersPanel, PrepositionsPanel, PronounsPanel } from "./ReferenceTables";

/** Tabs of the German reference sheet. */
export const GERMAN_CHEATSHEET: CheatsheetTab[] = [
  { id: "verbi", label: "Coniugatore", component: ({ verb, verbs }) => <Conjugator key={verb} initial={verb} knownVerbs={verbs} /> },
  { id: "aggettivi", label: "Declinatore", component: ({ nouns }) => <Declinator nouns={nouns} /> },
  { id: "casi", label: "Casi e articoli", component: CasesPanel },
  { id: "pronomi", label: "Pronomi", component: PronounsPanel },
  { id: "preposizioni", label: "Preposizioni", component: PrepositionsPanel },
  { id: "connettivi", label: "Connettivi", component: ConnectorsPanel },
  { id: "irregolari", label: "Verbi irregolari", component: IrregularVerbs },
  { id: "numeri", label: "Numeri e ora", component: NumbersPanel },
];

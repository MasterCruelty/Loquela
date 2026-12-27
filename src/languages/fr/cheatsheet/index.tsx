import type { CheatsheetTab } from "@/languages/types";
import { FrenchConjugator } from "./Conjugator";
import { ArticlesPanel, ConnectorsPanel, IrregularVerbs, NumbersPanel, PastPanel, PronounsPanel, SubjunctivePanel } from "./ReferenceTables";

/** Tabs of the French reference sheet. */
export const FRENCH_CHEATSHEET: CheatsheetTab[] = [
  { id: "verbi", label: "Coniugatore", component: ({ verb, verbs }) => <FrenchConjugator initial={verb} knownVerbs={verbs} /> },
  { id: "articoli", label: "Articoli e preposizioni", component: ArticlesPanel },
  { id: "pronomi", label: "Pronomi", component: PronounsPanel },
  { id: "passati", label: "I passati", component: PastPanel },
  { id: "congiuntivo", label: "Congiuntivo", component: SubjunctivePanel },
  { id: "connettivi", label: "Connettivi", component: ConnectorsPanel },
  { id: "irregolari", label: "Verbi irregolari", component: IrregularVerbs },
  { id: "numeri", label: "Numeri e ora", component: NumbersPanel },
];

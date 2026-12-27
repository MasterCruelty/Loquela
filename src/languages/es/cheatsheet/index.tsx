import type { CheatsheetTab } from "@/languages/types";
import { SpanishConjugator } from "./Conjugator";
import { ConnectorsPanel, IrregularVerbs, NumbersPanel, PastPanel, PorParaPanel, PronounsPanel, SerEstarPanel, SubjunctivePanel } from "./ReferenceTables";

/** Tabs of the Spanish reference sheet. */
export const SPANISH_CHEATSHEET: CheatsheetTab[] = [
  { id: "verbi", label: "Coniugatore", component: ({ verb, verbs }) => <SpanishConjugator initial={verb} knownVerbs={verbs} /> },
  { id: "ser-estar", label: "Ser / estar", component: SerEstarPanel },
  { id: "por-para", label: "Por / para", component: PorParaPanel },
  { id: "pronomi", label: "Pronomi", component: PronounsPanel },
  { id: "passati", label: "I passati", component: PastPanel },
  { id: "congiuntivo", label: "Congiuntivo", component: SubjunctivePanel },
  { id: "connettivi", label: "Connettivi", component: ConnectorsPanel },
  { id: "irregolari", label: "Verbi irregolari", component: IrregularVerbs },
  { id: "numeri", label: "Numeri e ora", component: NumbersPanel },
];

import { tenseGroups, type DrillGroup } from "@/lib/drills";
import { conjugate, PERSONS } from "./conjugate";

/** Verbs nobody gives orders with. */
const NO_COMMAND = new Set("pouvoir devoir vouloir falloir pleuvoir plaire valoir coûter suffire exister intéresser manquer mourir naître paraître".split(" "));

/** Tenses to drill, from A1 to B2. */
export const DRILLS: DrillGroup[] = tenseGroups(
  [
    { id: "present", label: "Présent", it: "presente", level: "A1" },
    { id: "passeCompose", label: "Passé composé", it: "passato prossimo", level: "A2" },
    { id: "imparfait", label: "Imparfait", it: "imperfetto", level: "A2" },
    { id: "futur", label: "Futur simple", it: "futuro", level: "A2" },
    { id: "imperatif", label: "Impératif", it: "imperativo", level: "A2", persons: ["tu", "nous", "vous"], except: NO_COMMAND },
    { id: "conditionnel", label: "Conditionnel présent", it: "condizionale presente", level: "B1" },
    { id: "subjonctif", label: "Subjonctif présent", it: "congiuntivo presente (que…)", level: "B1" },
    { id: "plusQueParfait", label: "Plus-que-parfait", it: "trapassato prossimo", level: "B1" },
    { id: "futurAnterieur", label: "Futur antérieur", it: "futuro anteriore", level: "B2" },
    { id: "conditionnelPasse", label: "Conditionnel passé", it: "condizionale passato", level: "B2" },
    { id: "subjonctifPasse", label: "Subjonctif passé", it: "congiuntivo passato (que…)", level: "B2" },
  ],
  PERSONS,
  (entry) => {
    const c = conjugate(entry.word);
    return c && { display: c.display, tenses: [...c.tenses, { id: "imperatif", forms: c.imperative.affirmative }] };
  },
);

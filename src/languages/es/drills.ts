import { tenseGroups, type DrillGroup } from "@/lib/drills";
import { conjugate, PERSONS } from "./conjugate";

/** Verbs nobody gives orders with. */
const NO_COMMAND = new Set("significar costar gustar doler valer faltar sobrar poder apetecer encantar llover nevar parecer soler deber existir funcionar suceder ocurrir importar interesar molestar caber consistir depender pertenecer morir morirse".split(" "));

/** Tenses to drill, from A1 to C1. */
export const DRILLS: DrillGroup[] = tenseGroups(
  [
    { id: "presente", label: "Presente", it: "presente", level: "A1" },
    { id: "perfecto", label: "Pretérito perfecto", it: "passato prossimo", level: "A2" },
    { id: "indefinido", label: "Pretérito indefinido", it: "passato remoto", level: "A2" },
    { id: "imperfecto", label: "Pretérito imperfecto", it: "imperfetto", level: "A2" },
    { id: "futuro", label: "Futuro simple", it: "futuro", level: "A2" },
    { id: "imperativo", label: "Imperativo", it: "imperativo affermativo", level: "A2", persons: ["tú", "usted", "nosotros", "vosotros", "ustedes"], except: NO_COMMAND },
    { id: "subjuntivo", label: "Presente de subjuntivo", it: "congiuntivo presente", level: "B1" },
    { id: "imperativoNegativo", label: "Imperativo negativo", it: "imperativo negativo", level: "B1", persons: ["tú", "usted", "nosotros", "vosotros", "ustedes"], except: NO_COMMAND },
    { id: "condicional", label: "Condicional simple", it: "condizionale presente", level: "B1" },
    { id: "pluscuamperfecto", label: "Pluscuamperfecto", it: "trapassato prossimo", level: "B1" },
    { id: "subjuntivoImperfecto", label: "Imperfecto de subjuntivo", it: "congiuntivo imperfetto (in -ra)", level: "B2" },
    { id: "subjuntivoPerfecto", label: "Perfecto de subjuntivo", it: "congiuntivo passato", level: "B2" },
    { id: "condicionalPerfecto", label: "Condicional compuesto", it: "condizionale passato", level: "B2" },
    { id: "subjuntivoPluscuamperfecto", label: "Pluscuamperfecto de subjuntivo", it: "congiuntivo trapassato (hubiera…)", level: "C1" },
  ],
  PERSONS,
  (entry) => {
    const c = conjugate(entry.word);
    return c && { display: c.display, tenses: [...c.tenses, { id: "imperativo", forms: c.imperative.affirmative }, { id: "imperativoNegativo", forms: c.imperative.negative }] };
  },
);

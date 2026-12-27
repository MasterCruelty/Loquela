import { pick, tenseGroups, type DrillGroup } from "@/lib/drills";
import type { Level, VocabEntry } from "@/types/content";
import { conjugate, PERSONS } from "./conjugate";
import { declinePhrase, type Case } from "./decline";
import { verbInput } from "./forms";

const words = (list: string): ReadonlySet<string> => new Set(list.split(" "));

/** Verbs whose own Konjunktiv II is in everyday use; the others take würde. */
const LIVING_KONJUNKTIV = words("sein haben werden können müssen dürfen sollen wollen mögen wissen gehen kommen geben finden lassen bleiben tun");
/** Transitive verbs: only these have a full passive (not lachen, funktionieren, helfen). */
const TRANSITIVE = words(
  "essen trinken kochen bestellen bezahlen kaufen suchen finden lesen schreiben wiederholen buchstabieren tragen spielen fotografieren besuchen machen nehmen bringen öffnen schließen einladen verkaufen erhöhen reparieren benutzen stellen mieten vermieten backen schneiden empfehlen reservieren buchen packen besichtigen untersuchen kündigen unterschreiben schicken drucken korrigieren erledigen speichern feiern ausfüllen überqueren überweisen anmelden eröffnen organisieren verschieben absagen schützen verschwenden wählen unterstützen erfinden entwickeln veröffentlichen beschreiben stören überzeugen vorschlagen beobachten verbieten vermeiden bauen renovieren verschicken stehlen verhaften lösen liefern berechnen bestätigen feststellen klären besprechen kritisieren entdecken zerstören prüfen einführen",
);
/** du and ihr are left out of the Präteritum: in speech nobody uses them outside haben, sein and the modals. */
const WRITTEN = [PERSONS[0], "", PERSONS[2], PERSONS[3], "", PERSONS[5]];
const THIRD = ["", "", PERSONS[2], "", "", PERSONS[5]];

const VERBS = tenseGroups(
  [
    { id: "praesens", label: "Präsens", it: "presente", level: "A1" },
    { id: "perfekt", label: "Perfekt", it: "passato prossimo", level: "A2" },
    { id: "praeteritum", label: "Präteritum", it: "passato (scritto)", level: "A2", persons: WRITTEN },
    { id: "imperativ", label: "Imperativ", it: "imperativo", level: "A2", persons: ["du", "ihr", "Sie"] },
    { id: "konjunktiv2Wuerde", label: "Konjunktiv II con würde", it: "condizionale", level: "B1" },
    { id: "konjunktiv2", label: "Konjunktiv II", it: "forme proprie: wäre, hätte, käme", level: "B1", only: LIVING_KONJUNKTIV },
    { id: "passivPraesens", label: "Passiv Präsens", it: "passivo presente", level: "B1", persons: THIRD, only: TRANSITIVE },
    { id: "plusquamperfekt", label: "Plusquamperfekt", it: "trapassato", level: "B1" },
    { id: "konjunktiv2Past", label: "Konjunktiv II passato", it: "condizionale passato", level: "B2" },
    { id: "passivPraeteritum", label: "Passiv Präteritum", it: "passivo passato", level: "B2", persons: THIRD, only: TRANSITIVE },
  ],
  PERSONS,
  (entry) => {
    const c = conjugate(verbInput(entry));
    if (!c) return null;
    const ids = ["praesens", "perfekt", "praeteritum", "imperativ", "konjunktiv2Wuerde", "konjunktiv2", "passivPraesens", "plusquamperfekt", "konjunktiv2Past", "passivPraeteritum"] as const;
    return { display: c.display, tenses: ids.flatMap((id) => (c[id] ? [{ id, forms: c[id] }] : [])) };
  },
);

/** Common adjectives, with regular endings, to put before the noun. */
const ADJECTIVES = ["neu", "alt", "klein", "gut", "schön", "groß"];
const DETERMINERS = [
  { id: "definite", cue: { m: "der", f: "die", n: "das", pl: "die" } },
  { id: "indefinite", cue: { m: "ein", f: "eine", n: "ein", pl: "" } },
  { id: "possessive", cue: { m: "mein", f: "meine", n: "mein", pl: "meine" } },
] as const;

/** Drill of article + adjective + noun after a preposition that asks for `kase`. */
function caseGroup(id: string, kase: Case, it: string, level: Level, prepositions: string[], withAdjective: boolean): DrillGroup {
  return {
    id,
    label: withAdjective ? `${kase} con aggettivo` : kase,
    it,
    level,
    make: (entry: VocabEntry, random) => {
      if (entry.pos !== "noun" || !entry.gender || /[\s-]/.test(entry.word)) return null;
      const noun = { word: entry.word, gender: entry.gender, plural: entry.plural ?? "", declension: entry.declension };
      const number = entry.gender === "pl" || (entry.plural && random() < 0.3) ? "pl" : "sg";
      const column = number === "pl" ? "pl" : entry.gender === "mf" ? "m" : (entry.gender as "m" | "f" | "n");
      const det = pick(DETERMINERS.filter((d) => column !== "pl" || d.id !== "indefinite"), random);
      const adjective = withAdjective ? pick(ADJECTIVES, random) : "";
      const phrase = declinePhrase(noun, adjective, det.id, kase, number);
      if (!phrase) return null;
      const answers = [phrase.text];
      // One-syllable nouns take either genitive: des Films, des Filmes.
      if (kase === "Genitiv" && number === "sg" && column !== "f" && !entry.declension && /^[^aeiouyäöü]*(?:[aeiou]{2}|äu|[aeiouyäöü])[^aeiouyäöü]*$/i.test(entry.word)) {
        if (/[^e]s$/.test(phrase.text) && !/(s|ß|x|z)$/.test(entry.word)) answers.push(phrase.text.replace(/s$/, "es"));
        else if (/es$/.test(phrase.text)) answers.push(phrase.text.replace(/es$/, "s"));
      }
      const word = number === "pl" && entry.gender !== "pl" ? `${entry.word} (plurale)` : entry.word;
      return { cue: [det.cue[column], adjective, word].filter(Boolean).join(" · "), help: entry.meanings_it[0], frame: `${pick(prepositions, random)} ___`, answers };
    },
  };
}

/** Tenses and cases to drill, from A1 to B2. */
export const DRILLS: DrillGroup[] = [
  ...VERBS,
  caseGroup("akk", "Akkusativ", "dopo für, ohne", "A1", ["für", "ohne"], false),
  caseGroup("dat", "Dativ", "dopo mit, von", "A2", ["mit", "von"], false),
  caseGroup("akkAdj", "Akkusativ", "articolo + aggettivo + nome", "A2", ["für", "ohne"], true),
  caseGroup("datAdj", "Dativ", "articolo + aggettivo + nome", "A2", ["mit", "von"], true),
  caseGroup("genAdj", "Genitiv", "dopo wegen, trotz", "B1", ["wegen", "trotz"], true),
];

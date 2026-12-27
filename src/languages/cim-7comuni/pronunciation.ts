// Reading Cimbrian of the Sette Comuni for Italian speakers, from the guide to the dictionary of the
// Istituto di Cultura Cimbra di Roana (L. Panieri). No synthetic voice exists.

import type { Pronunciation } from "@/languages/types";

export const PRONUNCIATION: Pronunciation = {
  intro:
    "Il cimbro dei Sette Comuni si scrive qui nella grafia normalizzata del dizionario di Roana, curato da Luca Panieri. È molto regolare: ogni lettera ha quasi sempre un solo suono, e l'accento è segnato quando non cade dove te lo aspetti. I libri più vecchi, come il dizionario di Umberto Martello, usano altre grafie per le stesse parole.",
  groups: [
    { id: "vowel", label: "Vocali", description: "Vocali brevi e lunghe, ö e ü, dittonghi." },
    { id: "consonant", label: "Consonanti", description: "Le lettere e i gruppi che l'italiano legge in un altro modo." },
    { id: "rule", label: "Regole", description: "Accento e cambi alla fine della parola." },
  ],
  sounds: [
    { id: "long", grapheme: "aa, ee, uu…", group: "vowel", ipa: "/aː/ /eː/ /uː/", it: "La vocale scritta doppia è lunga. Vale anche per óo, öo, üu.", examples: [{ de: "jaar", it: "anno" }, { de: "guut", it: "buono" }, { de: "schuul", it: "scuola" }] },
    { id: "ie", grapheme: "ie", group: "vowel", ipa: "/iː/", it: "È una i lunga: la e non si sente.", examples: [{ de: "siech", it: "malato" }, { de: "dierna", it: "ragazza" }], pitfall: "Non leggere «sièch» in due sillabe." },
    { id: "umlaut", grapheme: "ö, ü", group: "vowel", ipa: "/ø/ /y/", it: "Come in tedesco o in lombardo: dici e (o i) con le labbra arrotondate.", examples: [{ de: "schöon", it: "bello" }, { de: "müude", it: "stanco" }, { de: "vüf", it: "cinque" }] },
    { id: "open", grapheme: "è, ò / é, ó", group: "vowel", ipa: "/ɛ/ /ɔ/ · /e/ /o/", it: "L'accento grave segna la vocale aperta, quello acuto la vocale chiusa.", examples: [{ de: "bèkh", it: "strada" }, { de: "nèt", it: "non" }, { de: "khóofan", it: "comprare" }] },
    { id: "au-umlaut", grapheme: "aü", group: "vowel", ipa: "/ɔi/", it: "Si legge «òi», come il tedesco eu.", examples: [{ de: "naüje", it: "nuovo" }, { de: "haüte", it: "oggi" }, { de: "laüte", it: "gente" }], pitfall: "Non «a-ü» in due suoni." },
    { id: "falling", grapheme: "òa, èa, öa", group: "vowel", ipa: "", it: "Dittonghi con l'accento sulla prima vocale. Quando la parola si allunga diventano spesso una vocale lunga.", examples: [{ de: "gròaz", it: "grande" }, { de: "gròoze", it: "grandi" }, { de: "snèa", it: "neve" }] },
    { id: "ch", grapheme: "ch", group: "consonant", ipa: "/x/", it: "Un suono raschiato in gola, come nel tedesco «Bach», anche dopo i ed e.", examples: [{ de: "ich", it: "io" }, { de: "machan", it: "fare" }, { de: "siech", it: "malato" }], pitfall: "Leggerlo k, come nell'italiano «che»." },
    { id: "kh", grapheme: "kh", group: "consonant", ipa: "/kx/", it: "Una k seguita dal suono raschiato di ch.", examples: [{ de: "khint", it: "bambino" }, { de: "khalt", it: "freddo" }, { de: "bèkh", it: "strada" }] },
    { id: "g", grapheme: "g, gh", group: "consonant", ipa: "/ɡ/ /ɣ/", it: "La g è sempre dura, anche davanti a e e i. Il gruppo gh è una g più morbida, soffiata.", examples: [{ de: "gèban", it: "dare" }, { de: "séghan", it: "vedere" }], pitfall: "Leggere «gèban» con la g di «gelo»." },
    { id: "z", grapheme: "z, tz", group: "consonant", ipa: "/ts/ /s/", it: "A inizio di parola la z si legge come in «zio». Dentro e in fondo alla parola è una s sorda. Il suono di «pazzo» in quelle posizioni si scrive tz.", examples: [{ de: "zunga", it: "lingua" }, { de: "haus", it: "casa" }, { de: "bazzar", it: "acqua" }, { de: "saltz", it: "sale" }] },
    { id: "s", grapheme: "s", group: "consonant", ipa: "/ɕ/ (circa)", it: "Una s un po' schiacciata, a metà strada verso «sc» di «scena».", examples: [{ de: "sun", it: "figlio" }, { de: "siban", it: "sette" }] },
    { id: "sch", grapheme: "sch", group: "consonant", ipa: "/ʃ/", it: "Come «sc» di «scena».", examples: [{ de: "schöon", it: "bello" }, { de: "schuul", it: "scuola" }, { de: "visch", it: "pesce" }] },
    { id: "v", grapheme: "v, f", group: "consonant", ipa: "/v/ /f/", it: "La v si legge come in italiano (negli ultimi parlanti di Mezzaselva era vicina a una b). La f è sempre f.", examples: [{ de: "vatar", it: "padre" }, { de: "vüf", it: "cinque" }, { de: "visch", it: "pesce" }], pitfall: "Leggerla f, come in tedesco: qui «vatar» comincia con v." },
    { id: "b", grapheme: "b", group: "consonant", ipa: "/b/", it: "Corrisponde spesso a una w tedesca.", examples: [{ de: "bazzar", it: "acqua" }, { de: "bintar", it: "inverno" }, { de: "bolf", it: "lupo" }] },
    { id: "j", grapheme: "j, dj, nj", group: "consonant", ipa: "/j/ /dʒ/ /ɲ/", it: "La j è la i di «ieri»; dj è la g di «gelo»; nj è gn di «gnomo».", examples: [{ de: "junkh", it: "giovane" }, { de: "djenaaro", it: "gennaio" }] },
    { id: "accent", grapheme: "accento", group: "rule", ipa: "", it: "Di regola l'accento cade sulla prima sillaba. Si scrive quando cade altrove, per esempio nei participi con ga-, e sul verbo a cui si attacca un pronome.", examples: [{ de: "gamàcht", it: "fatto" }, { de: "bia stéesto", it: "come stai?" }, { de: "khìmmich", it: "vengo" }] },
    { id: "final", grapheme: "fine di parola", group: "rule", ipa: "", it: "In fondo alla parola b, d e gh si induriscono in p, t e kh; tornano morbide quando si aggiunge una desinenza.", examples: [{ de: "baip", it: "donna" }, { de: "baibar", it: "donne" }, { de: "khint", it: "bambino" }, { de: "khindar", it: "bambini" }, { de: "takh", it: "giorno" }, { de: "tage", it: "giorni" }] },
  ],
  alphabet: [],
  dictationNote: "",
  dictationGroups: [],
};

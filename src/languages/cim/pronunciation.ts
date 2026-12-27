// Reading Cimbrian of Luserna for Italian speakers. The spelling rules come from the introduction of the
// Kulturinstitut Lusérn dictionary (2013); «v = f» and the readings of tsch and dj are marked to check.
// There is no synthetic voice: the page explains, the KIL courses provide the native audio.

import type { Pronunciation } from "@/languages/types";

export const PRONUNCIATION: Pronunciation = {
  intro:
    "Il cimbro di Luserna si scrive con una grafia ufficiale, fissata dal Kulturinstitut Lusérn, che si legge quasi come si scrive. Qui trovi le lettere che si leggono diversamente dall'italiano, con esempi presi dal dizionario dell'Istituto.",
  groups: [
    { id: "vowel", label: "Vocali", description: "Le vocali con segni: å, ö, ü, ò, è, e i dittonghi." },
    { id: "consonant", label: "Consonanti", description: "Le lettere e i gruppi che l'italiano legge in un altro modo." },
    { id: "rule", label: "Regole", description: "Accenti e ordine alfabetico." },
  ],
  sounds: [
    { id: "a-ring", grapheme: "å", group: "vowel", ipa: "/ɔ̃/ (circa)", it: "Una o aperta, leggermente nasale. Viene da un'antica a davanti a n o m: per questo si scrive con la a.", examples: [{ de: "lånt", it: "paese" }, { de: "nåm", it: "nome" }, { de: "månn", it: "uomo" }], pitfall: "Non leggerla come a: «månn» non è «mann»." },
    { id: "o-e-open", grapheme: "ò, è", group: "vowel", ipa: "/ɔ/ /ɛ/", it: "O ed e aperte. L'accento si scrive solo quando serve a distinguere la vocale aperta da quella chiusa o a segnare la sillaba tonica.", examples: [{ de: "nèt", it: "non" }, { de: "sèkse", it: "sei" }, { de: "ròsat", it: "rosa" }] },
    { id: "umlaut", grapheme: "ö, ü", group: "vowel", ipa: "/ø/ /y/", it: "Come in tedesco, o come le ö e ü lombarde: dici e (o i) con le labbra arrotondate.", examples: [{ de: "höarn", it: "sentire" }, { de: "vünve", it: "cinque" }, { de: "grümma", it: "verde" }] },
    { id: "diphthong", grapheme: "oi, ou, oa, ea, ia, ua", group: "vowel", ipa: "", it: "Si leggono le due vocali, unite in una sillaba. In oi e ou la prima vocale è aperta.", examples: [{ de: "boi", it: "vino" }, { de: "zboa", it: "due" }, { de: "snea", it: "neve" }, { de: "pua", it: "ragazzo" }] },
    { id: "kh", grapheme: "kh, khr", group: "consonant", ipa: "/kʰ/", it: "Una k con un soffio (aspirata). Davanti a r la h è facoltativa: si può scrivere khr o kr.", examples: [{ de: "khinn", it: "bambino" }, { de: "khatz", it: "gatto" }, { de: "khemmen", it: "venire" }] },
    { id: "sch", grapheme: "sch", group: "consonant", ipa: "/ɕ/", it: "Una sibilante sorda, più debole del «sc» italiano di «scena» e del sch tedesco. Lo stesso suono si sente nei gruppi st, sp, sb, sn, sm, sl.", examples: [{ de: "schual", it: "scuola" }, { de: "schraim", it: "scrivere" }, { de: "snea", it: "neve" }] },
    { id: "s", grapheme: "s", group: "consonant", ipa: "/z/ /s/", it: "Sonora (come in «rosa») tra vocali, dopo consonante sonora e a inizio parola. Nei prestiti italiani la s iniziale resta sorda.", examples: [{ de: "summar", it: "estate" }, { de: "sèkse", it: "sei" }] },
    { id: "z", grapheme: "z", group: "consonant", ipa: "/ts/ /s/", it: "A inizio di parola o di radice è un'affricata, come la z di «zio». Altrove è una sibilante, sorda o sonora secondo la posizione.", examples: [{ de: "zboa", it: "due" }, { de: "zene", it: "dieci" }, { de: "khatz", it: "gatto" }] },
    { id: "v", grapheme: "v", group: "consonant", ipa: "/f/", it: "Si legge f, come in tedesco (da verificare sull'audio dei corsi KIL).", examples: [{ de: "vünve", it: "cinque" }, { de: "vuks", it: "volpe" }, { de: "vorgèllz gott", it: "grazie" }], pitfall: "Leggerla come la v italiana." },
    { id: "b", grapheme: "b", group: "consonant", ipa: "/b/", it: "Corrisponde spesso a una w tedesca: bazzar (Wasser), bint (Wind), bintar (Winter).", examples: [{ de: "bazzar", it: "acqua" }, { de: "bint", it: "vento" }, { de: "bintar", it: "inverno" }] },
    { id: "tsch", grapheme: "tsch, dj", group: "consonant", ipa: "/tʃ/ /dʒ/", it: "La c e la g dolci italiane (da verificare sull'audio KIL).", examples: [{ de: "tschell", it: "amico" }, { de: "djar", it: "anno" }, { de: "famildja", it: "famiglia" }] },
    { id: "accent", grapheme: "accenti", group: "rule", ipa: "", it: "L'accento grafico non si scrive sulla prima sillaba, né sui participi con ge-, né su å, ö, ü. Si scrive per distinguere e/è, o/ò o per segnare la sillaba tonica nelle parole lunghe (agósto, otóbre).", examples: [{ de: "agósto", it: "agosto" }, { de: "otóbre", it: "ottobre" }] },
    { id: "order", grapheme: "ordine alfabetico", group: "rule", ipa: "", it: "Nel dizionario å, ö, ü valgono come a, o, u.", examples: [{ de: "åmeda", it: "zia" }, { de: "ummaz", it: "uno" }] },
  ],
  alphabet: [],
  dictationNote: "",
  dictationGroups: [],
};

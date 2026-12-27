// Pronunciation reference: letters and letter combinations of German, with the closest Italian
// approximation and example words. Replaces the kana charts of the original app.

/** Group a sound belongs to, for the chart and the practice deck. */
export type SoundGroup = "vowel" | "umlaut" | "consonant" | "diphthong" | "cluster" | "rule";

/** One letter, combination or rule of German pronunciation (see Sound in languages/types). */
interface GermanSound {
  /** Stable id. */
  id: string;
  /** As written: "a", "ä", "sch", "-ig". */
  grapheme: string;
  group: SoundGroup;
  /** Name of the letter when spelled (Buchstabieren), for single letters. */
  name?: string;
  /** IPA, between slashes. */
  ipa: string;
  /** How it sounds, explained to an Italian speaker. */
  it: string;
  /** Example words with their Italian meaning. */
  examples: Array<{ de: string; it: string }>;
  /** Common mistake of Italian speakers, when there is a typical one. */
  pitfall?: string;
}

/** Groups in display order, with Italian labels. */
export const SOUND_GROUPS: Array<{ id: SoundGroup; label: string; description: string }> = [
  { id: "vowel", label: "Vocali", description: "Ogni vocale può essere lunga o breve: la lunghezza cambia il significato (Staat / Stadt)." },
  { id: "umlaut", label: "Umlaut e ß", description: "Le vocali con i due puntini e la «s forte»: suoni che l'italiano non ha." },
  { id: "consonant", label: "Consonanti", description: "Le lettere che si leggono diversamente dall'italiano." },
  { id: "diphthong", label: "Dittonghi", description: "Due vocali che si leggono come un suono solo: la trappola più frequente." },
  { id: "cluster", label: "Gruppi di lettere", description: "Combinazioni da leggere come un'unità." },
  { id: "rule", label: "Regole", description: "Regole di pronuncia e accento che valgono per tutta la parola." },
];

export const SOUNDS: GermanSound[] = [
  // Vocali
  { id: "a", grapheme: "a", group: "vowel", name: "a", ipa: "/aː/ /a/", it: "Come la «a» italiana. Lunga in «Name», breve in «Mann».", examples: [{ de: "Name", it: "nome" }, { de: "Mann", it: "uomo" }, { de: "Bahn", it: "ferrovia" }] },
  { id: "e", grapheme: "e", group: "vowel", name: "e", ipa: "/eː/ /ɛ/ /ə/", it: "Lunga e chiusa come in «pera» (geben); breve e aperta come in «bello» (Bett); in sillaba finale non accentata è una «e» indistinta, quasi muta (bitte, Name).", examples: [{ de: "geben", it: "dare" }, { de: "Bett", it: "letto" }, { de: "bitte", it: "per favore" }], pitfall: "La -e finale non accentata (bitte, Kaffee escluso) si pronuncia debole: non «bit-tè»." },
  { id: "i", grapheme: "i", group: "vowel", name: "i", ipa: "/iː/ /ɪ/", it: "Lunga come in «vino» (Kino); breve e un po' più aperta (bitte, Tisch).", examples: [{ de: "Kino", it: "cinema" }, { de: "Tisch", it: "tavolo" }, { de: "mit", it: "con" }] },
  { id: "o", grapheme: "o", group: "vowel", name: "o", ipa: "/oː/ /ɔ/", it: "Lunga e chiusa come in «sole» (Brot); breve e aperta come in «cosa» (Gott).", examples: [{ de: "Brot", it: "pane" }, { de: "Sonne", it: "sole" }, { de: "Ofen", it: "forno" }] },
  { id: "u", grapheme: "u", group: "vowel", name: "u", ipa: "/uː/ /ʊ/", it: "Come la «u» italiana. Lunga in «gut», breve in «Mutter».", examples: [{ de: "gut", it: "buono" }, { de: "Mutter", it: "madre" }, { de: "Zug", it: "treno" }] },
  { id: "y", grapheme: "y", group: "vowel", name: "üpsilon", ipa: "/yː/ /ʏ/", it: "Nelle parole di origine greca si legge come «ü» (Typ, Physik); nelle parole inglesi come in inglese (Handy, Party).", examples: [{ de: "Typ", it: "tipo" }, { de: "Physik", it: "fisica" }, { de: "Handy", it: "cellulare" }] },
  { id: "long-short", grapheme: "lunga / breve", group: "rule", ipa: "/aː/ ≠ /a/", it: "Una vocale è lunga se è seguita da una sola consonante (Tag), da «h» (Bahn) o è doppia (Meer, Boot). È breve davanti a due consonanti (Stadt, Mann, Bett). La differenza distingue parole diverse.", examples: [{ de: "Staat / Stadt", it: "stato / città" }, { de: "Miete / Mitte", it: "affitto / metà" }, { de: "Ofen / offen", it: "forno / aperto" }], pitfall: "Gli italiani tendono a fare tutte le vocali di media lunghezza: esagera le lunghe." },
  // Umlaut
  { id: "ä", grapheme: "ä", group: "umlaut", name: "ä", ipa: "/ɛː/ /ɛ/", it: "Una «e» aperta, come in «bello». Lunga in «Käse», breve in «Äpfel».", examples: [{ de: "Käse", it: "formaggio" }, { de: "Äpfel", it: "mele" }, { de: "Mädchen", it: "ragazza" }] },
  { id: "ö", grapheme: "ö", group: "umlaut", name: "ö", ipa: "/øː/ /œ/", it: "Non esiste in italiano: prepara le labbra per una «o» e prova a dire «e». Come il francese «eu» (peu). Si scrive anche «oe».", examples: [{ de: "schön", it: "bello" }, { de: "Österreich", it: "Austria" }, { de: "können", it: "potere" }], pitfall: "Non pronunciarla come «e» o come «o»: schön ≠ «scen», ≠ «scion»." },
  { id: "ü", grapheme: "ü", group: "umlaut", name: "ü", ipa: "/yː/ /ʏ/", it: "Non esiste in italiano: labbra arrotondate come per «u», lingua come per «i». Come il francese «u» (tu) o il lombardo «ü». Si scrive anche «ue».", examples: [{ de: "müde", it: "stanco" }, { de: "Tür", it: "porta" }, { de: "München", it: "Monaco" }], pitfall: "Se pronunci «u» cambi parola: Mütter (madri) ≠ Mutter (madre)." },
  { id: "ß", grapheme: "ß", group: "umlaut", name: "eszett / scharfes S", ipa: "/s/", it: "Una «s» sorda, come in «sasso». Si usa dopo vocale lunga o dittongo (Straße, heißen); dopo vocale breve si scrive «ss» (Kuss). In Svizzera si scrive sempre «ss».", examples: [{ de: "Straße", it: "strada" }, { de: "heißen", it: "chiamarsi" }, { de: "groß", it: "grande" }] },
  // Consonanti
  { id: "b-d-g", grapheme: "b, d, g finali", group: "rule", ipa: "/p/ /t/ /k/", it: "In fine di parola o di sillaba (Auslautverhärtung) b, d, g diventano sorde: si leggono p, t, k.", examples: [{ de: "Tag", it: "giorno" }, { de: "Hund", it: "cane" }, { de: "halb", it: "mezzo" }], pitfall: "«Tag» si dice «taak», non «tag». Ma al plurale torna sonora: Tage («taa-ghe»)." },
  { id: "c", grapheme: "c", group: "consonant", name: "ze", ipa: "/k/ /ts/", it: "Raro, quasi solo in parole straniere: «k» davanti ad a, o, u (Café), «z» davanti ad e, i (Celsius).", examples: [{ de: "Café", it: "caffè (locale)" }, { de: "Computer", it: "computer" }, { de: "Celsius", it: "Celsius" }] },
  { id: "ch", grapheme: "ch", group: "cluster", ipa: "/ç/ /x/", it: "Due suoni. Dopo e, i, ä, ö, ü, ei, eu e consonanti è un soffio sulla parte anteriore del palato, come un «sci» senza labbra (ich, Milch). Dopo a, o, u, au è raschiato in gola come la «j» spagnola (ach, Buch, auch).", examples: [{ de: "ich", it: "io" }, { de: "Milch", it: "latte" }, { de: "Buch", it: "libro" }, { de: "acht", it: "otto" }], pitfall: "Mai come la «c» di «cena» né come la «k»: «ich» non è «ik» né «ic»." },
  { id: "chs", grapheme: "chs", group: "cluster", ipa: "/ks/", it: "Si legge «ks», come la «x».", examples: [{ de: "sechs", it: "sei" }, { de: "wachsen", it: "crescere" }, { de: "Fuchs", it: "volpe" }] },
  { id: "g", grapheme: "g", group: "consonant", name: "ge", ipa: "/g/", it: "Sempre dura, come in «gatto», anche davanti a e, i: «gehen» si legge «ghe-en».", examples: [{ de: "gehen", it: "andare" }, { de: "Geld", it: "soldi" }, { de: "Gitarre", it: "chitarra" }], pitfall: "Non è mai la «g» di «gelato»." },
  { id: "h", grapheme: "h", group: "consonant", name: "ha", ipa: "/h/", it: "All'inizio di parola o sillaba è un'aspirazione, come in inglese «house» (Haus, Hallo). Dopo una vocale è muta e la allunga (Bahn, sehen).", examples: [{ de: "Haus", it: "casa" }, { de: "Hallo", it: "ciao" }, { de: "Bahn", it: "ferrovia" }], pitfall: "Non saltare l'aspirazione: «Haus» non è «aus» (fuori)!" },
  { id: "j", grapheme: "j", group: "consonant", name: "jot", ipa: "/j/", it: "Come la «i» di «ieri».", examples: [{ de: "ja", it: "sì" }, { de: "Jahr", it: "anno" }, { de: "jung", it: "giovane" }] },
  { id: "k", grapheme: "k", group: "consonant", name: "ka", ipa: "/k/", it: "Come la «c» di «casa», un po' aspirata. Anche davanti a n si pronuncia: Knie, Kneipe.", examples: [{ de: "Kaffee", it: "caffè" }, { de: "Knie", it: "ginocchio" }, { de: "Kneipe", it: "osteria" }] },
  { id: "q", grapheme: "qu", group: "cluster", name: "ku", ipa: "/kv/", it: "Si legge «kv»: la u diventa una «v».", examples: [{ de: "Quittung", it: "ricevuta" }, { de: "bequem", it: "comodo" }, { de: "Qualität", it: "qualità" }] },
  { id: "r", grapheme: "r", group: "consonant", name: "er", ipa: "/ʁ/ /ɐ/", it: "Nello standard è una «r» di gola, come la «erre moscia» o la «r» francese; in Baviera si sente anche la «r» arrotata italiana. In fine di parola e in -er si vocalizza in una specie di «a» (Bier ≈ «biia», Vater ≈ «faata»).", examples: [{ de: "rot", it: "rosso" }, { de: "Bier", it: "birra" }, { de: "Vater", it: "padre" }] },
  { id: "s", grapheme: "s", group: "consonant", name: "es", ipa: "/z/ /s/", it: "Davanti a vocale è sonora come in «rosa» (Sonne, Hose). In fine di parola o davanti a consonante è sorda come in «sasso» (Haus, Fenster).", examples: [{ de: "Sonne", it: "sole" }, { de: "sehen", it: "vedere" }, { de: "Haus", it: "casa" }] },
  { id: "v", grapheme: "v", group: "consonant", name: "fau", ipa: "/f/ /v/", it: "Nelle parole tedesche si legge «f» (Vater, viel, von). Nelle parole straniere «v» (Vase, Klavier, Universität).", examples: [{ de: "Vater", it: "padre" }, { de: "viel", it: "molto" }, { de: "Vase", it: "vaso" }], pitfall: "«Volkswagen» si dice «folks-vaa-ghen»." },
  { id: "w", grapheme: "w", group: "consonant", name: "we", ipa: "/v/", it: "Si legge come la «v» italiana.", examples: [{ de: "Wasser", it: "acqua" }, { de: "wo", it: "dove" }, { de: "Wein", it: "vino" }], pitfall: "Non come l'inglese «w»: «Wein» è «vain», non «uain»." },
  { id: "x", grapheme: "x", group: "consonant", name: "ix", ipa: "/ks/", it: "Come in italiano «taxi».", examples: [{ de: "Taxi", it: "taxi" }, { de: "Text", it: "testo" }, { de: "Hexe", it: "strega" }] },
  { id: "z", grapheme: "z", group: "consonant", name: "zet", ipa: "/ts/", it: "Sempre sorda come in «pizza», anche all'inizio di parola. «tz» si legge allo stesso modo.", examples: [{ de: "Zeit", it: "tempo" }, { de: "zwei", it: "due" }, { de: "Platz", it: "piazza, posto" }], pitfall: "Mai sonora come in «zero» (che in italiano è /dz/)." },
  // Dittonghi
  { id: "ei", grapheme: "ei / ai", group: "diphthong", ipa: "/aɪ̯/", it: "Si legge «ai», come in «mai».", examples: [{ de: "drei", it: "tre" }, { de: "Wein", it: "vino" }, { de: "Mai", it: "maggio" }], pitfall: "La trappola n.1: «ei» si legge «ai», «ie» si legge «ii». Bein (gamba) = «bain»; Biene (ape) = «biine»." },
  { id: "ie", grapheme: "ie", group: "diphthong", ipa: "/iː/", it: "Una «i» lunga: la e non si pronuncia (serve solo ad allungare).", examples: [{ de: "Bier", it: "birra" }, { de: "Liebe", it: "amore" }, { de: "spielen", it: "giocare" }] },
  { id: "eu", grapheme: "eu / äu", group: "diphthong", ipa: "/ɔʏ̯/", it: "Si legge «oi», come in «poi».", examples: [{ de: "neu", it: "nuovo" }, { de: "Deutsch", it: "tedesco" }, { de: "Häuser", it: "case" }] },
  { id: "au", grapheme: "au", group: "diphthong", ipa: "/aʊ̯/", it: "Come in italiano «auto».", examples: [{ de: "Haus", it: "casa" }, { de: "auch", it: "anche" }, { de: "Frau", it: "donna" }] },
  // Gruppi
  { id: "sch", grapheme: "sch", group: "cluster", ipa: "/ʃ/", it: "Come «sc» in «scena», sempre, anche davanti ad a, o, u.", examples: [{ de: "Schule", it: "scuola" }, { de: "schön", it: "bello" }, { de: "Tisch", it: "tavolo" }], pitfall: "«Schule» è «sciule», non «scule»." },
  { id: "sp-st", grapheme: "sp-, st-", group: "cluster", ipa: "/ʃp/ /ʃt/", it: "All'inizio di parola o di una parte di parola composta si leggono «scp», «sct»: Straße = «sctraase». In mezzo o alla fine si leggono normalmente (Fenster, ist).", examples: [{ de: "Straße", it: "strada" }, { de: "sprechen", it: "parlare" }, { de: "Bahnhofstraße", it: "via della stazione" }] },
  { id: "pf", grapheme: "pf", group: "cluster", ipa: "/pf/", it: "Si pronunciano entrambe le lettere, rapidamente: «p» + «f».", examples: [{ de: "Apfel", it: "mela" }, { de: "Pfeffer", it: "pepe" }, { de: "Kopf", it: "testa" }] },
  { id: "ng", grapheme: "ng", group: "cluster", ipa: "/ŋ/", it: "Una «n» nasale come in «panca», senza sentire la «g» (come in inglese «sing»).", examples: [{ de: "lang", it: "lungo" }, { de: "Zeitung", it: "giornale" }, { de: "singen", it: "cantare" }] },
  { id: "th", grapheme: "th", group: "cluster", ipa: "/t/", it: "Si legge semplicemente «t» (Theater, Thema).", examples: [{ de: "Theater", it: "teatro" }, { de: "Thema", it: "tema" }, { de: "Apotheke", it: "farmacia" }] },
  { id: "ig", grapheme: "-ig", group: "rule", ipa: "/ɪç/", it: "In fine di parola si legge come «ich» (nello standard del Nord); al Sud e in Austria spesso «ik».", examples: [{ de: "richtig", it: "giusto" }, { de: "billig", it: "economico" }, { de: "zwanzig", it: "venti" }] },
  { id: "tion", grapheme: "-tion", group: "rule", ipa: "/tsi̯oːn/", it: "Si legge «zion» con la «z» sorda: Information = «in-for-ma-zion».", examples: [{ de: "Information", it: "informazione" }, { de: "Station", it: "fermata" }, { de: "Nation", it: "nazione" }] },
  { id: "double", grapheme: "doppie", group: "rule", ipa: "", it: "Le consonanti doppie NON si pronunciano doppie come in italiano: indicano solo che la vocale precedente è breve. «Mutter» non ha la «tt» rafforzata di «tutto».", examples: [{ de: "Mutter", it: "madre" }, { de: "kommen", it: "venire" }, { de: "Wasser", it: "acqua" }], pitfall: "Errore italiano tipico: raddoppiare il suono. Mantieni la consonante breve e accorcia la vocale." },
  { id: "stress", grapheme: "accento", group: "rule", ipa: "ˈ", it: "Di regola l'accento cade sulla prima sillaba della radice (ARbeiten, LEsen). I prefissi separabili sono accentati (ANrufen), quelli inseparabili no (beZAHlen). Le parole straniere spesso hanno l'accento sull'ultima (StuDENT, Universi TÄT, telefoNIEren).", examples: [{ de: "arbeiten", it: "lavorare" }, { de: "anrufen", it: "telefonare" }, { de: "verstehen", it: "capire" }] },
  { id: "glottal", grapheme: "attacco duro", group: "rule", ipa: "/ʔ/", it: "Le parole che iniziano per vocale si attaccano con un piccolo colpo di glottide, senza legarle alla parola precedente: «ein | Apfel», non «ei-napfel» come si farebbe in italiano.", examples: [{ de: "ein Apfel", it: "una mela" }, { de: "am Abend", it: "di sera" }, { de: "beeilen", it: "sbrigarsi (be|eilen)" }] },
];

/** Letters of the alphabet with their names, for spelling (Buchstabieren). */
export const ALPHABET: Array<{ letter: string; name: string; it: string }> = [
  { letter: "A", name: "a", it: "a" },
  { letter: "B", name: "be", it: "be" },
  { letter: "C", name: "ze", it: "tse" },
  { letter: "D", name: "de", it: "de" },
  { letter: "E", name: "e", it: "e" },
  { letter: "F", name: "ef", it: "ef" },
  { letter: "G", name: "ge", it: "ghe" },
  { letter: "H", name: "ha", it: "ha (aspirata)" },
  { letter: "I", name: "i", it: "i" },
  { letter: "J", name: "jot", it: "iot" },
  { letter: "K", name: "ka", it: "ka" },
  { letter: "L", name: "el", it: "el" },
  { letter: "M", name: "em", it: "em" },
  { letter: "N", name: "en", it: "en" },
  { letter: "O", name: "o", it: "o" },
  { letter: "P", name: "pe", it: "pe" },
  { letter: "Q", name: "ku", it: "ku" },
  { letter: "R", name: "er", it: "er" },
  { letter: "S", name: "es", it: "es" },
  { letter: "T", name: "te", it: "te" },
  { letter: "U", name: "u", it: "u" },
  { letter: "V", name: "fau", it: "fau" },
  { letter: "W", name: "we", it: "ve" },
  { letter: "X", name: "ix", it: "iks" },
  { letter: "Y", name: "ypsilon", it: "üpsilon" },
  { letter: "Z", name: "zet", it: "tset" },
  { letter: "Ä", name: "ä", it: "e aperta" },
  { letter: "Ö", name: "ö", it: "ö" },
  { letter: "Ü", name: "ü", it: "ü" },
  { letter: "ß", name: "eszett", it: "es-tset" },
];

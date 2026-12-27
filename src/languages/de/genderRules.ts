// Rules that predict the gender of a noun from its ending or meaning. Replaces the kanji browser
// of the original app: the der/die/das page lists these rules and drills nouns against them.

import type { GenderRule } from "@/languages/types";

export const GENDER_RULES: GenderRule[] = [
  // Femminile
  { id: "ung", gender: "f", label: "-ung", it: "Nomi derivati da verbi con -ung.", reliability: "sempre", suffixes: ["ung"], examples: ["die Zeitung", "die Wohnung", "die Meinung"] },
  { id: "heit-keit", gender: "f", label: "-heit, -keit", it: "Nomi astratti da aggettivi (= italiano -tà, -ezza).", reliability: "sempre", suffixes: ["heit", "keit"], examples: ["die Freiheit", "die Gesundheit", "die Möglichkeit"] },
  { id: "schaft", gender: "f", label: "-schaft", it: "Gruppi e relazioni.", reliability: "sempre", suffixes: ["schaft"], examples: ["die Freundschaft", "die Mannschaft", "die Wissenschaft"] },
  { id: "ion", gender: "f", label: "-ion", it: "Parole latine in -ion (= italiano -ione).", reliability: "sempre", suffixes: ["ion"], examples: ["die Information", "die Station", "die Region"] },
  { id: "taet", gender: "f", label: "-tät", it: "= italiano -tà.", reliability: "sempre", suffixes: ["tät"], examples: ["die Universität", "die Qualität", "die Realität"] },
  { id: "ik", gender: "f", label: "-ik", it: "Discipline e concetti (= italiano -ica).", reliability: "quasi sempre", suffixes: ["ik"], examples: ["die Musik", "die Politik", "die Technik"], exceptions: ["das Mosaik", "der Katholik"] },
  { id: "ei", gender: "f", label: "-ei", it: "Luoghi e attività.", reliability: "quasi sempre", suffixes: ["ei"], examples: ["die Bäckerei", "die Polizei", "die Metzgerei"], exceptions: ["das Ei", "der Brei"] },
  { id: "in", gender: "f", label: "-in (persone femminili)", it: "Forma femminile di professioni e nazionalità.", reliability: "sempre", suffixes: ["erin", "rztin", "egin", "ndin", "ntin", "efin", "istin", "otin", "ilin"], examples: ["die Lehrerin", "die Ärztin", "die Freundin"] },
  { id: "ur", gender: "f", label: "-ur", it: "Parole latine in -ur (= italiano -ura).", reliability: "quasi sempre", suffixes: ["ur"], examples: ["die Natur", "die Kultur", "die Temperatur"], exceptions: ["das Abitur"] },
  { id: "enz-anz", gender: "f", label: "-enz, -anz", it: "= italiano -enza, -anza.", reliability: "sempre", suffixes: ["enz", "anz"], examples: ["die Konferenz", "die Distanz", "die Toleranz"] },
  { id: "ie", gender: "f", label: "-ie", it: "Parole straniere in -ie (= italiano -ia).", reliability: "quasi sempre", suffixes: ["ie"], examples: ["die Familie", "die Energie", "die Fotografie"], exceptions: ["das Knie"] },
  { id: "e-f", gender: "f", label: "-e (cose)", it: "La maggior parte dei nomi bisillabi in -e che non indicano persone o animali maschili.", reliability: "spesso", suffixes: ["e"], examples: ["die Lampe", "die Straße", "die Tasche"], exceptions: ["der Käse", "das Auge", "das Ende", "der Name", "der Junge"] },
  { id: "numbers", gender: "f", label: "numeri come nomi", it: "I numeri usati come nomi.", reliability: "sempre", words: ["Eins", "Zwei", "Drei", "Million"], examples: ["die Eins", "die Drei", "die Million"] },
  // Maschile
  { id: "days", gender: "m", label: "giorni, mesi, stagioni", it: "Giorni della settimana, mesi, stagioni e parti del giorno.", reliability: "sempre", words: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag", "Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember", "Frühling", "Sommer", "Herbst", "Winter", "Morgen", "Vormittag", "Mittag", "Nachmittag", "Abend"], examples: ["der Montag", "der Mai", "der Winter"], exceptions: ["die Nacht"] },
  { id: "weather", gender: "m", label: "fenomeni atmosferici e punti cardinali", it: "Vento, pioggia, neve… e i punti cardinali.", reliability: "quasi sempre", words: ["Regen", "Schnee", "Wind", "Nebel", "Hagel", "Sturm", "Norden", "Süden", "Osten", "Westen", "Donner", "Blitz"], examples: ["der Regen", "der Schnee", "der Norden"], exceptions: ["das Gewitter", "das Wetter"] },
  { id: "ling", gender: "m", label: "-ling", it: "Persone e cose.", reliability: "sempre", suffixes: ["ling"], examples: ["der Frühling", "der Schmetterling", "der Lehrling"] },
  { id: "ismus", gender: "m", label: "-ismus", it: "= italiano -ismo.", reliability: "sempre", suffixes: ["ismus"], examples: ["der Tourismus", "der Optimismus"] },
  { id: "ist-ent", gender: "m", label: "-ist, -ent, -ant (persone)", it: "Persone, spesso con n-Deklination.", reliability: "quasi sempre", suffixes: ["ist", "ent", "ant"], examples: ["der Polizist", "der Student", "der Praktikant"], exceptions: ["das Talent", "das Restaurant", "das Prozent"] },
  { id: "er-person", gender: "m", label: "-er (persone e strumenti)", it: "Chi fa un'azione (verbo + -er) e molti strumenti.", reliability: "spesso", suffixes: ["er"], examples: ["der Lehrer", "der Fahrer", "der Computer"], exceptions: ["die Mutter", "die Tochter", "das Fenster", "das Zimmer", "die Butter", "das Wasser", "das Messer"] },
  { id: "or", gender: "m", label: "-or", it: "Parole latine in -or (= italiano -ore).", reliability: "quasi sempre", suffixes: ["or"], examples: ["der Motor", "der Doktor", "der Professor"], exceptions: ["das Tor", "das Labor"] },
  { id: "ig-ich", gender: "m", label: "-ig, -ich", it: "Poche parole, ma regolari.", reliability: "quasi sempre", suffixes: ["ig", "ich"], examples: ["der Honig", "der Teppich", "der Essig"] },
  { id: "drinks", gender: "m", label: "bevande alcoliche", it: "Quasi tutte le bevande alcoliche.", reliability: "quasi sempre", words: ["Wein", "Sekt", "Schnaps", "Whisky", "Wodka", "Likör", "Rum"], examples: ["der Wein", "der Sekt", "der Schnaps"], exceptions: ["das Bier"] },
  { id: "cars", gender: "m", label: "marche d'auto", it: "Le marche e i modelli di auto.", reliability: "sempre", words: ["BMW", "Audi", "Mercedes", "Porsche", "Fiat", "Ferrari"], examples: ["der BMW", "der Fiat"] },
  // Neutro
  { id: "chen-lein", gender: "n", label: "-chen, -lein", it: "Diminutivi: sempre neutri, anche se indicano persone. Attenzione alle parole che finiscono in -chen senza essere diminutivi: der Kuchen, der Knochen.", reliability: "sempre", suffixes: ["chen", "lein"], notCovered: ["Kuchen", "Knochen", "Rachen", "Drachen"], examples: ["das Mädchen", "das Brötchen", "das Fräulein"] },
  { id: "um", gender: "n", label: "-um", it: "Parole latine in -um.", reliability: "quasi sempre", suffixes: ["um"], examples: ["das Zentrum", "das Museum", "das Studium"], exceptions: ["der Irrtum", "der Reichtum"] },
  { id: "ment", gender: "n", label: "-ment", it: "= italiano -mento.", reliability: "quasi sempre", suffixes: ["ment"], examples: ["das Dokument", "das Medikament", "das Instrument"], exceptions: ["der Zement"] },
  { id: "ma", gender: "n", label: "-ma", it: "Parole greche in -ma.", reliability: "quasi sempre", suffixes: ["ma"], examples: ["das Thema", "das Klima", "das Drama"], exceptions: ["die Firma", "die Oma"] },
  { id: "o", gender: "n", label: "-o", it: "Parole straniere in -o.", reliability: "spesso", suffixes: ["o"], examples: ["das Auto", "das Büro", "das Kino"], exceptions: ["der Euro", "die Disco", "der Opa"] },
  { id: "ge", gender: "n", label: "Ge-", it: "Collettivi e nomi in Ge- (spesso con -e finale).", reliability: "spesso", prefixes: ["Ge"], examples: ["das Gemüse", "das Gebäude", "das Gepäck", "das Getränk"], exceptions: ["der Geburtstag", "die Geschichte", "der Gedanke", "die Gefahr"] },
  { id: "infinitive", gender: "n", label: "verbi sostantivati", it: "Ogni infinito usato come nome è neutro.", reliability: "sempre", words: ["Essen", "Leben", "Lernen", "Schwimmen", "Rauchen"], examples: ["das Essen", "das Leben", "das Rauchen"] },
  { id: "metals", gender: "n", label: "metalli e colori", it: "Metalli, colori e lingue usati come nomi.", reliability: "quasi sempre", words: ["Gold", "Silber", "Eisen", "Blau", "Rot", "Deutsch", "Italienisch", "Englisch"], examples: ["das Gold", "das Rot", "das Deutsch"] },
  { id: "countries", gender: "n", label: "paesi e città", it: "Paesi e città senza articolo sono neutri.", reliability: "quasi sempre", words: ["Deutschland", "Italien", "Österreich", "München", "Berlin", "Mailand", "Rom", "Wien"], examples: ["das schöne Italien", "das alte München"], exceptions: ["die Schweiz", "die Türkei", "die USA (pl.)"] },
  { id: "nis-tum", gender: "n", label: "-nis, -tum", it: "Spesso neutri (ma alcuni -nis sono femminili).", reliability: "spesso", suffixes: ["nis", "tum"], examples: ["das Ergebnis", "das Zeugnis", "das Eigentum"], exceptions: ["die Erlaubnis", "die Kenntnis", "der Irrtum"] },
  // Composti
  { id: "compound", gender: "n", label: "nomi composti", it: "Il genere di un composto è quello dell'ultima parola: das Haus + die Tür → die Haustür.", reliability: "sempre", examples: ["die Haustür", "der Bahnhof", "das Kinderzimmer"] },
];

/** Return the most specific rule that covers `word`, or undefined. Longer suffixes win. */
export function ruleFor(word: string): GenderRule | undefined {
  const lower = word.toLowerCase();
  const byWord = GENDER_RULES.find((rule) => rule.words?.some((w) => w.toLowerCase() === lower));
  if (byWord) return byWord;
  let best: { rule: GenderRule; length: number } | undefined;
  for (const rule of GENDER_RULES) {
    if (rule.notCovered?.includes(word)) continue;
    for (const suffix of rule.suffixes ?? []) {
      if (lower.endsWith(suffix) && lower.length > suffix.length && (!best || suffix.length > best.length)) {
        best = { rule, length: suffix.length };
      }
    }
    for (const prefix of rule.prefixes ?? []) {
      if (word.startsWith(prefix) && word.length > prefix.length + 2 && (!best || prefix.length > best.length)) {
        best = { rule, length: prefix.length };
      }
    }
  }
  return best?.rule;
}

// Rules that predict the gender of French nouns. Most follow Italian, but the endings are less
// visible (the final -e is silent) and some frequent nouns change gender: la mer, la dent, la fleur,
// la couleur, l'erreur (f); le sable, le nuage, le choix (m).

import type { GenderRule } from "@/languages/types";

export const GENDER_RULES: GenderRule[] = [
  // Maschile
  { id: "ment", gender: "m", label: "-ment", it: "= italiano -mento: maschili.", reliability: "sempre", suffixes: ["ment"], examples: ["le moment", "le gouvernement", "l'appartement"] },
  { id: "age", gender: "m", label: "-age", it: "= italiano -aggio: maschili.", reliability: "quasi sempre", suffixes: ["age"], examples: ["le voyage", "le fromage", "le garage", "le message"], exceptions: ["la page", "la plage", "l'image (f)", "la cage", "la nage", "la rage"] },
  { id: "isme", gender: "m", label: "-isme", it: "= italiano -ismo: maschili.", reliability: "sempre", suffixes: ["isme"], examples: ["le tourisme", "le réalisme", "le journalisme"] },
  { id: "eau", gender: "m", label: "-eau", it: "Maschili.", reliability: "quasi sempre", suffixes: ["eau"], examples: ["le bureau", "le gâteau", "le chapeau", "le bateau"], exceptions: ["l'eau (f)", "la peau"] },
  { id: "oir", gender: "m", label: "-oir", it: "Maschili (spesso oggetti e luoghi).", reliability: "sempre", suffixes: ["oir"], examples: ["le soir", "le miroir", "le couloir", "le trottoir"] },
  { id: "et", gender: "m", label: "-et, -ier, -ail, -eil", it: "Terminazioni consonantiche tipiche dei maschili.", reliability: "quasi sempre", suffixes: ["et", "ier", "ail", "eil"], examples: ["le billet", "le cahier", "le travail", "le soleil"] },
  { id: "on", gender: "m", label: "-on, -in, -an", it: "Le nasali finali sono di solito maschili (ma non -tion / -sion).", reliability: "spesso", suffixes: ["on", "in", "an", "ain"], examples: ["le salon", "le jardin", "le pain", "le restaurant"], exceptions: ["la maison", "la chanson", "la leçon", "la façon", "la main", "la fin"] },
  { id: "o", gender: "m", label: "parole straniere e -o", it: "Prestiti e parole in -o, -i, -u sono di solito maschili.", reliability: "quasi sempre", suffixes: ["o", "i", "u"], examples: ["le vélo", "le métro", "le taxi", "le menu"], exceptions: ["la photo", "la radio", "la moto", "la vertu", "la tribu"] },
  { id: "jours", gender: "m", label: "giorni, mesi, stagioni, lingue", it: "Giorni, mesi, stagioni, lingue, colori e alberi sono maschili.", reliability: "sempre", words: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche", "janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre", "printemps", "été", "automne", "hiver", "français", "anglais", "italien", "espagnol", "allemand"], examples: ["le lundi", "le printemps", "le français", "le rouge"] },
  { id: "eur-m", gender: "m", label: "-eur (persone e macchine)", it: "Chi fa qualcosa o lo strumento che lo fa: maschili (il femminile delle persone è -euse / -rice).", reliability: "quasi sempre", words: ["chanteur", "acteur", "moteur", "ordinateur", "aspirateur", "ascenseur", "facteur", "serveur", "vendeur", "professeur", "docteur", "bonheur", "malheur", "honneur", "cœur"], examples: ["le chanteur", "l'ordinateur", "le moteur", "le bonheur"] },
  // Femminile
  { id: "tion", gender: "f", label: "-tion, -sion", it: "= italiano -zione, -sione: sempre femminili.", reliability: "sempre", suffixes: ["tion", "sion", "xion"], examples: ["la nation", "la question", "la télévision"] },
  { id: "te", gender: "f", label: "-té, -tié", it: "= italiano -tà: femminili.", reliability: "quasi sempre", suffixes: ["té", "tié"], examples: ["la liberté", "la société", "la santé", "l'amitié"], exceptions: ["l'été (m)", "le côté", "le comité", "le pâté"] },
  { id: "ette", gender: "f", label: "-ette, -elle, -esse", it: "Femminili.", reliability: "quasi sempre", suffixes: ["ette", "elle", "esse"], examples: ["la fourchette", "la vaisselle", "la jeunesse", "l'adresse"], exceptions: ["le squelette", "le violoncelle"] },
  { id: "ure", gender: "f", label: "-ure, -ude", it: "Femminili.", reliability: "quasi sempre", suffixes: ["ure", "ude"], examples: ["la voiture", "la culture", "l'habitude"], exceptions: ["le murmure", "le prélude"] },
  { id: "ance", gender: "f", label: "-ance, -ence", it: "= italiano -anza, -enza: femminili.", reliability: "quasi sempre", suffixes: ["ance", "ence"], examples: ["la chance", "la confiance", "la science", "la patience"], exceptions: ["le silence"] },
  { id: "ie", gender: "f", label: "-ie, -ée", it: "Femminili (ma attenzione alle eccezioni frequenti).", reliability: "spesso", suffixes: ["ie", "ée"], examples: ["la vie", "la boulangerie", "la journée", "l'idée"], exceptions: ["le génie", "l'incendie (m)", "le parapluie", "le musée", "le lycée", "le trophée"] },
  { id: "ade", gender: "f", label: "-ade, -ise, -aine", it: "Femminili.", reliability: "quasi sempre", suffixes: ["ade", "ise", "aine", "oire"], examples: ["la promenade", "la valise", "la semaine", "l'histoire"], exceptions: ["le stade", "le grade", "le domaine", "le territoire", "le laboratoire"] },
  { id: "eur-f", gender: "f", label: "-eur astratti", it: "I nomi astratti in -eur sono femminili, anche se in italiano sono maschili: la couleur (il colore), la douleur, la valeur. Eccezioni: le bonheur, le malheur, l'honneur.", reliability: "quasi sempre", words: ["couleur", "douleur", "valeur", "peur", "fleur", "odeur", "chaleur", "erreur", "humeur", "saveur", "largeur", "longueur", "hauteur", "profondeur", "lueur", "sueur", "vapeur", "faveur", "rigueur"], examples: ["la couleur", "la fleur", "l'erreur", "la chaleur"] },
  { id: "traps", gender: "f", label: "trappole per gli italiani", it: "Nomi femminili il cui corrispondente italiano è maschile.", reliability: "sempre", words: ["mer", "dent", "cuillère", "souris", "dinde", "planète", "météo", "vidéo", "poubelle", "serviette", "affiche"], examples: ["la mer", "la dent", "la cuillère", "la planète"] },
  { id: "traps-m", gender: "m", label: "trappole al maschile", it: "Nomi maschili il cui corrispondente italiano è femminile.", reliability: "sempre", words: ["sable", "nuage", "choix", "chiffre", "mensonge", "dos", "front", "visage", "dîner", "stylo", "vélo", "printemps", "été", "gâteau", "chêne"], examples: ["le sable", "le nuage", "le choix", "le visage"] },
];

/** Return the most specific rule that covers `word`, or undefined. Exact words beat endings; longer endings win. */
export function ruleFor(word: string): GenderRule | undefined {
  const lower = word.toLowerCase();
  const byWord = GENDER_RULES.find((rule) => rule.words?.some((w) => w.toLowerCase() === lower));
  if (byWord) return byWord;
  let best: { rule: GenderRule; length: number } | undefined;
  for (const rule of GENDER_RULES) {
    for (const suffix of rule.suffixes ?? []) {
      if (lower.endsWith(suffix) && lower.length > suffix.length && (!best || suffix.length > best.length)) best = { rule, length: suffix.length };
    }
  }
  return best?.rule;
}

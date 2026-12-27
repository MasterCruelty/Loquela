// Rules that predict the gender of Spanish nouns. Close to Italian, with a few traps: el problema,
// la mano, la leche, el viaje, la sal, la flor.

import type { GenderRule } from "@/languages/types";

export const GENDER_RULES: GenderRule[] = [
  // Maschile
  { id: "o", gender: "m", label: "-o", it: "Come in italiano, i nomi in -o sono maschili.", reliability: "quasi sempre", suffixes: ["o"], examples: ["el libro", "el vaso", "el año"], exceptions: ["la mano", "la radio", "la foto (fotografía)", "la moto (motocicleta)"] },
  { id: "aje", gender: "m", label: "-aje", it: "= italiano -aggio, ma attenzione: in spagnolo è maschile anche dove l'italiano non ha l'equivalente.", reliability: "sempre", suffixes: ["aje"], examples: ["el viaje", "el garaje", "el paisaje", "el mensaje"] },
  { id: "or", gender: "m", label: "-or", it: "Maschili, anche quando in italiano sono femminili: el color, el olor, el dolor, el valor.", reliability: "quasi sempre", suffixes: ["or"], examples: ["el color", "el dolor", "el ordenador"], exceptions: ["la flor", "la labor"] },
  { id: "ma", gender: "m", label: "-ma (dal greco)", it: "Come in italiano (il problema, il tema): maschili nonostante la -a.", reliability: "quasi sempre", suffixes: ["ema", "oma", "grama"], words: ["clima", "sistema", "problema", "tema", "idioma", "programa", "drama", "esquema", "dilema", "diploma", "panorama", "síntoma", "fantasma"], examples: ["el problema", "el idioma", "el programa"], exceptions: ["la cama", "la forma", "la crema", "la broma", "la goma"] },
  { id: "dias", gender: "m", label: "giorni, mesi, mari, fiumi, monti", it: "Giorni della settimana, mesi, mari, fiumi, laghi e montagne sono maschili.", reliability: "sempre", words: ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo", "enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"], examples: ["el lunes", "el Mediterráneo", "el Ebro", "los Pirineos"] },
  { id: "dia-mapa", gender: "m", label: "el día, el mapa", it: "Due maschili in -a molto frequenti, da imparare a memoria.", reliability: "sempre", words: ["día", "mapa", "planeta", "sofá", "tranvía"], examples: ["el día", "el mapa", "el planeta", "el sofá"] },
  // Femminile
  { id: "a", gender: "f", label: "-a", it: "Come in italiano, i nomi in -a sono di solito femminili.", reliability: "quasi sempre", suffixes: ["a"], examples: ["la casa", "la mesa", "la playa"], exceptions: ["el día", "el mapa", "el problema", "el idioma", "el sofá"] },
  { id: "cion", gender: "f", label: "-ción, -sión", it: "= italiano -zione, -sione: sempre femminili.", reliability: "sempre", suffixes: ["ción", "sión", "xión"], examples: ["la canción", "la estación", "la decisión"] },
  { id: "dad", gender: "f", label: "-dad, -tad, -tud", it: "= italiano -tà, -tù: sempre femminili.", reliability: "sempre", suffixes: ["dad", "tad", "tud"], examples: ["la ciudad", "la libertad", "la actitud"] },
  { id: "umbre", gender: "f", label: "-umbre", it: "Femminili (anche se l'italiano -ume è maschile).", reliability: "sempre", suffixes: ["umbre"], examples: ["la costumbre", "la cumbre", "la legumbre"] },
  { id: "ez", gender: "f", label: "-ez, -eza", it: "Nomi astratti da aggettivi.", reliability: "sempre", suffixes: ["ez", "eza"], examples: ["la vejez", "la belleza", "la tristeza"], exceptions: ["el pez", "el ajedrez"] },
  { id: "is", gender: "f", label: "-sis, -tis", it: "Parole greche in -sis e -itis.", reliability: "quasi sempre", suffixes: ["sis", "itis"], examples: ["la crisis", "la tesis", "la bronquitis"], exceptions: ["el análisis", "el énfasis", "el paréntesis"] },
  { id: "leche", gender: "f", label: "trappole per gli italiani", it: "Nomi femminili il cui corrispondente italiano è maschile: vanno memorizzati.", reliability: "sempre", words: ["leche", "sal", "miel", "sangre", "nariz", "señal", "costumbre", "legumbre"], examples: ["la leche", "la sal", "la sangre", "la nariz", "la miel"] },
  { id: "agua", gender: "f", label: "el agua (femminile!)", it: "I femminili che iniziano con a- tonica prendono el al singolare per evitare «la agua»; restano femminili: el agua fría, las aguas.", reliability: "sempre", words: ["agua", "alma", "arma", "águila", "aula", "área", "hambre", "hacha", "ave"], examples: ["el agua fría", "el aula grande", "las aulas"] },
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

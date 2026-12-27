// Rules that predict the gender of Russian nouns. Unlike Italian and the other languages of the app,
// Russian gender is almost always visible in the ending of the nominative: consonant = он, -а/-я = она,
// -о/-е = оно. The only real difficulty is the soft sign -ь.

import type { GenderRule } from "@/languages/types";

export const GENDER_RULES: GenderRule[] = [
  { id: "cons", gender: "m", label: "consonante, -й", it: "I nomi che finiscono in consonante o in -й sono maschili.", reliability: "sempre", suffixes: ["б", "в", "г", "д", "ж", "з", "к", "л", "м", "н", "п", "р", "с", "т", "ф", "х", "ц", "ч", "ш", "щ", "й"], examples: ["стол", "дом", "музе́й", "чай"] },
  { id: "tel", gender: "m", label: "-тель", it: "I nomi di persona o strumento in -тель sono maschili.", reliability: "sempre", suffixes: ["тель"], examples: ["учи́тель", "писа́тель", "води́тель", "выключа́тель"] },
  { id: "papa", gender: "m", label: "uomini in -а / -я", it: "I nomi che indicano un uomo sono maschili anche se finiscono in -а o -я: concordano al maschile (мой па́па).", reliability: "sempre", words: ["па́па", "де́душка", "дя́дя", "мужчи́на", "ю́ноша", "Са́ша", "Ми́ша", "Ва́ня", "Серёжа", "Ди́ма"], examples: ["мой па́па", "наш де́душка", "высо́кий мужчи́на"] },
  { id: "months", gender: "m", label: "mesi in -ь", it: "I mesi in -ь sono maschili.", reliability: "sempre", words: ["янва́рь", "февра́ль", "апре́ль", "ию́нь", "ию́ль", "сентя́брь", "октя́брь", "ноя́брь", "дека́брь"], examples: ["янва́рь", "ию́нь", "сентя́брь"] },
  { id: "a", gender: "f", label: "-а, -я", it: "I nomi in -а e -я sono femminili (tranne quelli che indicano uomini).", reliability: "quasi sempre", suffixes: ["а", "я"], examples: ["ма́ма", "ко́мната", "неде́ля", "ста́нция"], exceptions: ["па́па", "мужчи́на", "дя́дя", "вре́мя (n)", "и́мя (n)"] },
  { id: "ost", gender: "f", label: "-ость, -сть", it: "I nomi astratti in -ость (= italiano -ità) sono femminili.", reliability: "sempre", suffixes: ["ость", "сть"], examples: ["ра́дость", "но́вость", "ско́рость"], exceptions: ["гость (m)", "мост (m)"] },
  { id: "hush-soft", gender: "f", label: "-жь, -шь, -чь, -щь", it: "Dopo ж, ш, ч, щ il segno molle -ь indica sempre un femminile.", reliability: "sempre", suffixes: ["жь", "шь", "чь", "щь"], examples: ["ночь", "дочь", "мышь", "по́мощь"] },
  { id: "soft", gender: "f", label: "-ь (da imparare)", it: "Gli altri nomi in -ь possono essere maschili o femminili: vanno imparati con un aggettivo (большо́й слова́рь, больша́я пло́щадь). Più spesso sono femminili.", reliability: "spesso", suffixes: ["ь"], words: ["пло́щадь", "крова́ть", "дверь", "тетра́дь", "о́чередь", "жизнь", "соль", "боль", "любо́вь", "сеть", "вещь", "о́сень", "це́рковь", "ло́шадь", "мысль", "роль", "цель", "часть", "речь", "кровь"], examples: ["пло́щадь", "дверь", "жизнь", "соль"], exceptions: ["слова́рь (m)", "день (m)", "гость (m)", "рубль (m)", "ого́нь (m)", "автомоби́ль (m)", "дождь (m)", "путь (m)"] },
  { id: "o", gender: "n", label: "-о, -е, -ё", it: "I nomi in -о, -е, -ё sono neutri.", reliability: "quasi sempre", suffixes: ["о", "е", "ё"], examples: ["окно́", "мо́ре", "письмо́", "бельё"], exceptions: ["ко́фе (m)", "пальто́ (n, invariabile)", "метро́ (n, invariabile)"] },
  { id: "mya", gender: "n", label: "-мя", it: "Una decina di nomi in -мя sono neutri e si declinano a parte: вре́мя → вре́мени.", reliability: "sempre", suffixes: ["мя"], words: ["вре́мя", "и́мя", "пла́мя", "зна́мя", "се́мя", "пле́мя"], examples: ["вре́мя", "и́мя"] },
  { id: "foreign", gender: "n", label: "prestiti invariabili", it: "Le parole straniere in vocale che non si declinano (кино́, метро́, кафе́, такси́, меню́) sono neutre. Eccezione celebre: ко́фе è maschile.", reliability: "quasi sempre", words: ["кино́", "метро́", "кафе́", "такси́", "меню́", "пальто́", "радио", "интервью́", "кафе", "фойе́"], examples: ["но́вое кафе́", "моё пальто́", "вку́сное меню́"], exceptions: ["ко́фе (m): чёрный ко́фе"] },
  { id: "kofe", gender: "m", label: "ко́фе", it: "Ко́фе è maschile (чёрный ко́фе), anche se finisce in -е e non si declina. Nel parlato si sente anche al neutro.", reliability: "sempre", words: ["ко́фе"], examples: ["чёрный ко́фе", "мой ко́фе"] },
];

/** Return the most specific rule that covers `word`, or undefined. Exact words beat endings; longer endings win. */
export function ruleFor(word: string): GenderRule | undefined {
  const lower = word.toLowerCase().replace(/́/g, "");
  const byWord = GENDER_RULES.find((rule) => rule.words?.some((w) => w.toLowerCase().replace(/́/g, "") === lower));
  if (byWord) return byWord;
  let best: { rule: GenderRule; length: number } | undefined;
  for (const rule of GENDER_RULES) {
    for (const suffix of rule.suffixes ?? []) {
      if (lower.endsWith(suffix) && lower.length > suffix.length && (!best || suffix.length > best.length)) best = { rule, length: suffix.length };
    }
  }
  return best?.rule;
}

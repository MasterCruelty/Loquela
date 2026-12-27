// Numbers written as one word: siebenundvierzig, zweitausendvierundzwanzig, dreihundertste.

/** Number words a compound number is made of, longest first so "siebzehn" wins over "sieb". */
const PARTS = [
  "dreißig", "zwanzig", "hundert", "tausend", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn",
  "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig", "sieben", "zwölf", "zwei", "drei", "vier", "fünf", "sechs",
  "acht", "neun", "zehn", "eins", "ein", "elf", "und",
].sort((a, b) => b.length - a.length);

/** Ordinal endings: dritte, zwanzigsten, hundertste. */
const ORDINAL = /(?:t|te|ten|ter|tes|tem|ste|sten|ster|stes|stem)$/;

/**
 * Split a number written as one word into the number words it is made of, or null when the word
 * is not a number. "siebenundvierzig" → ["sieben", "und", "vierzig"]; ordinals keep their base.
 */
export function numberParts(word: string): string[] | null {
  let rest = word.toLowerCase();
  const parts: string[] = [];
  while (rest) {
    const part = PARTS.find((p) => rest.startsWith(p));
    if (part) {
      parts.push(part);
      rest = rest.slice(part.length);
      continue;
    }
    // Ordinal ending after the last number word (siebzehnte, dreißigste, hundertsten).
    if (parts.length > 0 && ORDINAL.test(rest) && rest.replace(ORDINAL, "") === "") break;
    return null;
  }
  // "und" alone, or a number starting or ending with "und", is not a number.
  if (parts.length === 0 || parts[0] === "und" || parts[parts.length - 1] === "und") return null;
  return parts;
}

import { useLang } from "@/languages/useLang";

/**
 * Brand seal: a vermilion tile with the letter of the language studied knocked out of the ink (Ä, Ñ,
 * Ç, Я…). Fills come from theme tokens, so the glyph shows the card colour in both themes.
 * Decorative: the wordmark carries the name.
 */
export function BrandMark({ size = 30 }: { size?: number }) {
  const { mark } = useLang();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect x="5" y="5" width="54" height="54" rx="13" fill="hsl(var(--primary))" />
      <text
        x="32"
        y="34"
        textAnchor="middle"
        dominantBaseline="central"
        fill="hsl(var(--card))"
        style={{ font: `700 ${mark.length > 1 ? 24 : 34}px "Loquela Cyrillic Serif", "Fraunces", Georgia, serif` }}
      >
        {mark}
      </text>
    </svg>
  );
}

/** Seal beside the wordmark: the name, with the language and course range beneath as a kicker. */
export function BrandLockup() {
  const { tagline } = useLang();
  return (
    <div className="flex items-center gap-2.5">
      <BrandMark />
      <div className="flex flex-col justify-center leading-none">
        <span className="font-display text-lg font-bold tracking-tight">{BRAND_NAME}</span>
        <span className="kicker mt-1 text-[9px] leading-none">{tagline}</span>
      </div>
    </div>
  );
}

/** Name of the app. */
export const BRAND_NAME = "Loquela";

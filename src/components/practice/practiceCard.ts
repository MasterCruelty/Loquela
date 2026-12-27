import type { ReactNode } from "react";

/** Side shown first: German, or its Italian meaning. */
export type PracticeDirection = "de-it" | "it-de";

/** One practice card. */
export interface PracticeCard {
  id: string;
  /** German text, spoken by the audio button and repeated once the card is turned. */
  text: string;
  german: ReactNode;
  italian: ReactNode;
  /** Extra detail shown once the card is turned (plural, forms, example). */
  details?: ReactNode;
}

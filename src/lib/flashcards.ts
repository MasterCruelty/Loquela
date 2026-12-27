/**
 * Return a shuffled copy of `items` (Fisher-Yates), drawing from `random`,
 * which returns numbers in [0, 1).
 */
export function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Position in a deck: card order, current card, and whether it is turned over. */
interface DeckState {
  order: string[];
  index: number;
  flipped: boolean;
}

/** Deck action: turn the card, move by one, or replace the order. */
type DeckAction =
  | { type: "flip" }
  | { type: "next" }
  | { type: "previous" }
  | { type: "restart"; order: string[] };

/** Start a deck on its first card, face up. */
export function startDeck(order: string[]): DeckState {
  return { order, index: 0, flipped: false };
}

/**
 * Apply `action`. Moving wraps around the deck and shows the new card face
 * up. Flipping an empty deck does nothing.
 */
export function deckReducer(state: DeckState, action: DeckAction): DeckState {
  const n = state.order.length;
  switch (action.type) {
    case "flip":
      return n === 0 ? state : { ...state, flipped: !state.flipped };
    case "next":
      return n === 0 ? state : { ...state, index: (state.index + 1) % n, flipped: false };
    case "previous":
      return n === 0 ? state : { ...state, index: (state.index - 1 + n) % n, flipped: false };
    case "restart":
      return startDeck(action.order);
  }
}

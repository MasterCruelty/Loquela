import { describe, it, expect } from "vitest";
import { deckReducer, shuffle, startDeck } from "@/lib/flashcards";

// Random source replaying fixed draws.
const draws = (...values: number[]) => () => values.shift() ?? 0;

describe("shuffle", () => {
  it("applies Fisher-Yates with the injected draws", () => {
    // i=2: j=floor(0*3)=0 -> [c,b,a], then i=1: j=floor(0.99*2)=1 -> unchanged.
    expect(shuffle(["a", "b", "c"], draws(0, 0.99))).toEqual(["c", "b", "a"]);
  });

  it("keeps every item and leaves the input untouched", () => {
    const input = ["a", "b", "c", "d"];
    const out = shuffle(input, draws(0.5, 0.2, 0.7));
    expect([...out].sort()).toEqual(input);
    expect(input).toEqual(["a", "b", "c", "d"]);
  });

  it("returns an empty array for an empty input", () => {
    expect(shuffle([], Math.random)).toEqual([]);
  });
});

describe("deckReducer", () => {
  const deck = startDeck(["x", "y", "z"]);

  it("flips the current card and back", () => {
    const flipped = deckReducer(deck, { type: "flip" });
    expect(flipped.flipped).toBe(true);
    expect(deckReducer(flipped, { type: "flip" }).flipped).toBe(false);
  });

  it("moves forward and back with wrap-around, face up", () => {
    const last = deckReducer(deckReducer(deck, { type: "flip" }), { type: "previous" });
    expect(last).toEqual({ order: ["x", "y", "z"], index: 2, flipped: false });
    expect(deckReducer(last, { type: "next" }).index).toBe(0);
  });

  it("restarts on a new order and ignores moves on an empty deck", () => {
    expect(deckReducer(deck, { type: "restart", order: ["q"] })).toEqual(startDeck(["q"]));
    const empty = startDeck([]);
    for (const type of ["flip", "next", "previous"] as const) {
      expect(deckReducer(empty, { type })).toBe(empty);
    }
  });
});

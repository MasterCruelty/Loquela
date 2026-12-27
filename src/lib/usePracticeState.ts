import { useMemo, useState } from "react";
import type { PracticeDirection } from "@/components/practice/practiceCard";
import { usePersistentState } from "@/lib/browser/usePersistentState";

/** Return true when a stored value is a list of card ids. */
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

/** Return true when a stored value is a practice direction. */
function isDirection(value: unknown): value is PracticeDirection {
  return value === "de-it" || value === "it-de";
}

/**
 * Return the setup of a practice page: the card selection and the
 * direction, both kept in this browser, and whether a session runs.
 * @param selectionKey storage key of the selected card ids
 * @param directionKey storage key of the direction
 * @param initialSelection ids selected before the visitor chooses
 * @param deckIds ids the deck holds, null while it loads: a stored id outside them is never counted nor started
 */
export function usePracticeState(
  selectionKey: string,
  directionKey: string,
  initialSelection: string[],
  deckIds: readonly string[] | null,
) {
  const [stored, setStored] = usePersistentState(selectionKey, initialSelection, isStringArray);
  const [direction, setDirection] = usePersistentState<PracticeDirection>(directionKey, "de-it", isDirection);
  const [isRunning, setIsRunning] = useState(false);
  const selected = useMemo(
    () => new Set(deckIds ? stored.filter((id) => deckIds.includes(id)) : stored),
    [stored, deckIds],
  );

  /** Replace the selection with `next`. */
  const choose = (next: Iterable<string>) => setStored([...next]);

  /** Add card `id` to the selection, or remove it when selected. */
  const toggle = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setStored([...next]);
  };

  return {
    selected,
    choose,
    toggle,
    direction,
    setDirection,
    isRunning,
    start: () => setIsRunning(true),
    stop: () => setIsRunning(false),
  };
}

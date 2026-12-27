import { useEffect, type Dispatch } from "react";
import type { deckReducer } from "@/lib/flashcards";

/** Action the deck reducer takes. */
type DeckAction = Parameters<typeof deckReducer>[1];

/**
 * Drive a practice deck from the keyboard: Space or Enter turns the card, the arrows move, Escape ends. Keys typed
 * in a field or pressed inside a dialog (the dictionary, the palette) are left alone, and Enter or Space on a
 * focused control activates that control.
 * @param dispatch deck reducer dispatch (stable)
 * @param onExit end the session
 */
export function usePracticeKeys(dispatch: Dispatch<DeckAction>, onExit: () => void): void {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (target?.closest("[role='dialog'], [role='alertdialog'], dialog")) return;
      if (event.key === " " || event.key === "Enter") {
        if (target?.closest("button, a[href], [role='button'], summary")) return;
        event.preventDefault();
        dispatch({ type: "flip" });
      } else if (event.key === "ArrowRight") dispatch({ type: "next" });
      else if (event.key === "ArrowLeft") dispatch({ type: "previous" });
      else if (event.key === "Escape") onExit();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dispatch, onExit]);
}

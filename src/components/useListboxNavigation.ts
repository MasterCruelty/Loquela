import { useEffect, type KeyboardEvent, type RefObject } from "react";

/** keyCode a browser reports for a keydown that belongs to an IME conversion. */
const IME_KEYCODE = 229;

/** Inputs of a combobox whose text field drives a result list. */
interface ListboxNavigation<T> {
  /** Results in display order. */
  items: readonly T[];
  activeIndex: number;
  setActiveIndex: (update: (index: number) => number) => void;
  /** Open the result Enter picks. */
  onPick: (item: T) => void;
  /** Scroll container of the rendered rows. */
  listRef: RefObject<HTMLElement>;
  /** Data attribute carrying each row's index, such as "data-idx". */
  indexAttribute: string;
}

/**
 * Keep the active row of a combobox list in view and return the keydown handler of its text field:
 * ArrowDown and ArrowUp move within the list, Enter picks the active row, and keys belonging to an IME
 * conversion (Enter confirming it, arrows moving through candidates) are left to the IME.
 * @param navigation list, active row and pick action of the combobox
 * @returns keydown handler for the text field
 */
export function useListboxNavigation<T>({
  items,
  activeIndex,
  setActiveIndex,
  onPick,
  listRef,
  indexAttribute,
}: ListboxNavigation<T>): (event: KeyboardEvent<HTMLInputElement>) => void {
  useEffect(() => {
    if (!listRef.current) return;
    const row = listRef.current.querySelector<HTMLElement>(`[${indexAttribute}="${activeIndex}"]`);
    if (row) row.scrollIntoView({ block: "nearest" });
  }, [activeIndex, listRef, indexAttribute]);

  return (event) => {
    if (event.nativeEvent.isComposing || event.keyCode === IME_KEYCODE) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      // Never below 0: an ArrowDown while nothing is listed would leave Enter dead.
      setActiveIndex((index) => Math.max(0, Math.min(items.length - 1, index + 1)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, index - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = items[activeIndex];
      if (item) onPick(item);
    }
  };
}

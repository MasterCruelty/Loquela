import { useEffect, useRef, type RefObject } from "react";

/** Elements Tab stops on inside a trapped panel. */
const FOCUSABLE = "a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])";

/** Elements a focus trap moves focus between. */
interface FocusTrapTargets {
  /** Panel Tab and Shift+Tab cycle inside. */
  panelRef: RefObject<HTMLElement>;
  /** Element focused when the panel opens. */
  initialFocusRef: RefObject<HTMLElement>;
  /** Element focused again when the panel closes. */
  returnFocusRef: RefObject<HTMLElement>;
  /** Close the panel: called on Escape (stable across renders). */
  onEscape: () => void;
}

/**
 * Trap keyboard focus in a modal panel while `isOpen`: focus moves into it on open, Tab and Shift+Tab wrap at its
 * ends (and bring focus back from outside), Escape closes it, and focus returns to the opener on close.
 * @param isOpen whether the panel is open
 * @param targets panel, focus targets and close action
 */
export function useFocusTrap(isOpen: boolean, { panelRef, initialFocusRef, returnFocusRef, onEscape }: FocusTrapTargets): void {
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpen.current) returnFocusRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    initialFocusRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onEscape();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      // aria-modal promises the page behind is out of reach: Tab wraps inside the panel.
      const items = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const isInside = panelRef.current.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !isInside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !isInside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, panelRef, initialFocusRef, returnFocusRef, onEscape]);
}

import { useEffect } from "react";
import { isMac, shortcutLetter } from "@/lib/browser/platform";

/**
 * Call `onToggle` on Ctrl+Shift+K (Cmd+Shift+K on macOS) anywhere in the page. The chord differs from the
 * command palette's Ctrl+K so the two surfaces never fight for one shortcut.
 * @param onToggle open or close the dictionary panel (stable across renders)
 */
export function useDictionaryHotkey(onToggle: () => void): void {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const modifier = isMac() ? event.metaKey : event.ctrlKey;
      if (modifier && event.shiftKey && shortcutLetter(event) === "k") {
        event.preventDefault();
        onToggle();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onToggle]);
}

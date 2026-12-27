/** Part of `navigator.userAgentData` this module reads, which not every browser has. */
interface UserAgentDataLike {
  platform?: string;
}

/**
 * Return true when the browser runs on macOS, so hints show Cmd and hotkeys
 * listen for it. `navigator.userAgentData.platform` wins, then the deprecated
 * `navigator.platform`, then a user-agent sniff.
 */
export function isMac(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { userAgentData?: UserAgentDataLike };
  const fromUAData = nav.userAgentData?.platform;
  if (typeof fromUAData === "string" && fromUAData.length > 0) {
    return fromUAData.toLowerCase().includes("mac");
  }
  if (typeof navigator.platform === "string" && navigator.platform.length > 0) {
    return navigator.platform.toUpperCase().includes("MAC");
  }
  return /mac/i.test(navigator.userAgent ?? "");
}

/**
 * Return the shortcut label for hints: "⌘K" on macOS, "Ctrl+K" elsewhere.
 * @param key letter of the shortcut, either case
 * @param shift whether the shortcut also needs Shift
 */
export function modifierLabel(key: string, shift = false): string {
  const up = key.toUpperCase();
  if (isMac()) return `${shift ? "⇧" : ""}⌘${up}`;
  return `${shift ? "Shift+" : ""}Ctrl+${up}`;
}

/**
 * Return the shortcut letter a keydown names, lower-cased, or null.
 * `key` decides when it is an ASCII letter, so Dvorak and other Latin layouts
 * keep their own letters. Otherwise (a Cyrillic or Greek layout) the physical
 * key in `code` (KeyK) names the letter.
 */
export function shortcutLetter(e: Pick<KeyboardEvent, "key" | "code">): string | null {
  if (/^[a-z]$/i.test(e.key)) return e.key.toLowerCase();
  const physical = /^Key([A-Z])$/.exec(e.code ?? "");
  return physical ? physical[1].toLowerCase() : null;
}

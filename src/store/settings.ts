import "./migrate";
import { create } from "zustand";
import { persist } from "zustand/middleware";

/** Colour theme of the interface. */
export type Theme = "light" | "dark";
/** Interface text size, 14 to 20 px at the root. */
export type FontSize = "sm" | "md" | "lg" | "xl";
/** Speech engine: the local Piper server, or the browser's own voices. */
export type SpeechEngine = "local" | "browser";

/** Every preference of the app, kept in this browser. */
export interface Settings {
  theme: Theme;
  fontSize: FontSize;
  /** Whether the pages offer and play audio. */
  audio: boolean;
  /** Speaking rate, 0.5 to 1.5. */
  rate: number;
  engine: SpeechEngine;
  /** Fall back to the browser's voices when the local engine is unreachable. */
  browserFallback: boolean;
  /** Show English equivalents next to Italian meanings. */
  showEnglish: boolean;
  /** Colour articles and nouns by gender (der blue, die red, das green). */
  genderColors: boolean;
}

interface SettingsState extends Settings {
  set: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
}

/** Mirror the display settings onto <html>, which index.css styles. */
export function applyDisplay(settings: Pick<Settings, "theme" | "fontSize" | "showEnglish" | "genderColors">): void {
  const root = document.documentElement;
  root.classList.toggle("dark", settings.theme === "dark");
  root.dataset.fontSize = settings.fontSize;
  root.dataset.english = settings.showEnglish ? "on" : "off";
  root.dataset.genderColors = settings.genderColors ? "on" : "off";
}

/** Default theme: the system preference on first visit. */
function systemTheme(): Theme {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

/** Preferences store, persisted in localStorage. A storage failure keeps the defaults for this visit. */
export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      theme: systemTheme(),
      fontSize: "md",
      audio: true,
      rate: 1,
      engine: "local",
      browserFallback: true,
      showEnglish: true,
      genderColors: true,
      set: (key, value) => {
        const next = key === "rate" ? Math.max(0.5, Math.min(1.5, value as number)) : value;
        set({ [key]: next } as Partial<SettingsState>);
      },
    }),
    {
      name: "loquela-settings",
      onRehydrateStorage: () => (state) => {
        if (state) applyDisplay(state);
      },
    },
  ),
);

// Keep <html> in sync with every change.
applyDisplay(useSettings.getState());
useSettings.subscribe((state) => applyDisplay(state));

/** Current settings, for code outside React. */
export function getSettings(): Settings {
  return useSettings.getState();
}

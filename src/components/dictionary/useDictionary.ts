import { createContext, useContext } from "react";

/** Actions on the dictionary panel the app root owns. */
interface DictionaryControls {
  /** Open the panel. Pass a string to seed and run the search box. */
  open: (query?: string) => void;
  /** Open the panel with its previous query, or close it. */
  toggle: () => void;
}

/** Dictionary controls the app root provides, null outside its provider. */
export const DictionaryContext = createContext<DictionaryControls | null>(null);

/**
 * Return the dictionary controls of the nearest provider. Outside any provider (a component rendered alone,
 * as in a test) both actions do nothing, so callers never check for one.
 */
export function useDictionary(): DictionaryControls {
  const controls = useContext(DictionaryContext);
  if (!controls) {
    return {
      open: () => {},
      toggle: () => {},
    };
  }
  return controls;
}

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useLocation } from "react-router-dom";

/** Navigation state a level toggle carries, so it never counts as a deep link. */
export const LEVEL_TOGGLE = { levelToggle: true } as const;

/**
 * Return the key of the last navigation that reached the page as a link
 * (a deep link, a nav entry, a repeated URL), never as a level toggle.
 * Pages reset their mode and selection when it changes.
 */
export function useDeepLinkKey(): string {
  const location = useLocation();
  const isToggle = (location.state as { levelToggle?: boolean } | null)?.levelToggle === true;
  const [key, setKey] = useState(location.key);
  if (!isToggle && key !== location.key) setKey(location.key);
  return key;
}

/**
 * Return the selected item of a list and the setter of its id. The
 * selection holds while `visible` shows it, else the first item `isLinked`
 * accepts (the deep link's target), else the first item. A new deep link
 * clears it.
 * @param visible items on screen, in order
 * @param idOf id of an item, compared with the stored selection
 * @param isLinked true for the item the current deep link names
 * @param linkKey key from `useDeepLinkKey`
 * @returns selected item, null when `visible` is empty, and the id setter
 */
export function useLinkedSelection<T>(
  visible: T[],
  idOf: (item: T) => string,
  isLinked: (item: T) => boolean,
  linkKey: string,
): [T | null, (id: string) => void] {
  const [selectedId, setSelectedId] = useLinkedState<string | null>(null, linkKey);
  const selected = visible.find((item) => idOf(item) === selectedId) ?? visible.find(isLinked) ?? visible[0] ?? null;
  return [selected, setSelectedId];
}

/**
 * Return state that goes back to `initial` whenever `linkKey` changes, so a
 * deep link opens the page in its default mode whatever was on screen. A
 * level toggle keeps the state.
 * @param initial value on mount and after every deep link
 * @param linkKey key from `useDeepLinkKey`
 */
export function useLinkedState<T>(initial: T, linkKey: string): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    setValue(initial);
    // Reset per deep link only: `initial` is the same value on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkKey]);
  return [value, setValue];
}

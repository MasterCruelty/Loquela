import { useEffect, useState } from "react";

/**
 * State kept in this browser's localStorage under `key`, so a visitor's
 * choice survives reloads. A missing, corrupt or rejected value falls back
 * to `initial`, and a storage failure never breaks the page.
 */
export function usePersistentState<T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T,
): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return initial;
      const parsed: unknown = JSON.parse(raw);
      return isValid(parsed) ? parsed : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage disabled: the choice holds for this page view only
    }
  }, [key, value]);
  return [value, setValue];
}

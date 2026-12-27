import { useEffect, useState } from "react";

/** Return whether `query` matches, updating when the viewport changes. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatches(list.matches);
    onChange();
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

/** Media query of Tailwind's `md` breakpoint, where pages dock details beside their list. */
export const WIDE_LAYOUT = "(min-width: 768px)";

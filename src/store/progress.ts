import "./migrate";
import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Study progress, kept in this browser (localStorage, key "loquela-progress"): which grammar
 * points and situations are completed. It survives restarts of the containers; it is lost only by
 * clearing the browser's site data, and it can be exported and imported from the settings page.
 */
export interface Completion {
  /** When the unit was completed (ms since epoch). */
  at: number;
  /** Exercises solved without revealing the solution, out of the total, at completion. */
  right: number;
  total: number;
  /** True when marked by hand rather than by solving every exercise. */
  manual?: boolean;
}

interface ProgressState {
  /** Completed units by id: German "g:A1:01", "s:A2:03"; other languages prefixed ("es:g:A1:01"). */
  done: Record<string, Completion>;
  complete: (id: string, completion: Omit<Completion, "at">) => void;
  /** Mark a unit as still to do. */
  reset: (id: string) => void;
  /** Replace every record (import). */
  replaceAll: (done: Record<string, Completion>) => void;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      done: {},
      complete: (id, completion) => set((s) => ({ done: { ...s.done, [id]: { ...completion, at: Date.now() } } })),
      reset: (id) =>
        set((s) => {
          const done = { ...s.done };
          delete done[id];
          return { done };
        }),
      replaceAll: (done) => set({ done }),
    }),
    { name: "loquela-progress", version: 1 },
  ),
);

/** Return whether a unit is completed (reactive). */
export function useIsDone(id: string | undefined): Completion | undefined {
  return useProgress((s) => (id ? s.done[id] : undefined));
}

/** Count completed ids among `ids`. */
export function countDone(done: Record<string, Completion>, ids: string[]): number {
  return ids.reduce((n, id) => n + (done[id] ? 1 : 0), 0);
}

/** Validate imported progress data: only well-formed records are kept. */
export function parseProgress(json: unknown): Record<string, Completion> | null {
  const raw = (json as { done?: unknown })?.done ?? json;
  if (!raw || typeof raw !== "object") return null;
  const out: Record<string, Completion> = {};
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
    const v = value as Partial<Completion>;
    if (!/^(?:[a-z]{2,3}(?:-[a-z0-9]+)?:)?[gs]:(A1|A2|B1|B2|C1):\d+$/.test(id) || typeof v?.at !== "number") continue;
    out[id] = { at: v.at, right: Number(v.right) || 0, total: Number(v.total) || 0, ...(v.manual ? { manual: true } : {}) };
  }
  return out;
}

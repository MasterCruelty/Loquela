import "./migrate";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Level } from "@/types/content";

/**
 * Spaced repetition, kept in this browser (localStorage, key "loquela-review"). A card is a word or an
 * exercise; answering right moves it to a longer interval, answering wrong sends it back to tomorrow.
 */
export interface Card {
  /** Step on the ladder of intervals: 1 to 6. */
  box: number;
  /** Start of the day it is due (ms since epoch). */
  due: number;
}

/** Result of a level check. */
export interface CheckResult {
  at: number;
  right: number;
  total: number;
}

/** Days until the next review, by box. */
export const INTERVALS = [0, 1, 3, 7, 16, 35, 90];
const LAST_BOX = INTERVALS.length - 1;
/** Share of right answers that passes a level check. */
export const PASS = 0.8;

/** Local midnight `days` after the day of `now`. */
function dayStart(now: number, days = 0): number {
  const d = new Date(now);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime();
}

/**
 * Next state of a card after an answer. A right answer given before the card is due (extra practice)
 * changes nothing: the interval only grows after it has been waited out.
 */
export function grade(card: Card | undefined, isRight: boolean, now: number): Card {
  if (!isRight) return { box: 1, due: dayStart(now, 1) };
  if (!card) return { box: 1, due: dayStart(now, INTERVALS[1]) };
  if (card.due > now) return card;
  const box = Math.min(card.box + 1, LAST_BOX);
  return { box, due: dayStart(now, INTERVALS[box]) };
}

/** Key of a word card, from its vocabulary id. */
export const wordKey = (entryId: string): string => `w:${entryId}`;

/** Key of an exercise card: its unit and a short hash of the prompt, so reordering exercises keeps it. */
export function exerciseKey(unitId: string, prompt: string): string {
  let h = 5381;
  for (let i = 0; i < prompt.length; i++) h = ((h * 33) ^ prompt.charCodeAt(i)) >>> 0;
  return `x:${unitId}#${h.toString(36)}`;
}

/** Language of a card key: ids of the languages after German carry their code ("w:es:v:…"). */
export function keyLang(key: string): string {
  return /^[wx]:(es|fr|ru|cim-7comuni|cim):/.exec(key)?.[1] ?? "de";
}

/** Keys of `lang` due at `now`, the longest overdue first. */
export function dueKeys(cards: Record<string, Card>, lang: string, now: number): string[] {
  return Object.keys(cards)
    .filter((k) => cards[k].due <= now && keyLang(k) === lang)
    .sort((a, b) => cards[a].due - cards[b].due);
}

interface ReviewState {
  cards: Record<string, Card>;
  /** Last check of each level, by "de:A1". */
  checks: Record<string, CheckResult>;
  /** New words offered per session. */
  newWords: number;
  answer: (key: string, isRight: boolean) => void;
  /** Put a card in the review for tomorrow, unless it is already there. */
  add: (key: string) => void;
  setNewWords: (n: number) => void;
  saveCheck: (lang: string, level: Level, right: number, total: number) => void;
  replaceAll: (data: ReviewData) => void;
}

export type ReviewData = Pick<ReviewState, "cards" | "checks">;

export const useReview = create<ReviewState>()(
  persist(
    (set) => ({
      cards: {},
      checks: {},
      newWords: 10,
      answer: (key, isRight) => set((s) => ({ cards: { ...s.cards, [key]: grade(s.cards[key], isRight, Date.now()) } })),
      add: (key) => set((s) => (s.cards[key] ? s : { cards: { ...s.cards, [key]: grade(undefined, false, Date.now()) } })),
      setNewWords: (newWords) => set({ newWords }),
      saveCheck: (lang, level, right, total) => set((s) => ({ checks: { ...s.checks, [`${lang}:${level}`]: { at: Date.now(), right, total } } })),
      replaceAll: ({ cards, checks }) => set({ cards, checks }),
    }),
    { name: "loquela-review", version: 1 },
  ),
);

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Validate imported review data: only well-formed cards and checks are kept. */
export function parseReview(json: unknown): ReviewData {
  const raw = isObject(json) ? json : {};
  const cards: Record<string, Card> = {};
  for (const [key, v] of Object.entries(isObject(raw.cards) ? raw.cards : {})) {
    if (!/^[wx]:/.test(key) || !isObject(v) || typeof v.due !== "number" || !Number.isInteger(v.box)) continue;
    cards[key] = { due: v.due, box: Math.max(1, Math.min(LAST_BOX, v.box as number)) };
  }
  const checks: Record<string, CheckResult> = {};
  for (const [key, v] of Object.entries(isObject(raw.checks) ? raw.checks : {})) {
    if (!/^(de|es|fr|ru|cim-7comuni|cim):(A1|A2|B1|B2|C1)$/.test(key) || !isObject(v)) continue;
    if (typeof v.at !== "number" || typeof v.right !== "number" || typeof v.total !== "number") continue;
    checks[key] = { at: v.at, right: v.right, total: v.total };
  }
  return { cards, checks };
}

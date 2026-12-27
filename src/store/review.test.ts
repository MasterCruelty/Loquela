import { describe, expect, it } from "vitest";
import { dueKeys, exerciseKey, grade, INTERVALS, keyLang, parseReview, wordKey } from "./review";
import { migrateStorage } from "./migrate";

const DAY = 86_400_000;
const now = new Date(2026, 0, 10, 15).getTime();
const days = (due: number) => Math.round((due - new Date(2026, 0, 10).getTime()) / DAY);

describe("spaced repetition", () => {
  it("grows the interval at each right answer given on time", () => {
    let card = grade(undefined, true, now);
    const seen = [days(card.due)];
    for (let i = 0; i < 6; i++) {
      const at = card.due + 1000;
      const next = grade(card, true, at);
      seen.push(Math.round((next.due - card.due) / DAY));
      card = next;
    }
    expect(seen).toEqual([1, 3, 7, 16, 35, 90, 90]);
    expect(card.box).toBe(INTERVALS.length - 1);
  });
  it("sends a wrong card back to tomorrow, whatever its box", () => {
    const card = grade({ box: 5, due: now - DAY }, false, now);
    expect(card.box).toBe(1);
    expect(days(card.due)).toBe(1);
  });
  it("does not reward extra practice before the due date", () => {
    const card = { box: 3, due: now + 2 * DAY };
    expect(grade(card, true, now)).toBe(card);
  });
  it("lists the due cards of one language, oldest first", () => {
    const cards = { "w:v:A1:noun:Haus": { box: 1, due: now - DAY }, "x:g:A1:01#a": { box: 1, due: now - 3 * DAY }, "w:es:v:A1:noun:casa": { box: 1, due: now - DAY }, "w:v:A1:noun:Tag": { box: 2, due: now + DAY } };
    expect(dueKeys(cards, "de", now)).toEqual(["x:g:A1:01#a", "w:v:A1:noun:Haus"]);
    expect(keyLang(wordKey("cim:v:A1:noun:haus"))).toBe("cim");
    expect(keyLang(wordKey("cim-7comuni:v:A1:noun:haus"))).toBe("cim-7comuni");
    expect(keyLang(exerciseKey("ru:g:A1:01", "x"))).toBe("ru");
  });
  it("keeps only well-formed data on import", () => {
    expect(parseReview({ cards: { "w:a": { box: 99, due: 5 }, bad: { box: 1, due: 1 }, "w:b": { box: "1", due: 1 } }, checks: { "de:A1": { at: 1, right: 2, total: 3 }, "xx:A1": { at: 1, right: 2, total: 3 } } })).toEqual({
      cards: { "w:a": { box: 6, due: 5 } },
      checks: { "de:A1": { at: 1, right: 2, total: 3 } },
    });
    expect(parseReview(null)).toEqual({ cards: {}, checks: {} });
  });
});

describe("storage migration", () => {
  it("copies the old keys once and never overwrites new data", () => {
    localStorage.clear();
    localStorage.setItem("leitfaden-progress", "old");
    migrateStorage(localStorage);
    expect(localStorage.getItem("loquela-progress")).toBe("old");
    localStorage.setItem("loquela-progress", "new");
    migrateStorage(localStorage);
    expect(localStorage.getItem("loquela-progress")).toBe("new");
  });
});

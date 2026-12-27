/**
 * One-off renames of the localStorage keys the app used under its earlier names (Leitfaden, Lingue),
 * so an update keeps progress and settings. Imported by every store before it reads its key.
 */
const RENAMED: Array<[from: string, to: string]> = [
  ["leitfaden-progress", "loquela-progress"],
  ["leitfaden-settings", "loquela-settings"],
  ["lingue-language", "loquela-language"],
];

/** Copy each old key to its new name, unless the new one already holds data. The old key stays as a backup. */
export function migrateStorage(storage: Storage): void {
  // Card selections of the flashcards: leitfaden_practice_vocab, leitfaden_practice_vocab_es…
  const selections = Object.keys(storage).filter((k) => k.startsWith("leitfaden_"));
  for (const [from, to] of [...RENAMED, ...selections.map((k) => [k, k.replace("leitfaden_", "loquela_")] as const)]) {
    const old = storage.getItem(from);
    if (old !== null && storage.getItem(to) === null) storage.setItem(to, old);
  }
}

try {
  migrateStorage(window.localStorage);
} catch {
  // Storage blocked by the browser: the stores fall back to memory.
}

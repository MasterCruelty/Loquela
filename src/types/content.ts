/** CEFR level, A1 the easiest. Each language teaches a range of them (see its pack). */
export type Level = "A1" | "A2" | "B1" | "B2" | "C1";

/** Every level any language uses, easiest first. */
export const ALL_LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1"];

/** Grammatical gender of a noun; "pl" for plural-only nouns (die Eltern, die Leute). */
export type Gender = "m" | "f" | "n" | "pl" | "mf";

/** Part of speech of a vocabulary entry. */
export type PartOfSpeech =
  | "noun"
  | "verb"
  | "adj"
  | "adv"
  | "prep"
  | "conj"
  | "pron"
  | "num"
  | "phrase"
  | "article"
  | "name"
  | "other";

/**
 * Example sentence in the language studied, with its Italian translation and English where it helps.
 * The field is called `de` for every language (it was the German course first): read it as "target text".
 */
export interface Example {
  de: string;
  it: string;
  en?: string;
}

/** One word of the vocabulary. */
export interface VocabEntry {
  /** Stable id: level, part of speech and word. */
  id: string;
  /** Dictionary form: a noun without its article, a verb in the infinitive. */
  word: string;
  level: Level;
  pos: PartOfSpeech;
  /** Topic the word was filed under (Alltag, Essen, Reisen…). */
  topic: string;
  /** Nouns only. */
  gender?: Gender;
  /** Nouns only: plural form, "" when the noun has none. */
  plural?: string;
  /** Nouns only: declined like an adjective (der/ein Deutscher) or with -n (n-Deklination, der Junge → des Jungen). */
  declension?: "n" | "adj";
  /**
   * Grammar note: for verbs the government ("+ Dat", "auf + Akk", "sich"), for adjectives an
   * irregular comparison ("besser, am besten"), for prepositions the case.
   */
  note?: string;
  meanings_it: string[];
  /** English equivalent, shown when it helps (a cognate, a shared construction). */
  en?: string;
  examples: Example[];
}

/** Quick exercise attached to a grammar point. */
export interface Exercise {
  /** Sentence with ___ marking the gap, or a question. */
  prompt: string;
  /** Accepted answers; the first is shown as the solution. */
  answers: string[];
  /** Multiple choice: shown as buttons instead of a text field. */
  choices?: string[];
  /** Short nudge shown on request. */
  hint?: string;
  /** Why the answer is right, shown after checking. */
  explain: string;
  /** Multiple choice: why a given wrong choice is wrong, keyed by the choice. */
  why?: Record<string, string>;
}

/** One grammar point. */
export interface GrammarPoint {
  id: string;
  level: Level;
  /** Pattern of the construction, … marking a slot ("weil … Verb"). */
  structure: string;
  title_it: string;
  /** Explanation in Italian. Lines starting with "- " render as a list, "| a | b |" as a table. */
  explanation_it: string;
  /** Contrastive note against Italian (or English), shown highlighted. */
  compare?: string;
  examples: Example[];
  exercises: Exercise[];
  tags?: string[];
}

/** One line of a scene's dialogue. */
export interface DialogueLine {
  speaker: string;
  de: string;
  it: string;
  /** The learner's own line: hidden in role-play mode. */
  you?: boolean;
  /** Explanation of an expression in the line. */
  note?: string;
}

/** A typical mistake: what learners say, what Germans say, and why. */
export interface Pitfall {
  wrong: string;
  right: string;
  why: string;
}

/** A real-life situation: a dialogue with its phrases, mistakes and exercises. */
export interface Scene {
  id: string;
  level: Level;
  title_it: string;
  /** German name of the place or situation. */
  place: string;
  /** Sie or du, and when. */
  register: string;
  intro_it: string;
  goals: string[];
  culture_it: string;
  dialogue: DialogueLine[];
  phrases: Array<{ de: string; it: string; note?: string }>;
  pitfalls: Pitfall[];
  exercises: Exercise[];
  /** Key words of the scene, looked up in the dictionary. */
  words: string[];
}

/** Content of one or more levels. */
export interface LevelData {
  vocab: VocabEntry[];
  grammar: GrammarPoint[];
  scenes: Scene[];
}

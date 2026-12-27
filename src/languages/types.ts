// A language the app teaches. Everything that differs between languages lives in a pack: levels,
// voice, how nouns are shown (der Tisch, el libro, l'arbre, стол), inflected forms for the
// dictionary, the gender trainer, pronunciation and the reference sheet. Pages read the pack of the
// language in the URL (/de/grammatica, /es/lessico…) and stay the same for every language.

import type { ComponentType, ReactNode } from "react";
import type { DrillGroup } from "@/lib/drills";
import type { Gender, Level, VocabEntry } from "@/types/content";

/** Code of a language, also the first segment of every URL. */
export type LangCode = "de" | "es" | "fr" | "ru" | "cim-7comuni" | "cim";

/** One sound or spelling of the pronunciation page. */
export interface Sound {
  id: string;
  /** Letters as written: "ch", "ñ", "ы". */
  grapheme: string;
  group: string;
  /** Name of the letter when spelled, for single letters. */
  name?: string;
  ipa: string;
  /** How to say it, starting from Italian. */
  it: string;
  examples: Array<{ de: string; it: string }>;
  /** The typical mistake of Italian speakers. */
  pitfall?: string;
}

/** Pronunciation of a language: sound groups, sounds and the alphabet. */
export interface Pronunciation {
  intro: string;
  groups: Array<{ id: string; label: string; description: string }>;
  sounds: Sound[];
  alphabet: Array<{ letter: string; name: string; it: string }>;
  /** Shown under the dictation: what counts when checking (capitals, accents…). */
  dictationNote: string;
  /** Sound groups the dictation starts with. */
  dictationGroups: string[];
}

/** A rule that predicts the gender of a noun from its ending or meaning. */
export interface GenderRule {
  id: string;
  gender: "m" | "f" | "n";
  label: string;
  it: string;
  reliability: "sempre" | "quasi sempre" | "spesso";
  suffixes?: string[];
  prefixes?: string[];
  words?: string[];
  examples: string[];
  exceptions?: string[];
  notCovered?: string[];
}

/** The gender trainer of a language (der/die/das, el/la, le/la, он/она/оно). */
export interface GenderTrainer {
  /** Navigation label and page title: "der · die · das". */
  title: string;
  /** Genders the quiz asks, in button order. */
  genders: Array<"m" | "f" | "n">;
  /** Button label of a gender: "der", "el", "он". */
  label: (gender: "m" | "f" | "n") => string;
  /** Italian name of a gender column: "maschile". */
  columnTitle: (gender: "m" | "f" | "n") => string;
  rules: GenderRule[];
  ruleFor: (word: string) => GenderRule | undefined;
  /** Introduction above the rules (RichText). */
  intro: string;
}

/** A tab of the reference sheet. */
export interface CheatsheetTab {
  id: string;
  label: string;
  /** The tab body; gets the verbs and nouns of the vocabulary for suggestions. */
  component: ComponentType<CheatsheetProps>;
}

/** What the reference sheet passes to every tab. */
export interface CheatsheetProps {
  verbs: string[];
  nouns: VocabEntry[];
  /** Verb entries with their notes (Russian conjugation hints). */
  verbEntries: VocabEntry[];
  /** Verb asked for in the URL (?v=), for the conjugator. */
  verb: string;
}

/** Everything the app needs to teach a language. */
export interface LanguagePack {
  code: LangCode;
  /** Italian name: "Tedesco". */
  name: string;
  /**
   * Set when a language is taught as separate courses for its varieties. Courses sharing `name` are
   * grouped in the selector; the label completes the name: "dei Sette Comuni".
   */
  variety?: { label: string; description: string };
  /** Name in the language: "Deutsch". */
  endonym: string;
  /** Short motto under the brand. */
  tagline: string;
  /** Letter on the brand seal: Ä, Ñ, Ç, Я. */
  mark: string;
  /** BCP-47 tag for lang attributes and the browser voice: "de-DE". */
  speechLang: string;
  /** False when no synthetic voice exists (Cimbrian). */
  hasVoice: boolean;
  /** What to say where audio is missing. */
  noVoiceNote?: string;
  levels: Level[];
  script: "latin" | "cyrillic";
  /** Characters offered by the on-screen keys under text fields. */
  keys: string[];
  /** Full on-screen keyboard rows, for a script the user's keyboard lacks (Cyrillic). */
  keyboard?: string[][];

  /** Headword as shown: nouns with article ("der Tisch", "l'arbre"). */
  label: (entry: VocabEntry) => string;
  /** Plural as shown ("die Tische", "los libros"), or null when the noun has none. */
  pluralLabel: (entry: VocabEntry) => string | null;
  /** Italian name of a gender as a badge. */
  genderName: (gender: Gender) => string;

  /** Inflected forms of an entry (the lemma excluded), for search and the coverage check. */
  formsOf: (entry: VocabEntry, ctx: MorphContext) => string[];
  /** Build the context formsOf needs from the whole vocabulary (known verbs…). */
  morphContext: (vocab: VocabEntry[]) => MorphContext;
  /** Candidate bases of an inflected word not in the form index (folded input). */
  stripEnding: (folded: string) => string[];
  /** A token made of other dictionary words (siebenundvierzig, dímelo): its parts, else null. */
  splitToken?: (word: string, ctx: MorphContext) => string[] | null;
  /** Extra tokens the coverage check accepts alone (separable prefixes: fern, teil). */
  freeParts?: (vocab: VocabEntry[]) => string[];

  /** Text cleaned for the voice. */
  speechText?: (text: string) => string;

  /** Extra sections of a word's details (declension, verb forms). */
  VocabExtras?: ComponentType<{ entry: VocabEntry }>;
  /** Line under a noun headword in the details. */
  nounNote?: (entry: VocabEntry) => ReactNode;

  gender?: GenderTrainer;
  pronunciation: Pronunciation;
  cheatsheet: CheatsheetTab[];
  /** Families of forms the drill page generates questions for. */
  drills: DrillGroup[];
  /** Study tips of the path page, one sentence each. */
  studyTips: string[];
  /** What the situations are about, for the study path: "dialoghi di vita reale a Monaco (…)". */
  scenesBlurb: string;
  /** What the reference sheet offers, for the study path. */
  cheatsheetBlurb: string;
  /** Search examples for the vocabulary page: «ging» o «Häuser». */
  searchExamples: string;
  /** Texts outside the level files that the coverage check reads (rules, tables). */
  extraTexts?: () => Array<{ text: string; kind: "de" | "mixed"; where: string }>;
}

/** Whatever a pack precomputes from the vocabulary for its inflection engine. */
export type MorphContext = Record<string, unknown>;

#!/usr/bin/env node
// Content pipeline: reads the hand-written sources in content/<lang>/ and writes one JSON file per
// language and CEFR level to public/content/<lang>/, which the app loads on demand.
//
//   node scripts/build-content.mjs          build
//   node scripts/build-content.mjs --check  validate only, exit 1 on errors
//
// Sources
//   Languages: every folder of content/ except "shared" (de, es, fr, ru, cim). Levels: the files present.
//
//   content/<lang>/vocab/<level>.txt    one word per line, fields separated by " | ":
//       pos | word | grammar | plural | meanings (;) | english | examples (||, each "de = it")
//     pos:      n v adj adv prep konj pron num phr art (articolo) np (nome proprio: città, luoghi) x
//     grammar:  nouns  m / f / n / pl, mf (both genders: el/la turista), "+n" for the German
//                      n-Deklination (m+n), "+adj" for adjectival nouns; then an optional note
//                      ("m f. camarera": the feminine form)
//               verbs  government: "+ Dat", "auf + Akk", "sich", "sich + Dat"
//               adj    irregular comparison: "besser, am besten"
//               prep   case: "+ Dat", "+ Akk", "+ Dat/Akk", "+ Gen"
//     plural:   nouns only, "-" when there is none
//   Lines starting with "## " set the topic of the lines below; "#" lines are comments.
//
//   content/<lang>/grammar/<level>.mjs  default export: array of grammar points
//       { structure, title, text, compare?, examples: [[de, it], …], exercises: [{ p, a, c?, h?, e }], tags? }

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ALL_LEVELS = ["A1", "A2", "B1", "B2", "C1"];
/** Language being built, and the prefix of its ids (none for German, whose ids predate the other languages). */
let LANG = "de";
let PREFIX = "";
const POS = { n: "noun", v: "verb", adj: "adj", adv: "adv", prep: "prep", konj: "conj", pron: "pron", num: "num", phr: "phrase", art: "article", np: "name", x: "other" };
const checkOnly = process.argv.includes("--check");

const errors = [];
const warnings = [];

/** Parse "de = it" into an example, recording an error when the separator is missing. */
function parseExample(text, where) {
  const i = text.indexOf(" = ");
  if (i < 0) {
    errors.push(`${where}: example without " = ": ${text}`);
    return null;
  }
  return { de: text.slice(0, i).trim(), it: text.slice(i + 3).trim() };
}

/** Parse one vocabulary file into entries. */
function parseVocab(level) {
  const file = path.join(ROOT, "content", LANG, "vocab", `${level.toLowerCase()}.txt`);
  if (!fs.existsSync(file)) return [];
  const lines = fs.readFileSync(file, "utf8").split("\n");
  const entries = [];
  let topic = "Generale";
  lines.forEach((raw, index) => {
    const line = raw.trim();
    const where = `${path.relative(ROOT, file)}:${index + 1}`;
    if (!line) return;
    if (line.startsWith("## ")) {
      topic = line.slice(3).trim();
      return;
    }
    if (line.startsWith("#")) return;
    // "||" separates examples inside the last field: protect it before splitting on "|".
    const cols = line.replace(/\|\|/g, "\u0000").split("|").map((c) => c.trim().replace(/\u0000/g, "||"));
    const [posCode, word, grammar = "", plural = "", meanings = "", en = "", examples = ""] = cols;
    const pos = POS[posCode];
    if (!pos) errors.push(`${where}: unknown part of speech "${posCode}"`);
    if (!word) errors.push(`${where}: missing word`);
    if (!meanings) errors.push(`${where}: missing meaning for ${word}`);
    const entry = {
      id: `${PREFIX}v:${level}:${pos}:${word}`,
      word,
      level,
      pos,
      topic,
      meanings_it: meanings.split(";").map((m) => m.trim()).filter(Boolean),
      examples: examples
        .split("||")
        .map((e) => e.trim())
        .filter(Boolean)
        .map((e) => parseExample(e, where))
        .filter(Boolean),
    };
    if (en) entry.en = en;
    if (pos === "noun") {
      // After the gender, a note may follow: «m f. camarera» (the feminine), «f el agua».
      const [genderCode, ...noteWords] = grammar.split(/\s+/);
      if (noteWords.length) entry.note = noteWords.join(" ");
      const match = /^(m|f|n|pl|mf)(\+n|\+adj)?$/.exec(genderCode);
      if (!match) errors.push(`${where}: noun ${word} needs a gender (m, f, n, pl), got "${grammar}"`);
      else {
        entry.gender = match[1];
        if (match[2]) entry.declension = match[2].slice(1);
      }
      if (!plural) errors.push(`${where}: noun ${word} needs a plural or "-"`);
      entry.plural = plural === "-" ? "" : plural;
      // German nouns are written with a capital letter.
      if (LANG === "de" && !/^([A-ZÄÖÜ]|[a-z]-[A-ZÄÖÜ])/.test(word)) errors.push(`${where}: noun ${word} must be capitalised`);
    } else {
      if (grammar) entry.note = grammar;
      if (plural) errors.push(`${where}: only nouns take a plural (${word})`);
    }
    if (entry.examples.length === 0) warnings.push(`${where}: ${word} has no example`);
    entries.push(entry);
  });
  return entries;
}

/** Validate one exercise and convert it to the app's shape. */
function toExercise(ex, where) {
  if (!ex.p || !Array.isArray(ex.a) || ex.a.length === 0 || !ex.e) errors.push(`${where} incomplete`);
  if (ex.c && !ex.c.includes(ex.a[0])) errors.push(`${where}: choices miss the answer "${ex.a[0]}"`);
  const exercise = { prompt: ex.p, answers: ex.a, explain: ex.e };
  if (ex.c) exercise.choices = ex.c;
  if (ex.h) exercise.hint = ex.h;
  if (ex.w) {
    for (const k of Object.keys(ex.w)) {
      if (!ex.c || !ex.c.includes(k)) errors.push(`${where}: explanation for "${k}", which is not a choice`);
    }
    exercise.why = ex.w;
  }
  return exercise;
}

/** Trim the indentation of a template-literal block. */
const block = (text) => (text ?? "").trim().replace(/\n[ \t]+/g, "\n");

/** Load and validate one level's situations (dialogues). */
async function parseScenes(level) {
  const file = path.join(ROOT, "content", LANG, "scenes", `${level.toLowerCase()}.mjs`);
  if (!fs.existsSync(file)) return [];
  const { default: scenes } = await import(pathToFileURL(file).href + `?t=${Date.now()}`);
  return scenes.map((sc, i) => {
    const where = `${path.relative(ROOT, file)} #${i + 1} (${sc.title ?? "?"})`;
    for (const field of ["title", "place", "intro"]) {
      if (typeof sc[field] !== "string" || !sc[field].trim()) errors.push(`${where}: missing ${field}`);
    }
    if (!Array.isArray(sc.dialogue) || sc.dialogue.length < 4) errors.push(`${where}: dialogue too short`);
    if (!(sc.dialogue ?? []).some((l) => l.you)) errors.push(`${where}: no line for the learner (you: true)`);
    for (const [j, l] of (sc.dialogue ?? []).entries()) {
      if (!l.s || !l.de || !l.it) errors.push(`${where}: dialogue line ${j + 1} incomplete`);
    }
    if (!Array.isArray(sc.exercises) || sc.exercises.length < 3) errors.push(`${where}: needs at least three exercises`);
    return {
      id: `${PREFIX}s:${level}:${String(i + 1).padStart(2, "0")}`,
      level,
      title_it: sc.title,
      place: sc.place,
      register: sc.register ?? "",
      intro_it: block(sc.intro),
      goals: sc.goals ?? [],
      culture_it: block(sc.culture),
      dialogue: (sc.dialogue ?? []).map((l) => ({ speaker: l.s, de: l.de, it: l.it, ...(l.you ? { you: true } : {}), ...(l.note ? { note: l.note } : {}) })),
      phrases: (sc.phrases ?? []).map((p) => ({ de: p.de, it: p.it, ...(p.note ? { note: p.note } : {}) })),
      pitfalls: sc.pitfalls ?? [],
      exercises: (sc.exercises ?? []).map((ex, j) => toExercise(ex, `${where}: exercise ${j + 1}`)),
      words: sc.words ?? [],
    };
  });
}

/** Load and validate one level's grammar points. */
async function parseGrammar(level) {
  const file = path.join(ROOT, "content", LANG, "grammar", `${level.toLowerCase()}.mjs`);
  if (!fs.existsSync(file)) return [];
  const { default: points } = await import(pathToFileURL(file).href + `?t=${Date.now()}`);
  return points.map((point, i) => {
    const where = `${path.relative(ROOT, file)} #${i + 1} (${point.title ?? "?"})`;
    for (const field of ["structure", "title", "text"]) {
      if (typeof point[field] !== "string" || !point[field].trim()) errors.push(`${where}: missing ${field}`);
    }
    if (!Array.isArray(point.examples) || point.examples.length < 2) errors.push(`${where}: needs at least two examples`);
    if (!Array.isArray(point.exercises) || point.exercises.length < 2) errors.push(`${where}: needs at least two exercises`);
    const exercises = (point.exercises ?? []).map((ex, j) => {
      return toExercise(ex, `${where}: exercise ${j + 1}`);
    });
    const out = {
      id: `${PREFIX}g:${level}:${String(i + 1).padStart(2, "0")}`,
      level,
      structure: point.structure,
      title_it: point.title,
      explanation_it: point.text.trim().replace(/\n[ \t]+/g, "\n"),
      examples: (point.examples ?? []).map(([de, it, en]) => (en ? { de, it, en } : { de, it })),
      exercises,
    };
    if (point.compare) out.compare = point.compare.trim().replace(/\n[ \t]+/g, "\n");
    if (point.tags) out.tags = point.tags;
    return out;
  });
}

const languages = fs
  .readdirSync(path.join(ROOT, "content"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== "shared")
  .map((d) => d.name)
  .sort();
const meta = { generatedAt: new Date().toISOString(), languages: {} };
let failed = false;

for (const lang of languages) {
  LANG = lang;
  PREFIX = lang === "de" ? "" : `${lang}:`;
  errors.length = 0;
  warnings.length = 0;
  const levels = ALL_LEVELS.filter((l) =>
    ["vocab/" + l.toLowerCase() + ".txt", "grammar/" + l.toLowerCase() + ".mjs", "scenes/" + l.toLowerCase() + ".mjs"].some((f) => fs.existsSync(path.join(ROOT, "content", lang, f))),
  );
  const out = {};
  for (const level of levels) {
    const vocab = parseVocab(level);
    // Ids must be unique within a level: a duplicate line would collide in the app's lists.
    const ids = new Set();
    for (const entry of vocab) {
      if (ids.has(entry.id)) errors.push(`duplicate id ${entry.id}`);
      ids.add(entry.id);
    }
    out[level] = { vocab, grammar: await parseGrammar(level), scenes: await parseScenes(level) };
  }
  for (const w of warnings) console.warn(`warning [${lang}]: ${w}`);
  for (const e of errors) console.error(`error [${lang}]: ${e}`);
  console.log(`${lang} · ` + levels.map((l) => `${l}: ${out[l].vocab.length} parole, ${out[l].grammar.length} punti, ${out[l].scenes.length} situazioni`).join(" · "));
  if (errors.length > 0) {
    console.error(`${lang}: ${errors.length} error(s)`);
    failed = true;
    continue;
  }
  meta.languages[lang] = Object.fromEntries(levels.map((l) => [l, { vocab: out[l].vocab.length, grammar: out[l].grammar.length, scenes: out[l].scenes.length }]));
  if (!checkOnly) {
    const dir = path.join(ROOT, "public", "content", lang);
    fs.mkdirSync(dir, { recursive: true });
    for (const level of levels) fs.writeFileSync(path.join(dir, `${level.toLowerCase()}.json`), JSON.stringify(out[level]));
  }
}

if (failed) process.exit(1);
if (!checkOnly) {
  // Files of the single-language version, replaced by public/content/<lang>/.
  for (const old of ["a1", "a2", "b1", "b2"]) fs.rmSync(path.join(ROOT, "public", "content", `${old}.json`), { force: true });
  fs.writeFileSync(path.join(ROOT, "public", "content", "meta.json"), JSON.stringify(meta));
}

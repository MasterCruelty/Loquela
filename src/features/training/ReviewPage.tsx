import { useMemo, useState } from "react";
import { ArrowRight, Repeat } from "lucide-react";
import { SpeakButton, WordLabel } from "@/components/lang/bits";
import { ExerciseItem } from "@/components/lang/Exercises";
import { PageHeader } from "@/components/page/PageHeader";
import { TypedAnswer } from "@/components/practice/TypedAnswer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLang } from "@/languages/useLang";
import type { LanguagePack } from "@/languages/types";
import { EVERY_LEVEL, useLevelData } from "@/lib/levels";
import { shuffle } from "@/lib/flashcards";
import { dueKeys, exerciseKey, keyLang, useReview, wordKey } from "@/store/review";
import type { Exercise, Level, LevelData, VocabEntry } from "@/types/content";
import { EMPTY, Model, Options, SessionFrame, useCurrentLevel, useScore, wholeCurriculum } from "./shared";

/** Cards asked at most in one session: a long pause must not pile up into an endless one. */
const SESSION_LIMIT = 40;

/** What a card key stands for. */
type Item = { key: string } & ({ kind: "word"; entry: VocabEntry; present?: boolean } | { kind: "exercise"; exercise: Exercise; unit: string });

/** Index words and exercises by card key. Keys of content that no longer exists are simply not found. */
function buildItems(data: LevelData): Map<string, Item> {
  const items = new Map<string, Item>();
  for (const entry of data.vocab) items.set(wordKey(entry.id), { key: wordKey(entry.id), kind: "word", entry });
  for (const unit of [...data.grammar, ...data.scenes]) {
    for (const exercise of unit.exercises) {
      const key = exerciseKey(unit.id, exercise.prompt);
      items.set(key, { key, kind: "exercise", exercise, unit: unit.title_it });
    }
  }
  return items;
}

/** Spellings accepted for a word: with its article or without, each variant of «ein/eine», no stress marks. */
export function wordAnswers(entry: VocabEntry, pack: LanguagePack): string[] {
  const label = pack.label(entry);
  const all = [label, entry.word, ...entry.word.split(/\s*\/\s*/)];
  return [...new Set([...all, ...all.map((w) => w.replace(/\u0301/g, ""))])].filter(Boolean);
}

/** Daily review: cards due by spaced repetition, then new words of the level being studied. */
export function ReviewPage() {
  const pack = useLang();
  const { data, isLoading } = useLevelData(EVERY_LEVEL, wholeCurriculum, EMPTY);
  const items = useMemo(() => buildItems(data), [data]);
  const { cards, newWords, setNewWords } = useReview();
  const current = useCurrentLevel(data);
  const [picked, setPicked] = useState<Level | null>(null);
  const [queue, setQueue] = useState<Item[] | null>(null);
  const level = picked ?? current;

  const due = dueKeys(cards, pack.code, Date.now()).filter((k) => items.has(k));
  const dueWords = due.filter((k) => k.startsWith("w:")).length;
  const fresh = data.vocab.filter((v) => v.level === level && !cards[wordKey(v.id)]);
  const mine = Object.keys(cards).filter((k) => keyLang(k) === pack.code);
  const boxes = [
    { label: "da poco", n: mine.filter((k) => cards[k].box <= 2).length },
    { label: "in consolidamento", n: mine.filter((k) => cards[k].box === 3 || cards[k].box === 4).length },
    { label: "acquisite", n: mine.filter((k) => cards[k].box >= 5).length },
  ];

  function start() {
    const old = shuffle(due.slice(0, SESSION_LIMIT), Math.random).flatMap((k) => items.get(k) ?? []);
    const learn = fresh.slice(0, newWords).map((entry): Item => ({ key: wordKey(entry.id), kind: "word", entry, present: true }));
    setQueue([...old, ...learn]);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Allenamento"
        icon={<Repeat className="h-5 w-5" />}
        title="Ripasso"
        subtitle="Ogni parola torna dopo 1, 3, 7, 16, 35 e 90 giorni, finché resta. Se sbagli, ricomincia da domani. Gli esercizi sbagliati nelle lezioni entrano qui da soli."
      />
      {queue ? (
        <Session initial={queue} onExit={() => setQueue(null)} />
      ) : (
        <>
          <Card>
            <CardContent className="space-y-5 p-5">
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { n: dueWords, label: "parole da ripassare" },
                  { n: due.length - dueWords, label: "esercizi da rifare" },
                  { n: Math.min(newWords, fresh.length), label: `parole nuove (${level})` },
                ].map((x) => (
                  <div key={x.label} className="rounded-md border p-3">
                    <div className="font-display text-3xl font-semibold tabular-nums">{isLoading ? "…" : x.n}</div>
                    <div className="text-xs text-muted-foreground">{x.label}</div>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {pack.levels.length > 1 ? <Options label="Parole nuove dal livello" value={level} options={pack.levels.map((l) => ({ id: l, label: l }))} onChange={setPicked} /> : null}
                <Options label="Quante parole nuove" value={newWords} options={[0, 5, 10, 15, 20].map((n) => ({ id: n, label: n }))} onChange={setNewWords} />
              </div>
              <Button onClick={start} disabled={isLoading || due.length + Math.min(newWords, fresh.length) === 0}>
                Inizia <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
              {!isLoading && due.length === 0 && fresh.length === 0 ? <p className="text-sm text-muted-foreground">Per oggi hai finito, e hai già visto tutte le parole del livello {level}.</p> : null}
              {due.length > SESSION_LIMIT ? <p className="text-sm text-muted-foreground">La sessione ne chiede {SESSION_LIMIT} alla volta, partendo dalle più vecchie: ripeti quando vuoi.</p> : null}
            </CardContent>
          </Card>
          {mine.length > 0 ? (
            <p className="text-sm text-muted-foreground">
              In ripasso {mine.length} schede: {boxes.map((b) => `${b.n} ${b.label}`).join(", ")}.
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}

/** The cards of a session one by one; a wrong one comes back before the end. */
function Session({ initial, onExit }: { initial: Item[]; onExit: () => void }) {
  const [queue, setQueue] = useState(initial);
  const [step, setStep] = useState(1);
  const [graded, setGraded] = useState<ReadonlySet<string>>(new Set());
  const answer = useReview((s) => s.answer);
  const score = useScore();
  const item = queue[0];
  const total = step - 1 + queue.length;

  /** Record the first answer of the session, which decides the interval, and go on. */
  function next(isRight: boolean) {
    if (!graded.has(item.key)) {
      answer(item.key, isRight);
      setGraded((s) => new Set(s).add(item.key));
      score.count(isRight);
    }
    setQueue(([, ...rest]) => (isRight ? rest : [...rest, item]));
    setStep((n) => n + 1);
  }

  if (!item) {
    return (
      <Card>
        <CardContent className="space-y-4 p-6 text-center">
          <div className="kicker">Ripasso finito</div>
          <div className="font-display text-4xl font-semibold tabular-nums">
            {score.right} / {score.asked}
          </div>
          <p className="text-sm text-muted-foreground">giuste al primo colpo. Quelle sbagliate tornano domani.</p>
          <Button onClick={onExit}>Fine</Button>
        </CardContent>
      </Card>
    );
  }
  return (
    <SessionFrame position={step} total={total} right={score.right} asked={score.asked} onExit={onExit}>
      {item.kind === "word" && item.present ? (
        <NewWord
          key={step}
          entry={item.entry}
          onNext={() => {
            setQueue(([, ...rest]) => {
              // Ask it back after a few other cards, while it still takes an effort.
              const at = Math.min(4, rest.length);
              return [...rest.slice(0, at), { ...item, present: false }, ...rest.slice(at)];
            });
            setStep((n) => n + 1);
          }}
        />
      ) : item.kind === "word" ? (
        <WordQuestion key={step} entry={item.entry} onNext={next} />
      ) : (
        <ExerciseQuestion key={step} exercise={item.exercise} unit={item.unit} onNext={next} />
      )}
    </SessionFrame>
  );
}

/** First meeting with a word: read it, hear it, see it in a sentence. */
function NewWord({ entry, onNext }: { entry: VocabEntry; onNext: () => void }) {
  const pack = useLang();
  return (
    <div className="space-y-4">
      <div className="kicker">Parola nuova</div>
      <div className="flex items-center gap-2 text-3xl font-semibold">
        <WordLabel entry={entry} />
        <SpeakButton text={pack.label(entry)} />
      </div>
      <p className="text-lg">{entry.meanings_it.join("; ")}</p>
      {entry.note ? (
        <p className="text-sm text-muted-foreground" lang={pack.code}>
          {entry.note}
        </p>
      ) : null}
      {entry.examples.slice(0, 2).map((e) => (
        <Model key={e.de} text={e.de} it={e.it} />
      ))}
      <Button autoFocus onClick={onNext}>
        Ho capito <ArrowRight className="ml-1.5 h-4 w-4" />
      </Button>
    </div>
  );
}

/** Recall a word from its Italian meaning, by typing it. */
function WordQuestion({ entry, onNext }: { entry: VocabEntry; onNext: (isRight: boolean) => void }) {
  const pack = useLang();
  const example = entry.examples[0];
  return (
    <div className="space-y-4">
      <div>
        <div className="kicker">Come si dice in {pack.name.toLowerCase()}?</div>
        <p className="text-2xl font-semibold">{entry.meanings_it.join("; ")}</p>
        {example ? <p className="text-sm text-muted-foreground">Per esempio: «{example.it}»</p> : null}
      </div>
      <TypedAnswer
        answers={wordAnswers(entry, pack)}
        onNext={onNext}
        canOverride
        label={entry.pos === "noun" ? "Il nome, meglio con l'articolo" : "La parola"}
        feedback={() => (
          <div className="space-y-2">
            <Model text={pack.label(entry)} it={entry.meanings_it.join("; ")} />
            {example ? <Model text={example.de} it={example.it} /> : null}
          </div>
        )}
      />
    </div>
  );
}

/** An exercise got wrong in its lesson; the first answer counts, retries are for learning. */
function ExerciseQuestion({ exercise, unit, onNext }: { exercise: Exercise; unit: string; onNext: (isRight: boolean) => void }) {
  const [first, setFirst] = useState<boolean>();
  const [isOver, setIsOver] = useState(false);
  return (
    <div className="space-y-3">
      <div className="kicker">{unit}</div>
      <ol className="rounded-md border">
        <ExerciseItem
          exercise={exercise}
          index={0}
          onCheck={(ok) => {
            setFirst((f) => f ?? ok);
            if (ok) setIsOver(true);
          }}
          onReveal={() => setIsOver(true)}
        />
      </ol>
      {isOver ? (
        <Button autoFocus onClick={() => onNext(!!first)}>
          Continua <ArrowRight className="ml-1.5 h-4 w-4" />
        </Button>
      ) : null}
    </div>
  );
}

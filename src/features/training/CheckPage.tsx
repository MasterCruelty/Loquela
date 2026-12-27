import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ClipboardCheck, XCircle } from "lucide-react";
import { CharKeys } from "@/components/lang/CharKeys";
import { PageHeader } from "@/components/page/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLang } from "@/languages/useLang";
import { checkAnswer } from "@/lib/answers";
import { shuffle } from "@/lib/flashcards";
import { EVERY_LEVEL, contentRoute, useLevelData } from "@/lib/levels";
import { useWordForms } from "@/lib/wordForms";
import { useProgress } from "@/store/progress";
import { exerciseKey, PASS, useReview } from "@/store/review";
import type { Exercise, GrammarPoint, Level, LevelData, Scene } from "@/types/content";
import { EMPTY, Options, SessionFrame, useCurrentLevel, wholeCurriculum } from "./shared";

const LENGTH = 20;

/** One question of a check, with the unit it comes from. */
export interface Question {
  exercise: Exercise;
  unit: GrammarPoint | Scene;
}

/** Draw a check: one exercise from as many different units as possible, then second ones. */
export function drawCheck(data: LevelData, level: Level, random: () => number): Question[] {
  const units = shuffle([...data.grammar, ...data.scenes].filter((u) => u.level === level), random);
  const decks = units.map((unit) => shuffle(unit.exercises, random).map((exercise) => ({ exercise, unit })));
  const out: Question[] = [];
  for (let round = 0; out.length < LENGTH && decks.some((d) => d[round]); round++) out.push(...decks.flatMap((d) => d[round] ?? []));
  return shuffle(out.slice(0, LENGTH), random);
}

/** Test of a level: twenty questions from all its lessons, no help, result at the end. Also a way to place oneself. */
export function CheckPage() {
  const pack = useLang();
  const { data, isLoading } = useLevelData(EVERY_LEVEL, wholeCurriculum, EMPTY);
  const current = useCurrentLevel(data);
  const [picked, setPicked] = useState<Level | null>(null);
  const level = picked ?? current;
  const checks = useReview((s) => s.checks);
  const [run, setRun] = useState<{ level: Level; questions: Question[] } | null>(null);
  const last = checks[`${pack.code}:${level}`];

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Allenamento"
        icon={<ClipboardCheck className="h-5 w-5" />}
        title="Verifica di livello"
        subtitle="Venti domande mescolate da tutte le lezioni di un livello, senza aiuti. Con l'80% puoi passare al successivo."
      />
      {run ? (
        <Run level={run.level} questions={run.questions} data={data} onExit={() => setRun(null)} />
      ) : (
        <Card>
          <CardContent className="space-y-5 p-5">
            {pack.levels.length > 1 ? <Options label="Livello" value={level} options={pack.levels.map((l) => ({ id: l, label: l }))} onChange={setPicked} /> : null}
            {last ? (
              <p className="text-sm">
                Ultima verifica {level}: <strong className="tabular-nums">{last.right}/{last.total}</strong> il {new Date(last.at).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}
                {last.right / last.total >= PASS ? ", superata." : "."}
              </p>
            ) : null}
            <p className="text-sm text-muted-foreground">
              Non sai da dove partire? Fai la verifica del livello più basso e sali finché la superi: il primo che non superi è quello da studiare. La verifica misura grammatica e frasi di questo corso: non è un esame CEFR e non valuta ascolto e parlato.
            </p>
            <Button onClick={() => setRun({ level, questions: drawCheck(data, level, Math.random) })} disabled={isLoading}>
              Inizia la verifica {level} <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/** The questions, then the result with what to study again. */
function Run({ level, questions, data, onExit }: { level: Level; questions: Question[]; data: LevelData; onExit: () => void }) {
  const pack = useLang();
  const forms = useWordForms();
  const [answers, setAnswers] = useState<Array<{ given: string; isRight: boolean }>>([]);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const saveCheck = useReview((s) => s.saveCheck);
  const add = useReview((s) => s.add);
  const { done, complete } = useProgress();
  const question = questions[answers.length];

  function submit(given: string) {
    const { exercise, unit } = question;
    const isRight = checkAnswer(given, exercise.answers, exercise.choices ? undefined : forms).kind !== "wrong";
    if (!isRight) add(exerciseKey(unit.id, exercise.prompt));
    const all = [...answers, { given, isRight }];
    if (all.length === questions.length) saveCheck(pack.code, level, all.filter((a) => a.isRight).length, all.length);
    setAnswers(all);
    setValue("");
    inputRef.current?.focus();
  }

  if (question) {
    const { exercise } = question;
    return (
      <SessionFrame position={answers.length + 1} total={questions.length} right={0} asked={0} onExit={onExit}>
        <p className="text-lg font-medium">{exercise.prompt}</p>
        {exercise.choices ? (
          <div className="flex flex-wrap gap-2">
            {exercise.choices.map((c) => (
              <Button key={c} variant="outline" onClick={() => submit(c)}>
                {c}
              </Button>
            ))}
          </div>
        ) : (
          <form
            className="space-y-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              submit(value);
            }}
          >
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input ref={inputRef} autoFocus value={value} onChange={(e) => setValue(e.target.value)} placeholder="La tua risposta…" aria-label="La tua risposta" autoComplete="off" autoCapitalize="off" spellCheck={false} lang={pack.code} />
              <Button type="submit" className="h-10">
                {value.trim() ? "Avanti" : "Non lo so"}
              </Button>
            </div>
            <CharKeys inputRef={inputRef} value={value} onChange={setValue} />
          </form>
        )}
      </SessionFrame>
    );
  }

  const right = answers.filter((a) => a.isRight).length;
  const passed = right / answers.length >= PASS;
  const wrong = questions.map((q, i) => ({ ...q, ...answers[i] })).filter((q) => !q.isRight);
  const open = [...data.grammar, ...data.scenes].filter((u) => u.level === level && !done[u.id]);
  return (
    <Card>
      <CardContent className="space-y-5 p-6">
        <div className="space-y-2 text-center">
          <div className="kicker">Verifica {level}</div>
          <div className="font-display text-4xl font-semibold tabular-nums">
            {right} / {answers.length}
          </div>
          <p className="flex items-center justify-center gap-1.5 text-sm">
            {passed ? <CheckCircle2 className="h-4 w-4 text-success" /> : <XCircle className="h-4 w-4 text-destructive" />}
            {passed ? "Superata: puoi passare al livello successivo." : "Non ancora: rivedi gli argomenti qui sotto e riprova tra qualche giorno."}
          </p>
        </div>
        {wrong.length > 0 ? (
          <div className="space-y-2">
            <h2 className="kicker">Da rivedere (già aggiunti al ripasso)</h2>
            <ul className="divide-y rounded-md border text-sm">
              {wrong.map(({ exercise, unit, given }) => (
                <li key={unit.id + exercise.prompt} className="space-y-1 p-3">
                  <div>{exercise.prompt}</div>
                  <div>
                    {given.trim() ? <span className="mr-2 text-destructive line-through">{given}</span> : null}
                    <strong lang={pack.code}>{exercise.answers[0]}</strong>
                  </div>
                  <div className="text-muted-foreground">{exercise.explain}</div>
                  <Link className="font-medium text-primary hover:underline" to={contentRoute(pack.code, "structure" in unit ? "grammatica" : "situazioni", level, "structure" in unit ? unit.structure : unit.title_it)}>
                    {unit.title_it}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="flex flex-wrap justify-center gap-2">
          <Button onClick={onExit}>Fine</Button>
          {passed && open.length > 0 ? (
            <Button
              variant="outline"
              onClick={() => {
                for (const u of open) complete(u.id, { right: 0, total: u.exercises.length, manual: true });
                onExit();
              }}
            >
              Lo sapevo già: segna tutto il livello {level} come completato
            </Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

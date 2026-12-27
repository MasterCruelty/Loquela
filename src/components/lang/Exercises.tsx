import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Eye, Lightbulb, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/browser/className";
import { checkAnswer, type Verdict } from "@/lib/answers";
import type { Exercise } from "@/types/content";
import { useWordForms } from "@/lib/wordForms";
import { useIsDone, useProgress } from "@/store/progress";
import { exerciseKey, useReview } from "@/store/review";
import { ConfusedNote } from "@/components/practice/TypedAnswer";
import { SpeakButton } from "./bits";
import { CharKeys } from "./CharKeys";
import { useLang } from "@/languages/useLang";

/** Fill the gap of a prompt with the solution, for the play button after checking. */
function solved(prompt: string, answer: string): string {
  if (!prompt.includes("___")) return answer;
  const pieces = answer.split(/\s*(?:…|\.\.\.)\s*|\s+/).filter(Boolean);
  const gaps = (prompt.match(/___/g) ?? []).length;
  if (gaps > 1 && pieces.length === gaps) {
    let k = 0;
    return prompt.replace(/___/g, () => pieces[k++]).replace(/\s*\([^)]*\)\s*/g, " ").trim();
  }
  return prompt.replace("___", answer).replace(/___/g, "").replace(/\s*\([^)]*\)\s*/g, " ").trim();
}

/** One exercise: a text field or choice buttons, a hint, and feedback with the explanation. */
export function ExerciseItem({ exercise, index, onCheck, onReveal }: { exercise: Exercise; index: number; onCheck: (ok: boolean) => void; onReveal: () => void }) {
  const [value, setValue] = useState("");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { code } = useLang();
  const forms = useWordForms();

  function check(answer: string) {
    const result = checkAnswer(answer, exercise.answers, exercise.choices ? undefined : forms);
    setVerdict(result);
    onCheck(result.kind !== "wrong");
  }

  function reset() {
    setValue("");
    setVerdict(null);
    setRevealed(false);
    setShowHint(false);
  }

  const isOk = verdict && verdict.kind !== "wrong";
  const isDone = isOk || revealed;
  const solution = exercise.answers[0];

  return (
    <li className="space-y-2.5 p-4">
      <div className="flex items-start gap-2">
        <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold tabular-nums">
          {index + 1}
        </span>
        <p className="flex-1 text-[0.95rem] leading-snug">
          {exercise.prompt.split("___").map((part, i, all) => (
            <span key={i}>
              {part}
              {i < all.length - 1 ? (
                <span className="mx-0.5 inline-block min-w-12 border-b-2 border-dashed border-primary/60 align-baseline">&nbsp;</span>
              ) : null}
            </span>
          ))}
        </p>
      </div>

      <div className="pl-8">
        {exercise.choices ? (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Scegli la risposta">
            {exercise.choices.map((choice) => {
              const picked = value === choice && verdict;
              return (
                <Button
                  key={choice}
                  size="sm"
                  variant="outline"
                  disabled={!!isDone}
                  onClick={() => {
                    setValue(choice);
                    check(choice);
                  }}
                  className={cn(
                    picked && "disabled:opacity-100",
                    picked && verdict.kind !== "wrong" && "border-success bg-success/10 text-success",
                    picked && verdict.kind === "wrong" && "animate-shake border-destructive bg-destructive/10 text-destructive",
                    revealed && choice === solution && "border-success disabled:opacity-100",
                  )}
                >
                  {choice}
                </Button>
              );
            })}
          </div>
        ) : (
          <form
            className="flex flex-col gap-2 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              if (!isDone) check(value);
            }}
          >
            <Input
              ref={inputRef}
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                if (verdict?.kind === "wrong") setVerdict(null);
              }}
              disabled={!!isDone}
              placeholder="La tua risposta…"
              aria-label={`Risposta all'esercizio ${index + 1}`}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              lang={code}
              className={cn(verdict?.kind === "wrong" && "animate-shake border-destructive")}
            />
            <Button type="submit" size="sm" className="h-10" disabled={!!isDone || !value.trim()}>
              Controlla
            </Button>
          </form>
        )}
        {!exercise.choices && !isDone ? (
          <div className="mt-1.5">
            <CharKeys
              inputRef={inputRef}
              value={value}
              onChange={(v) => {
                setValue(v);
                if (verdict?.kind === "wrong") setVerdict(null);
              }}
            />
          </div>
        ) : null}

        <div className="mt-2 flex flex-wrap gap-1.5">
          {exercise.hint && !isDone ? (
            <Button size="sm" variant="ghost" className="h-8 text-xs" onClick={() => setShowHint((v) => !v)}>
              <Lightbulb className="mr-1 h-3.5 w-3.5" /> Suggerimento
            </Button>
          ) : null}
          {!isDone && verdict?.kind === "wrong" ? (
            <Button size="sm" variant="ghost" className="h-8 text-xs" onClick={() => {
                setRevealed(true);
                onReveal();
              }}>
              <Eye className="mr-1 h-3.5 w-3.5" /> Mostra la soluzione
            </Button>
          ) : null}
          {isDone ? (
            <Button size="sm" variant="ghost" className="h-8 text-xs" onClick={reset}>
              <RotateCcw className="mr-1 h-3.5 w-3.5" /> Riprova
            </Button>
          ) : null}
        </div>

        {showHint && exercise.hint && !isDone ? (
          <p className="mt-1 rounded-md bg-warning/10 px-3 py-2 text-sm text-warning">{exercise.hint}</p>
        ) : null}

        {verdict?.kind === "wrong" && !revealed ? (
          <p className="mt-2 flex items-center gap-1.5 text-sm text-destructive" role="status">
            <XCircle className="h-4 w-4" /> Non ancora. Riprova, usa il suggerimento o mostra la soluzione.
          </p>
        ) : null}

        {verdict?.kind === "wrong" && !revealed && verdict.confused ? (
          <div className="mt-1">
            <ConfusedNote typed={verdict.confused} expected={verdict.expected} />
          </div>
        ) : null}

        {verdict?.kind === "wrong" && !revealed && exercise.why?.[value] ? (
          <p className="mt-1 rounded-md bg-destructive/5 px-3 py-2 text-sm">
            <span className="font-medium text-destructive">Perché «{value}» non va: </span>
            {exercise.why[value]}
          </p>
        ) : null}

        {isDone ? (
          <div
            className={cn(
              "mt-2 space-y-1 rounded-md border px-3 py-2 text-sm",
              isOk ? "border-success/30 bg-success/5" : "border-border bg-muted/40",
            )}
            role="status"
          >
            <div className="flex flex-wrap items-center gap-1.5 font-medium">
              {isOk ? <CheckCircle2 className="h-4 w-4 text-success" /> : <Eye className="h-4 w-4" />}
              {verdict?.kind === "correct" ? "Giusto!" : null}
              {verdict?.kind === "case" ? <>Giusto, ma attenzione alle maiuscole: <span lang={code}>«{verdict.expected}»</span></> : null}
              {verdict?.kind === "spelling" ? <>Giusto! Si scrive <span lang={code}>«{verdict.expected}»</span></> : null}
              {revealed && !isOk ? <>Soluzione: <span lang={code}>«{solution}»</span></> : null}
              <SpeakButton text={solved(exercise.prompt, solution)} label="Ascolta la frase corretta" />
            </div>
            <p className="text-muted-foreground">{exercise.explain}</p>
          </div>
        ) : null}
      </div>
    </li>
  );
}

/** What happened to one exercise in this round. */
interface ItemState {
  /** Verdict of the first check: right at the first try. */
  first?: boolean;
  /** Answered correctly, possibly after retries. */
  solved?: boolean;
  /** The solution was shown. */
  revealed?: boolean;
}

/**
 * Exercises of a grammar point or situation, with a running score. With `unitId` the unit is saved
 * as completed when every exercise is answered correctly (retries allowed, without showing the
 * solution); a completed unit shows a check and can be redone for practice at any time. An exercise
 * answered wrong enters the spaced review and comes back the next day.
 */
export function Exercises({ exercises, unitId }: { exercises: Exercise[]; unitId?: string }) {
  const [round, setRound] = useState(0);
  const [items, setItems] = useState<Record<number, ItemState>>({});
  const completion = useIsDone(unitId);
  const complete = useProgress((s) => s.complete);
  const resetUnit = useProgress((s) => s.reset);
  const addToReview = useReview((s) => s.add);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setItems({});
    setRound(0);
  }, [exercises]);

  const values = Object.values(items);
  const checked = values.filter((v) => v.first !== undefined || v.revealed).length;
  const right = values.filter((v) => v.first).length;
  const solved = values.filter((v) => v.solved).length;
  const revealed = values.filter((v) => v.revealed && !v.solved).length;
  const allSolved = solved === exercises.length && exercises.length > 0;

  // Save the unit as completed the moment the last exercise is solved.
  useEffect(() => {
    if (unitId && allSolved) complete(unitId, { right, total: exercises.length });
  }, [allSolved, unitId, right, exercises.length, complete]);

  function update(i: number, change: (s: ItemState) => ItemState) {
    setItems((all) => ({ ...all, [i]: change(all[i] ?? {}) }));
  }

  function redo() {
    setItems({});
    setRound((r) => r + 1);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section ref={sectionRef} className="scroll-mt-4 space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="kicker">Esercizi</h2>
        {checked > 0 ? (
          <span className="text-xs tabular-nums text-muted-foreground" role="status">
            {right} giusti al primo tentativo · {solved} risolti su {exercises.length}
          </span>
        ) : null}
      </div>

      {unitId && completion ? (
        <div className="flex flex-wrap items-center gap-2 rounded-md border border-success/30 bg-success/5 px-3 py-2 text-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
          <span className="flex-1">
            <strong>Completato</strong> il {new Date(completion.at).toLocaleDateString("it-IT", { day: "numeric", month: "long" })}
            {completion.manual ? " (segnato a mano)" : ` · ${completion.right}/${completion.total} al primo tentativo`}
          </span>
          <Button size="sm" variant="outline" className="h-8 text-xs" onClick={redo}>
            <RotateCcw className="mr-1 h-3.5 w-3.5" /> Rifai gli esercizi
          </Button>
          <Button size="sm" variant="ghost" className="h-8 text-xs" onClick={() => resetUnit(unitId)}>
            Segna come da fare
          </Button>
        </div>
      ) : null}

      <ol className="divide-y rounded-md border">
        {exercises.map((exercise, i) => (
          <ExerciseItem
            key={`${round}:${exercise.prompt}:${i}`}
            exercise={exercise}
            index={i}
            onCheck={(ok) => {
              update(i, (s) => ({ ...s, first: s.first ?? ok, solved: s.solved || ok }));
              if (!ok && unitId) addToReview(exerciseKey(unitId, exercise.prompt));
            }}
            onReveal={() => update(i, (s) => ({ ...s, revealed: true }))}
          />
        ))}
      </ol>

      {allSolved ? (
        <p className="flex items-center gap-1.5 rounded-md bg-success/10 px-3 py-2 text-sm text-success" role="status">
          <CheckCircle2 className="h-4 w-4" />
          Tutti gli esercizi risolti ({right}/{exercises.length} al primo tentativo).{unitId ? " Argomento segnato come completato." : ""}
        </p>
      ) : null}
      {!allSolved && checked === exercises.length && revealed > 0 ? (
        <p className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground" role="status">
          Hai visto la soluzione di {revealed === 1 ? "un esercizio" : `${revealed} esercizi`}: premi «Riprova» su
          {revealed === 1 ? " quello" : " quelli"} e rispondi da solo per completare l'argomento.
        </p>
      ) : null}

      {unitId && !completion ? (
        <div className="flex justify-end">
          <Button
            size="sm"
            variant="ghost"
            className="h-8 text-xs text-muted-foreground"
            onClick={() => complete(unitId, { right, total: exercises.length, manual: true })}
          >
            <CheckCircle2 className="mr-1 h-3.5 w-3.5" /> Segna come completato
          </Button>
        </div>
      ) : null}
    </section>
  );
}

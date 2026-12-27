import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CharKeys } from "@/components/lang/CharKeys";
import { useLang } from "@/languages/useLang";
import { checkAnswer, type Verdict } from "@/lib/answers";
import { cn } from "@/lib/browser/className";
import { useWordForms } from "@/lib/wordForms";

/** Explain a mistake that is only an accent, but makes another word. */
export function ConfusedNote({ typed, expected }: { typed: string; expected: string }) {
  const { code } = useLang();
  return (
    <p className="rounded-md bg-destructive/5 px-3 py-2 text-sm">
      <strong lang={code}>«{typed}»</strong> esiste, ma è un'altra parola o un'altra forma: qui serve <strong lang={code}>«{expected}»</strong>. L'accento fa parte della parola.
    </p>
  );
}

/**
 * One typed answer, one attempt: check, see the solution, go on. Mount it with a new `key` for each
 * question. Enter checks and then continues, so a session needs no mouse.
 */
export function TypedAnswer({
  answers,
  onNext,
  feedback,
  label = "La tua risposta",
  canOverride,
}: {
  answers: string[];
  /** Called when the learner goes on. */
  onNext: (isRight: boolean) => void;
  /** Shown after checking: the solution in context, a comparison with what was typed. */
  feedback: (typed: string, isRight: boolean) => ReactNode;
  label?: string;
  /** Offer «avevo ragione» after a wrong answer, where a synonym or another order can be right too. */
  canOverride?: boolean;
}) {
  const { code } = useLang();
  const forms = useWordForms();
  const [value, setValue] = useState("");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const isRight = !!verdict && verdict.kind !== "wrong";

  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => {
    if (verdict) nextRef.current?.focus();
  }, [verdict]);

  return (
    <div className="space-y-3">
      <form
        className="space-y-1.5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!verdict) setVerdict(checkAnswer(value, answers, forms));
        }}
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            disabled={!!verdict}
            placeholder={`${label}…`}
            aria-label={label}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            lang={code}
            className={cn(verdict && (isRight ? "border-success disabled:opacity-100" : "border-destructive disabled:opacity-100"))}
          />
          <Button type="submit" className="h-10" disabled={!!verdict}>
            {value.trim() ? "Controlla" : "Non lo so"}
          </Button>
        </div>
        <CharKeys inputRef={inputRef} value={value} onChange={setValue} disabled={!!verdict} />
      </form>
      {verdict ? (
        <div className="space-y-3" role="status">
          <p className={cn("flex items-center gap-1.5 font-medium", isRight ? "text-success" : "text-destructive")}>
            {isRight ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            {verdict.kind === "correct" ? "Giusto!" : null}
            {verdict.kind === "case" ? `Giusto, ma attenzione alle maiuscole: «${verdict.expected}»` : null}
            {verdict.kind === "spelling" ? `Giusto! Si scrive «${verdict.expected}»` : null}
            {verdict.kind === "wrong" ? "Non è così." : null}
          </p>
          {verdict.kind === "wrong" && verdict.confused ? <ConfusedNote typed={verdict.confused} expected={verdict.expected} /> : null}
          {feedback(value, isRight)}
          <div className="flex flex-wrap gap-2">
            <Button ref={nextRef} onClick={() => onNext(isRight)}>
              Continua <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            {!isRight && canOverride && value.trim() ? (
              <Button variant="ghost" onClick={() => onNext(true)}>
                La mia risposta andava bene
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

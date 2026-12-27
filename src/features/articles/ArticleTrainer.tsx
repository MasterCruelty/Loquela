import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Flame, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EnglishHint, WordLabel, SpeakButton } from "@/components/lang/bits";
import { cn } from "@/lib/browser/className";
import { shuffle } from "@/lib/flashcards";
import { speak } from "@/lib/speech/tts";
import { useLang } from "@/languages/useLang";
import type { VocabEntry } from "@/types/content";

/** Questions per round. */
const ROUND_SIZE = 20;

/** Quiz: show a noun, pick its gender (der/die/das, el/la…), get the rule behind it. 20 nouns per round. */
export function ArticleTrainer({ nouns, onRestart }: { nouns: VocabEntry[]; onRestart: () => void }) {
  const pack = useLang();
  const trainer = pack.gender!;
  const CHOICES = trainer.genders.map((gender, i) => ({ gender, key: String(i + 1) }));
  const articleOf = trainer.label;
  const deck = useMemo(() => shuffle(nouns, Math.random).slice(0, ROUND_SIZE), [nouns]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<"m" | "f" | "n" | null>(null);
  const [right, setRight] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [mistakes, setMistakes] = useState<VocabEntry[]>([]);
  const noun = deck[index];
  const isFinished = index >= deck.length;

  function answer(gender: "m" | "f" | "n") {
    if (!noun || picked) return;
    setPicked(gender);
    const ok = gender === noun.gender;
    if (ok) {
      setRight((r) => r + 1);
      setStreak((s) => {
        setBest((b) => Math.max(b, s + 1));
        return s + 1;
      });
    } else {
      setStreak(0);
      setMistakes((m) => [...m, noun]);
    }
    speak(pack.label(noun));
  }

  function next() {
    setPicked(null);
    setIndex((i) => i + 1);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [role='dialog']")) return;
      const choice = CHOICES.find((c) => c.key === event.key);
      if (choice && !picked) answer(choice.gender);
      else if ((event.key === "Enter" || event.key === " ") && picked) {
        event.preventDefault();
        next();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (deck.length === 0) {
    return <div className="text-sm text-muted-foreground">Nessun nome nei livelli selezionati.</div>;
  }

  if (isFinished) {
    return (
      <Card>
        <CardContent className="space-y-4 p-6 text-center">
          <div className="kicker">Turno completato</div>
          <div className="font-display text-5xl font-semibold tabular-nums">
            {right} / {deck.length}
          </div>
          <p className="text-sm text-muted-foreground">Serie migliore: {best} di fila.</p>
          {mistakes.length > 0 ? (
            <div className="mx-auto max-w-md text-left">
              <div className="kicker mb-1.5">Da ripassare</div>
              <ul className="divide-y rounded-md border">
                {mistakes.map((m) => (
                  <li key={m.id} className="flex items-center gap-2 px-3 py-1.5 text-sm">
                    <WordLabel entry={m} className="font-medium" />
                    <span className="flex-1 truncate text-muted-foreground">{m.meanings_it[0]}</span>
                    <SpeakButton text={pack.label(m)} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <Button onClick={onRestart}>
            <RotateCcw className="mr-1.5 h-4 w-4" /> Nuovo turno
          </Button>
        </CardContent>
      </Card>
    );
  }

  const rule = trainer.ruleFor(noun.word);
  const isRight = picked === noun.gender;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between text-sm text-muted-foreground" role="status">
        <span className="tabular-nums">
          {index + 1} di {deck.length} · {right} giuste
        </span>
        {streak >= 3 ? (
          <span className="inline-flex items-center gap-1 font-medium text-primary">
            <Flame className="h-4 w-4" /> {streak} di fila
          </span>
        ) : null}
      </div>

      <Card>
        <CardContent className="space-y-6 p-8 text-center">
          <div className="space-y-1">
            <div className="text-5xl font-bold" lang={pack.code}>
              {picked ? <WordLabel entry={noun} /> : noun.word}
            </div>
            <div className="text-muted-foreground">
              {noun.meanings_it[0]}
              <EnglishHint en={noun.en} />
            </div>
          </div>
          <div className={cn("grid gap-3", CHOICES.length === 2 ? "grid-cols-2" : "grid-cols-3")}>
            {CHOICES.map(({ gender, key }) => (
              <Button
                key={gender}
                variant="outline"
                onClick={() => answer(gender)}
                disabled={!!picked}
                className={cn(
                  "h-16 text-2xl font-semibold disabled:opacity-100",
                  genderClass(gender),
                  picked && gender === noun.gender && "border-success bg-success/10",
                  picked === gender && gender !== noun.gender && "animate-shake border-destructive bg-destructive/10",
                  picked && gender !== noun.gender && picked !== gender && "opacity-40",
                )}
                aria-keyshortcuts={key}
              >
                {articleOf(gender)}
                <span className="ml-2 hidden text-xs font-normal text-muted-foreground sm:inline">{key}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {picked ? (
        <Card className={cn(isRight ? "border-success/40" : "border-destructive/40")}>
          <CardContent className="space-y-2 p-4">
            <div className="flex items-center gap-2 font-medium">
              {isRight ? <CheckCircle2 className="h-5 w-5 text-success" /> : <XCircle className="h-5 w-5 text-destructive" />}
              {isRight ? "Giusto!" : "No:"}
              <WordLabel entry={noun} />
              <span className="text-sm font-normal text-muted-foreground" lang={pack.code}>
                · Plurale: {pack.pluralLabel(noun) ?? "—"}
              </span>
              <SpeakButton text={pack.label(noun)} />
            </div>
            {rule ? (
              <p className="text-sm text-muted-foreground">
                {rule.gender === noun.gender ? (
                  <>
                    Regola «<span lang={pack.code}>{rule.label}</span>» → {articleOf(rule.gender)} ({rule.reliability}). {rule.it}
                  </>
                ) : (
                  <>
                    Attenzione: di solito «<span lang={pack.code}>{rule.label}</span>» vuole {articleOf(rule.gender)}, ma questa parola è un'eccezione da memorizzare.
                  </>
                )}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">Nessuna regola utile: questo genere va memorizzato.</p>
            )}
            <div className="flex justify-end">
              <Button onClick={next}>
                Avanti <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <p className="text-center text-xs text-muted-foreground">Tasti {CHOICES.map((c) => c.key).join(", ")} per rispondere; Invio per andare avanti.</p>
      )}
    </div>
  );
}

/** Same as the shared helper, local to keep the buttons coloured even before the answer. */
function genderClass(gender: "m" | "f" | "n"): string {
  return gender === "m" ? "g-m" : gender === "f" ? "g-f" : "g-n";
}

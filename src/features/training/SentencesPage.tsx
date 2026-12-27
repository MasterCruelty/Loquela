import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, TextCursorInput, Volume2, XCircle } from "lucide-react";
import { PageHeader } from "@/components/page/PageHeader";
import { TypedAnswer } from "@/components/practice/TypedAnswer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLang } from "@/languages/useLang";
import { checkAnswer } from "@/lib/answers";
import { cn } from "@/lib/browser/className";
import { shuffle } from "@/lib/flashcards";
import { EVERY_LEVEL, useLevelData } from "@/lib/levels";
import { cloze, diffWords, sentencePool, tokens, type Sentence } from "@/lib/sentences";
import { speak } from "@/lib/speech/tts";
import { useSettings } from "@/store/settings";
import type { Level } from "@/types/content";
import { EMPTY, Model, Options, SessionFrame, useCurrentLevel, useScore, wholeCurriculum } from "./shared";

type Mode = "cloze" | "order" | "dictation" | "translate";

const MODES: Record<Mode, { label: string; help: string }> = {
  cloze: { label: "Completa", help: "Scrivi la parola che manca, nella forma giusta." },
  order: { label: "Riordina", help: "Ricostruisci la frase: allena l'ordine delle parole." },
  dictation: { label: "Dettato", help: "Ascolta e scrivi quello che senti." },
  translate: { label: "Traduci", help: "Dall'italiano: è l'esercizio più difficile e quello che serve di più per parlare." },
};
const LENGTH = 10;

/** Compare what was typed with the model, word by word. */
function Diff({ typed, model }: { typed: string; model: string }) {
  const { code } = useLang();
  if (!typed.trim()) return null;
  return (
    <p className="text-sm" lang={code} aria-label="Confronto con la tua frase">
      {diffWords(typed, model).map((w, i) => (
        <span key={i} className={cn("mr-1 inline-block", w.kind === "missing" && "font-semibold text-success underline", w.kind === "extra" && "text-destructive line-through")}>
          {w.word}
        </span>
      ))}
    </p>
  );
}

/** Practice on whole sentences of the course: gaps, word order, dictation, translation. */
export function SentencesPage() {
  const pack = useLang();
  const audio = useSettings((s) => s.audio);
  const { data, isLoading } = useLevelData(EVERY_LEVEL, wholeCurriculum, EMPTY);
  const current = useCurrentLevel(data);
  const [picked, setPicked] = useState<Level | null>(null);
  const level = picked ?? current;
  const [mode, setMode] = useState<Mode>("cloze");
  const [deck, setDeck] = useState<Sentence[] | null>(null);
  const [index, setIndex] = useState(0);
  const score = useScore();
  const ctx = useMemo(() => pack.morphContext(data.vocab), [data, pack]);
  const modes = (Object.keys(MODES) as Mode[]).filter((m) => m !== "dictation" || (pack.hasVoice && audio));

  function start() {
    const at = { vocab: data.vocab.filter((v) => v.level === level), grammar: data.grammar.filter((g) => g.level === level), scenes: data.scenes.filter((s) => s.level === level) };
    const pool = shuffle(sentencePool(at), Math.random);
    setDeck((mode === "cloze" ? pool.filter((s) => s.entry && cloze(s, pack, ctx)) : pool).slice(0, LENGTH));
    setIndex(0);
    score.clear();
  }
  function next(isRight: boolean) {
    score.count(isRight);
    setIndex((i) => i + 1);
  }

  const sentence = deck?.[index];
  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Allenamento"
        icon={<TextCursorInput className="h-5 w-5" />}
        title="Frasi"
        subtitle="Le frasi degli esempi e dei dialoghi, da completare, riordinare, scrivere sotto dettatura o tradurre."
      />
      {sentence ? (
        <SessionFrame position={index + 1} total={deck.length} right={score.right} asked={score.asked} onExit={() => setDeck(null)}>
          {mode === "order" ? (
            <Order key={sentence.text} sentence={sentence} onNext={next} />
          ) : mode === "cloze" ? (
            <Cloze key={sentence.text} sentence={sentence} gap={cloze(sentence, pack, ctx)!} onNext={next} />
          ) : (
            <Write key={sentence.text} sentence={sentence} mode={mode} onNext={next} />
          )}
        </SessionFrame>
      ) : (
        <Card>
          <CardContent className="space-y-5 p-5">
            {deck ? (
              <p className="flex items-center gap-1.5 font-medium text-success" role="status">
                <CheckCircle2 className="h-4 w-4" /> Finito: {score.right} giuste su {score.asked}.
              </p>
            ) : null}
            {pack.levels.length > 1 ? <Options label="Livello" value={level} options={pack.levels.map((l) => ({ id: l, label: l }))} onChange={setPicked} /> : null}
            <Options label="Esercizio" value={mode} options={modes.map((m) => ({ id: m, label: MODES[m].label }))} onChange={setMode} />
            <p className="text-sm text-muted-foreground">{MODES[mode].help}</p>
            <Button onClick={start} disabled={isLoading}>
              {deck ? `Altre ${LENGTH} frasi` : "Inizia"} <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/** Write the missing word in the form the sentence asks for. */
function Cloze({ sentence, gap, onNext }: { sentence: Sentence; gap: { prompt: string; answer: string }; onNext: (isRight: boolean) => void }) {
  const pack = useLang();
  const entry = sentence.entry!;
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xl font-medium" lang={pack.code}>
          {gap.prompt}
        </p>
        <p className="text-sm text-muted-foreground">{sentence.it}</p>
        <p className="text-sm">Manca: {entry.meanings_it.slice(0, 2).join("; ")}</p>
      </div>
      <TypedAnswer answers={[gap.answer, gap.answer.replace(/\u0301/g, "")]} onNext={onNext} canOverride label="La parola che manca" feedback={() => <Model text={sentence.text} it={`${pack.label(entry)} = ${entry.meanings_it[0]}`} />} />
    </div>
  );
}

/** Write a whole sentence, from the voice or from Italian. */
function Write({ sentence, mode, onNext }: { sentence: Sentence; mode: Mode; onNext: (isRight: boolean) => void }) {
  const isDictation = mode === "dictation";
  useEffect(() => {
    if (isDictation) speak(sentence.text);
  }, [isDictation, sentence]);
  return (
    <div className="space-y-4">
      {isDictation ? (
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => speak(sentence.text)}>
            <Volume2 className="mr-1.5 h-4 w-4" /> Riascolta
          </Button>
          <Button variant="outline" onClick={() => speak(sentence.text, { rate: 0.7 })}>
            Più lento
          </Button>
        </div>
      ) : (
        <p className="text-xl font-medium">{sentence.it}</p>
      )}
      <TypedAnswer
        answers={[sentence.text, sentence.text.replace(/\u0301/g, "")]}
        onNext={onNext}
        canOverride={!isDictation}
        label="La frase"
        feedback={(typed, isRight) => (
          <div className="space-y-2">
            <Model text={sentence.text} it={sentence.it} />
            {isRight ? null : <Diff typed={typed} model={sentence.text} />}
            {isRight || isDictation ? null : <p className="text-sm text-muted-foreground">Una frase si può tradurre in più modi: confronta con il modello e, se la tua dice la stessa cosa senza errori, segnala giusta.</p>}
          </div>
        )}
      />
    </div>
  );
}

/** Put the words of a sentence back in order by clicking them. */
function Order({ sentence, onNext }: { sentence: Sentence; onNext: (isRight: boolean) => void }) {
  const { code } = useLang();
  const words = useMemo(() => tokens(sentence.text), [sentence]);
  const pool = useMemo(() => {
    const all = words.map((_, i) => i);
    let mixed = shuffle(all, Math.random);
    // A shuffle that gives the solution back is no exercise.
    if (mixed.every((x, i) => words[x] === words[i])) mixed = [...mixed.slice(1), mixed[0]];
    return mixed;
  }, [words]);
  const [chosen, setChosen] = useState<number[]>([]);
  const [verdict, setVerdict] = useState<boolean | null>(null);
  const typed = chosen.map((i) => words[i]).join(" ");
  const chip = "rounded-md border bg-background px-3 py-1.5 text-base hover:bg-accent disabled:opacity-100";
  return (
    <div className="space-y-4">
      <p className="text-lg">{sentence.it}</p>
      <div className="flex min-h-14 flex-wrap items-center gap-1.5 rounded-md border border-dashed p-2" lang={code} aria-label="La tua frase">
        {chosen.map((i) => (
          <button key={i} type="button" className={cn(chip, "border-primary/50")} disabled={verdict !== null} onClick={() => setChosen(chosen.filter((x) => x !== i))}>
            {words[i]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5" lang={code} aria-label="Parole da mettere in ordine">
        {pool
          .filter((i) => !chosen.includes(i))
          .map((i) => (
            <button key={i} type="button" className={chip} onClick={() => setChosen([...chosen, i])}>
              {words[i]}
            </button>
          ))}
      </div>
      {verdict === null ? (
        <Button disabled={chosen.length < words.length} onClick={() => setVerdict(checkAnswer(typed, [sentence.text]).kind !== "wrong")}>
          Controlla
        </Button>
      ) : (
        <div className="space-y-3" role="status">
          <p className={cn("flex items-center gap-1.5 font-medium", verdict ? "text-success" : "text-destructive")}>
            {verdict ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />} {verdict ? "Giusto!" : "L'ordine del modello è diverso."}
          </p>
          <Model text={sentence.text} />
          <div className="flex flex-wrap gap-2">
            <Button autoFocus onClick={() => onNext(verdict)}>
              Continua <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            {verdict ? null : (
              <Button variant="ghost" onClick={() => onNext(true)}>
                Anche il mio ordine è corretto
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

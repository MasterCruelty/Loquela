import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Play, RotateCcw, Snail, Volume2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { checkAnswer, type Verdict } from "@/lib/answers";
import { cn } from "@/lib/browser/className";
import { shuffle } from "@/lib/flashcards";
import { speak } from "@/lib/speech/tts";
import { useSettings } from "@/store/settings";
import { useLang } from "@/languages/useLang";
import type { Sound } from "@/languages/types";
import { CharKeys } from "@/components/lang/CharKeys";

type SoundGroup = string;

/** Words per dictation round. */
const ROUND_SIZE = 12;

/** One dictation item: a word and the sound it trains. */
interface Item {
  de: string;
  it: string;
  sound: string;
}

/** Build the word pool of the chosen groups: every example word, each once. */
function poolOf(SOUNDS: Sound[], groups: Set<SoundGroup>): Item[] {
  const seen = new Set<string>();
  const out: Item[] = [];
  for (const sound of SOUNDS) {
    if (!groups.has(sound.group)) continue;
    for (const example of sound.examples) {
      for (const de of example.de.split(" / ")) {
        if (seen.has(de)) continue;
        seen.add(de);
        out.push({ de, it: example.it, sound: sound.grapheme });
      }
    }
  }
  return out;
}

/** Listen to a word and type it: trains the link between sound and spelling (ei/ie, ü, sch, ß…). */
export function Dictation() {
  const pack = useLang();
  const { sounds: SOUNDS, groups: SOUND_GROUPS } = pack.pronunciation;
  const audio = useSettings((s) => s.audio);
  const [groups, setGroups] = useState<Set<SoundGroup>>(() => new Set(pack.pronunciation.dictationGroups));
  const [round, setRound] = useState(0);
  const deck = useMemo(() => shuffle(poolOf(SOUNDS, groups), Math.random).slice(0, ROUND_SIZE), [SOUNDS, groups, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [score, setScore] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const item = deck[index];

  useEffect(() => {
    setIndex(0);
    setScore(0);
    setValue("");
    setVerdict(null);
  }, [deck]);

  useEffect(() => {
    if (item && audio) speak(item.de);
    inputRef.current?.focus();
  }, [item, audio]);

  if (!audio) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">Il dettato richiede l'audio: attivalo nelle Impostazioni.</CardContent>
      </Card>
    );
  }

  function toggleGroup(group: SoundGroup) {
    const next = new Set(groups);
    if (next.has(group)) next.delete(group);
    else next.add(group);
    if (next.size > 0) setGroups(next);
  }

  const groupPicker = (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Gruppi di suoni">
      {SOUND_GROUPS.map((g) => (
        <Button key={g.id} size="sm" variant={groups.has(g.id) ? "default" : "outline"} aria-pressed={groups.has(g.id)} onClick={() => toggleGroup(g.id)}>
          {g.label}
        </Button>
      ))}
    </div>
  );

  if (!item) {
    return (
      <div className="space-y-4">
        {groupPicker}
        <Card>
          <CardContent className="space-y-3 p-6 text-center">
            <div className="kicker">Dettato completato</div>
            <div className="font-display text-5xl font-semibold tabular-nums">
              {score} / {deck.length}
            </div>
            <Button onClick={() => setRound((r) => r + 1)}>
              <RotateCcw className="mr-1.5 h-4 w-4" /> Nuovo dettato
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isDone = verdict !== null;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {groupPicker}
      <Card>
        <CardContent className="space-y-5 p-6">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span className="tabular-nums">
              Parola {index + 1} di {deck.length} · {score} giuste
            </span>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => speak(item.de)}>
                <Volume2 className="mr-1 h-4 w-4" /> Riascolta
              </Button>
              <Button size="sm" variant="outline" onClick={() => speak(item.de, { rate: 0.6 })}>
                <Snail className="mr-1 h-4 w-4" /> Lento
              </Button>
            </div>
          </div>

          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (isDone) {
                setIndex((i) => i + 1);
                setValue("");
                setVerdict(null);
                return;
              }
              const result = checkAnswer(value, [item.de]);
              setVerdict(result);
              if (result.kind !== "wrong") setScore((s) => s + 1);
            }}
          >
            <Input
              ref={inputRef}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder="Scrivi quello che senti…"
              aria-label="Parola ascoltata"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              lang={pack.code}
              readOnly={isDone}
              className={cn("h-12 text-lg", verdict?.kind === "wrong" && "border-destructive")}
            />
            <Button type="submit" className="h-12" disabled={!isDone && !value.trim()}>
              {isDone ? <ArrowRight className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span className="ml-1.5">{isDone ? "Avanti" : "Controlla"}</span>
            </Button>
          </form>
          <CharKeys inputRef={inputRef} value={value} onChange={setValue} disabled={isDone} />

          {verdict ? (
            <div className={cn("space-y-1 rounded-md border px-3 py-2 text-sm", verdict.kind === "wrong" ? "border-destructive/30 bg-destructive/5" : "border-success/30 bg-success/5")}>
              <div className="flex items-center gap-1.5 font-medium">
                {verdict.kind === "wrong" ? <XCircle className="h-4 w-4 text-destructive" /> : <CheckCircle2 className="h-4 w-4 text-success" />}
                {verdict.kind === "correct" ? "Giusto!" : verdict.kind === "case" ? "Giusto, ma attenzione alle maiuscole:" : verdict.kind === "spelling" ? "Quasi! Si scrive:" : "Era:"}
                {verdict.kind !== "correct" ? <span lang={pack.code}>«{item.de}»</span> : null}
                <span className="font-normal text-muted-foreground">— {item.it}</span>
              </div>
              <p className="text-muted-foreground">
                Suono allenato: <span lang={pack.code} className="font-medium">{item.sound}</span>
              </p>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">{pack.pronunciation.dictationNote}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

import { useLang } from "@/languages/useLang";
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, BookOpen, Check, Eye, EyeOff, Landmark, MessageSquare, Pause, Play, Target, UserRound, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RichText, SpeakButton } from "@/components/lang/bits";
import { Exercises } from "@/components/lang/Exercises";
import { useDictionary } from "@/components/dictionary/useDictionary";
import { cn } from "@/lib/browser/className";
import { speakAsync, stopSpeech } from "@/lib/speech/tts";
import { useSettings } from "@/store/settings";
import { useIsDone } from "@/store/progress";
import type { DialogueLine, Scene } from "@/types/content";

/** Steps of a situation, studied in this order. */
const STEPS = [
  { id: "contesto", label: "Contesto", icon: Target },
  { id: "dialogo", label: "Dialogo", icon: MessageSquare },
  { id: "frasi", label: "Frasi utili", icon: BookOpen },
  { id: "errori", label: "Errori tipici", icon: AlertTriangle },
  { id: "esercizi", label: "Esercizi", icon: Check },
] as const;

type StepId = (typeof STEPS)[number]["id"];

/** One line of the dialogue as a chat bubble; the learner's lines sit on the right. */
function Line({
  line,
  showTranslation,
  hideTarget,
  isPlaying,
}: {
  line: DialogueLine;
  showTranslation: boolean;
  hideTarget: boolean;
  isPlaying: boolean;
}) {
  const { code: langCode, name } = useLang();
  const langName = name.toLowerCase();
  const [revealed, setRevealed] = useState(false);
  useEffect(() => setRevealed(false), [hideTarget]);
  const hidden = hideTarget && line.you && !revealed;
  return (
    <li className={cn("flex", line.you ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[88%] space-y-1 rounded-lg border px-3 py-2",
          line.you ? "border-primary/30 bg-primary/10" : "bg-card",
          isPlaying && "ring-2 ring-primary",
        )}
      >
        <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          {line.you ? <UserRound className="h-3.5 w-3.5" /> : null}
          {line.speaker}
        </div>
        {hidden ? (
          <div className="space-y-1.5">
            <p className="text-sm italic">Di' in {langName}: «{line.it}»</p>
            <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => setRevealed(true)}>
              <Eye className="mr-1 h-3.5 w-3.5" /> Controlla
            </Button>
          </div>
        ) : (
          <>
            <div className="flex items-start gap-1">
              <p className="flex-1 font-medium leading-snug" lang={langCode}>
                {line.de}
              </p>
              <SpeakButton text={line.de} className="-my-1 -mr-1" />
            </div>
            {showTranslation || (hideTarget && line.you) ? <p className="text-sm text-muted-foreground">{line.it}</p> : null}
          </>
        )}
        {line.note && !hidden ? <p className="border-t pt-1 text-xs text-muted-foreground">💡 {line.note}</p> : null}
      </div>
    </li>
  );
}

/** The dialogue with play-all, translation toggle and role play (the learner's lines hidden). */
function Dialogue({ scene }: { scene: Scene }) {
  const { name, hasVoice } = useLang();
  const audio = useSettings((s) => s.audio);
  const [showTranslation, setShowTranslation] = useState(true);
  const [rolePlay, setRolePlay] = useState(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const stopped = useRef(false);

  useEffect(
    () => () => {
      stopped.current = true;
      stopSpeech();
    },
    [],
  );

  async function playAll() {
    stopped.current = false;
    for (let i = 0; i < scene.dialogue.length; i++) {
      if (stopped.current) break;
      // In role play the learner's own lines are skipped: that is the moment to say them aloud.
      if (rolePlay && scene.dialogue[i].you) {
        setPlaying(i);
        await new Promise((r) => setTimeout(r, Math.max(2500, scene.dialogue[i].de.length * 90)));
        continue;
      }
      setPlaying(i);
      const finished = await speakAsync(scene.dialogue[i].de);
      if (!finished) break;
      await new Promise((r) => setTimeout(r, 350));
    }
    setPlaying(null);
  }

  function stop() {
    stopped.current = true;
    stopSpeech();
    setPlaying(null);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {audio && hasVoice ? (
          playing === null ? (
            <Button size="sm" onClick={() => void playAll()}>
              <Play className="mr-1 h-4 w-4" /> Ascolta tutto
            </Button>
          ) : (
            <Button size="sm" variant="outline" onClick={stop}>
              <Pause className="mr-1 h-4 w-4" /> Ferma
            </Button>
          )
        ) : null}
        <Button size="sm" variant="outline" onClick={() => setShowTranslation((v) => !v)} aria-pressed={showTranslation}>
          {showTranslation ? <EyeOff className="mr-1 h-4 w-4" /> : <Eye className="mr-1 h-4 w-4" />}
          {showTranslation ? "Nascondi traduzione" : "Mostra traduzione"}
        </Button>
        <Button size="sm" variant={rolePlay ? "default" : "outline"} onClick={() => setRolePlay((v) => !v)} aria-pressed={rolePlay}>
          <UserRound className="mr-1 h-4 w-4" /> {rolePlay ? "Esci dal gioco di ruolo" : "Fai la tua parte"}
        </Button>
      </div>
      {rolePlay ? (
        <p className="rounded-md bg-primary/5 px-3 py-2 text-sm">
          <strong>Gioco di ruolo:</strong> le tue battute sono nascoste. Leggi l'italiano, <strong>di' la frase ad alta voce in {name.toLowerCase()}</strong>, poi premi «Controlla».
          Con «Ascolta tutto» l'app fa una pausa al tuo turno.
        </p>
      ) : null}
      <ol className="space-y-2">
        {scene.dialogue.map((line, i) => (
          <Line key={i} line={line} showTranslation={showTranslation} hideTarget={rolePlay} isPlaying={playing === i} />
        ))}
      </ol>
    </div>
  );
}

/**
 * One situation, in five steps: context and goals, dialogue, useful phrases, typical mistakes, exercises.
 * The key words at the bottom open the dictionary.
 */
export function SceneDetails({ scene }: { scene: Scene }) {
  const { code: langCode } = useLang();
  const [step, setStep] = useState<StepId>("contesto");
  const top = useRef<HTMLDivElement>(null);
  const dictionary = useDictionary();
  const done = useIsDone(scene.id);
  useEffect(() => setStep("contesto"), [scene.id]);

  const index = STEPS.findIndex((s) => s.id === step);
  const next = STEPS[index + 1];

  function go(id: StepId) {
    setStep(id);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div ref={top} className="scroll-mt-4 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold leading-tight">{scene.title_it}</h2>
          <div className="flex shrink-0 gap-1">
            {done ? (
              <Badge tone="positive">
                <Check className="mr-0.5 h-3 w-3" /> fatto
              </Badge>
            ) : null}
            <Badge tone="muted">{scene.level}</Badge>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="inline-block rounded-md bg-primary/10 px-2.5 py-1 font-medium text-primary" lang={langCode}>
            {scene.place}
          </span>
          {scene.register ? <span className="text-muted-foreground">Registro: {scene.register}</span> : null}
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto border-b" aria-label="Passi della situazione">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => go(s.id)}
              aria-current={step === s.id ? "step" : undefined}
              className={cn(
                "-mb-px flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                step === s.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="tabular-nums text-xs">{i + 1}</span>
              <Icon className="h-3.5 w-3.5" />
              {s.label}
            </button>
          );
        })}
      </nav>

      {step === "contesto" ? (
        <div className="space-y-5">
          <RichText text={scene.intro_it} />
          {scene.goals.length ? (
            <section className="space-y-2">
              <h3 className="kicker">Alla fine saprai</h3>
              <ul className="space-y-1.5">
                {scene.goals.map((g) => (
                  <li key={g} className="flex gap-2 text-sm">
                    <Target className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {scene.culture_it ? (
            <aside className="rounded-md border border-primary/25 bg-primary/5 p-4">
              <div className="kicker mb-1.5 flex items-center gap-1.5 text-primary">
                <Landmark className="h-3.5 w-3.5" /> Cultura e abitudini
              </div>
              <RichText text={scene.culture_it} className="text-sm" />
            </aside>
          ) : null}
          <p className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
            Come studiare: 1) ascolta il dialogo con la traduzione; 2) riascoltalo senza; 3) impara le frasi utili; 4) leggi gli errori tipici;
            5) fai gli esercizi; 6) torna al dialogo e fai la tua parte nel gioco di ruolo, ad alta voce.
          </p>
        </div>
      ) : null}

      {step === "dialogo" ? <Dialogue key={scene.id} scene={scene} /> : null}

      {step === "frasi" ? (
        <ul className="divide-y rounded-md border">
          {scene.phrases.map((p) => (
            <li key={p.de} className="space-y-0.5 px-3 py-2.5">
              <div className="flex items-start gap-1">
                <span className="flex-1 font-medium" lang={langCode}>
                  {p.de}
                </span>
                <SpeakButton text={p.de.replace(/ · /g, ". ")} className="-my-1" />
              </div>
              <div className="text-sm text-muted-foreground">{p.it}</div>
              {p.note ? <div className="text-xs text-muted-foreground">💡 {p.note}</div> : null}
            </li>
          ))}
        </ul>
      ) : null}

      {step === "errori" ? (
        <ul className="space-y-3">
          {scene.pitfalls.map((p) => (
            <li key={p.wrong} className="space-y-1.5 rounded-md border p-3">
              <div className="flex items-start gap-2 text-sm">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                <span className="text-destructive line-through decoration-destructive/40" lang={langCode}>
                  {p.wrong}
                </span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                <span className="flex-1 font-medium" lang={langCode}>
                  {p.right}
                </span>
                <SpeakButton text={p.right} className="-my-1" />
              </div>
              <p className="pl-6 text-sm text-muted-foreground">{p.why}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {step === "esercizi" ? <Exercises key={scene.id} exercises={scene.exercises} unitId={scene.id} /> : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        {scene.words.length ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="kicker mr-1">Parole chiave</span>
            {scene.words.map((w) => (
              <button
                key={w}
                type="button"
                lang={langCode}
                onClick={() => dictionary.open(w.split(" / ")[0])}
                className="rounded-full border px-2 py-0.5 text-xs hover:bg-accent"
                title="Apri nel dizionario"
              >
                {w}
              </button>
            ))}
          </div>
        ) : null}
        {next ? (
          <Button size="sm" onClick={() => go(next.id)} className="ml-auto">
            {next.label} <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}

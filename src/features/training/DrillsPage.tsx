import { useMemo, useState } from "react";
import { ArrowRight, Dumbbell } from "lucide-react";
import { PageHeader } from "@/components/page/PageHeader";
import { TypedAnswer } from "@/components/practice/TypedAnswer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLang } from "@/languages/useLang";
import { pick, type Drill, type DrillGroup } from "@/lib/drills";
import { EVERY_LEVEL, useLevelData } from "@/lib/levels";
import type { Level, VocabEntry } from "@/types/content";
import { EMPTY, Model, Options, SessionFrame, useCurrentLevel, useScore, wholeCurriculum } from "./shared";

/** Draw a question from one of the groups; null when no word of the vocabulary fits any. */
function draw(groups: DrillGroup[], vocab: VocabEntry[]): (Drill & { group: DrillGroup }) | null {
  for (let i = 0; i < 400; i++) {
    const group = pick(groups, Math.random);
    const drill = group.make(pick(vocab, Math.random), Math.random);
    if (drill) return { ...drill, group };
  }
  return null;
}

/** Endless drills on verb forms and cases, generated from the words of the course. */
export function DrillsPage() {
  const pack = useLang();
  const { data, isLoading } = useLevelData(EVERY_LEVEL, wholeCurriculum, EMPTY);
  const current = useCurrentLevel(data);
  const [pickedLevel, setLevel] = useState<Level | null>(null);
  const level = pickedLevel ?? current;
  const levels = pack.levels.filter((l) => pack.drills.some((g) => g.level === l));
  const [ids, setIds] = useState<string[]>([]);
  const [question, setQuestion] = useState<(Drill & { group: DrillGroup }) | null>(null);
  const [n, setN] = useState(0);
  const score = useScore();

  // Words up to the level chosen: a form is practised on verbs already met.
  const vocab = useMemo(() => {
    const upTo = pack.levels.slice(0, pack.levels.indexOf(level) + 1);
    return data.vocab.filter((v) => upTo.includes(v.level) && (v.pos === "verb" || v.pos === "noun"));
  }, [data, level, pack.levels]);
  const groups = pack.drills.filter((g) => ids.includes(g.id));

  function next() {
    setQuestion(draw(groups, vocab));
    setN((x) => x + 1);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Allenamento"
        icon={<Dumbbell className="h-5 w-5" />}
        title="Forme"
        subtitle="Domande senza fine su verbi e desinenze, costruite con le parole del corso. Scegli una o due forme e continua finché escono da sole."
      />
      {question ? (
        <SessionFrame
          position={n}
          right={score.right}
          asked={score.asked}
          onExit={() => {
            setQuestion(null);
            setN(0);
            score.clear();
          }}
        >
          <div className="space-y-1">
            <div className="kicker">
              <span lang={pack.code}>{question.group.label}</span> · {question.group.it}
            </div>
            <p className="text-2xl font-semibold" lang={pack.code}>
              {question.cue}
            </p>
            <p className="text-sm text-muted-foreground">{question.help}</p>
            {question.frame ? (
              <p className="pt-1 text-lg" lang={pack.code}>
                {question.frame}
              </p>
            ) : null}
          </div>
          <TypedAnswer
            key={n}
            answers={question.answers}
            onNext={(ok) => {
              score.count(ok);
              next();
            }}
            feedback={() => <Model text={(question.frame ?? "___").replace("___", question.answers[0])} />}
          />
        </SessionFrame>
      ) : (
        <Card>
          <CardContent className="space-y-5 p-5">
            {levels.length > 1 ? <Options label="Parole fino al livello" value={level} options={pack.levels.map((l) => ({ id: l, label: l }))} onChange={setLevel} /> : null}
            {levels.map((l) => (
              <div key={l} className="space-y-1.5">
                <div className="kicker">{l}</div>
                <div className="flex flex-wrap gap-1.5">
                  {pack.drills
                    .filter((g) => g.level === l)
                    .map((g) => {
                      const on = ids.includes(g.id);
                      return (
                        <Button key={g.id} size="sm" variant={on ? "default" : "outline"} aria-pressed={on} onClick={() => setIds(on ? ids.filter((x) => x !== g.id) : [...ids, g.id])} title={g.it}>
                          <span lang={pack.code}>{g.label}</span>
                          <span className="ml-1.5 hidden text-xs opacity-70 sm:inline">{g.it}</span>
                        </Button>
                      );
                    })}
                </div>
              </div>
            ))}
            <Button onClick={next} disabled={isLoading || groups.length === 0}>
              Inizia <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

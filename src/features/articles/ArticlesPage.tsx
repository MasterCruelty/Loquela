import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Shapes } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LevelFilter } from "@/components/page/LevelFilter";
import { ModeSwitch } from "@/components/page/ModeSwitch";
import { PageHeader } from "@/components/page/PageHeader";
import { RichText, genderClass } from "@/components/lang/bits";
import { useLinkedState } from "@/lib/deepLink";
import { useDeepLinkKey } from "@/lib/deepLink";
import { useLevelData, useLevelQuery } from "@/lib/levels";
import { useLang } from "@/languages/useLang";
import type { GenderRule, GenderTrainer } from "@/languages/types";
import { type LevelData, type VocabEntry } from "@/types/content";
import { ArticleTrainer } from "./ArticleTrainer";

/** Nouns with a singular gender: the ones the trainer can ask. */
function selectNouns(data: LevelData): VocabEntry[] {
  const seen = new Set<string>();
  return data.vocab.filter((v) => {
    if (v.pos !== "noun" || !v.gender || v.gender === "pl" || v.gender === "mf" || seen.has(v.word)) return false;
    seen.add(v.word);
    return true;
  });
}

/** Rules of one gender, as cards. */
function RuleColumn({ gender, trainer, rules, lang }: { gender: "m" | "f" | "n"; trainer: GenderTrainer; rules: GenderRule[]; lang: string }) {
  return (
    <section className="space-y-3">
      <h2 className={`font-display text-2xl font-semibold ${genderClass(gender)}`}>
        {trainer.label(gender)} <span className="text-base font-normal text-muted-foreground">· {trainer.columnTitle(gender)}</span>
      </h2>
      {rules.map((rule) => (
        <Card key={rule.id}>
          <CardContent className="space-y-1.5 p-4">
            <div className="flex items-start justify-between gap-2">
              <span className="font-semibold" lang={lang}>
                {rule.label}
              </span>
              <Badge tone={rule.reliability === "sempre" ? "positive" : rule.reliability === "quasi sempre" ? "neutral" : "caution"}>{rule.reliability}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">{rule.it}</p>
            <p className={`text-sm ${genderClass(gender)}`} lang={lang}>
              {rule.examples.join(", ")}
            </p>
            {rule.exceptions?.length ? (
              <p className="text-xs text-muted-foreground">
                Eccezioni: <span lang={lang}>{rule.exceptions.join(", ")}</span>
              </p>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </section>
  );
}

/**
 * The gender of nouns: rules that predict it from endings and meaning (der/die/das, el/la, le/la,
 * он/она/оно), and a quiz that drills nouns of the selected levels.
 */
export function ArticlesPage() {
  const pack = useLang();
  const trainer = pack.gender;
  const { levels, setLevels, toggle, allLevels } = useLevelQuery();
  const linkKey = useDeepLinkKey();
  const [mode, setMode] = useLinkedState<"rules" | "train">("train", linkKey);
  const { data: nouns, isLoading } = useLevelData(levels, selectNouns, []);
  const [round, setRound] = useState(0);
  const restart = useCallback(() => setRound((r) => r + 1), []);
  useEffect(() => restart(), [levels, restart]);

  // A language without a gender trainer (Cimbrian): back to the study path.
  if (!trainer) return <Navigate to={`/${pack.code}/percorso`} replace />;

  return (
    <div className="space-y-5">
      <PageHeader
        kicker="Allenamento"
        icon={<Shapes className="h-5 w-5" />}
        title={trainer.title}
        subtitle="Il genere dei nomi: le regole che lo rivelano e un allenatore a quiz con le parole del lessico."
        actions={
          <div className="flex flex-wrap gap-2">
            <ModeSwitch
              groupLabel="Vista"
              value={mode}
              onChange={setMode}
              options={[
                { id: "train", label: "Allenamento" },
                { id: "rules", label: "Regole" },
              ]}
            />
            {mode === "train" ? <LevelFilter levels={allLevels} value={levels} onChange={setLevels} toggle={toggle} label="Livelli QCER" /> : null}
          </div>
        }
      />

      {mode === "rules" ? (
        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-2 p-4 text-sm leading-relaxed">
              <RichText text={trainer.intro} className="text-sm" />
              <p className="text-muted-foreground">
                Con l'impostazione «colori del genere» attiva, in tutta l'app i maschili sono blu, i femminili rossi e i neutri verdi: un aiuto visivo per la memoria.
              </p>
            </CardContent>
          </Card>
          <div className={trainer.genders.length === 2 ? "grid gap-6 lg:grid-cols-2" : "grid gap-6 lg:grid-cols-3"}>
            {trainer.genders.map((g) => (
              <RuleColumn key={g} gender={g} trainer={trainer} rules={trainer.rules.filter((r) => r.gender === g)} lang={pack.code} />
            ))}
          </div>
        </div>
      ) : isLoading ? (
        <div className="text-sm text-muted-foreground">Caricamento…</div>
      ) : (
        <ArticleTrainer key={`${pack.code}:${round}`} nouns={nouns} onRestart={restart} />
      )}
    </div>
  );
}

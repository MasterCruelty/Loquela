import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AudioLines,
  BookText,
  CalendarDays,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Command,
  Dumbbell,
  Languages,
  MessagesSquare,
  MousePointerClick,
  Repeat,
  Route,
  Search,
  Shapes,
  StickyNote,
  TextCursorInput,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page/PageHeader";
import { cn } from "@/lib/browser/className";
import { modifierLabel } from "@/lib/browser/platform";
import { EVERY_LEVEL, contentRoute, useLevelData } from "@/lib/levels";
import { Button } from "@/components/ui/button";
import { dueKeys, PASS, useReview } from "@/store/review";
import { countDone, useProgress } from "@/store/progress";
import type { GrammarPoint, Level, LevelData, Scene } from "@/types/content";
import { useLang } from "@/languages/useLang";
import type { LanguagePack } from "@/languages/types";

/** One stage of a level: a few grammar points, then a situation that uses them, and vocabulary topics. */
interface Stage {
  grammar: GrammarPoint[];
  scene?: Scene;
  topics: string[];
}

/** Split a level into stages, spreading grammar points and vocabulary topics evenly between its situations. */
function buildStages(data: LevelData, level: Level): Stage[] {
  const grammar = data.grammar.filter((g) => g.level === level);
  const scenes = data.scenes.filter((s) => s.level === level);
  const topics = [...new Set(data.vocab.filter((v) => v.level === level).map((v) => v.topic))];
  const count = Math.max(1, scenes.length);
  const slice = <T,>(list: T[], i: number) => list.slice(Math.round((i * list.length) / count), Math.round(((i + 1) * list.length) / count));
  return Array.from({ length: count }, (_, i) => ({ grammar: slice(grammar, i), scene: scenes[i], topics: slice(topics, i) }));
}

/** Projection and placeholder for useLevelData, at module level so their identity is stable. */
const wholeCurriculum = (data: LevelData) => data;
const EMPTY: LevelData = { vocab: [], grammar: [], scenes: [] };

/** Tools of the app for a language, with what each is for and how to use it. */
function toolsFor(pack: LanguagePack): Array<{ icon: LucideIcon; title: string; to?: string; text: string }> {
  const to = (page: string) => `/${pack.code}/${page}`;
  const lang = pack.name.toLowerCase();
  return [
    {
      icon: Languages,
      title: "Grammatica",
      to: to("grammatica"),
      text: "Ogni argomento ha spiegazione in italiano, confronto con l'italiano, esempi da ascoltare ed esercizi corretti subito. Quando li risolvi tutti l'argomento riceve la spunta ✓; puoi sempre rifarli per pratica.",
    },
    {
      icon: MessagesSquare,
      title: "Situazioni",
      to: to("situazioni"),
      text: `Il lessico nel suo contesto: ${pack.scenesBlurb}. Ascolta, impara le frasi utili, evita gli errori tipici e poi recita la tua parte nel gioco di ruolo.`,
    },
    {
      icon: BookText,
      title: "Lessico",
      to: to("lessico"),
      text: `Tutte le parole del corso per livello e argomento, con genere, plurale, esempi e forme. «Flashcard» le allena in entrambe le direzioni (${lang}→italiano e italiano→${lang}).`,
    },
    { icon: Repeat, title: "Ripasso", to: to("ripasso"), text: "Ogni giorno: le parole e gli esercizi in scadenza, a intervalli sempre più lunghi, più qualche parola nuova. È ciò che trasforma il capito in imparato." },
    { icon: TextCursorInput, title: "Frasi", to: to("frasi"), text: `Frasi intere da completare, riordinare${pack.hasVoice ? ", scrivere sotto dettatura" : ""} o tradurre: il passaggio dalla regola alla lingua.` },
    { icon: Dumbbell, title: "Forme", to: to("forme"), text: "Domande senza fine su verbi e desinenze, per renderle automatiche." },
    { icon: ClipboardCheck, title: "Verifica di livello", to: to("verifica"), text: "Venti domande miste senza aiuti: per capire da dove partire e se puoi passare al livello successivo." },
    ...(pack.gender
      ? [{ icon: Shapes, title: pack.gender.title, to: to("articoli"), text: `Allenatore del genere dei nomi con le regole che lo prevedono. Pochi minuti al giorno bastano.` }]
      : []),
    {
      icon: AudioLines,
      title: "Pronuncia",
      to: to("pronuncia"),
      text: pack.hasVoice ? "Ogni suono spiegato con un paragone italiano, esempi da ascoltare e un dettato." : "Ogni suono spiegato con un paragone italiano ed esempi da leggere.",
    },
    { icon: StickyNote, title: "Prontuario", to: to("prontuario"), text: pack.cheatsheetBlurb },
    {
      icon: Search,
      title: `Dizionario (${modifierLabel("K", true)})`,
      text: `Cerca qualsiasi parola del corso, anche nelle sue forme flesse (${pack.searchExamples}). Ogni parola usata nel corso ha la sua voce.`,
    },
    {
      icon: MousePointerClick,
      title: "Seleziona per tradurre",
      text: "Seleziona una parola in qualunque pagina (doppio clic) per vederne subito il significato.",
    },
    {
      icon: Command,
      title: `Vai a… (${modifierLabel("K")})`,
      text: "Apre la ricerca rapida: scrivi il nome di una pagina, di un argomento, di una situazione, di una parola o di un'altra lingua e premi Invio.",
    },
  ];
}

const passed = (check: { right: number; total: number }) => check.right / check.total >= PASS;

/** Suggested week for self study, about 30–45 minutes a day. */
const weekFor = (pack: LanguagePack): Array<[string, string]> => [
  ["Lunedì", "Ripasso del giorno (10 minuti, poi ogni giorno). Un nuovo argomento di grammatica: leggi la spiegazione, ascolta gli esempi ad alta voce, fai gli esercizi."],
  ["Martedì", "Secondo argomento della tappa + 5 minuti di Forme sul verbo o sul caso appena visto."],
  ["Mercoledì", "La situazione della tappa: contesto, dialogo con traduzione, frasi utili, errori tipici."],
  ["Giovedì", "Esercizi della situazione; poi riascolta il dialogo senza traduzione e fai la tua parte ad alta voce."],
  ["Venerdì", `Frasi: 10 da completare o riordinare${pack.hasVoice ? " e 10 di dettato" : ""}${pack.gender ? `, 5 minuti di ${pack.gender.title}` : ""}.`],
  ["Sabato", "Produzione: 10 frasi da tradurre, poi scrivi 5–10 frasi su di te con le strutture nuove. Racconta la settimana ad alta voce per due minuti. A fine livello, la Verifica."],
  ["Domenica", `Pausa, oppure ascolta un podcast o guarda un video in ${pack.name.toLowerCase()} cercando le parole nel dizionario.`],
];

/**
 * Home page: how to study alone with the app, a weekly routine, and the course of each level split into
 * stages (grammar → situation → vocabulary) with what is already completed.
 */
export function PathPage() {
  const pack = useLang();
  const LEVELS = pack.levels;
  const TOOLS = toolsFor(pack);
  const WEEK = weekFor(pack);
  const { data, isLoading } = useLevelData(EVERY_LEVEL, wholeCurriculum, EMPTY);
  const done = useProgress((s) => s.done);
  const cards = useReview((s) => s.cards);
  const checks = useReview((s) => s.checks);
  const due = dueKeys(cards, pack.code, Date.now()).length;
  const [picked, setPicked] = useState<Level | null>(null);
  const stagesByLevel = useMemo(() => Object.fromEntries(LEVELS.map((l) => [l, buildStages(data, l)])) as Record<Level, Stage[]>, [data, LEVELS]);

  const totals = LEVELS.map((l) => {
    const ids = [...data.grammar.filter((g) => g.level === l).map((g) => g.id), ...data.scenes.filter((s) => s.level === l).map((s) => s.id)];
    return { level: l, done: countDone(done, ids), total: ids.length };
  });
  // Until a level is picked, show the first one not yet finished.
  const level = picked ?? totals.find((t) => t.total > 0 && t.done < t.total)?.level ?? "A1";
  const setLevel = setPicked;
  const all = totals.reduce((a, t) => ({ done: a.done + t.done, total: a.total + t.total }), { done: 0, total: 0 });

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Studio autonomo"
        icon={<Route className="h-5 w-5" />}
        title="Il tuo percorso"
        subtitle={`Da dove partire, cosa fare ogni giorno e a che punto sei. ${pack.levels.length > 1 ? `Il corso è diviso in livelli (${pack.levels[0]} → ${pack.levels[pack.levels.length - 1]}) e ogni livello in tappe:` : `Il corso (livello ${pack.levels[0]}) è diviso in tappe:`} qualche argomento di grammatica, una situazione reale che li mette in pratica e il lessico collegato.`}
      />

      <Card className={cn(due > 0 && "border-primary/50")}>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <h2 className="font-display text-lg font-semibold">Oggi</h2>
            <p className="text-sm text-muted-foreground">
              {due > 0 ? `${due} ${due === 1 ? "scheda da ripassare" : "schede da ripassare"}, poi la tappa in corso.` : "Nessuna scheda in scadenza: impara qualche parola nuova, poi la tappa in corso."}
            </p>
          </div>
          <Button asChild>
            <Link to={`/${pack.code}/ripasso`}>
              <Repeat className="mr-1.5 h-4 w-4" /> Vai al ripasso
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-semibold">Avanzamento</h2>
            <span className="text-sm tabular-nums text-muted-foreground">
              {isLoading ? "Caricamento…" : `${all.done} di ${all.total} unità completate`}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-4">
            {totals.map((t) => (
              <button
                key={t.level}
                type="button"
                onClick={() => setLevel(t.level)}
                className={cn("space-y-1.5 rounded-md border p-3 text-left transition-colors hover:bg-accent", level === t.level && "border-primary bg-primary/5")}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold">{t.level}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {t.done}/{t.total}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-border">
                  <div className="h-full rounded-full bg-success" style={{ width: `${t.total ? (t.done / t.total) * 100 : 0}%` }} />
                </div>
                {checks[`${pack.code}:${t.level}`] ? (
                  <div className={cn("text-xs tabular-nums", passed(checks[`${pack.code}:${t.level}`]) ? "text-success" : "text-muted-foreground")}>
                    Verifica {checks[`${pack.code}:${t.level}`].right}/{checks[`${pack.code}:${t.level}`].total}
                  </div>
                ) : null}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Un argomento o una situazione è completato quando ne risolvi tutti gli esercizi (puoi riprovare quante volte vuoi, ma senza mostrare la soluzione).
            Il progresso resta salvato in questo browser; da Impostazioni puoi esportarlo o importarlo.
          </p>
        </CardContent>
      </Card>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold">Livello {level}: le tappe</h2>
          <div className="flex gap-1" role="tablist" aria-label="Livello">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                role="tab"
                aria-selected={level === l}
                onClick={() => setLevel(l)}
                className={cn("rounded-md px-3 py-1 text-sm font-medium", level === l ? "bg-primary text-primary-foreground" : "hover:bg-accent")}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <ol className="space-y-3">
          {stagesByLevel[level].map((stage, i) => {
            const ids = [...stage.grammar.map((g) => g.id), ...(stage.scene ? [stage.scene.id] : [])];
            const n = countDone(done, ids);
            const complete = ids.length > 0 && n === ids.length;
            return (
              <li key={i}>
                <Card className={cn(complete && "border-success/40")}>
                  <CardContent className="space-y-3 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold">
                        Tappa {i + 1}
                        {stage.scene ? <span className="font-normal text-muted-foreground"> · {stage.scene.title_it}</span> : null}
                      </h3>
                      <span className={cn("text-xs tabular-nums", complete ? "text-success" : "text-muted-foreground")}>
                        {complete ? "✓ completata" : `${n}/${ids.length}`}
                      </span>
                    </div>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="space-y-1">
                        <div className="kicker">1 · Grammatica</div>
                        <ul className="space-y-1">
                          {stage.grammar.map((g) => (
                            <li key={g.id}>
                              <UnitLink to={contentRoute(pack.code, "grammatica", g.level, g.structure)} done={!!done[g.id]} label={g.title_it} />
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-1">
                        <div className="kicker">2 · Situazione</div>
                        {stage.scene ? (
                          <UnitLink to={contentRoute(pack.code, "situazioni", stage.scene.level, stage.scene.title_it)} done={!!done[stage.scene.id]} label={stage.scene.title_it} />
                        ) : (
                          <p className="text-sm text-muted-foreground">—</p>
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="kicker">3 · Lessico (flashcard)</div>
                        <ul className="flex flex-wrap gap-1.5">
                          {stage.topics.map((t) => (
                            <li key={t}>
                              <Link to={contentRoute(pack.code, "lessico", level, t)} className="inline-block rounded-full border px-2 py-0.5 text-xs hover:bg-accent">
                                {t}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">Come usare gli strumenti</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const body = (
              <>
                <div className="flex items-center gap-2 font-semibold">
                  <Icon className="h-4 w-4 text-primary" /> {tool.title}
                </div>
                <p className="text-sm text-muted-foreground">{tool.text}</p>
              </>
            );
            return tool.to ? (
              <Link key={tool.title} to={tool.to} className="space-y-1.5 rounded-md border p-4 transition-colors hover:bg-accent">
                {body}
              </Link>
            ) : (
              <div key={tool.title} className="space-y-1.5 rounded-md border p-4">
                {body}
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
          <CalendarDays className="h-5 w-5 text-primary" /> Una settimana tipo (30–45 minuti al giorno)
        </h2>
        <div className="overflow-x-auto rounded-md border">
          <table className="w-full text-sm">
            <tbody className="divide-y">
              {WEEK.map(([day, what]) => (
                <tr key={day}>
                  <th scope="row" className="w-28 bg-muted/40 px-3 py-2 text-left font-medium">
                    {day}
                  </th>
                  <td className="px-3 py-2">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Leggi e ripeti sempre <strong>ad alta voce</strong>{pack.hasVoice ? ": il pulsante 🔊 legge ogni frase con una voce sintetica" : ""}.</li>
          {pack.studyTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
          <li>Un esercizio sbagliato è un'informazione utile: leggi la spiegazione; il Ripasso te lo ripropone il giorno dopo.</li>
          <li>Una tappa a settimana è un buon ritmo. Se parti da una base, fai prima la Verifica di livello: ti dice da dove cominciare.</li>
        </ul>
      </section>
    </div>
  );
}

/** Link to a grammar point or situation with its completion mark. */
function UnitLink({ to, done, label }: { to: string; done: boolean; label: string }) {
  return (
    <Link to={to} className="flex items-start gap-1.5 rounded px-1 py-0.5 text-sm hover:bg-accent">
      {done ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label="Completato" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50" aria-label="Da fare" />}
      <span className={cn(done && "text-muted-foreground")}>{label}</span>
    </Link>
  );
}

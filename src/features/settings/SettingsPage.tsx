import { useLang } from "@/languages/useLang";
import { useEffect, useState, type ReactNode } from "react";
import { Download, Headphones, Moon, Palette, Settings as SettingsIcon, Sun, TrendingUp, Type, Upload, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SelectableTile } from "@/components/ui/selectable-tile";
import { PageHeader } from "@/components/page/PageHeader";
import { checkEngine, hasBrowserVoice, speak, type EngineStatus } from "@/lib/speech/tts";
import { useSettings, type FontSize } from "@/store/settings";
import { parseProgress, useProgress } from "@/store/progress";
import { parseReview, useReview } from "@/store/review";

/** Card holding one group of settings. */
function Section({ icon, title, description, children }: { icon: ReactNode; title: string; description?: string; children: ReactNode }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2.5 font-display">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary ring-1 ring-primary/20">{icon}</span>
          {title}
        </CardTitle>
        {description ? <p className="pt-1 text-sm text-muted-foreground">{description}</p> : null}
      </CardHeader>
      <CardContent className="space-y-5">{children}</CardContent>
    </Card>
  );
}

/** Two-state toggle as a pair of buttons. */
function OnOff({ value, onChange, on = "Sì", off = "No" }: { value: boolean; onChange: (v: boolean) => void; on?: string; off?: string }) {
  return (
    <div className="flex gap-2">
      <Button size="sm" variant={value ? "default" : "outline"} aria-pressed={value} onClick={() => onChange(true)}>
        {on}
      </Button>
      <Button size="sm" variant={value ? "outline" : "default"} aria-pressed={!value} onClick={() => onChange(false)}>
        {off}
      </Button>
    </div>
  );
}

const FONT_SIZES: Array<{ id: FontSize; label: string; hint: string }> = [
  { id: "sm", label: "Piccolo", hint: "14 px" },
  { id: "md", label: "Normale", hint: "16 px" },
  { id: "lg", label: "Grande", hint: "18 px" },
  { id: "xl", label: "Molto grande", hint: "20 px" },
];

/** Status line of the local speech engine. */
function EngineStatusLine() {
  const pack = useLang();
  const [status, setStatus] = useState<EngineStatus>("checking");
  useEffect(() => {
    if (!pack.hasVoice) return;
    let cancelled = false;
    void checkEngine().then((s) => !cancelled && setStatus(s));
    return () => {
      cancelled = true;
    };
  }, [pack.hasVoice]);
  const browser = hasBrowserVoice();
  if (!pack.hasVoice) {
    return <div className="rounded-md bg-muted/50 px-3 py-2 text-sm text-muted-foreground">{pack.noVoiceNote ?? `Per il ${pack.name.toLowerCase()} non c'è una voce sintetica.`}</div>;
  }
  return (
    <div className="space-y-1 rounded-md bg-muted/50 px-3 py-2 text-sm">
      <div>
        Motore locale (Piper):{" "}
        {status === "checking" ? (
          "verifica…"
        ) : status === "ok" ? (
          <span className="font-medium text-success">attivo</span>
        ) : (
          <span className="font-medium text-destructive">non raggiungibile</span>
        )}
      </div>
      {status === "down" ? (
        <p className="text-xs text-muted-foreground">
          Al primo avvio il servizio «tts» può impiegare qualche secondo. Se resta spento controlla con «docker compose ps» e «docker compose logs tts».
        </p>
      ) : null}
      <div className="text-xs text-muted-foreground">Voce del browser per {pack.name.toLowerCase()}: {browser ? "disponibile" : "non trovata"}</div>
    </div>
  );
}

/** Preferences, saved in this browser. */
export function SettingsPage() {
  const s = useSettings();
  const pack = useLang();
  return (
    <div className="space-y-6">
      <PageHeader kicker="Tu" icon={<SettingsIcon className="h-5 w-5" />} title="Impostazioni" subtitle="Salvate in questo browser." />

      <Section icon={<Palette className="h-5 w-5" />} title="Tema">
        <div className="flex gap-2">
          <Button size="sm" variant={s.theme === "light" ? "default" : "outline"} aria-pressed={s.theme === "light"} onClick={() => s.set("theme", "light")}>
            <Sun className="mr-1 h-4 w-4" /> Chiaro
          </Button>
          <Button size="sm" variant={s.theme === "dark" ? "default" : "outline"} aria-pressed={s.theme === "dark"} onClick={() => s.set("theme", "dark")}>
            <Moon className="mr-1 h-4 w-4" /> Scuro
          </Button>
        </div>
      </Section>

      <Section icon={<Type className="h-5 w-5" />} title="Testo e aiuti visivi">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FONT_SIZES.map((option) => (
            <SelectableTile
              key={option.id}
              density="compact"
              selected={s.fontSize === option.id}
              onClick={() => s.set("fontSize", option.id)}
              title={option.label}
              description={option.hint}
            />
          ))}
        </div>
        <div className="space-y-2">
          <div className="font-medium">Colori del genere</div>
          <p className="text-sm text-muted-foreground">
            <span className="g-m">der Tisch</span> · <span className="g-f">die Lampe</span> · <span className="g-n">das Buch</span>: maschile blu, femminile rosso, neutro verde.
          </p>
          <OnOff value={s.genderColors} onChange={(v) => s.set("genderColors", v)} on="Attivi" off="Spenti" />
        </div>
        <div className="space-y-2">
          <div className="font-medium">Equivalenti inglesi</div>
          <p className="text-sm text-muted-foreground">Mostra l'inglese accanto all'italiano quando aiuta (parole affini, costruzioni simili).</p>
          <OnOff value={s.showEnglish} onChange={(v) => s.set("showEnglish", v)} on="Mostra" off="Nascondi" />
        </div>
      </Section>

      <Section icon={<Headphones className="h-5 w-5" />} title="Audio" description="Le voci (tedesco, spagnolo, francese, russo) girano in locale nel container «tts»: il testo non esce dal tuo computer. Il cimbro non ha una voce sintetica.">
        <OnOff value={s.audio} onChange={(v) => s.set("audio", v)} on="Attivo" off="Spento" />
        {s.audio ? (
          <>
            <div className="space-y-2">
              <div className="font-medium">Voce</div>
              <div className="grid gap-2 sm:grid-cols-2">
                <SelectableTile
                  density="compact"
                  selected={s.engine === "local"}
                  onClick={() => s.set("engine", "local")}
                  title="Locale (Piper)"
                  description="Consigliata: voce naturale, funziona offline."
                />
                <SelectableTile
                  density="compact"
                  selected={s.engine === "browser"}
                  onClick={() => s.set("engine", "browser")}
                  title="Voce del browser"
                  description="Usa la voce del sistema per la lingua che stai studiando. Alcuni browser (Chrome, Edge) la sintetizzano online."
                />
              </div>
              {s.engine === "local" ? (
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={s.browserFallback} onChange={(e) => s.set("browserFallback", e.target.checked)} />
                  Se il motore locale non risponde, usa la voce del browser
                </label>
              ) : null}
              <EngineStatusLine />
            </div>
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label htmlFor="tts-rate" className="font-medium">
                  Velocità
                </label>
                <span className="text-xs tabular-nums text-muted-foreground">{s.rate.toFixed(2)}×</span>
              </div>
              <input id="tts-rate" type="range" min={0.5} max={1.5} step={0.05} value={s.rate} onChange={(e) => s.set("rate", Number(e.target.value))} className="w-full" />
              <div className="mt-0.5 flex justify-between text-[10px] tabular-nums text-muted-foreground">
                <span>0.5×</span>
                <span>1×</span>
                <span>1.5×</span>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => speak(pack.pronunciation.sounds.slice(0, 4).map((x) => x.examples[0]?.de).filter(Boolean).join(", "))}>
              <Volume2 className="mr-1.5 h-4 w-4" /> Prova la voce
            </Button>
          </>
        ) : null}
      </Section>

      <ProgressSection />
    </div>
  );
}

/** Export, import and reset of the study progress kept in this browser. */
function ProgressSection() {
  const done = useProgress((s) => s.done);
  const replaceAll = useProgress((s) => s.replaceAll);
  const { cards, checks, replaceAll: replaceReview } = useReview();
  const [message, setMessage] = useState("");
  const count = Object.keys(done).length;

  function exportFile() {
    const blob = new Blob([JSON.stringify({ app: "loquela", version: 2, done, cards, checks }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `loquela-progressi-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importFile(file: File) {
    try {
      const json: unknown = JSON.parse(await file.text());
      const parsed = parseProgress(json);
      if (!parsed) throw new Error("formato");
      replaceAll({ ...done, ...parsed });
      const review = parseReview(json);
      replaceReview({ cards: { ...cards, ...review.cards }, checks: { ...checks, ...review.checks } });
      setMessage(`Importate ${Object.keys(parsed).length} unità completate e ${Object.keys(review.cards).length} schede di ripasso.`);
    } catch {
      setMessage("Il file non è un'esportazione valida dei progressi.");
    }
  }

  return (
    <Section
      icon={<TrendingUp className="h-5 w-5" />}
      title="Progressi"
      description="Unità completate, ripasso e verifiche sono salvati in questo browser: restano anche se riavvii Docker, ma non passano su un altro browser o computer. Esportali per farne una copia o spostarli."
    >
      <p className="text-sm">
        Unità completate: <strong className="tabular-nums">{count}</strong> · schede in ripasso: <strong className="tabular-nums">{Object.keys(cards).length}</strong>
      </p>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={exportFile}>
          <Download className="mr-1.5 h-4 w-4" /> Esporta
        </Button>
        <label className="inline-flex cursor-pointer items-center rounded-md border px-3 text-sm font-medium hover:bg-accent">
          <Upload className="mr-1.5 h-4 w-4" /> Importa
          <input
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void importFile(file);
              e.target.value = "";
            }}
          />
        </label>
        <Button
          variant="ghost"
          size="sm"
          disabled={count + Object.keys(cards).length === 0}
          onClick={() => {
            if (window.confirm("Azzerare tutti i progressi? Spunte, ripasso e verifiche di tutte le lingue verranno cancellati.")) {
              replaceAll({});
              replaceReview({ cards: {}, checks: {} });
              setMessage("Progressi azzerati.");
            }
          }}
        >
          Azzera
        </Button>
      </div>
      {message ? (
        <p className="text-sm text-muted-foreground" role="status">
          {message}
        </p>
      ) : null}
    </Section>
  );
}

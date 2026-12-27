import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, AudioLines } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ModeSwitch } from "@/components/page/ModeSwitch";
import { PageHeader } from "@/components/page/PageHeader";
import { SpeakButton } from "@/components/lang/bits";
import { cn } from "@/lib/browser/className";
import { useDeepLinkKey, useLinkedState } from "@/lib/deepLink";
import { speak } from "@/lib/speech/tts";
import { useLang } from "@/languages/useLang";
import type { Sound } from "@/languages/types";
import { Dictation } from "./Dictation";

/** Details of one sound: IPA, explanation for Italians, the typical mistake and example words. */
function SoundDetails({ sound }: { sound: Sound }) {
  const { code } = useLang();
  return (
    <Card>
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="font-display text-5xl font-semibold" lang={code}>{sound.grapheme}</div>
            {sound.ipa ? <div className="mt-1 font-mono text-sm text-muted-foreground">{sound.ipa}</div> : null}
            {sound.name ? <div className="text-sm text-muted-foreground">Nome della lettera: «{sound.name}»</div> : null}
          </div>
          <SpeakButton text={sound.examples.map((e) => e.de.split(" / ")[0]).join(", ")} label="Ascolta gli esempi" />
        </div>
        <p className="text-[0.95rem] leading-relaxed">{sound.it}</p>
        {sound.pitfall ? (
          <p className="flex gap-2 rounded-md bg-warning/10 px-3 py-2 text-sm text-warning">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {sound.pitfall}
          </p>
        ) : null}
        <ul className="divide-y rounded-md border">
          {sound.examples.map((example) => (
            <li key={example.de} className="flex items-center gap-2 px-3 py-1.5">
              <SpeakButton text={example.de.replace(" / ", ", ")} />
              <span className="font-medium" lang={code}>{example.de}</span>
              <span className="text-sm text-muted-foreground">{example.it}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/**
 * German pronunciation for Italian speakers: the alphabet, vowels, umlauts, consonants, diphthongs and
 * rules, each with its Italian approximation, or a dictation to train the ear. Replaces the kana page.
 */
export function PronunciationPage() {
  const pack = useLang();
  const { sounds: SOUNDS, groups: SOUND_GROUPS, alphabet: ALPHABET } = pack.pronunciation;
  const linkKey = useDeepLinkKey();
  const [mode, setMode] = useLinkedState<"chart" | "dictation">("chart", linkKey);
  const [selectedId, setSelectedId] = useState(SOUNDS[0].id);
  useEffect(() => setSelectedId(SOUNDS[0].id), [SOUNDS]);
  const selected = useMemo(() => SOUNDS.find((s) => s.id === selectedId) ?? SOUNDS[0], [SOUNDS, selectedId]);

  return (
    <div className="space-y-5">
      <PageHeader
        kicker="Ascolto e pronuncia"
        icon={<AudioLines className="h-5 w-5" />}
        title="Pronuncia"
        subtitle={pack.hasVoice ? pack.pronunciation.intro : `${pack.pronunciation.intro} ${pack.noVoiceNote ?? ""}`}
        actions={
          !pack.hasVoice ? null : <ModeSwitch
            groupLabel="Vista"
            value={mode}
            onChange={setMode}
            options={[
              { id: "chart", label: "Suoni" },
              { id: "dictation", label: "Dettato" },
            ]}
          />
        }
      />

      {mode === "dictation" && pack.hasVoice ? (
        <Dictation />
      ) : (
        <div className="grid gap-6 md:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            {SOUND_GROUPS.map((group) => (
              <section key={group.id} className="space-y-2">
                <div>
                  <h2 className="font-display text-xl font-semibold">{group.label}</h2>
                  <p className="text-sm text-muted-foreground">{group.description}</p>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
                  {SOUNDS.filter((s) => s.group === group.id).map((sound) => (
                    <button
                      key={sound.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(sound.id);
                        speak(sound.examples[0].de.split(" / ")[0]);
                      }}
                      aria-pressed={sound.id === selected.id}
                      className={cn(
                        "flex min-h-20 flex-col items-center justify-center rounded-lg border p-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        sound.id === selected.id ? "border-primary bg-primary/10" : "hover:bg-muted/60",
                      )}
                    >
                      <span className={cn("font-semibold leading-tight", sound.grapheme.length > 7 ? "text-base" : "text-2xl")} lang={pack.code}>{sound.grapheme}</span>
                      <span className="mt-0.5 text-xs text-muted-foreground" lang={pack.code}>{sound.examples[0].de}</span>
                    </button>
                  ))}
                </div>
              </section>
            ))}

            {ALPHABET.length > 0 ? (
            <section className="space-y-2">
              <div>
                <h2 className="font-display text-xl font-semibold">L'alfabeto</h2>
                <p className="text-sm text-muted-foreground">
                  I nomi delle lettere, per fare lo spelling del tuo nome al telefono o in hotel.{pack.hasVoice ? " Clicca una lettera per ascoltarla." : ""}
                </p>
              </div>
              <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-6 lg:grid-cols-10">
                {ALPHABET.map((letter) => (
                  <button
                    key={letter.letter}
                    type="button"
                    onClick={() => speak(letter.letter)}
                    className="flex flex-col items-center rounded-md border px-1 py-1.5 hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    title={`Si pronuncia «${letter.it}»`}
                  >
                    <span className="text-lg font-semibold">{letter.letter}</span>
                    <span className="text-[10px] text-muted-foreground">{letter.it}</span>
                  </button>
                ))}
              </div>
            </section>
            ) : null}
          </div>

          <div className="order-first h-fit md:sticky md:top-4 md:order-none">
            <SoundDetails sound={selected} />
          </div>
        </div>
      )}
    </div>
  );
}

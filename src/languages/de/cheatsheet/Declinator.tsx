import { useMemo, useState } from "react";
import { Wand2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SpeakButton, genderClass } from "@/components/lang/bits";
import { cn } from "@/lib/browser/className";
import {
  ADJECTIVE_ENDINGS,
  CASES,
  COLUMNS,
  articleOf,
  declinePhrase,
  type Determiner,
  type NounForms,
} from "@/languages/de/decline";
import type { Gender, VocabEntry } from "@/types/content";

/** Determiners offered, with Italian labels. */
const DETERMINERS: Array<{ id: Determiner; label: string }> = [
  { id: "definite", label: "der/die/das" },
  { id: "indefinite", label: "ein/eine" },
  { id: "kein", label: "kein/keine" },
  { id: "possessive", label: "possessivo" },
  { id: "none", label: "senza articolo" },
];

/** Possessive stems offered. */
const POSSESSIVES = ["mein", "dein", "sein", "ihr", "unser", "euer", "Ihr"];

/**
 * Declines «determiner + adjective + noun» in the four cases, singular and plural. The noun comes
 * from the vocabulary, or can be typed with its gender and plural.
 */
export function Declinator({ nouns }: { nouns: VocabEntry[] }) {
  const [nounInput, setNounInput] = useState("Haus");
  const [adjective, setAdjective] = useState("klein");
  const [determiner, setDeterminer] = useState<Determiner>("indefinite");
  const [possessive, setPossessive] = useState("mein");
  const [manualGender, setManualGender] = useState<Exclude<Gender, "pl">>("n");
  const [manualPlural, setManualPlural] = useState("");

  const byWord = useMemo(() => new Map(nouns.map((n) => [n.word.toLowerCase(), n])), [nouns]);
  const known = byWord.get(nounInput.trim().toLowerCase());
  const noun: NounForms | null = known?.gender
    ? { word: known.word, gender: known.gender, plural: known.plural ?? "", declension: known.declension }
    : nounInput.trim()
      ? { word: nounInput.trim().replace(/^./, (c) => c.toUpperCase()), gender: manualGender, plural: manualPlural.trim() }
      : null;

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="space-y-3 p-4">
          <div className="flex items-center gap-2 font-medium">
            <Wand2 className="h-4 w-4 text-primary" /> Declinatore
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-sm">
              <span className="text-muted-foreground">Aggettivo (facoltativo)</span>
              <Input value={adjective} onChange={(e) => setAdjective(e.target.value)} placeholder="klein, teuer, dunkel…" lang="de" autoCapitalize="off" spellCheck={false} />
            </label>
            <label className="space-y-1 text-sm">
              <span className="text-muted-foreground">Nome</span>
              <Input list="known-nouns" value={nounInput} onChange={(e) => setNounInput(e.target.value)} placeholder="Haus, Frau, Tisch…" lang="de" spellCheck={false} />
              <datalist id="known-nouns">
                {nouns.map((n) => (
                  <option key={n.id} value={n.word}>
                    {n.gender ? articleOf(n.gender) : ""} {n.word}
                  </option>
                ))}
              </datalist>
            </label>
          </div>
          {!known && nounInput.trim() ? (
            <div className="flex flex-wrap items-end gap-3 rounded-md bg-muted/50 p-3 text-sm">
              <span className="w-full text-muted-foreground">Parola non presente nel lessico: indica genere e plurale.</span>
              <div className="flex gap-1" role="group" aria-label="Genere">
                {(["m", "f", "n"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setManualGender(g)}
                    aria-pressed={manualGender === g}
                    className={cn("rounded-md border px-3 py-1.5 font-medium", genderClass(g), manualGender === g && "border-primary bg-primary/10")}
                  >
                    {articleOf(g)}
                  </button>
                ))}
              </div>
              <label className="flex-1 space-y-1">
                <span className="text-muted-foreground">Plurale</span>
                <Input value={manualPlural} onChange={(e) => setManualPlural(e.target.value)} placeholder="es. Häuser" lang="de" />
              </label>
            </div>
          ) : null}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Articolo">
            {DETERMINERS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDeterminer(d.id)}
                aria-pressed={determiner === d.id}
                className={cn("rounded-md border px-3 py-1.5 text-sm", determiner === d.id ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}
              >
                {d.label}
              </button>
            ))}
            {determiner === "possessive" ? (
              <select value={possessive} onChange={(e) => setPossessive(e.target.value)} className="rounded-md border bg-background px-2 py-1.5 text-sm" aria-label="Possessivo">
                {POSSESSIVES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
        </CardContent>
      </Card>

      {noun ? (
        <div className="overflow-x-auto rounded-md border">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="px-3 py-1.5">caso</th>
                <th className="px-3 py-1.5">singolare</th>
                <th className="px-3 py-1.5">plurale</th>
              </tr>
            </thead>
            <tbody className="divide-y" lang="de">
              {CASES.map((kase) => {
                const sg = declinePhrase(noun, adjective, determiner, kase, "sg", possessive);
                const pl = declinePhrase(noun, adjective, determiner, kase, "pl", possessive);
                return (
                  <tr key={kase}>
                    <td className="px-3 py-1.5 text-muted-foreground">{kase}</td>
                    <td className={cn("px-3 py-1.5", genderClass(noun.gender))}>
                      {sg ? (
                        <span className="inline-flex items-center gap-1">
                          {sg.determiner} {sg.adjective ? <strong>{sg.adjective}</strong> : null} {sg.noun}
                          <SpeakButton text={sg.text} />
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-3 py-1.5">
                      {pl ? (
                        <span className="inline-flex items-center gap-1">
                          {pl.determiner} {pl.adjective ? <strong>{pl.adjective}</strong> : null} {pl.noun}
                          <SpeakButton text={pl.text} />
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
      {determiner === "indefinite" ? (
        <p className="text-xs text-muted-foreground">«ein» non ha plurale: al plurale l'aggettivo prende le desinenze forti (senza articolo).</p>
      ) : null}

      <div className="grid gap-3 lg:grid-cols-3">
        {(
          [
            ["weak", "Dopo der/die/das (debole)"],
            ["mixed", "Dopo ein/kein/mein (mista)"],
            ["strong", "Senza articolo (forte)"],
          ] as const
        ).map(([kind, title]) => (
          <div key={kind} className="overflow-hidden rounded-md border">
            <div className="bg-muted/60 px-3 py-1.5 text-sm font-semibold">{title}</div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-muted-foreground">
                  <th className="px-2 py-1" />
                  {COLUMNS.map((c) => (
                    <th key={c} className={cn("px-2 py-1", genderClass(c === "pl" ? undefined : c))}>
                      {c === "pl" ? "pl." : c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {CASES.map((kase) => (
                  <tr key={kase}>
                    <td className="px-2 py-1 text-xs text-muted-foreground">{kase.slice(0, 3)}.</td>
                    {COLUMNS.map((c) => (
                      <td key={c} className={cn("px-2 py-1 font-mono", ADJECTIVE_ENDINGS[kind][kase][c] === "en" ? "text-muted-foreground" : "font-semibold")}>
                        -{ADJECTIVE_ENDINGS[kind][kase][c]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page/PageHeader";
import { fullName, LANGUAGES } from "@/languages/registry";

/** Counts written by the content pipeline: language → level → counts. */
interface Meta {
  generatedAt: string;
  languages: Record<string, Record<string, { vocab: number; grammar: number; scenes: number }>>;
}

const CREDITS: Array<{ name: string; role: string; licence: string }> = [
  { name: "Tebiki", role: "Progetto originale (app per il giapponese) da cui Loquela deriva struttura e interfaccia", licence: "MIT" },
  { name: "Piper", role: "Motore di sintesi vocale locale (pacchetto piper-tts)", licence: "GPL-3.0" },
  { name: "Voce «Thorsten» (de_DE)", role: "Voce tedesca di Thorsten Müller usata da Piper", licence: "CC0 1.0" },
  { name: "Voce «davefx» (es_ES)", role: "Voce spagnola usata da Piper", licence: "CC0 1.0" },
  { name: "Voce «siwis» (fr_FR)", role: "Voce francese (corpus SIWIS) usata da Piper", licence: "CC BY 4.0" },
  { name: "Voce «irina» (ru_RU)", role: "Voce russa usata da Piper", licence: "vedi la scheda della voce (piper-voices)" },
  { name: "Istituto di Cultura Cimbra di Roana, dizionario online (dizionario.cimbri7comuni.it)", role: "Cimbro dei Sette Comuni: voci, forme, frasi e grafia normalizzata, a cura di Luca Panieri; tra le sue fonti Umberto Martello Martalar e Giulio Vescovi", licence: "diritti riservati; citazioni brevi a scopo di studio" },
  { name: "L. Panieri, studio su tempi e modi del verbo cimbro (Studi Germanici 27, 2025)", role: "Cimbro dei Sette Comuni: uso dei tempi verbali, condizionale, congiuntivo", licence: "citazioni brevi a scopo di studio" },
  { name: "«Dar kloane catechismo» (Padova 1842); J. A. Schmeller, dizionario cimbro (Vienna 1855); B. Frescura, «Fra i Cimbri dei Sette Comuni vicentini» (1898)", role: "Cimbro dei Sette Comuni: letture antiche, forme storiche, leggende", licence: "pubblico dominio (Internet Archive)" },
  { name: "Kulturinstitut Lusérn / Istituto Cimbro", role: "Cimbro di Luserna: regole di grafia e voci del dizionario (2013), «Le nostre parole» (2013), notiziario «Dar Fòldjo» (2019), pagina dei corsi online", licence: "citazioni brevi a scopo di studio" },
  { name: "IC Folgaria Lavarone Luserna, «Words between borders» (2025)", role: "Cimbro di Luserna: saluti, frasi, colori, numeri", licence: "citazioni brevi a scopo di studio" },
  { name: "Wikipedia «Lingua cimbra»; Kolmer (2010); Tomaselli; Linguistik online 130 (2024)", role: "Cimbro di Luserna: articoli, coniugazioni, modali, pronomi, ordine delle parole. Riferimento per verificare: L. Panieri e altri, «Bar lirnen z'schraiba un zo reda az be biar» (2006)", licence: "CC BY-SA 4.0 (Wikipedia); citazioni brevi" },
  { name: "wordfreq", role: "Elenco di parole italiane usato solo dal controllo automatico del dizionario", licence: "Apache-2.0 (dati CC BY-SA 4.0)" },
  { name: "React, Vite, Tailwind CSS, Radix UI, Lucide, Zustand", role: "Librerie dell'interfaccia", licence: "MIT / ISC" },
  { name: "Fraunces, Hanken Grotesk, Golos Text, PT Serif", role: "Caratteri tipografici, inclusi nell'app (Golos Text e PT Serif per il cirillico)", licence: "SIL Open Font License 1.1" },
];

/** Credits: where the code, the voice and the content come from. */
export function CreditsPage() {
  const [meta, setMeta] = useState<Meta | null>(null);
  useEffect(() => {
    void fetch("/content/meta.json")
      .then((r) => (r.ok ? r.json() : null))
      .then(setMeta)
      .catch(() => setMeta(null));
  }, []);
  const perLanguage = meta?.languages
    ? LANGUAGES.filter((l) => meta.languages[l.code]).map((l) => ({
        pack: l,
        ...Object.values(meta.languages[l.code]).reduce((a, c) => ({ vocab: a.vocab + c.vocab, grammar: a.grammar + c.grammar, scenes: a.scenes + c.scenes }), { vocab: 0, grammar: 0, scenes: 0 }),
      }))
    : null;

  return (
    <div className="space-y-6">
      <PageHeader kicker="Informazioni" icon={<Award className="h-5 w-5" />} title="Crediti" subtitle="Da dove vengono codice, voce e contenuti." />
      <Card>
        <CardContent className="space-y-2 p-5 text-sm leading-relaxed">
          <p>
            <strong>Loquela</strong> nasce da Tebiki (un'app per il giapponese) come corso di tedesco, ed è diventata un'app per più lingue. Il nome è la parola di Dante per «parlata»: «La tua loquela ti fa manifesto» (Inferno, X). I contenuti
            (lessico, grammatica, situazioni, esercizi, regole di pronuncia e del genere) sono stati scritti per questo progetto per chi parla italiano, con livelli
            orientati al Quadro comune europeo.
          </p>
          {perLanguage ? (
            <ul className="text-muted-foreground">
              {perLanguage.map((l) => (
                <li key={l.pack.code}>
                  <strong className="text-foreground">{fullName(l.pack)}</strong>: {l.vocab} parole, {l.grammar} argomenti di grammatica, {l.scenes} situazioni.
                </li>
              ))}
              <li className="mt-1 text-xs">Generati il {new Date(meta!.generatedAt).toLocaleDateString("it-IT")}.</li>
            </ul>
          ) : null}
          <p className="text-muted-foreground">
            Per aggiungere parole o argomenti modifica i file in <code>content/&lt;lingua&gt;/</code> e ricostruisci con <code>docker compose up -d --build</code>.
          </p>
        </CardContent>
      </Card>
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-3 py-1.5">Componente</th>
              <th className="px-3 py-1.5">Uso</th>
              <th className="px-3 py-1.5">Licenza</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {CREDITS.map((c) => (
              <tr key={c.name}>
                <td className="px-3 py-1.5 font-medium">{c.name}</td>
                <td className="px-3 py-1.5">{c.role}</td>
                <td className="px-3 py-1.5 whitespace-nowrap">{c.licence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

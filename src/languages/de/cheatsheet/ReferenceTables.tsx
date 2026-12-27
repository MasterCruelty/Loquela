import type { ReactNode } from "react";
import { SpeakButton } from "@/components/lang/bits";
import { cn } from "@/lib/browser/className";

/** Simple bordered table: first row is the header, cells may hold nodes. */
function Table({ title, note, head, rows, speakColumn }: { title?: string; note?: ReactNode; head: string[]; rows: ReactNode[][]; speakColumn?: number }) {
  return (
    <section className="space-y-2">
      {title ? <h3 className="font-display text-lg font-semibold">{title}</h3> : null}
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              {head.map((h, i) => (
                <th key={i} className="px-3 py-1.5 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={cn("px-3 py-1.5 align-top", c === 0 && "font-medium")} lang={c === 0 || c === speakColumn ? "de" : undefined}>
                    {c === speakColumn && typeof cell === "string" ? (
                      <span className="inline-flex items-center gap-1">
                        {cell}
                        <SpeakButton text={cell} />
                      </span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? <p className="text-xs text-muted-foreground">{note}</p> : null}
    </section>
  );
}

const m = (t: string) => <span className="g-m">{t}</span>;
const f = (t: string) => <span className="g-f">{t}</span>;
const n = (t: string) => <span className="g-n">{t}</span>;

/** Cases: what each is for, articles, question words. */
export function CasesPanel() {
  return (
    <div className="space-y-6">
      <Table
        title="I quattro casi"
        head={["caso", "funzione", "domanda", "esempio"]}
        rows={[
          ["Nominativ", "soggetto; dopo sein, werden, bleiben", "wer? was?", <span lang="de">Der Mann ist Arzt.</span>],
          ["Akkusativ", "complemento oggetto; dopo für, ohne, durch, gegen, um", "wen? was?", <span lang="de">Ich sehe den Mann.</span>],
          ["Dativ", "complemento di termine; dopo mit, bei, von, zu, aus, nach, seit", "wem?", <span lang="de">Ich helfe dem Mann.</span>],
          ["Genitiv", "specificazione, possesso; dopo wegen, trotz, während", "wessen?", <span lang="de">Das Auto des Mannes.</span>],
        ]}
      />
      <Table
        title="Articolo determinativo"
        head={["", "maschile", "femminile", "neutro", "plurale"]}
        rows={[
          ["Nom.", m("der"), f("die"), n("das"), "die"],
          ["Akk.", m("den"), f("die"), n("das"), "die"],
          ["Dat.", m("dem"), f("der"), n("dem"), "den (+n)"],
          ["Gen.", m("des (+s)"), f("der"), n("des (+s)"), "der"],
        ]}
        note="Anche dieser, jeder, welcher, jener seguono queste desinenze: dieser, diesen, diesem, dieses…"
      />
      <Table
        title="Articolo indeterminativo, kein, possessivi"
        head={["", "maschile", "femminile", "neutro", "plurale (kein/mein)"]}
        rows={[
          ["Nom.", m("ein"), f("eine"), n("ein"), "keine"],
          ["Akk.", m("einen"), f("eine"), n("ein"), "keine"],
          ["Dat.", m("einem"), f("einer"), n("einem"), "keinen (+n)"],
          ["Gen.", m("eines (+s)"), f("einer"), n("eines (+s)"), "keiner"],
        ]}
        note="I possessivi (mein, dein, sein, ihr, unser, euer, Ihr) prendono le stesse desinenze: meinen, ihrem, unserer…"
      />
    </div>
  );
}

/** Personal, reflexive, possessive and relative pronouns. */
export function PronounsPanel() {
  return (
    <div className="space-y-6">
      <Table
        title="Pronomi personali"
        head={["Nominativ", "Akkusativ", "Dativ", "italiano"]}
        rows={[
          ["ich", "mich", "mir", "io / mi / mi, a me"],
          ["du", "dich", "dir", "tu / ti / ti, a te"],
          ["er", "ihn", "ihm", "lui / lo / gli"],
          ["sie", "sie", "ihr", "lei / la / le"],
          ["es", "es", "ihm", "esso"],
          ["wir", "uns", "uns", "noi / ci / ci"],
          ["ihr", "euch", "euch", "voi / vi / vi"],
          ["sie", "sie", "ihnen", "loro / li, le / gli, a loro"],
          ["Sie", "Sie", "Ihnen", "Lei (cortesia) / La / Le"],
        ]}
      />
      <Table
        title="Pronomi riflessivi"
        head={["persona", "Akkusativ", "Dativ", "esempio"]}
        rows={[
          ["ich", "mich", "mir", <span lang="de">Ich wasche mich / mir die Hände.</span>],
          ["du", "dich", "dir", <span lang="de">Beeil dich!</span>],
          ["er/sie/es", "sich", "sich", <span lang="de">Er freut sich.</span>],
          ["wir", "uns", "uns", <span lang="de">Wir treffen uns.</span>],
          ["ihr", "euch", "euch", <span lang="de">Erholt euch gut!</span>],
          ["sie/Sie", "sich", "sich", <span lang="de">Setzen Sie sich!</span>],
        ]}
      />
      <Table
        title="Possessivi (forma base)"
        head={["persona", "possessivo", "esempio"]}
        rows={[
          ["ich", "mein", <span lang="de">mein Vater, meine Mutter</span>],
          ["du", "dein", <span lang="de">dein Auto</span>],
          ["er / es", "sein", <span lang="de">Peter und seine Frau</span>],
          ["sie (lei)", "ihr", <span lang="de">Anna und ihr Mann</span>],
          ["wir", "unser", <span lang="de">unsere Wohnung</span>],
          ["ihr", "euer", <span lang="de">eure Kinder</span>],
          ["sie (loro)", "ihr", <span lang="de">ihre Eltern</span>],
          ["Sie", "Ihr", <span lang="de">Ihr Pass, bitte</span>],
        ]}
      />
      <Table
        title="Pronomi relativi"
        head={["", "maschile", "femminile", "neutro", "plurale"]}
        rows={[
          ["Nom.", m("der"), f("die"), n("das"), "die"],
          ["Akk.", m("den"), f("die"), n("das"), "die"],
          ["Dat.", m("dem"), f("der"), n("dem"), <strong>denen</strong>],
          ["Gen.", m("dessen"), f("deren"), n("dessen"), <strong>deren</strong>],
        ]}
        note="Genere e numero dal nome a cui si riferiscono; caso dalla funzione nella relativa. Verbo in fondo."
      />
      <Table
        title="Pronomi interrogativi"
        head={["", "persone", "cose"]}
        rows={[
          ["Nom.", "wer?", "was?"],
          ["Akk.", "wen?", "was?"],
          ["Dat.", "wem?", "(wo + preposizione: womit?)"],
          ["Gen.", "wessen?", "—"],
        ]}
      />
    </div>
  );
}

/** Prepositions grouped by case. */
export function PrepositionsPanel() {
  return (
    <div className="space-y-6">
      <Table
        title="Con l'accusativo"
        head={["preposizione", "significato", "esempio"]}
        rows={[
          ["durch", "attraverso", <span lang="de">durch den Park</span>],
          ["für", "per", <span lang="de">für meinen Sohn</span>],
          ["gegen", "contro; verso (ora)", <span lang="de">gegen acht Uhr</span>],
          ["ohne", "senza", <span lang="de">ohne Zucker</span>],
          ["um", "intorno a; alle (ore)", <span lang="de">um 8 Uhr</span>],
          ["bis", "fino a", <span lang="de">bis Montag</span>],
          ["entlang", "lungo (posposto)", <span lang="de">den Fluss entlang</span>],
        ]}
        note="Mnemonica: DOGFUB (durch, ohne, gegen, für, um, bis)."
      />
      <Table
        title="Con il dativo"
        head={["preposizione", "significato", "esempio"]}
        rows={[
          ["aus", "da (provenienza), fuori da", <span lang="de">aus Italien, aus dem Haus</span>],
          ["bei", "presso, da (stato)", <span lang="de">beim Arzt, bei Oma</span>],
          ["mit", "con", <span lang="de">mit dem Bus</span>],
          ["nach", "dopo; a (città, paesi)", <span lang="de">nach dem Essen, nach Wien</span>],
          ["seit", "da (tempo)", <span lang="de">seit einem Jahr</span>],
          ["von", "da, di", <span lang="de">vom Bahnhof</span>],
          ["zu", "a, da (moto verso)", <span lang="de">zum Arzt, zur Arbeit</span>],
          ["gegenüber", "di fronte a", <span lang="de">gegenüber dem Rathaus</span>],
          ["außer", "tranne", <span lang="de">außer mir</span>],
        ]}
      />
      <Table
        title="Con dativo (wo?) o accusativo (wohin?)"
        head={["preposizione", "significato", "wo? + Dat", "wohin? + Akk"]}
        rows={[
          ["in", "in, a", <span lang="de">im Kino</span>, <span lang="de">ins Kino</span>],
          ["an", "a, su (contatto laterale)", <span lang="de">an der Wand</span>, <span lang="de">an die Wand</span>],
          ["auf", "su (sopra, contatto)", <span lang="de">auf dem Tisch</span>, <span lang="de">auf den Tisch</span>],
          ["über", "sopra (senza contatto)", <span lang="de">über dem Sofa</span>, <span lang="de">über das Sofa</span>],
          ["unter", "sotto", <span lang="de">unter dem Bett</span>, <span lang="de">unter das Bett</span>],
          ["vor", "davanti a", <span lang="de">vor dem Haus</span>, <span lang="de">vor das Haus</span>],
          ["hinter", "dietro", <span lang="de">hinter der Tür</span>, <span lang="de">hinter die Tür</span>],
          ["neben", "accanto a", <span lang="de">neben dem Bett</span>, <span lang="de">neben das Bett</span>],
          ["zwischen", "tra", <span lang="de">zwischen den Häusern</span>, <span lang="de">zwischen die Häuser</span>],
        ]}
      />
      <Table
        title="Con il genitivo"
        head={["preposizione", "significato", "esempio"]}
        rows={[
          ["wegen", "a causa di", <span lang="de">wegen des Regens</span>],
          ["trotz", "nonostante", <span lang="de">trotz des Wetters</span>],
          ["während", "durante", <span lang="de">während der Fahrt</span>],
          ["(an)statt", "invece di", <span lang="de">statt eines Autos</span>],
          ["innerhalb / außerhalb", "entro / fuori da", <span lang="de">innerhalb einer Woche</span>],
          ["aufgrund", "a causa di", <span lang="de">aufgrund des Streiks</span>],
        ]}
      />
      <Table
        title="Contrazioni"
        head={["forma", "=", "forma", "="]}
        rows={[
          ["am", "an dem", "ans", "an das"],
          ["im", "in dem", "ins", "in das"],
          ["beim", "bei dem", "vom", "von dem"],
          ["zum", "zu dem", "zur", "zu der"],
        ]}
      />
    </div>
  );
}

/** Connectors and the position of the verb they cause. */
export function ConnectorsPanel() {
  return (
    <div className="space-y-6">
      <Table
        title="Posizione 0: il verbo resta al 2° posto"
        head={["connettivo", "significato", "esempio"]}
        rows={[
          ["und", "e", <span lang="de">…, und ich gehe nach Hause.</span>],
          ["aber", "ma", <span lang="de">…, aber ich habe keine Zeit.</span>],
          ["oder", "o", <span lang="de">…, oder wir bleiben hier.</span>],
          ["denn", "perché (spiegazione)", <span lang="de">…, denn ich bin müde.</span>],
          ["sondern", "ma, bensì (dopo negazione)", <span lang="de">nicht heute, sondern morgen</span>],
        ]}
      />
      <Table
        title="Avverbi in posizione 1: verbo subito dopo, poi il soggetto"
        head={["connettivo", "significato", "esempio"]}
        rows={[
          ["deshalb / deswegen / darum", "perciò", <span lang="de">…, deshalb bleibe ich zu Hause.</span>],
          ["trotzdem / dennoch", "lo stesso, tuttavia", <span lang="de">…, trotzdem gehen wir spazieren.</span>],
          ["dann / danach", "poi / dopo", <span lang="de">Dann essen wir.</span>],
          ["sonst", "altrimenti", <span lang="de">…, sonst verpasst du den Zug.</span>],
          ["außerdem", "inoltre", <span lang="de">Außerdem ist es billig.</span>],
          ["also / folglich", "quindi / di conseguenza", <span lang="de">Also kommst du nicht?</span>],
        ]}
      />
      <Table
        title="Subordinanti: verbo in fondo"
        head={["connettivo", "significato", "esempio"]}
        rows={[
          ["weil / da", "perché / poiché", <span lang="de">…, weil ich krank bin.</span>],
          ["dass", "che", <span lang="de">…, dass er kommt.</span>],
          ["ob", "se (domanda indiretta)", <span lang="de">…, ob er kommt.</span>],
          ["wenn", "se; quando (ripetuto, futuro)", <span lang="de">Wenn ich Zeit habe, …</span>],
          ["als", "quando (una volta nel passato)", <span lang="de">Als ich Kind war, …</span>],
          ["obwohl", "benché", <span lang="de">Obwohl es regnet, …</span>],
          ["damit", "affinché", <span lang="de">…, damit du mich verstehst.</span>],
          ["bevor / nachdem", "prima che / dopo che", <span lang="de">Nachdem wir gegessen hatten, …</span>],
          ["während", "mentre", <span lang="de">Während ich koche, …</span>],
          ["seit(dem)", "da quando", <span lang="de">Seit ich hier wohne, …</span>],
          ["bis / sobald", "finché (non) / appena", <span lang="de">…, sobald ich ankomme.</span>],
          ["falls", "nel caso in cui", <span lang="de">Falls es regnet, …</span>],
          ["indem", "(modo) facendo…", <span lang="de">…, indem man viel übt.</span>],
          ["sodass", "così che", <span lang="de">…, sodass wir zu spät kamen.</span>],
          ["als ob", "come se (+ Konj. II)", <span lang="de">…, als ob er nichts wüsste.</span>],
          ["W-Wort", "domanda indiretta", <span lang="de">Weißt du, wo er wohnt?</span>],
          ["Relativpronomen", "che, il quale", <span lang="de">der Mann, der hier wohnt</span>],
        ]}
        note="Se la subordinata viene prima, la principale comincia con il verbo: «Weil es regnet, bleiben wir zu Hause»."
      />
      <Table
        title="Connettivi doppi"
        head={["connettivo", "significato", "esempio"]}
        rows={[
          ["sowohl … als auch", "sia … sia", <span lang="de">sowohl Bier als auch Wein</span>],
          ["weder … noch", "né … né", <span lang="de">weder Zeit noch Geld</span>],
          ["entweder … oder", "o … o", <span lang="de">entweder heute oder morgen</span>],
          ["zwar … aber", "sì … ma", <span lang="de">zwar teuer, aber gut</span>],
          ["nicht nur … sondern auch", "non solo … ma anche", <span lang="de">nicht nur schön, sondern auch billig</span>],
          ["je … desto", "più … più", <span lang="de">Je mehr ich übe, desto besser spreche ich.</span>],
        ]}
      />
    </div>
  );
}

/** Numbers, ordinals, time and dates. */
export function NumbersPanel() {
  const numbers: Array<[string, string]> = [
    ["0", "null"], ["1", "eins"], ["2", "zwei"], ["3", "drei"], ["4", "vier"], ["5", "fünf"], ["6", "sechs"], ["7", "sieben"],
    ["8", "acht"], ["9", "neun"], ["10", "zehn"], ["11", "elf"], ["12", "zwölf"], ["13", "dreizehn"], ["16", "sechzehn"],
    ["17", "siebzehn"], ["20", "zwanzig"], ["21", "einundzwanzig"], ["30", "dreißig"], ["40", "vierzig"], ["60", "sechzig"],
    ["70", "siebzig"], ["99", "neunundneunzig"], ["100", "hundert"], ["101", "hunderteins"], ["1000", "tausend"], ["2026", "zweitausendsechsundzwanzig"],
  ];
  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h3 className="font-display text-lg font-semibold">Numeri</h3>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4">
          {numbers.map(([digit, word]) => (
            <div key={digit} className="flex items-center gap-2 rounded-md border px-2 py-1">
              <span className="w-12 text-right font-mono text-sm text-muted-foreground">{digit}</span>
              <span className="flex-1 text-sm font-medium" lang="de">{word}</span>
              <SpeakButton text={word} />
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">Da 21 a 99 l'unità viene prima della decina: 47 = sieben-und-vierzig.</p>
      </section>
      <Table
        title="Ordinali"
        speakColumn={1}
        head={["", "forma", "nota"]}
        rows={[
          ["1.", "der erste", "irregolare"],
          ["2.", "der zweite", "-te"],
          ["3.", "der dritte", "irregolare"],
          ["7.", "der siebte", "senza -en"],
          ["8.", "der achte", "una sola t"],
          ["19.", "der neunzehnte", "fino a 19: -te"],
          ["20.", "der zwanzigste", "da 20: -ste"],
        ]}
        note="Data: «Heute ist der 3. Mai» (der dritte); «am 3. Mai» (am dritten)."
      />
      <Table
        title="L'ora"
        speakColumn={1}
        head={["ora", "informale", "formale (radio, orari)"]}
        rows={[
          ["8:00", "acht Uhr", "acht Uhr"],
          ["8:15", "Viertel nach acht", "acht Uhr fünfzehn"],
          ["8:30", "halb neun", "acht Uhr dreißig"],
          ["8:45", "Viertel vor neun", "acht Uhr fünfundvierzig"],
          ["8:20", "zwanzig nach acht", "acht Uhr zwanzig"],
          ["8:35", "fünf nach halb neun", "acht Uhr fünfunddreißig"],
        ]}
        note="Attenzione: «halb neun» = 8:30. In Baviera si sente anche «Viertel neun» (8:15) e «dreiviertel neun» (8:45)."
      />
      <Table
        title="Espressioni di tempo"
        head={["tedesco", "italiano"]}
        rows={[
          ["um 8 Uhr", "alle 8"],
          ["am Montag / am Wochenende", "lunedì / nel fine settimana"],
          ["im Mai / im Sommer", "a maggio / d'estate"],
          ["vor zwei Jahren", "due anni fa"],
          ["seit drei Monaten", "da tre mesi"],
          ["in einer Woche", "tra una settimana"],
          ["montags / abends", "il lunedì / la sera (abitualmente)"],
          ["jeden Tag / jede Woche", "ogni giorno / ogni settimana"],
        ]}
      />
    </div>
  );
}

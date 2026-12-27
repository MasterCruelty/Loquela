import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { RefTable, T } from "@/components/lang/RefTable";
import { conjugate } from "../conjugate";

const form = (verb: string, tense: string, person: number) => conjugate(verb)?.tenses.find((t) => t.id === tense)?.forms[person] ?? "";

/** Ser and estar: when to use which. */
export function SerEstarPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Ser: che cosa è"
        head={["uso", "esempio", "italiano"]}
        rows={[
          ["identità, nome, professione", <T>Soy Roberto. Soy ingeniero.</T>, "Sono Roberto. Sono ingegnere."],
          ["origine, nazionalità", <T>Somos de Milán.</T>, "Siamo di Milano."],
          ["caratteristiche stabili", <T>Madrid es grande.</T>, "Madrid è grande."],
          ["materia, possesso", <T>La mesa es de madera. Es mío.</T>, "Il tavolo è di legno. È mio."],
          ["ora, data, prezzo totale", <T>Son las tres. Hoy es lunes. Son diez euros.</T>, "Sono le tre. Oggi è lunedì. Sono dieci euro."],
          ["dove si svolge un evento", <T>La fiesta es en mi casa.</T>, "La festa è (si fa) a casa mia."],
          ["passivo", <T>Fue construido en 1900.</T>, "Fu costruito nel 1900."],
        ]}
      />
      <RefTable
        title="Estar: come sta, dove si trova"
        head={["uso", "esempio", "italiano"]}
        rows={[
          ["posizione di persone e cose", <T>El museo está en el centro.</T>, "Il museo si trova in centro."],
          ["stato, condizione momentanea", <T>Estoy cansado. La sopa está fría.</T>, "Sono stanco. La minestra è fredda."],
          ["azione in corso (+ gerundio)", <T>Estoy trabajando.</T>, "Sto lavorando."],
          ["risultato (+ participio)", <T>La puerta está cerrada.</T>, "La porta è chiusa."],
          ["con bien / mal", <T>Está bien. Todo está mal.</T>, "Va bene. È tutto sbagliato."],
        ]}
        note="Alcuni aggettivi cambiano significato: ser listo (essere intelligente) / estar listo (essere pronto); ser aburrido (essere noioso) / estar aburrido (annoiarsi); ser malo (cattivo) / estar malo (malato)."
      />
      <RefTable
        title="Hay / está"
        head={["forma", "uso", "esempio"]}
        rows={[
          ["hay", "esistenza di qualcosa di indeterminato (un, una, numeri, niente articolo)", <T>Hay un bar en la esquina. Hay tres bancos.</T>],
          ["está / están", "posizione di qualcosa di determinato (el, la, nomi propri)", <T>El bar está en la esquina.</T>],
        ]}
      />
    </div>
  );
}

/** Por and para. */
export function PorParaPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Para: verso un fine"
        head={["uso", "esempio", "italiano"]}
        rows={[
          ["scopo (+ infinito)", <T>Estudio para aprobar.</T>, "Studio per essere promosso."],
          ["destinatario", <T>Este regalo es para ti.</T>, "Questo regalo è per te."],
          ["direzione, destinazione", <T>Salgo para Madrid.</T>, "Parto per Madrid."],
          ["scadenza", <T>Lo necesito para el lunes.</T>, "Mi serve entro lunedì."],
          ["opinione", <T>Para mí, es demasiado caro.</T>, "Per me è troppo caro."],
        ]}
      />
      <RefTable
        title="Por: causa, mezzo, percorso"
        head={["uso", "esempio", "italiano"]}
        rows={[
          ["causa, motivo", <T>Lo hago por ti. Gracias por todo.</T>, "Lo faccio per te (a causa tua). Grazie di tutto."],
          ["mezzo", <T>Te lo mando por correo.</T>, "Te lo mando per posta."],
          ["attraverso, per (luogo)", <T>Paseamos por el parque.</T>, "Passeggiamo per il parco."],
          ["tempo approssimativo, parte del giorno", <T>por la mañana, por la noche</T>, "di mattina, di sera"],
          ["scambio, prezzo", <T>Lo compré por diez euros.</T>, "L'ho comprato per dieci euro."],
          ["agente del passivo", <T>Escrito por Cervantes.</T>, "Scritto da Cervantes."],
        ]}
      />
    </div>
  );
}

/** Personal pronouns and their positions. */
export function PronounsPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Pronomi personali"
        head={["soggetto", "complemento diretto", "complemento indiretto", "riflessivo", "dopo preposizione"]}
        rows={[
          ["yo", "me", "me", "me", "mí (conmigo)"],
          ["tú", "te", "te", "te", "ti (contigo)"],
          ["él / ella / usted", "lo / la", "le (se)", "se", "él / ella / usted"],
          ["nosotros/as", "nos", "nos", "nos", "nosotros/as"],
          ["vosotros/as", "os", "os", "os", "vosotros/as"],
          ["ellos / ellas / ustedes", "los / las", "les (se)", "se", "ellos / ellas / ustedes"],
        ]}
        note="Prima il pronome indiretto, poi il diretto: me lo, te la. Le e les davanti a lo, la, los, las diventano se: se lo doy (glielo do)."
      />
      <RefTable
        title="Dove va il pronome"
        head={["forma del verbo", "posizione", "esempio"]}
        rows={[
          ["verbo coniugato", "prima, staccato", <T>Te lo digo mañana.</T>],
          ["infinito, gerundio", "attaccato in fondo (o prima del verbo coniugato)", <T>Voy a decírtelo. / Te lo voy a decir.</T>],
          ["imperativo affermativo", "attaccato in fondo, spesso con accento", <T>¡Dímelo! ¡Siéntate!</T>],
          ["imperativo negativo", "prima, staccato", <T>¡No me lo digas! ¡No te sientes!</T>],
        ]}
      />
      <RefTable
        title="Usted: la forma di cortesia"
        head={["", "singolare", "plurale"]}
        rows={[
          ["pronome", "usted (Ud.)", "ustedes (Uds.)"],
          ["verbo", "3ª persona singolare: ¿Cómo está usted?", "3ª plurale: ¿Cómo están ustedes?"],
          ["possessivo", "su, suyo", "su, suyo"],
        ]}
        note="Diversamente dall'italiano «Lei», usted è grammaticalmente di terza persona maschile o femminile secondo chi è: usted está cansado / cansada. In America Latina ustedes sostituisce vosotros anche tra amici."
      />
    </div>
  );
}

/** Past tenses: which one. */
export function PastPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Tre passati"
        head={["tempo", "quando", "parole chiave", "esempio"]}
        rows={[
          ["pretérito perfecto (he comido)", "periodo non ancora concluso, esperienza", "hoy, esta semana, este año, ya, todavía no, nunca, alguna vez", <T>Hoy he comido paella.</T>],
          ["pretérito indefinido (comí)", "azione conclusa in un tempo concluso", "ayer, anoche, el año pasado, en 2010, hace dos días", <T>Ayer comí paella.</T>],
          ["pretérito imperfecto (comía)", "descrizione, abitudine, sfondo", "antes, de niño, siempre, todos los días, mientras", <T>De niño comía paella los domingos.</T>],
        ]}
        note="In gran parte dell'America Latina e in Galizia si usa l'indefinido anche dove la Spagna usa il perfecto: «Hoy comí paella»."
      />
    </div>
  );
}

/** When the subjunctive is needed. */
export function SubjunctivePanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Il congiuntivo: quando"
        head={["dopo", "esempio", "italiano"]}
        rows={[
          ["desiderio, volontà (querer que, esperar que, ojalá)", <T>Quiero que vengas.</T>, "Voglio che tu venga."],
          ["emozione (me alegra que, siento que, me molesta que)", <T>Me alegra que estés aquí.</T>, "Mi fa piacere che tu sia qui."],
          ["consiglio, ordine, permesso (te aconsejo que, te pido que)", <T>Te pido que me ayudes.</T>, "Ti chiedo di aiutarmi."],
          ["dubbio, negazione di opinione (no creo que, dudo que)", <T>No creo que llueva.</T>, "Non credo che piova."],
          ["giudizi impersonali (es importante que, es necesario que)", <T>Es importante que lo sepas.</T>, "È importante che tu lo sappia."],
          ["cuando + futuro", <T>Cuando llegues, llámame.</T>, "Quando arrivi (arriverai), chiamami."],
          ["para que, antes de que, sin que, aunque (ipotetico)", <T>Te lo explico para que lo entiendas.</T>, "Te lo spiego perché tu lo capisca."],
        ]}
      />
      <RefTable
        title="Indicativo, non congiuntivo"
        head={["dopo", "esempio", "attenzione"]}
        rows={[
          ["creo que, pienso que, me parece que", <T>Creo que tienes razón.</T>, "In italiano «credo che tu abbia»: in spagnolo indicativo."],
          ["es verdad que, es evidente que", <T>Es verdad que es caro.</T>, "Certezza: indicativo."],
          ["cuando + presente abituale o passato", <T>Cuando llueve, me quedo en casa.</T>, "Abitudine: indicativo."],
          ["si + presente (periodo reale)", <T>Si tengo tiempo, voy.</T>, "Mai si + congiuntivo presente."],
        ]}
      />
      <RefTable
        title="Periodo ipotetico"
        head={["tipo", "struttura", "esempio"]}
        rows={[
          ["reale", "si + presente → presente / futuro / imperativo", <T>Si llueve, no salgo.</T>],
          ["possibile", "si + congiuntivo imperfetto → condizionale", <T>Si tuviera dinero, viajaría.</T>],
          ["irreale nel passato", "si + congiuntivo trapassato → condizionale passato", <T>Si hubiera sabido, habría venido.</T>],
        ]}
      />
    </div>
  );
}

/** Connectors. */
export function ConnectorsPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Connettivi"
        head={["spagnolo", "italiano", "esempio"]}
        rows={[
          ["y (e davanti a i-/hi-)", "e", <T>padres e hijos</T>],
          ["o (u davanti a o-/ho-)", "o", <T>siete u ocho</T>],
          ["pero / sino", "ma / bensì (dopo una negazione)", <T>No es caro, sino barato.</T>],
          ["porque / como", "perché / siccome (a inizio frase)", <T>Como llovía, me quedé.</T>],
          ["así que / por eso", "quindi / per questo", <T>Estaba cansado, así que me fui.</T>],
          ["aunque", "anche se, benché", <T>Aunque es tarde, salgo.</T>],
          ["sin embargo / no obstante", "tuttavia", <T>Es caro; sin embargo, lo compro.</T>],
          ["en cambio", "invece", <T>Yo trabajo; él, en cambio, descansa.</T>],
          ["además", "inoltre", <T>Además, es barato.</T>],
          ["por lo tanto", "pertanto", <T>Por lo tanto, no iremos.</T>],
          ["mientras (que)", "mentre", <T>Mientras cocino, escucho música.</T>],
          ["en cuanto", "appena", <T>En cuanto llegue, te aviso.</T>],
          ["a pesar de (que)", "nonostante", <T>A pesar de la lluvia, salimos.</T>],
          ["es decir", "cioè", <T>Es decir, no vienes.</T>],
          ["o sea", "cioè (parlato)", <T>O sea, que no vienes.</T>],
        ]}
      />
    </div>
  );
}

/** Numbers and time. */
export function NumbersPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Numeri"
        head={["numero", "spagnolo", "nota"]}
        rows={[
          ["1", "uno (un, una)", "un libro, una casa"],
          ["11–15", "once, doce, trece, catorce, quince", ""],
          ["16–19", "dieciséis, diecisiete, dieciocho, diecinueve", "una parola sola"],
          ["21–29", "veintiuno, veintidós, veintitrés…", "una parola sola: veintitrés"],
          ["31", "treinta y uno", "dal 31 in tre parole: treinta y dos"],
          ["100", "cien / ciento", "cien da solo o davanti a un nome; ciento uno, ciento veinte"],
          ["200–900", "doscientos/as, trescientos, quinientos, setecientos, novecientos", "concordano: doscientas personas"],
          ["1000", "mil", "dos mil (mai «dos miles»)"],
          ["1 000 000", "un millón (de)", "un millón de euros"],
        ]}
      />
      <RefTable
        title="L'ora"
        head={["ora", "spagnolo"]}
        rows={[
          ["1:00", "Es la una."],
          ["3:00", "Son las tres."],
          ["3:15", "Son las tres y cuarto."],
          ["3:30", "Son las tres y media."],
          ["3:45", "Son las cuatro menos cuarto."],
          ["alle 8", "a las ocho"],
          ["di mattina / pomeriggio / sera", "de la mañana / de la tarde / de la noche"],
        ]}
        speakColumn={1}
      />
    </div>
  );
}

/** The most common irregular verbs, searchable. */
export function IrregularVerbs() {
  const [query, setQuery] = useState("");
  const verbs = ["ser", "estar", "ir", "haber", "tener", "hacer", "poder", "poner", "querer", "saber", "venir", "decir", "dar", "ver", "salir", "traer", "caer", "oír", "conducir", "conocer", "pedir", "dormir", "sentir", "pensar", "volver", "jugar", "seguir", "elegir", "leer", "construir", "andar", "caber", "valer", "morir", "escribir", "abrir", "romper"];
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return verbs
      .map((v) => ({ v, yo: form(v, "presente", 0), pret: form(v, "indefinido", 2), fut: form(v, "futuro", 0), subj: form(v, "subjuntivo", 0), part: conjugate(v)?.participle ?? "" }))
      .filter((r) => !q || Object.values(r).some((x) => x.includes(q)));
  }, [query]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="space-y-3">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cerca un verbo o una forma (tuvo, hecho)…" lang="es" />
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-3 py-1.5">infinito</th>
              <th className="px-3 py-1.5">presente (yo)</th>
              <th className="px-3 py-1.5">indefinido (él)</th>
              <th className="px-3 py-1.5">futuro (yo)</th>
              <th className="hidden px-3 py-1.5 sm:table-cell">subjuntivo (yo)</th>
              <th className="px-3 py-1.5">participio</th>
            </tr>
          </thead>
          <tbody className="divide-y" lang="es">
            {rows.map((r) => (
              <tr key={r.v}>
                <td className="px-3 py-1 font-medium">{r.v}</td>
                <td className="px-3 py-1">{r.yo}</td>
                <td className="px-3 py-1">{r.pret}</td>
                <td className="px-3 py-1">{r.fut}</td>
                <td className="hidden px-3 py-1 sm:table-cell">{r.subj}</td>
                <td className="px-3 py-1">{r.part}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

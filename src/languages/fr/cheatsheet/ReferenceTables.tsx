import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { RefTable, T } from "@/components/lang/RefTable";
import { conjugate } from "../conjugate";

const form = (verb: string, tense: string, person: number) => conjugate(verb)?.tenses.find((t) => t.id === tense)?.forms[person] ?? "";

/** Articles: definite, indefinite, partitive, contracted. */
export function ArticlesPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Articoli"
        head={["tipo", "maschile", "femminile", "davanti a vocale", "plurale"]}
        rows={[
          ["determinativo", <T>le livre</T>, <T>la table</T>, <T>l'ami, l'école</T>, <T>les livres</T>],
          ["indeterminativo", <T>un livre</T>, <T>une table</T>, <T>un ami, une amie</T>, <T>des livres</T>],
          ["partitivo (un po' di)", <T>du pain</T>, <T>de la viande</T>, <T>de l'eau</T>, <T>des pâtes</T>],
        ]}
        note="Il partitivo non ha equivalente obbligatorio in italiano: «mangio pane» → je mange du pain. Dopo una negazione e dopo le quantità diventa de / d': je ne mange pas de viande, beaucoup de pain."
      />
      <RefTable
        title="Preposizione + articolo"
        head={["", "+ le", "+ la", "+ l'", "+ les"]}
        rows={[
          ["à", <T>au cinéma</T>, <T>à la gare</T>, <T>à l'hôtel</T>, <T>aux États-Unis</T>],
          ["de", <T>du centre</T>, <T>de la ville</T>, <T>de l'hôpital</T>, <T>des enfants</T>],
        ]}
        note="Con la e l' non si contrae: à la plage, de l'eau."
      />
      <RefTable
        title="Paesi e città"
        head={["luogo", "in / a", "da"]}
        rows={[
          ["città", <T>à Paris, à Milan</T>, <T>de Paris, d'Italie</T>],
          ["paese femminile (-e)", <T>en France, en Italie</T>, <T>de France</T>],
          ["paese maschile", <T>au Japon, au Canada</T>, <T>du Japon</T>],
          ["paese plurale", <T>aux États-Unis</T>, <T>des États-Unis</T>],
        ]}
      />
    </div>
  );
}

/** Personal pronouns and their order. */
export function PronounsPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Pronomi personali"
        head={["soggetto", "oggetto diretto", "indiretto", "tonico", "italiano"]}
        rows={[
          ["je", <T>me (m')</T>, <T>me (m')</T>, <T>moi</T>, "io, mi, me"],
          ["tu", <T>te (t')</T>, <T>te (t')</T>, <T>toi</T>, "tu, ti, te"],
          ["il", <T>le (l')</T>, <T>lui</T>, <T>lui</T>, "lui, lo, gli"],
          ["elle", <T>la (l')</T>, <T>lui</T>, <T>elle</T>, "lei, la, le"],
          ["on", "—", "—", <T>soi</T>, "si, noi (parlato)"],
          ["nous", <T>nous</T>, <T>nous</T>, <T>nous</T>, "noi, ci"],
          ["vous", <T>vous</T>, <T>vous</T>, <T>vous</T>, "voi, Lei, vi"],
          ["ils", <T>les</T>, <T>leur</T>, <T>eux</T>, "loro, li, gli"],
          ["elles", <T>les</T>, <T>leur</T>, <T>elles</T>, "loro, le, gli"],
        ]}
        note="Il soggetto è obbligatorio: «parlo» → je parle. Il pronome tonico si usa da solo e dopo preposizione: Moi, je… / avec toi / C'est lui."
      />
      <RefTable
        title="Y e en"
        head={["pronome", "sostituisce", "esempio", "italiano"]}
        rows={[
          ["y", "à + cosa; un luogo", <T>Tu vas à Lyon ? Oui, j'y vais.</T>, "Ci vado."],
          ["en", "de + cosa; una quantità", <T>Tu veux du café ? Oui, j'en veux. J'en ai deux.</T>, "Ne voglio. Ne ho due."],
        ]}
      />
      <RefTable
        title="Ordine dei pronomi davanti al verbo"
        head={["1", "2", "3", "4", "5"]}
        rows={[
          [<T>me, te, se, nous, vous</T>, <T>le, la, les</T>, <T>lui, leur</T>, <T>y</T>, <T>en</T>],
          [<T>Il me le donne.</T>, <T>Je le lui donne.</T>, <T>Je leur en parle.</T>, <T>Il y en a.</T>, ""],
        ]}
        note="All'imperativo affermativo i pronomi vanno dopo, con il trattino, e me / te diventano moi / toi: Donne-le-moi ! Ma: Ne me le donne pas."
      />
    </div>
  );
}

/** Passé composé, imparfait and the agreement of the participle. */
export function PastPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Passé composé o imparfait?"
        head={["tempo", "uso", "esempio", "italiano"]}
        rows={[
          ["passé composé", "azione conclusa, puntuale, una serie di fatti", <T>Hier, j'ai visité le Louvre.</T>, "Ieri ho visitato il Louvre."],
          ["imparfait", "descrizione, abitudine, azione in corso", <T>Quand j'étais petit, je jouais au foot.</T>, "Da piccolo giocavo a calcio."],
          ["insieme", "sfondo (imparfait) + evento (passé composé)", <T>Je dormais quand tu as appelé.</T>, "Dormivo quando hai chiamato."],
          ["plus-que-parfait", "azione anteriore a un'altra passata", <T>Le train était déjà parti.</T>, "Il treno era già partito."],
          ["passé simple", "solo nella lingua scritta (romanzi, storia)", <T>Il ouvrit la porte et sortit.</T>, "Aprì la porta e uscì."],
        ]}
      />
      <RefTable
        title="Avoir o être?"
        head={["ausiliare", "con quali verbi", "esempio"]}
        rows={[
          ["être", "verbi di movimento e cambiamento di stato (aller, venir, partir, arriver, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, passer) e tutti i pronominali", <T>Elle est partie. Ils se sont levés.</T>],
          ["avoir", "tutti gli altri, compresi être e avoir", <T>J'ai été malade. Nous avons eu peur.</T>],
        ]}
        note="Attenzione: in francese avoir è più frequente che in italiano: «sono stato» → j'ai été; «è piaciuto» → ça a plu; «ho corso» / «sono corso» → j'ai couru."
      />
      <RefTable
        title="Accordo del participio"
        head={["caso", "regola", "esempio"]}
        rows={[
          ["con être", "concorda con il soggetto", <T>Elles sont arrivées.</T>],
          ["con avoir", "invariabile…", <T>Elle a mangé les pommes.</T>],
          ["…ma con l'oggetto prima", "concorda con l'oggetto diretto che precede", <T>Les pommes ? Elle les a mangées.</T>],
          ["pronominali", "di solito concorda con il soggetto", <T>Elle s'est réveillée tôt.</T>],
        ]}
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
        head={["dopo…", "esempio", "italiano"]}
        rows={[
          ["volontà: vouloir que, aimer que, préférer que", <T>Je veux que tu viennes.</T>, "Voglio che tu venga."],
          ["obbligo: il faut que", <T>Il faut que je parte.</T>, "Devo partire."],
          ["emozione: être content que, avoir peur que", <T>Je suis content que tu sois là.</T>, "Sono contento che tu sia qui."],
          ["dubbio: douter que, ne pas penser que", <T>Je ne pense pas qu'il ait raison.</T>, "Non penso che abbia ragione."],
          ["congiunzioni: pour que, avant que, bien que, à condition que", <T>Je t'explique pour que tu comprennes.</T>, "Ti spiego perché tu capisca."],
        ]}
        note="Dopo penser que, croire que, espérer que, être sûr que si usa l'indicativo: Je pense qu'il a raison. Spero che venga → J'espère qu'il viendra. Il congiuntivo arriva solo con la negazione o la domanda con inversione."
      />
      <RefTable
        title="Formazione"
        head={["verbo", "que je", "que nous", "nota"]}
        rows={[
          ["parler", <T>parle</T>, <T>parlions</T>, "dalla 3ª plurale: ils parlent"],
          ["finir", <T>finisse</T>, <T>finissions</T>, "ils finissent"],
          ["prendre", <T>prenne</T>, <T>prenions</T>, "due radici: prenn- / pren-"],
          ["être", <T>sois</T>, <T>soyons</T>, "irregolare"],
          ["avoir", <T>aie</T>, <T>ayons</T>, "irregolare"],
          ["aller", <T>aille</T>, <T>allions</T>, "irregolare"],
          ["faire", <T>fasse</T>, <T>fassions</T>, "irregolare"],
          ["pouvoir", <T>puisse</T>, <T>puissions</T>, "irregolare"],
          ["savoir", <T>sache</T>, <T>sachions</T>, "irregolare"],
          ["vouloir", <T>veuille</T>, <T>voulions</T>, "irregolare"],
        ]}
      />
    </div>
  );
}

/** Connectors for writing and arguing. */
export function ConnectorsPanel() {
  return (
    <RefTable
      title="Connettivi"
      head={["funzione", "connettivi", "esempio"]}
      rows={[
        ["aggiungere", <T>et, aussi, de plus, en outre</T>, <T>De plus, c'est moins cher.</T>],
        ["opporre", <T>mais, pourtant, cependant, en revanche, par contre</T>, <T>Il est riche ; pourtant il n'est pas heureux.</T>],
        ["concedere", <T>bien que, même si, malgré</T>, <T>Bien qu'il pleuve, on sort.</T>],
        ["causa", <T>parce que, car, comme, puisque, grâce à, à cause de</T>, <T>Comme il pleuvait, on est restés.</T>],
        ["conseguenza", <T>donc, alors, c'est pourquoi, par conséquent</T>, <T>Je suis fatigué, donc je rentre.</T>],
        ["scopo", <T>pour, pour que, afin de, afin que</T>, <T>Je parle lentement pour que tu comprennes.</T>],
        ["tempo", <T>quand, lorsque, pendant que, dès que, avant de, après</T>, <T>Dès que j'arrive, je t'appelle.</T>],
        ["concludere", <T>enfin, finalement, bref, en somme</T>, <T>Bref, c'était une belle journée.</T>],
      ]}
      note="Dopo quand, lorsque, dès que il francese usa il futuro come l'italiano: Quand tu arriveras, appelle-moi."
    />
  );
}

/** Table of frequent irregular verbs, from the engine. */
export function IrregularVerbs() {
  const [filter, setFilter] = useState("");
  const verbs = ["être", "avoir", "aller", "faire", "dire", "venir", "prendre", "mettre", "voir", "savoir", "pouvoir", "vouloir", "devoir", "falloir", "connaître", "partir", "sortir", "dormir", "ouvrir", "écrire", "lire", "boire", "croire", "recevoir", "vivre", "suivre", "courir", "mourir", "naître", "rire", "conduire", "craindre", "s'asseoir"];
  const rows = useMemo(
    () => verbs.filter((v) => v.includes(filter.trim().toLowerCase())).map((v) => [v, form(v, "present", 0), form(v, "present", 3), form(v, "passeCompose", 0), form(v, "futur", 0), form(v, "subjonctif", 0)]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filter],
  );
  return (
    <div className="space-y-3">
      <Input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filtra…" className="max-w-xs" />
      <RefTable head={["infinito", "je / il (presente)", "nous", "passé composé", "futur", "subjonctif"]} rows={rows} />
    </div>
  );
}

/** Numbers and time. */
export function NumbersPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Numeri"
        head={["numero", "francese", "nota"]}
        rows={[
          ["1–10", <T>un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix</T>, ""],
          ["11–16", <T>onze, douze, treize, quatorze, quinze, seize</T>, ""],
          ["17–19", <T>dix-sept, dix-huit, dix-neuf</T>, "dieci + sette"],
          ["20–60", <T>vingt, trente, quarante, cinquante, soixante</T>, ""],
          ["21, 31…", <T>vingt et un, trente et un</T>, "con et, senza trattino"],
          ["70–79", <T>soixante-dix, soixante et onze, soixante-douze</T>, "sessanta + dieci"],
          ["80", <T>quatre-vingts</T>, "quattro venti"],
          ["81–89", <T>quatre-vingt-un, quatre-vingt-deux</T>, "senza s, senza et"],
          ["90–99", <T>quatre-vingt-dix, quatre-vingt-onze</T>, "quattro venti + dieci"],
          ["100, 200", <T>cent, deux cents</T>, ""],
          ["1000, 2000", <T>mille, deux mille</T>, "mille è invariabile"],
        ]}
        note="In Belgio e in Svizzera si dice septante (70), nonante (90) e in Svizzera spesso huitante (80)."
      />
      <RefTable
        title="L'ora"
        head={["ora", "francese"]}
        rows={[
          ["Che ore sono?", <T>Quelle heure est-il ?</T>],
          ["8:00", <T>Il est huit heures.</T>],
          ["8:15", <T>Il est huit heures et quart.</T>],
          ["8:30", <T>Il est huit heures et demie.</T>],
          ["8:45", <T>Il est neuf heures moins le quart.</T>],
          ["12:00 / 24:00", <T>Il est midi. Il est minuit.</T>],
          ["20:10 (orari ufficiali)", <T>Il est vingt heures dix.</T>],
        ]}
      />
    </div>
  );
}

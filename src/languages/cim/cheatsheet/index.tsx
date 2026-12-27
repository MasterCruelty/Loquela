import type { CheatsheetTab } from "@/languages/types";
import { RefTable, T } from "@/components/lang/RefTable";

const SOURCE = "Fonti: Istituto Cimbro, Wikipedia «Lingua cimbra» (sezione su Luserna), Kolmer 2010. Da verificare sulla grammatica di Panieri.";

/** soin, håm and the regular present. */
function VerbsPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Soin (essere) e håm (avere)"
        head={["pronome", "soin", "håm"]}
        rows={[
          [<T>i</T>, <T>pin</T>, <T>hån</T>],
          [<T>du</T>, <T>pist</T>, <T>hast</T>],
          [<T>er / si / iz</T>, <T>iz</T>, <T>hatt</T>],
          [<T>biar</T>, <T>soin</T>, <T>håm</T>],
          [<T>iar</T>, <T>sait</T>, <T>hatt</T>],
          [<T>se</T>, <T>soin</T>, <T>håm</T>],
        ]}
        note="Participio di håm: gehatt. Nelle domande «du» si attacca al verbo: hasto? (hai?), pisto? (sei?) — quest'ultima forma è da verificare."
      />
      <RefTable
        title="Presente regolare"
        head={["pronome", "machan", "vången", "spiln"]}
        rows={[
          [<T>i</T>, <T>mach</T>, <T>vång</T>, <T>spil</T>],
          [<T>du</T>, <T>machst</T>, <T>vångst</T>, <T>spilst</T>],
          [<T>er / si / iz</T>, <T>macht</T>, <T>vångt</T>, <T>spilt</T>],
          [<T>biar</T>, <T>machan</T>, <T>vångan</T>, <T>spilen</T>],
          [<T>iar</T>, <T>macht</T>, <T>vångt</T>, <T>spilt</T>],
          [<T>se</T>, <T>machan</T>, <T>vångan</T>, <T>spilen</T>],
        ]}
        note={SOURCE}
      />
      <RefTable
        title="Participi"
        head={["infinito", "participio", "ausiliare"]}
        rows={[
          [<T>håm</T>, <T>gehatt</T>, <T>håm</T>],
          [<T>arbatn</T>, <T>gearbatet</T>, <T>håm</T>],
          [<T>lem</T>, <T>gelebet</T>, <T>håm</T>],
          [<T>reda</T>, <T>geredet</T>, <T>håm</T>],
          [<T>gem</T>, <T>gètt</T>, <T>håm</T>],
          [<T>machan</T>, <T>gemacht</T>, <T>håm</T>],
          [<T>gian</T>, <T>gånt</T>, <T>soin</T>],
          [<T>khemmen</T>, <T>khent</T>, <T>soin</T>],
          [<T>tüan</T>, <T>getånt</T>, "da verificare"],
        ]}
      />
    </div>
  );
}

/** Modal verbs. */
function ModalsPanel() {
  return (
    <RefTable
      title="Verbi modali"
      head={["pronome", "bölln", "mang", "muchan", "schölln", "tarfan", "khånen"]}
      rows={[
        [<T>i</T>, <T>bil</T>, <T>mage</T>, <T>moch</T>, <T>schöll</T>, <T>tarf</T>, <T>khån</T>],
        [<T>du</T>, <T>billst</T>, <T>magst</T>, <T>mochst</T>, <T>schöllst</T>, <T>tarfst</T>, <T>khånst</T>],
        [<T>er / si / iz</T>, <T>bill</T>, <T>mage</T>, <T>mocht</T>, <T>schöllt</T>, <T>tarft</T>, <T>khånt</T>],
        [<T>biar</T>, <T>bölln</T>, <T>mang</T>, <T>mochan</T>, <T>schölln</T>, <T>tarfan</T>, <T>khånen</T>],
        [<T>iar</T>, <T>böllt</T>, <T>mak</T>, <T>mocht</T>, <T>schöllt</T>, <T>tarft</T>, <T>khånt</T>],
        [<T>se</T>, <T>bölln</T>, <T>mang</T>, <T>mochan</T>, <T>schölln</T>, <T>tarfan</T>, <T>khånen</T>],
      ]}
      note="volere, potere, dovere, dovere (morale), aver bisogno, saper fare. Tabella da Wikipedia «Lingua cimbra»: alcune celle sono da verificare."
    />
  );
}

/** Articles, pronouns and possessives. */
function ArticlesPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Articolo determinativo"
        head={["caso", "maschile", "femminile", "neutro", "plurale"]}
        rows={[
          ["soggetto", <T>dar månn</T>, <T>di diarn</T>, <T>z' khinn</T>, <T>di khindar</T>],
          ["oggetto", <T>in månn</T>, <T>di diarn</T>, <T>z' khinn</T>, <T>di khindar</T>],
          ["termine (a…)", <T>in månn</T>, <T>dar diarn</T>, <T>in khinn</T>, <T>in khindar</T>],
        ]}
        note="Indeterminativo: a (a guatz naügez djar), an davanti a un aggettivo all'accusativo (an roatn auto). Anche i nomi propri hanno l'articolo: dar Mario, di Maria."
      />
      <RefTable
        title="Pronomi"
        head={["persona", "soggetto", "attaccato al verbo", "a me, con me…"]}
        rows={[
          ["1ª sing.", <T>i</T>, "", <T>miar, mi</T>],
          ["2ª sing.", <T>du</T>, <T>-o (hasto)</T>, ""],
          ["3ª sing. m", <T>er</T>, <T>=ar</T>, ""],
          ["3ª sing. f", <T>si</T>, <T>=se</T>, ""],
          ["3ª sing. n", <T>iz, 'z</T>, "", ""],
          ["1ª plur.", <T>biar</T>, <T>=bar</T>, ""],
          ["2ª plur.", <T>iar</T>, "", ""],
          ["3ª plur.", <T>se</T>, "", ""],
        ]}
        note={`Possessivi: moi (mio), doi (tuo), soi (suo), ünsar (nostro), aür (vostro); plurale e dativo in -n/-ne (moine altn = i miei genitori, ünsarne kürs = i nostri corsi). ${SOURCE}`}
      />
    </div>
  );
}

/** Numbers and question words. */
function NumbersPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Numeri"
        head={["", "", "", ""]}
        rows={[
          ["0", <T>zèro</T>, "11", <T>uleve</T>],
          ["1", <T>ummaz</T>, "12", <T>zbölve</T>],
          ["2", <T>zboa</T>, "13", <T>draitzane</T>],
          ["3", <T>drai</T>, "14", <T>viartzane</T>],
          ["4", <T>viare</T>, "15", <T>vüchtzane</T>],
          ["5", <T>vünve</T>, "16", <T>sèchtzane</T>],
          ["6", <T>sèkse</T>, "17", <T>sintzane</T>],
          ["7", <T>sìbane</T>, "18", <T>achtzane</T>],
          ["8", <T>achte</T>, "19", <T>noüntzane</T>],
          ["9", <T>noüne</T>, "20", <T>zbuantzkh</T>],
          ["10", <T>zene</T>, "80", <T>achtzekh</T>],
        ]}
        note="20 è scritto «zbuantzenkh» in un'altra fonte: da verificare."
      />
      <RefTable
        title="Parole per domandare"
        head={["cimbro", "italiano", "esempio"]}
        rows={[
          [<T>bia</T>, "come", <T>Bia steasto?</T>],
          [<T>bo</T>, "dove", <T>Vo bo khisto?</T>],
          [<T>ber</T>, "chi", <T>Ber iz khent?</T>],
          [<T>bas</T>, "che cosa", <T>Bas machsto?</T>],
          [<T>benn</T>, "quando", <T>Benn izz=ar gerift?</T>],
          [<T>bela</T>, "quale", <T>Bela iz doi liabarste varbe?</T>],
          [<T>biavl</T>, "quanto", <T>Biavl djar hasto?</T>],
        ]}
      />
    </div>
  );
}

/** Tabs of the Cimbrian reference sheet. */
export const CIMBRIAN_CHEATSHEET: CheatsheetTab[] = [
  { id: "verbi", label: "Verbi", component: VerbsPanel },
  { id: "modali", label: "Modali", component: ModalsPanel },
  { id: "articoli", label: "Articoli e pronomi", component: ArticlesPanel },
  { id: "numeri", label: "Numeri e domande", component: NumbersPanel },
];
